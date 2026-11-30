<div align="center">

# Wrapped Maker

**An agent skill for making Wrapped-style year-in-review videos.**

Turn your own data into a vertical, animated recap in the style of Spotify Wrapped with any agent that supports skills.

<!-- TODO: add a hero GIF or video of an example Wrapped, e.g. assets/hero.gif -->
<img src="TODO-hero.gif" alt="TODO: example Wrapped video" width="360">

<sub>TODO: caption, e.g. "Every frame above was written by an agent using this skill."</sub>

</div>

## Overview

Wrapped Maker turns a coding agent into a Wrapped video maker. Give it your data (a CSV or JSON export, a list of favorites, photos and clips) and it will:

- Pick a style: a direct parody of Spotify Wrapped, or a custom look
- Plan the scenes: intro, big counts, spotlights on your top items, rankings, archetypes, facts, transitions and an end card
- Write the whole video as a single p5.js sketch, with colors, fonts and text in constants you can edit
- Give you a page to preview it and an export button that records it as a 1080x1920, 60fps video

The skill is a playbook (`SKILL.md`) plus a project template with the export code, and reference sketches from the 2024 and 2025 styles for the agent to draw from.

## Examples

TODO: replace these with real videos made with the skill.

| TODO: Title | TODO: Title | TODO: Title |
|:---:|:---:|:---:|
| [<img src="TODO-example-1.jpg" width="240" alt="TODO">](TODO-link-1) | [<img src="TODO-example-2.jpg" width="240" alt="TODO">](TODO-link-2) | [<img src="TODO-example-3.jpg" width="240" alt="TODO">](TODO-link-3) |
| [TODO: Watch](TODO-link-1) | [TODO: Watch](TODO-link-2) | [TODO: Watch](TODO-link-3) |

## Installation

### Quick install (recommended)

Run this in your project folder. It works with Claude Code, Codex, Cursor and other agents that support skills:

```bash
npx skills add Butter-Creatives/wrapped-maker
```

You need Node.js installed. The installer asks which agent you use and copies the skill to the right folder.

### Manual install

1. Click **Code → Download ZIP** at the top of this page and unzip it.
2. Copy the `skills/wrapped-maker` folder into one of these locations:
   - `~/.claude/skills/` to use it in every project (on Windows: `C:\Users\<you>\.claude\skills\`)
   - `.claude/skills/` inside a project to use it only there
3. Restart Claude Code.

For Codex, Cursor or other agents, copy the folder into your project and tell the agent:

```text
Read skills/wrapped-maker/SKILL.md and follow it to make a Wrapped video.
```
