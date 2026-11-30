/**
 * Timeline + MP4 export for p5.js 2.x sketches. Load after p5.js and
 * mp4-muxer, before the sketch.
 *
 * Normally millis() and frameCount behave exactly like stock p5, and the
 * sketch runs live. exportVideo() instead renders the sketch offline: it
 * stops the live loop, then for each of `totalFrames` frames it sets
 * frameCount, locks millis() to (frameCount - 1) / 60 seconds, calls
 * redraw(), and encodes the canvas to H.264 with WebCodecs. Timestamps come
 * from the frame index, not the clock, so a slow draw never changes the
 * video's speed, and nothing waits on requestAnimationFrame. Afterward the
 * live preview restarts from 0.
 *
 * exportVideo(totalFrames) takes the clip length in frames (60fps). Pass the same
 * constant the sketch loops its animation with.
 *
 * Media: createVideo() and loadImage() (for GIFs) are wrapped so videos and
 * GIFs are driven by the export clock instead of playing in real time; no
 * extra calls are needed. Videos loop if their `loop` attribute is set, and
 * GIFs follow their own loop count. Removing a video with remove() stops
 * syncing it. For a custom start time or to force looping on/off, call
 *   syncToExport(media, { loop: true, offset: 0 })
 * To run your own async work before each frame:
 *   onExportFrame(async (ms, frame) => { ... })
 * Videos and GIFs must be same-origin (serve with a local http server) or the
 * canvas is tainted and encoding fails. Videos must be seekable, so the server
 * must support Range requests (`npx http-server`; Python's http.server doesn't).
 *
 * Events: 'timeline-export' on window, detail = { state: 'exporting', frame,
 * total } | { state: 'idle' } | { state: 'error', message }.
 */
(() => {
  const FPS = 60
  const BITRATE = 30e6
  const KEYFRAME_EVERY = FPS
  // H.264 High level 5.0, then lower levels
  const CODECS = ['avc1.640032', 'avc1.64002A', 'avc1.4D4028']
  const FILENAME = 'wrapped.mp4'

  let p // the p5 instance
  let state = 'idle' // 'idle' | 'exporting'
  let exportMs = 0
  let millisOffset = 0
  let originalMillis
  const hooks = new Set()

  function setFrameCount(n) {
    p.frameCount = n
    try { window.frameCount = n } catch {}
  }

  // Restart the live preview from the beginning.
  function restart() {
    setFrameCount(0)
    millisOffset = originalMillis.call(p)
  }

  function emit(detail) {
    window.dispatchEvent(new CustomEvent('timeline-export', { detail }))
  }

  const once = (el, type) => new Promise(res => el.addEventListener(type, res, { once: true }))
  const timeout = (ms) => new Promise(res => setTimeout(res, ms))

  // ---- Media sync -----------------------------------------------------------

  window.isExporting = () => state === 'exporting'

  window.onExportFrame = (frame) => {
    const hook = { frame }
    hooks.add(hook)
    return () => hooks.delete(hook)
  }

  async function seekVideo(video, t) {
    if (Math.abs(video.currentTime - t) < 1e-3 && !video.seeking) return
    const seeked = once(video, 'seeked')
    video.currentTime = t
    await Promise.race([seeked, timeout(5000)])
    if (Math.abs(video.currentTime - t) > 0.05) {
      throw Error(
        `Couldn't seek video to ${t.toFixed(2)}s (stuck at ${video.currentTime.toFixed(2)}s). ` +
        'The server must support HTTP Range requests, e.g. `npx http-server` (not `python3 -m http.server`).'
      )
    }
  }

  const synced = new Map() // media -> hook
  const unsync = (media) => {
    const hook = synced.get(media)
    if (hook) hooks.delete(hook)
    synced.delete(media)
  }

  // `loop` defaults to the video's own loop attribute / the GIF's loop count.
  const syncToExport = (media, { loop, offset = 0 } = {}) => {
    unsync(media)
    const video = media.elt instanceof HTMLVideoElement ? media.elt : null
    if (!video && !media.gifProperties) {
      throw Error('syncToExport needs a video element or a loaded GIF (await loadImage first)')
    }
    let wasPlaying = false
    let looping
    const hook = video
      ? {
        async begin() {
          wasPlaying = !video.paused
          looping = loop ?? video.loop
          video.pause()
          if (video.readyState < 2) await once(video, 'loadeddata')
        },
        async frame(ms) {
          const duration = video.duration
          let t = Math.max(0, (ms - offset) / 1000)
          t = looping ? t % duration : Math.min(t, duration)
          // Aim for the middle of the frame so we don't land on its neighbor
          await seekVideo(video, Math.min(t + 0.5 / FPS, duration - 0.001))
        },
        end() { if (wasPlaying) video.play() },
      }
      : {
        begin() {
          wasPlaying = media.gifProperties.playing
          media.pause()
        },
        frame(ms) {
          const { frames, loopLimit } = media.gifProperties // loopLimit null = forever
          const duration = frames.reduce((sum, f) => sum + f.delay, 0)
          let t = Math.max(0, ms - offset)
          if (loop === false) t = Math.min(t, duration - 1)
          else if (loop === undefined && loopLimit !== null) t = Math.min(t, duration * loopLimit - 1)
          t %= duration
          let i = 0
          while (i < frames.length - 1 && t >= frames[i].delay) t -= frames[i++].delay
          media.setFrame(i)
          media.setModified?.(true) // so WEBGL re-uploads the texture
        },
        end() { if (wasPlaying) media.play() },
      }
    hooks.add(hook)
    synced.set(media, hook)
    return () => unsync(media)
  }
  window.syncToExport = syncToExport

  // ---- Export ---------------------------------------------------------------

  async function pickConfig(canvas) {
    if (!window.VideoEncoder) throw Error('This browser has no WebCodecs VideoEncoder (try Chrome)')
    if (canvas.width % 2 || canvas.height % 2) {
      throw Error(`H.264 needs even dimensions, canvas is ${canvas.width}x${canvas.height}`)
    }
    for (const codec of CODECS) {
      const config = {
        codec,
        width: canvas.width,
        height: canvas.height,
        bitrate: BITRATE,
        latencyMode: 'quality',
        framerate: FPS,
        bitrateMode: 'constant',
      }
      if ((await VideoEncoder.isConfigSupported(config)).supported) return config
    }
    throw Error(`No supported H.264 encoder config for ${canvas.width}x${canvas.height}`)
  }

  async function runExport(frames) {
    const canvas = p.canvas instanceof HTMLCanvasElement ? p.canvas : p.canvas.elt
    const active = [...hooks]
    let encoder
    p.noLoop()
    try {
      const config = await pickConfig(canvas)
      const muxer = new Mp4Muxer.Muxer({
        target: new Mp4Muxer.ArrayBufferTarget(),
        video: { codec: 'avc', width: canvas.width, height: canvas.height, frameRate: FPS },
        fastStart: false,
      })
      let failure
      encoder = new VideoEncoder({
        output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
        error: (e) => { failure = e },
      })
      encoder.configure(config)

      for (const h of active) await h.begin?.()
      for (let f = 1; f <= frames; f++) {
        if (failure) throw failure
        exportMs = (f - 1) * 1000 / FPS
        for (const h of active) await h.frame?.(exportMs, f)

        setFrameCount(f - 1) // redraw() increments it
        await p.redraw()
        p.drawingContext.finish?.()

        const frame = new VideoFrame(canvas, {
          timestamp: Math.round((f - 1) * 1e6 / FPS),
          duration: Math.round(1e6 / FPS),
        })
        encoder.encode(frame, { keyFrame: (f - 1) % KEYFRAME_EVERY === 0 })
        frame.close()

        emit({ state: 'exporting', frame: f, total: frames })
        if (encoder.encodeQueueSize > 4) await once(encoder, 'dequeue')
        if (f % 4 === 0) await timeout(0) // let the page repaint
      }
      await encoder.flush()
      if (failure) throw failure
      muxer.finalize()

      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob([muxer.target.buffer], { type: 'video/mp4' }))
      a.download = FILENAME
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 10_000)
      emit({ state: 'idle' })
    } catch (e) {
      console.error(e)
      emit({ state: 'error', message: e.message || String(e) })
    } finally {
      for (const h of active) await h.end?.()
      if (encoder && encoder.state !== 'closed') encoder.close()
      state = 'idle'
      restart()
      p.loop()
    }
  }

  window.exportVideo = (totalFrames) => {
    if (state !== 'idle' || !p) return
    if (!Number.isInteger(totalFrames) || totalFrames < 1) {
      emit({ state: 'error', message: `exportVideo(totalFrames) needs a frame count, got ${totalFrames}` })
      return
    }
    state = 'exporting'
    runExport(totalFrames)
  }

  p5.registerAddon((p5, fn, lifecycles) => {
    originalMillis = fn.millis
    fn.millis = function () {
      if (state === 'exporting') return exportMs
      return originalMillis.call(this) - millisOffset
    }

    // Drive videos and GIFs from the export clock automatically
    const originalCreateVideo = fn.createVideo
    fn.createVideo = function (...args) {
      const video = originalCreateVideo.apply(this, args)
      syncToExport(video)
      return video
    }

    const originalLoadImage = fn.loadImage
    fn.loadImage = async function (...args) {
      const img = await originalLoadImage.apply(this, args)
      if (img?.gifProperties) syncToExport(img)
      return img
    }

    const originalRemove = p5.MediaElement.prototype.remove
    p5.MediaElement.prototype.remove = function (...args) {
      unsync(this)
      return originalRemove.apply(this, args)
    }

    lifecycles.postsetup = function () {
      p = this
      this.frameRate(FPS)
    }
  })
})()
