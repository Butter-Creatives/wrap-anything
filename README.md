# Wrap Anything

**An agent skill for making Wrapped-style year-in-review videos.**

Turn your own data into a vertical, animated recap in the style of Spotify Wrapped with any agent that supports skills.

## Overview

Wrap Anything turns a coding agent into a Wrapped video maker. Give it your data (a CSV or JSON export, a list of favorites, photos and clips) and it will:

- Pick a style: a direct parody of Spotify Wrapped, or a custom look
- Plan the scenes: intro, big counts, spotlights on your top items, rankings, archetypes, facts, transitions and an end card
- Write the whole video as a single p5.js sketch, with colors, fonts and text in constants you can edit
- Give you a page to preview it and an export button that records it as a 1080x1920, 60fps video

The skill is a playbook (`SKILL.md`) plus a project template with the export code, and reference sketches from the 2024 and 2025 styles for the agent to draw from.

## Examples

| Google Maps | Bluesky | GitHub | YouTube Music |
|:---:|:---:|:---:|:---:|
| [<img src="examples/google-maps.jpg" width="200" alt="Google Maps Wrapped">](https://raw.githubusercontent.com/Butter-Creatives/wrap-anything/main/examples/google-maps.mp4) | [<img src="examples/bluesky.jpg" width="200" alt="Bluesky Wrapped">](https://raw.githubusercontent.com/Butter-Creatives/wrap-anything/main/examples/bluesky.mp4) | [<img src="examples/github.jpg" width="200" alt="GitHub Wrapped">](https://raw.githubusercontent.com/Butter-Creatives/wrap-anything/main/examples/github.mp4) | [<img src="examples/youtube-music.jpg" width="200" alt="YouTube Music Wrapped">](https://raw.githubusercontent.com/Butter-Creatives/wrap-anything/main/examples/youtube-music.mp4) |
| [Watch](https://raw.githubusercontent.com/Butter-Creatives/wrap-anything/main/examples/google-maps.mp4) | [Watch](https://raw.githubusercontent.com/Butter-Creatives/wrap-anything/main/examples/bluesky.mp4) | [Watch](https://raw.githubusercontent.com/Butter-Creatives/wrap-anything/main/examples/github.mp4) | [Watch](https://raw.githubusercontent.com/Butter-Creatives/wrap-anything/main/examples/youtube-music.mp4) |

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
