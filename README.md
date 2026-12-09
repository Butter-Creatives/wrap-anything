# Wrap Anything

<p align="center"><img src="examples/hero.gif" width="640" alt="Wrap Anything: customize Spotify's style, or make something new"></p>

**A free, open-source agent skill for making Wrapped-style year-in-review videos.**

Turn your own data into a vertical, animated recap in the style of Spotify Wrapped with any agent that supports skills.

> [!TIP]
> [Reach out to Butter](https://www.butter.video/contact) if you want to create Wrapped videos at scale for your business!

## Quick start

Free and MIT licensed. It runs with your own agent, no Butter account needed.

Install the skill in your project folder:

```bash
npx skills add Butter-Creatives/wrap-anything
```

Then ask your agent for a Wrapped. Public data is the fastest way to try it, since there's no export to wait for:

```text
make me a github wrapped video. I'm @your-username
```

No data handy? Point it at the sample reading log:

```text
make a wrapped video from https://raw.githubusercontent.com/Butter-Creatives/wrap-anything/main/examples/data/reading-2026.csv
```

<p align="center"><a href="https://github.com/Butter-Creatives/wrap-anything/raw/refs/heads/main/examples/prompt-to-video.mp4"><img src="examples/prompt-to-video.gif" width="240" alt="A one-line prompt, then the Pinterest Wrapped video it produced"></a></p>

## Overview

Wrap Anything turns a coding agent into a Wrapped video maker. Give it your data (a CSV or JSON export, a list of favorites, photos and clips) and it will:

- Pick a style: a direct parody of Spotify Wrapped, or a custom look
- Plan the scenes: intro, big counts, spotlights on your top items, rankings, archetypes, facts, transitions and an end card
- Write the whole video as a single p5.js sketch, with colors, fonts and text in constants you can edit
- Give you a page to preview it and an export button that records it as a 1080x1920, 60fps video

The skill is a playbook (`SKILL.md`) plus a project template with the export code, and reference sketches from the 2024, 2025, and 2026 styles for the agent to draw from.

## Examples

### Make your own version of Spotify's style

We've converted components of the Spotify Wrapped 2026 interface into code for you to rearrange and remix.

| Year card | Stat counter | Ranked list | Top songs |
|:---:|:---:|:---:|:---:|
| [<img src="examples/spotify-year-card.gif" width="170" alt="Year card">](skills/wrap-anything/references/2026/year-card.html) | [<img src="examples/spotify-stat-counter.gif" width="170" alt="Stat counter">](skills/wrap-anything/references/2026/stat-counter.html) | [<img src="examples/spotify-ranked-list.gif" width="170" alt="Ranked list">](skills/wrap-anything/references/2026/ranked-list.html) | [<img src="examples/spotify-top-songs-list.gif" width="170" alt="Top songs list">](skills/wrap-anything/references/2026/top-songs-list.html) |
| Trading cards | Ripple background | Album grid reveal | Focus Song |
| [<img src="examples/spotify-trading-card-pack.gif" width="170" alt="Trading card pack">](skills/wrap-anything/references/2026/trading-card-pack.html) | [<img src="examples/spotify-ripple-background.gif" width="170" alt="Ripple background">](skills/wrap-anything/references/2026/ripple-background.html) | [<img src="examples/spotify-album-grid-reveal.gif" width="170" alt="Album grid reveal">](skills/wrap-anything/references/2026/album-grid-reveal.html) | [<img src="examples/spotify.gif" width="170" alt="Focus Song">](https://github.com/Butter-Creatives/wrap-anything/raw/refs/heads/main/examples/spotify.mp4) |

### Templates by other designers

We also include code for wrapped-inspired templates made by other designers, such as Stretchy Wrapped by Jake Welch.

| Stretchy Wrapped by Jake Welch |
|:---:|
| [<img src="examples/stretchy-wrapped.gif" width="170" alt="Stretchy Wrapped by Jake Welch">](skills/wrap-anything/references/stretchy-wrapped/) |

### New templates in original styles

Here are some examples of original templates made using this skill.

| Google Maps | Bluesky | GitHub | Letterboxd |
|:---:|:---:|:---:|:---:|
| [<img src="examples/google-maps.gif" width="170" alt="Google Maps Wrapped">](https://github.com/Butter-Creatives/wrap-anything/raw/refs/heads/main/examples/google-maps.mp4) | [<img src="examples/bluesky.gif" width="170" alt="Bluesky Wrapped">](https://github.com/Butter-Creatives/wrap-anything/raw/refs/heads/main/examples/bluesky.mp4) | [<img src="examples/github.gif" width="170" alt="GitHub Wrapped">](https://github.com/Butter-Creatives/wrap-anything/raw/refs/heads/main/examples/github.mp4) | [<img src="examples/letterboxd.gif" width="170" alt="Letterboxd Wrapped">](https://github.com/Butter-Creatives/wrap-anything/raw/refs/heads/main/examples/letterboxd.mp4) |

## Installation

### Quick install (recommended)

Run this in your project folder. It works with Claude Code, Codex, Cursor and other agents that support skills:

```bash
npx skills add Butter-Creatives/wrap-anything
```

You need Node.js installed. The installer asks which agent you use and copies the skill to the right folder.

### Manual install

1. Click **Code → Download ZIP** at the top of this page and unzip it.
2. Copy the `skills/wrap-anything` folder into one of these locations:
   - `~/.claude/skills/` to use it in every project (on Windows: `C:\Users\<you>\.claude\skills\`)
   - `.claude/skills/` inside a project to use it only there
3. Restart Claude Code.

For Codex, Cursor or other agents, copy the folder into your project and tell the agent:

```text
Read skills/wrap-anything/SKILL.md and follow it to make a Wrapped video.
```

## Why use this skill?

- If you want to directly use Spotify's style, no need to spend time and money reverse engineering the look: we've already coded it up, and your agent can borrow the code.
- The setup here can make use of shader effects as well as media and standard shapes and text
- Export code is already handled, no need to fumble around screen recording a webpage your agent made

Claude on its own vs. Claude with this skill, given the same data:

| Claude | Claude + Wrap Anything |
|:---:|:---:|
| [<img src="examples/claude.gif" width="170" alt="Claude">](https://github.com/Butter-Creatives/wrap-anything/raw/refs/heads/main/examples/claude.mp4) | [<img src="examples/claude-wrap-anything.gif" width="170" alt="Claude + Wrap Anything">](https://github.com/Butter-Creatives/wrap-anything/raw/refs/heads/main/examples/claude-wrap-anything.mp4) |

## Why use Butter's [on-platform Wrap Anything tool?](https://butter.video/dashboard/wrap-anything)

Skip the install. Fill in a Wrapped template and export it for free, or customize it with AI using Butter credits.
- **Start from community templates.** Fill them in and export for free, or restyle them with AI.
- **Get more than a flat file.** Every Wrapped is an editable project with layers and reusable components you can customize.
- **Built for agent and human editing.** Edit through AI chat, or directly on the canvas and timeline.
- **Hand edits cost no tokens.** Add sound, fine-tune visuals or adjust timing on the canvas and timeline without paying for each iteration.
- **Easy collaboration.** Send a link so others can make their own version of your template.

<hr />

Made by Butter (https://www.butter.video/)
