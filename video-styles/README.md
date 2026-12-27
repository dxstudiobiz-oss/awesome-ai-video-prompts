# Video Styles — 834 code-made video looks (MIT · Apache-2.0)

Prompt-first **video style recipes** written for coding agents: every entry describes a look, the motion grammar and the palette, so an agent (Claude Code, Codex, Cursor) can rebuild the shot in code (Three.js, Canvas, C++ or HTML) with no AI video model.

Live, searchable catalog: **https://dxstudio.dev/styles/video-styles/**

| Source | License | Entries | Folder |
|---|---|---:|---|
| [doorlessai/explainer-video](https://github.com/doorlessai/explainer-video) · ★ 6,785 | MIT | 133 | [`explainer-video/`](explainer-video/) |
| [sarpstar/cinecode](https://github.com/sarpstar/cinecode) · ★ 3,651 | MIT | 58 | [`cinecode/`](cinecode/) |
| [petergpt/cpp-3d-styles](https://github.com/petergpt/cpp-3d-styles) · ★ 3,057 | MIT | 630 | [`cpp-3d-styles/recipes/`](cpp-3d-styles/recipes/) |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) · ★ 114,468 | Apache-2.0 | 13 | [`hyperframes-frame-presets/`](hyperframes-frame-presets/) |
| **Total** | | **834** | |

Star counts read from the GitHub API on **2026-12-27**.

## What is copied

Text content only — style prose, metadata and recipe JSON. Demo code, renders, posters, thumbnails and fonts stay in the upstream repositories and are **not** redistributed here.

### 1. explainer-video — 133 YouTube explainer styles (MIT)

Each folder holds the upstream `STYLE.md` (art direction, shot list, palette, framing, playback notes) and `style.json` (title, tagline, palette hexes, benchmark channel, duration, tech list). 8 categories: Product & App Showcases, Viral Shorts & Countdowns, AI Workflows & Tech Reviews, Investigations & True Crime, Business & Global Maps, How Things Work & 3D Cutaways, Mindset & Books, Cinematic Essays.

### 2. cinecode — 58 film styles (MIT)

One `<slug>.md` style prompt per look (essence, materials, colour logic, type, motion, camera grammar) plus `index.json` (name, category, base, essence, uses) and `aliases.json`. Style recipes are by LemoLab ([lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar), MIT) — see `LICENSE-lemo-opuscar.txt`.

### 3. cpp-3d-styles — 630 C++ 3D study recipes (MIT)

One JSON per numbered study: `style`, `title`, `action`, `mechanism`, `recipe` (family, mood, light, camera, tags, signature, form, surface, optics, timing), measured `visual` palette and related studies. The upstream C++ source and preview frames are not copied — follow each recipe's `entry` / `source` fields in the original repository.

### 4. HyperFrames frame presets — 13 frame-layer design specs (Apache-2.0)

`FRAME.md` presets (biennale-yellow, blockframe, blue-professional, bold-poster, broadside, capsule, cartesian, cobalt-grid, code-editorial, coral, creative-mode, daisy-days, editorial-forest) from `heygen-com/hyperframes`, `skills/hyperframes/assets/frame-presets/`.

## Usage

1. Pick a style from the [live catalog](https://dxstudio.dev/styles/video-styles/) or a folder here.
2. Paste the markdown / recipe into your coding agent as the visual brief.
3. Ask it to build the scene in your stack (Three.js, Canvas, C++ or HTML).

## License and attribution

The files keep their upstream licenses; the license text of each source sits next to its folder:

- `LICENSE-explainer-video.txt` — MIT, © 2026 Crazy Mei (@CrazyKaomei)
- `LICENSE-cinecode.txt` — MIT, © 2026 Sarp Yıldız (@sarpstar)
- `LICENSE-lemo-opuscar.txt` — MIT, © 2026 LemoLab
- `LICENSE-cpp-3d-styles.txt` — MIT, © 2026 petergpt and contributors
- `LICENSE-hyperframes.txt` — Apache License 2.0, © HeyGen

See also [../THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md). Upstream snapshots: explainer-video `59c6782`, cinecode `610a850`, cpp-3d-styles `21d98c1`, hyperframes `d35a7e6` (2026-12-27).
