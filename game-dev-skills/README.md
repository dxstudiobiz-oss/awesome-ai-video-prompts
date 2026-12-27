# Game Development Agents, Skills & Guides — 137 items (MIT · Apache-2.0)

Copy-ready game-development AI assets for Claude Code, Codex and Cursor: **49 studio-role agents**, **78 slash-command skills**, **2 engine/asset skills** and **8 genre design guides**. Markdown only — hooks, scripts, templates, engines, assets and demo media stay upstream and are **not** redistributed here.

Live, searchable catalog (Korean-first, with a one-line use and a copy-ready example command on every card): **https://dxstudio.dev/agents/game-dev-skills/**

| Source | License | Items | Folder |
|---|---|---:|---|
| [Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) · ★ 44,621 | MIT | 49 agents + 78 skills | [`claude-code-game-studios/`](claude-code-game-studios/) |
| [htdt/godogen](https://github.com/htdt/godogen) · ★ 7,929 | MIT | 2 skills (+9 reference docs) | [`godogen/`](godogen/) |
| [leigest519/OpenGame](https://github.com/leigest519/OpenGame) · ★ 3,739 | Apache-2.0 | 8 design guides | [`opengame/`](opengame/) |
| **Total** | | **137** | |

Star counts read from the GitHub API on **2026-12-27**.

## What is copied

| Folder | Contents |
|---|---|
| `claude-code-game-studios/agents/` | 49 agents from `.claude/agents/*.md` — leadership (3), department leads (8), specialists (23), engine specialists (15: Godot 5, Unity 5, Unreal 5) |
| `claude-code-game-studios/skills/` | 78 skills — `SKILL.md` plus every `references/*.md` and `CONTRACT.md` (209 Markdown files) from `.claude/skills/<name>/` |
| `godogen/engine-guide/` | `SKILL.md` + 7 engine guides (`godot.md`, `godot-gdscript.md`, `bevy.md`, `babylon.md`, `threejs.md`, `html.md`, `setup.md`) |
| `godogen/asset-gen/` | `SKILL.md` + `api.md` + `motion.md` |
| `opengame/docs/` | `gdd/core.md`, `asset_protocol.md`, `debug_protocol.md` and 5 genre design guides (`platformer`, `top_down`, `tower_defense`, `grid_logic`, `ui_heavy`) |

## What is not copied

- **Claude-Code-Game-Studios:** `.claude/hooks/`, `.claude/scripts/`, `.claude/rules/`, `.claude/genres/`, `.claude/engines/`, `.claude/docs/`, `docs/`, `src/`, `production/`, `studio-tests/`, `CLAUDE.md`, `project.yaml` — install the full studio from upstream by cloning the template.
- **godogen:** `skills/asset-gen/scripts/*.py` — install the full skill with `npx skills add htdt/godogen`.
- **OpenGame:** the framework code, templates, examples, assets, `template_api.md` and implementation manuals.

## Install (upstream)

- **Claude-Code-Game-Studios** — clone the whole studio template (recommended; the skills call its hooks and docs):
  `git clone https://github.com/Donchitos/Claude-Code-Game-Studios.git my-game && cd my-game && claude`
  then type `/prototype <your game idea>`.
  To use a single item, copy one original file from this folder into your project: agents → `.claude/agents/<name>.md`, skills → `.claude/skills/<name>/SKILL.md`.
- **godogen** — `npx skills add htdt/godogen` (engine-guide, asset-gen).
- **OpenGame** — read the 8 guides as prompts/context for any LLM, or use the full framework from the [OpenGame repository](https://github.com/leigest519/OpenGame).

## How to call them

- **Skills (slash commands):** type the slash command in Claude Code, e.g. `/quick-design add a healing potion`.
- **Agents:** ask for the agent by name, e.g. `Use the game-designer agent to write a 2D puzzle game GDD`.

## License and attribution

- `LICENSE-claude-code-game-studios.txt` — MIT, © 2026 Donchitos
- `LICENSE-godogen.txt` — MIT, © 2026 Alex Ermolov
- `LICENSE-opengame.txt` + `NOTICE-opengame.txt` — Apache License 2.0, © 2025 Google LLC, © 2025 Qwen, © 2026 OpenGame contributors

See also [../THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) §13–15. Upstream snapshots (2026-12-27): Claude-Code-Game-Studios `abc0de79d6ceb0b5d7aa693945849b3937afbe6a` (2026-11-09), godogen `07eaa1d11e82dc15bfdee1fcda994ec09cb6d965` (2026-11-21), OpenGame `c9bea37786af524bf3bbe802f2b67d23816fa5c0` (2026-09-03).

No secret keys or NSFW content were found in the copied Markdown (2026-12-27 scan). Duplicate check against `/agents/` (VoltAgent 171 + agency-agents 283), `/agents/video-skills/` (37) and `/styles/video-styles/` (834): **0 identical files**. Six agent names match agency-agents/VoltAgent roles (`game-designer`, `level-designer`, `economy-designer`, `technical-artist`, `security-engineer`, `devops-engineer`) but the bodies differ (word 4-gram overlap < 0.5%).
