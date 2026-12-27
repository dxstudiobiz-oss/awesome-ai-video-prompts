# Animation & Video Agent Skills — 37 skills (MIT · Apache-2.0)

Copy-ready `SKILL.md` agent skills that make video **in code** for Claude Code, Codex, Cursor and Gemini CLI: vertical reels, 3D shorts, papercraft worlds, line-art, video reverse-engineering and the HyperFrames HTML-to-MP4 stack.

Live, searchable catalog: **https://dxstudio.dev/agents/video-skills/**

| Source | License | Skills | Folder |
|---|---|---:|---|
| [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) · ★ 4,055 | MIT | 16 | [`claude-animation-skills/`](claude-animation-skills/) |
| [fahniazz/shorts-studio-skills](https://github.com/fahniazz/shorts-studio-skills) · ★ 1,159 | MIT | 4 | [`shorts-studio-skills/`](shorts-studio-skills/) |
| [xikhar/papercraft](https://github.com/xikhar/papercraft) · ★ 5,308 | MIT | 1 (+17 refs) | [`papercraft/`](papercraft/) |
| [JDhruv14/line-art-animation](https://github.com/JDhruv14/line-art-animation) · ★ 1,775 | MIT | 1 (+6 refs) | [`line-art-animation/`](line-art-animation/) |
| [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) · ★ 22,096 | Apache-2.0 | 1 (+14 refs) | [`rea-video/`](rea-video/) |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) · ★ 114,468 | Apache-2.0 | 14 | [`hyperframes-skills/`](hyperframes-skills/) |
| **Total** | | **37** | |

Star counts read from the GitHub API on **2026-12-27**.

## What is copied

Markdown only — `SKILL.md` plus each skill's `references/*.md`. Scripts, engines, fonts, templates and demo media stay upstream and are **not** redistributed here; install a full skill from its source repository.

| Folder | Skills |
|---|---|
| `claude-animation-skills/` | `/anthropic` `/breakdown` `/dan-koe` `/graph` `/kurzgesagt` `/low-poly` `/map-route` `/minecraft` `/minimalistic-graphics` `/ps2` `/roblox` `/sims` `/stick-figure` `/vox` `/zach-3d-films` `/zach-d-films` |
| `shorts-studio-skills/` | `captions` `cartoon-3d-short` `minecraft-shorts` `minecraft-story` |
| `papercraft/` | `papercraft` — pop-up book papercraft worlds in three.js |
| `line-art-animation/` | `line-art-animation` — SVG + TypeScript ink line-art components |
| `rea-video/` | `rea-video` — shot-by-shot reverse engineering of how a video was made (VIDEO.md) |
| `hyperframes-skills/` | `hyperframes` `hyperframes-cli` `hyperframes-registry` `media-use` `remotion-to-hyperframes` `reverse-any-video` `slideshow` `style-sampling` `figma` + craft skills `motion-doctrine` `cut-the-curve` `seam-craft` `oversized-cursor` `captions-overlay` |

## Install (upstream)

- **Claude Animation Skills** — `git clone https://github.com/artemnovitckii/claude-animation-skills.git && cd claude-animation-skills && ./install.sh` (or `/plugin marketplace add artemnovitckii/claude-animation-skills`)
- **Shorts Studio Skills** — `npx skills add fahniazz/shorts-studio-skills` (see upstream README)
- **Papercraft / Line Art Animation / rea-video** — `npx skills add xikhar/papercraft`, `JDhruv14/line-art-animation`, `JuneYaooo/rea-video`
- **HyperFrames** — `npx skills add heygen-com/hyperframes` (or `npx hyperframes skills`)

## License and attribution

- `LICENSE-claude-animation-skills.txt` — MIT, © 2026 Artem Novitckii
- `LICENSE-shorts-studio-skills.txt` — MIT, © 2026 Fahni
- `LICENSE-shorts-cartoon-3d-short.txt` — MIT, © 2026 Mr omi (cartoon-3d-short skill)
- `LICENSE-papercraft.txt` — MIT, © 2026 Shikhar
- `LICENSE-line-art-animation.txt` — MIT, © 2026 JDhruv14
- `LICENSE-rea-video.txt` + `NOTICE-rea-video.txt` — Apache License 2.0, © 2026 JuneYaooo
- `LICENSE-hyperframes.txt` — Apache License 2.0, © HeyGen

See also [../THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md). Upstream snapshots: claude-animation-skills `e225238`, shorts-studio-skills `63b9d9f`, papercraft `d47993e`, line-art-animation `f9be468`, rea-video `45b788f`, hyperframes `d35a7e6` (2026-12-27).
