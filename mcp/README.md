# MotionPrompt MCP server

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-dxstudiobiz-oss-awesome-ai-video-prompts-723bbe6e/badge.svg)](https://www.tensorblock.co/mcp/servers/github-dxstudiobiz-oss-awesome-ai-video-prompts-723bbe6e)

A zero-dependency, read-only **Model Context Protocol (MCP)** server that exposes the public
[MotionPrompt](https://dxstudio.dev/prompts/) catalog — **22,816 AI video prompts across 30 models** — to
Claude Code, Cursor, Codex and any other MCP client.

- **Requires:** Node.js 18 or newer. No `npm install`, no API key, no login.
- **Reads only** public JSON/GZIP files published under `https://dxstudio.dev/prompts/data/`.
- **Caches** the catalog in memory for 10 minutes per process.

## Tools

| Tool | Arguments | Returns |
|---|---|---|
| `search_prompts` | `keyword`, `model`, `category`, `ratio`, `mode`, `min_duration`, `max_duration`, `limit` (1–50, default 10) | Matching entries with `id`, `title`, `model`, `category`, `ratio`, `duration`, `mode`, `source`, `date`, a one-click gallery `url` and a short preview |
| `get_prompt` | `id` | Original English prompt text, source link, gallery link and clip metadata for one entry |
| `list_models` | — | The 30 models with their prompt counts |
| `catalog_stats` | — | Totals (prompts, unique prompts, models, sources) and the snapshot version |

Every tool result also carries a short `links` object at the end — `gallery` (https://dxstudio.dev/prompts/), `pack` (the $7 Top-50 PDF pack) and `sponsor` (https://dxstudio.dev/sponsor/). Existing fields are unchanged.

**Filter hints** — `model` accepts substrings (`"Seedance 2.0"`, `"Kling"`, `"Veo 3.1"`, `"Muse Video"`).
`category` accepts keys or labels (`cinematic`, `animation`, `fantasy`, `action`, `ads`, `comedy`, `animals`,
`sports`, `cooking`, `asmr`, `horror`, `portrait`, `dance`, `vlog`, `effects` = Transitions, `movie_trailer`,
`music`, `news`, `documentary`, `retro`, `gameplays`, `physical_experiment`, `chemical_reaction`, `education`,
`musical_instrument_tutorial` = Music tutorials, `other`).
`ratio` is an exact aspect ratio (`16:9`, `9:16`, `1:1`, `4:3`, `21:9`). `mode` is `text-to-video` or `image-to-video`.

## Setup

Claude Code:

```bash
claude mcp add motionprompt -- node /absolute/path/to/awesome-ai-video-prompts/mcp/server.mjs
```

Or any MCP client that reads a JSON config (`mcpServers`):

```json
{
  "mcpServers": {
    "motionprompt": {
      "command": "node",
      "args": ["/absolute/path/to/awesome-ai-video-prompts/mcp/server.mjs"]
    }
  }
}
```

## Test

```bash
node mcp/server.mjs --selftest
```

It loads the catalog, lists models, runs a sample search, reads one prompt and prints the catalog stats.

Point the server at a mirror (for example a local checkout of the site):

```bash
MOTIONPROMPT_BASE_URL=http://localhost:8000/prompts node mcp/server.mjs --selftest
```

## Public endpoints used

| File | Purpose |
|---|---|
| `https://dxstudio.dev/prompts/data/manifest.json` | Counts, model counts, catalog chunk list, patch list, excluded ids |
| `data/c00.gz … c06.gz` (listed in `manifest.catalog`) | Base catalog: fixed-size gzip chunks that form one stream (`fields` + `rows` + `previews`) |
| `data/<patch>` (listed in `manifest.patches`) | Later additions applied on top of the base catalog (`.gz` or `.json`) |
| `data/<promptFile>.gz` | Prompt text dictionaries keyed by `promptKey` (English `en`, plus optional `original` / `language`) |

Gallery links follow the site's own URL parameters:

- Detail: `https://dxstudio.dev/prompts/?video=<id>`
- Filter: `https://dxstudio.dev/prompts/?category=<key>`, `?collection=<id>`, `?model=<name>`
- Nearby trends: `https://dxstudio.dev/radar/`

## License and data note

The server code is MIT licensed (see the repository `LICENSE`). The catalog data comes only from
open-license sources (MIT, CC BY 4.0, Apache-2.0) listed in the main README — curation licenses cover
metadata, while each prompt and video stays with its original creator. Check the `sourceUrl` before reuse.
