<div align="center">

# Awesome AI Video Prompts

**A curated, copyright-safe guide to AI video prompt engineering — 30 models, one cheat sheet, and 94 license-verified Muse prompts with full attribution.**

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Models](https://img.shields.io/badge/models-30-4f46e5.svg)](#model-comparison-matrix)
[![Prompts](https://img.shields.io/badge/prompts-22%2C816-f97316.svg)](https://dxstudio.dev/prompts/)
[![MCP server](https://img.shields.io/badge/MCP-server-111827.svg)](mcp/README.md)
[![motionprompt-mcp MCP server](https://glama.ai/mcp/servers/dxstudiobiz-oss/awesome-ai-video-prompts/badges/score.svg)](https://glama.ai/mcp/servers/dxstudiobiz-oss/awesome-ai-video-prompts)
[![MotionPrompt — AI Video Prompt Library — listed on Serverdex](https://serverdex.io/brand/badge.svg)](https://serverdex.io/server/io-github-dxstudiobiz-oss-motionprompt-mcp?utm_source=badge)
[![GitHub stars](https://img.shields.io/github/stars/dxstudiobiz-oss/awesome-ai-video-prompts?style=social)](https://github.com/dxstudiobiz-oss/awesome-ai-video-prompts/stargazers)

[Live gallery](https://dxstudio.dev/prompts/) · [Trend Radar](https://dxstudio.dev/radar/) · [Model guides](https://dxstudio.dev/prompts/models/) · [Design styles](https://dxstudio.dev/styles/) · [日本語](README.ja.md) · [한국어](README.ko.md)

</div>

---

## Sponsors

> **Founding sponsor — 1 slot, $49/month.**
> Your AI tool, model API, or creator product in one exclusive banner on [MotionPrompt](https://dxstudio.dev/prompts/) (22,816 video prompts) and [Styles](https://dxstudio.dev/styles/) (752 DESIGN.md files). Flexible term, cancel anytime.
> **→ [Claim the founding sponsor slot — $49/month](https://dxstudio.dev/sponsor/?lang=en)**
>
> **MCP track record:** MotionPrompt MCP is **#6 of 4,109 in AI & Agents on Serverdex** and **active in the Official MCP Registry** — [registry entry](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.dxstudiobiz-oss%2Fmotionprompt-mcp).

---

## What is this?

A hand-curated list — **not a prompt dump**. Every prompt stays with its original author: this repository links to official docs, open-license collections, and live search, and reprints only the MIT / CC BY 4.0 Muse subsets in [muse/](muse/) — every entry carrying its creator, original post link and license.

- **30-model comparison matrix** with live prompt counts
- **Prompt anatomy cheat sheet** and 8 prompting rules that hold across models
- **Deep-dive guide: [Camera & Physics Prompting](guides/camera-physics-prompting.md)** — swap empty praise words for lens, light, physics and speed language
- **Topic collections** with one-click filters (Fashion close-up, Selfie vlog, Cinematic story, Dance, Documentary, Transitions, Anime …)
- **Vetted official prompting guides** from OpenAI, Google, Kuaishou, ByteDance, Meta, MiniMax, Alibaba, Vidu, LTX, OpenMOSS, Character.AI and xAI
- **Community MIT / CC-licensed open collections**, credited and linked
- **Absorbed Muse prompt datasets** — 94 net-new Muse prompts (89 CC BY 4.0 + 5 MIT) with creator, original post and license on every entry — see [muse/](muse/)
- **Absorbed code-video styles & agent skills** — 834 video styles (MIT · Apache-2.0) in [video-styles/](video-styles/) and 37 animation/video skills in [animation-skills/](animation-skills/)
- **Absorbed game-development agents, skills & guides** — 49 studio-role agents + 78 slash-command skills (Claude-Code-Game-Studios, MIT), 2 engine/asset skills (godogen, MIT) and 8 genre design guides (OpenGame, Apache-2.0) in [game-dev-skills/](game-dev-skills/)
- **A zero-dependency MCP server** so your coding agent can search 22,816 prompts with one tool call

### Contents

- [Live gallery](#live-gallery)
- [Topic collections](#topic-collections)
- [Prompt anatomy cheat sheet](#prompt-anatomy-cheat-sheet)
- [Prompting rules](#prompting-rules)
- [Guides](#guides)
- [Model comparison matrix](#model-comparison-matrix)
- [Prompt recipes by category](#prompt-recipes-by-category)
- [Official prompting guides](#official-prompting-guides)
- [Community MIT-licensed open collections](#community-mit-licensed-open-collections)
- [Muse prompt datasets absorbed](#muse-prompt-datasets-absorbed)
- [Absorbed game-development agents, skills and guides](#absorbed-game-development-agents-skills-and-guides)
- [Related open resources](#related-open-resources)
- [MCP server](#mcp-server)
- [Contributing](#contributing)
- [License and copyright](#license-and-copyright)

---

## Live gallery

**[MotionPrompt → dxstudio.dev/prompts/](https://dxstudio.dev/prompts/)** — **22,816 AI video generations with their original prompts** from **30 models** and 26 categories. Free, no login.

- Filter by **model, duration, aspect ratio, resolution, generation mode** (text-to-video / image-to-video) and **source**
- **Compare** the same prompt rendered by different models
- **Remix** a prompt — swap subject, camera move, lighting, aspect ratio and mood before copying
- Per-model guides: [Model guides index](https://dxstudio.dev/prompts/models/) — [Seedance 2.0](https://dxstudio.dev/prompts/models/seedance-2-0/) · [Kling 3.0 Omni](https://dxstudio.dev/prompts/models/kling-3-0-omni/) · [Veo 3.1](https://dxstudio.dev/prompts/models/veo-3-1/) · [Sora 2](https://dxstudio.dev/prompts/models/sora-2/) · [Grok Imagine Video](https://dxstudio.dev/prompts/models/grok-imagine-video/) · [Muse Video](https://dxstudio.dev/prompts/models/muse-video/) · [Muse Video 2](https://dxstudio.dev/prompts/models/muse-video-2/)
- Track what is rising right now: **[Prompt Trend Radar → dxstudio.dev/radar/](https://dxstudio.dev/radar/)**
- Building the page around the video? **[Styles → dxstudio.dev/styles/](https://dxstudio.dev/styles/)** — 752 real-world web design systems as copy-ready `DESIGN.md` files (535 light, 217 dark) for Cursor, Claude Code and Codex

> **Data snapshot:** prompt counts below come from MotionPrompt's public catalog manifest (`https://dxstudio.dev/prompts/data/manifest.json`, version `20261224a`), checked **2026-12-24 KST**. The catalog is built only from open-license sources listed under [Community MIT-licensed open collections](#community-mit-licensed-open-collections).

---

## Topic collections

One click opens MotionPrompt with the matching filter already applied; the Radar column shows which models are trending today.

| Topic collection | What you'll find | MotionPrompt (one-click filter) | Live trends |
|---|---|---|---|
| **Fashion Close-Up** | Beauty, skincare and editorial face close-ups | [Face close-up · 36](https://dxstudio.dev/prompts/?collection=face-closeup) · [Portrait · 351](https://dxstudio.dev/prompts/?category=portrait) · [Realistic women · 59](https://dxstudio.dev/prompts/?collection=realistic-women) | [Radar →](https://dxstudio.dev/radar/) |
| **Selfie Vlog** | Handheld smartphone selfies, POV vlogs, girlfriend POV | [Smartphone footage · 76](https://dxstudio.dev/prompts/?collection=smartphone) · [Vlog · 421](https://dxstudio.dev/prompts/?category=vlog) · [Girlfriend POV · 31](https://dxstudio.dev/prompts/?collection=girlfriend-pov) | [Radar →](https://dxstudio.dev/radar/) |
| **Cinematic Story** | Film-look scenes, one-takes, trailers | [Cinematic · 6,408](https://dxstudio.dev/prompts/?category=cinematic) · [Film trailers · 264](https://dxstudio.dev/prompts/?category=movie_trailer) · [Single take · 74](https://dxstudio.dev/prompts/?collection=one-take) | [Radar →](https://dxstudio.dev/radar/) |
| **Dance** | Choreography, body motion, beat-synced shots | [Dance · 307](https://dxstudio.dev/prompts/?category=dance) · [Music videos · 180](https://dxstudio.dev/prompts/?category=music) | [Radar →](https://dxstudio.dev/radar/) |
| **Documentary** | Naturalistic, observation-style footage | [Documentary · 79](https://dxstudio.dev/prompts/?category=documentary) · [News · 261](https://dxstudio.dev/prompts/?category=news) | [Radar →](https://dxstudio.dev/radar/) |
| **Transitions** | Match cuts, morphs, VFX transitions | [Transitions · 300](https://dxstudio.dev/prompts/?category=effects) | [Radar →](https://dxstudio.dev/radar/) |
| **Anime** | Anime, 2D cel, 3D animation, stylised motion | [Animation · 4,057](https://dxstudio.dev/prompts/?category=animation) | [Radar →](https://dxstudio.dev/radar/) |
| **Action** | Chases, stunts, physics-driven impacts | [Action · 2,173](https://dxstudio.dev/prompts/?category=action) | [Radar →](https://dxstudio.dev/radar/) |
| **Fantasy** | Creatures, magic, otherworldly worlds | [Fantasy · 2,321](https://dxstudio.dev/prompts/?category=fantasy) | [Radar →](https://dxstudio.dev/radar/) |
| **ASMR** | Macro textures and layered sound | [ASMR · 305](https://dxstudio.dev/prompts/?category=asmr) | [Radar →](https://dxstudio.dev/radar/) |
| **Ads & Products** | Product hero shots, brand spots | [Ads & products · 1,245](https://dxstudio.dev/prompts/?category=ads) | [Radar →](https://dxstudio.dev/radar/) |
| **Animals** | Wildlife, pets, micro-behaviour | [Animals · 639](https://dxstudio.dev/prompts/?category=animals) | [Radar →](https://dxstudio.dev/radar/) |

Tip: the filter lives in the URL (`?category=…`, `?collection=…`, `?model=…`), so you can bookmark or share any of these views. For keyword search, use the search box inside the gallery.

---

## Prompt anatomy cheat sheet

Most strong 2026 prompts are built from the same nine slots. Fill them in order — the first words carry the most weight.

```
[Shot + angle], [camera move]: [subject + details] [action] in [setting], [lighting], [look]. [Timing]. Audio: [SFX / ambience / dialogue / music]. No text, no watermark.
```

| Slot | What to write | Example |
|---|---|---|
| **Shot + angle** | framing and angle | `low-angle wide shot`, `over-the-shoulder medium close-up`, `macro` |
| **Camera move** | one move per shot | `slow dolly-in`, `handheld tracking`, `orbit right`, `static tripod` |
| **Subject** | who / what + 2–3 concrete details | `a ceramicist in a clay-stained apron` |
| **Action** | one clear physical action | `steadies a wobbly clay bowl on the wheel` |
| **Setting** | place, time, weather | `sunlit studio, early morning, dust in the air` |
| **Light** | source + quality | `soft window light from camera left` |
| **Look** | lens, film or render style | `50 mm, shallow depth of field, fine 35 mm grain` |
| **Timing** | duration and pacing | `4 seconds, slow push-in, one continuous take` |
| **Audio** | dialogue, SFX, ambience, music — or `no music` | `Audio: soft wheel hum, wet clay slaps, no music` |
| **Constraints** | what must not appear or must hold | `no on-screen text, no watermark, no morphing` |

**Text-to-video example**

```text
Close-up, 50 mm lens, shallow depth of field: a ceramicist's hands steady a wobbly clay bowl on a spinning wheel in a sunlit studio, fine dust drifting through the light. Slow push-in, 4 seconds, one continuous take. Audio: soft wheel hum, wet clay slaps, no music. No text, no watermark.
```

**Dialogue example** (put spoken lines in quotes, one speaker per line)

```text
Medium two-shot, 40 mm, handheld: two cooks in a narrow midnight kitchen plate noodles side by side. One says "More broth." The other shakes her head and slides the bowl away. Hard cut to a close-up of steam. Audio: bubbling pot, metallic clatter, quiet rain outside. No subtitles, no text.
```

---

## Prompting rules

1. **Subject + action first.** "A lone surfer paddling into a grey dawn swell" beats "a beautiful epic ocean video". Models weight the opening words the most.
2. **One shot per prompt.** A prompt is a shot-list item, not a screenplay. For longer stories, generate 4–8 s shots and stitch — or use models with explicit multi-shot syntax (e.g. Kling 3.0 Omni's storyboard format `shot 1, 3, …; shot 2, 5, …;`, or timed cuts in Muse Video 2).
3. **Direct the camera.** Frame size, angle and one move per shot. "Camera: slow dolly-in from a low angle" is worth ten adjectives.
4. **Write the audio you want.** On native-audio models, quote the dialogue, name each sound effect on its action beat, and say `no music` when you do not want a score.
5. **Set container values in the UI or API, not in prose.** Duration, resolution and aspect ratio are parameters on most 2026 models; the prompt should describe content.
6. **Use references for identity.** To keep a face, product or set consistent, pass reference images or elements (Wan reference-to-video, Kling Elements, Seedance multimodal references, Veo "ingredients") instead of re-describing the subject each time.
7. **State constraints.** `no on-screen text`, `no logo`, `single continuous take`, `no morphing hands` — explicit negatives beat hoping.
8. **Iterate one variable at a time.** Change camera, then light, then action; keep everything else fixed so you learn what actually moved the output. Remix and compare features help here.

---

## Guides

Deep-dive guides written in-house, beyond the cheat sheet:

- **[Camera & Physics Prompting](guides/camera-physics-prompting.md)** — how to turn empty praise words ("cinematic", "premium", "ultra-realistic") into lens, light, physics and speed instructions a video model can actually execute. Includes a substitution table, a 4-step replication checklist (measure hard specs → read coordinates and real flaws → shot-type templates → model pitfalls) and EN / KO / JA / ZH summaries. Inspired by Eric ([@LiEvancool](https://x.com/LiEvancool)).
- **[Cross-Model Prompt Syntax](guides/cross-model-syntax.md)** — how to reshape one idea for eight prompt format families (labeled blocks for Kling, four-block for Wan, prose + audio for Veo, eight-element prose for Seedance, compact prose for HappyHorse, terse prose for Hailuo, instruction for Gemini Omni, edit verbs for Runway). Includes a label vocabulary map, density and audio rules, one scene written in five dialects, a safe transfer workflow and a verified note on the Sora 2 API retirement. Based on the MIT-licensed [manallen/awesome-ai-video-prompts](https://github.com/manallen/awesome-ai-video-prompts), rewritten in our own words with EN / KO / JA / ZH summaries.
- **[Timecode POV Directing](guides/timecode-pov-directing.md)** — a 15-second first-person template: split 0.00–15.00 s into seven timestamped beats, let the camera itself act through breath, hesitation, a stop and a micro-retreat, and lock micro-tells, clean silence, location sound and shadow continuity. Includes a copy-paste blank skeleton, a worked café-order example, a checklist and a Korean summary.

---

## Model comparison matrix

Prompt counts are a snapshot of MotionPrompt's public catalog on **2026-12-24** (manifest `20261224a`). Model names follow the naming used by the source datasets.

| Model | Maker | Prompts | What to know | Official |
|---|---|---:|---|---|
| **Seedance 2.0** | ByteDance | 8,200 | Unified multimodal audio-video model; up to 15 s multi-shot; references text, up to 9 images, 3 videos and 3 audio clips; dual-channel audio | [seed.bytedance.com](https://seed.bytedance.com/en/seedance2_0) |
| **Seedance 2.5** | ByteDance | 860 | 4–30 s, up to 1080p, up to 50 reference assets, localised editing, synced audio — 764 from APIModels + 106 from Ofox | [seed.bytedance.com](https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5) |
| **HappyHorse 1.0** | Alibaba | 1,840 | T2V / I2V / reference-to-video; 3–15 s; 720p and 1080p | [happyhorse.com](https://www.happyhorse.com/) |
| **Seedance 1.0** | ByteDance | 1,543 | First-generation Seedance clips; short cinematic scenes | [Dreamina](https://dreamina.capcut.com/tools/seedance-2-0) |
| **Grok Imagine Video** | xAI | 1,242 | Text and image to video with native audio; 1–15 s; up to 1080p on grok-imagine-video-1.5 | [grok.com/imagine](https://grok.com/imagine) |
| **Veo 3.1** | Google DeepMind | 1,169 | 4 / 6 / 8 s clips; 720p, 1080p, 4K; native audio and dialogue; reference "ingredients" for consistency | [deepmind.google/models/veo](https://deepmind.google/models/veo/) |
| **Kling 3.0 Omni** | Kuaishou | 1,169 | Up to 15 s single generation; native audio; multi-shot storyboard; element and voice references | [Kling 3.0 Omni guide](https://kling.ai/quickstart/klingai-video-3-omni-model-user-guide) |
| **HappyHorse 1.1** | Alibaba | 1,169 | Motion, character-consistency and audio-sync upgrade over 1.0; 3–15 s; 720p / 1080p | [Alibaba Cloud](https://www.alibabacloud.com/blog/happyhorse-gets-stronger-motion-expressiveness-higher-generation-consistency-and-enhanced-visual-quality_603293) |
| **Vidu Q2 Pro** | Shengshu | 654 | Reference-to-video and stylised storytelling line | [vidu.com](https://www.vidu.com/) |
| **Kling 3.0** | Kuaishou | 515 | 15 s, storyboard multi-shot and native audio (standard tier) | [kling.ai](https://kling.ai/) |
| **Vidu Q3 Pro** | Shengshu | 515 | 1–16 s; synced audio; intelligent shot switching; up to 1080p | [Vidu model map](https://platform.vidu.com/docs/model-map) |
| **Hailuo 2.3** | MiniMax | 515 | 6 s / 10 s at 768p, 6 s at 1080p; `[camera]` command syntax; strong micro-expressions | [MiniMax](https://www.minimax.io/news/minimax-hailuo-23) |
| **Hailuo 3** (MiniMax H3) | MiniMax | 180 | Text / image / reference to video with native audio, up to 15 s — Ofox cases | [MiniMax H3 model card](https://huggingface.co/MiniMaxAI/MiniMax-H3) |
| **Ovi 11** | Character.AI (open source) | 235 | Joint video + audio generation; 10 s at 960×960; Apache-2.0 weights | [github.com/Character-AI/Ovi](https://github.com/Character-AI/Ovi) |
| **Wan 2.2 + Foley** | Alibaba | 235 | Wan clips with model-generated foley sound effects | [wan.video](https://wan.video/) |
| **LTX-2.3** | Lightricks | 235 | Open weights; up to 4K; 6–20 s (fast tier); native portrait and audio | [docs.ltx.io](https://docs.ltx.io/models/ltx-2-3/) |
| **MOVA 360p (Emu3.5)** | OpenMOSS / MOSS AI | 235 | Open-source synchronized video + audio model; 360p; 8 s clips | [github.com/OpenMOSS/MOVA](https://github.com/OpenMOSS/MOVA) |
| **LTX-2** | Lightricks | 235 | Previous LTX generation; archive prompts | [ltx.io](https://ltx.io/) |
| **MOVA 360p (NanoBanana 2)** | OpenMOSS / MOSS AI | 235 | Second 360p MOVA variant in the source dataset | [github.com/OpenMOSS/MOVA](https://github.com/OpenMOSS/MOVA) |
| **Veo 3.1 Fast** | Google DeepMind | 234 | Faster, lower-cost Veo 3.1 tier | [Google Flow](https://flow.google.com/) |
| **Veo 3.1 Quality** | Google DeepMind | 234 | Higher-fidelity Veo 3.1 tier | [deepmind.google/models/veo](https://deepmind.google/models/veo/) |
| **Seedance 1.5 Pro** | ByteDance | 232 | 1080p, multi-shot, audio | [Dreamina](https://dreamina.capcut.com/tools/seedance-2-0) |
| **Kling 2.6** | Kuaishou | 227 | Previous Kling generation; upgraded into Kling 3.0 | [kling.ai](https://kling.ai/) |
| **Sora 2** | OpenAI | 219 | Synced dialogue and SFX, strong physics. ⚠️ **Service discontinued** — apps 2026-04-26, API 2026-09-24; prompts remain useful as a reference | [OpenAI Sora 2](https://openai.com/index/sora-2/) |
| **Wan 2.6** | Alibaba | 218 | Multi-shot storytelling, up to 15 s, reference-to-video with voice | [Alibaba Cloud](https://www.alibabacloud.com/en/press-room/alibaba-unveils-wan2-6-series-enabling-everyone) |
| **Wan 3.0** | Alibaba | 139 | 2–30 s, up to 1080p; reference, first/last-frame, edit and extend workflows — Ofox cases | [Wan 3.0 showcase](https://www.aliyun.com/benefit/scene/wan) |
| **Muse Video** | Meta | 207 | Meta Superintelligence Labs video model with native audio; plenty of 9:16 realistic handheld examples | [Meta AI](https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/) · [fal.ai](https://fal.ai/muse-video-2) |
| **Gemini Omni 1.0** | Google | 66 | Gemini Omni Flash: video generation plus conversational video editing; replaced Veo in the Gemini app | [Google Blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni/) |
| **Muse Video 2** | Meta | 48 | Second-generation Muse video model (unveiled 2026-12-17); timed multi-shot cuts and native audio | [research.meta.ai](https://research.meta.ai/blog/muse-video2-and-image2) · [fal.ai](https://fal.ai/muse-video-2) |
| **Muse Image** | Meta | 11 | Still-image sibling of Muse Video (first frames, reference images) | [fal.ai/muse-image](https://fal.ai/muse-image) |

<sub>Total: **22,816** published prompts across **30** models. Counts change as the catalog updates — check the live manifest or the gallery for today's numbers.</sub>

---

## Prompt recipes by category

How the strongest prompts in each MotionPrompt category tend to be written (category sizes from the same 2026-12-24 snapshot).

| Category | Prompts | Recipe |
|---|---:|---|
| **Cinematic** | 6,408 | Open with format and lens (`anamorphic 2.39:1, 24 mm wide`), give the camera one motivated move, name a practical light source, end with `no text, no watermark`. |
| **Animation** | 4,057 | Name the medium (2D cel, 3D render, stop-motion, anime); repeat the exact character description in every shot; ask for exaggerated timing. |
| **Fantasy** | 2,321 | Describe the creature or material's physics (`translucent wings catch rim light`) and give scale with a familiar object. |
| **Action** | 2,173 | One beat per clip: anticipation → impact → follow-through; add debris, dust and a reaction frame for weight. |
| **Ads & products** | 1,245 | Hero shot, controlled 3-point light, macro detail. Keep on-screen text out of the generation (labels blur) and composite it after. |
| **Comedy** | 752 | Deadpan performance plus a reaction close-up; put spoken lines in quotes with a speaker; time the punch beat. |
| **Animals** | 639 | Species + coat + a specific micro-behaviour (`ears flick, paws knead`); telephoto wildlife-documentary look. |
| **Sports** | 616 | Continuous action shot; describe body mechanics and equipment contact; ask for slow motion on the impact. |
| **Cooking** | 408 | Stack textures and sounds (`wet sizzle, crust crack`); use top-down or 45° macro with warm practical light. |
| **ASMR** | 305 | Hyper-close macro, one texture-forward action, and an explicit list of every sound layer. |
| **Horror & thriller** | 308 | Use negative space and flickering practicals; hold the reveal to the last second. |
| **Portrait** | 351 | Face close-up; ask for skin texture and micro-expressions (`no beauty filter, no soft focus`); soft key light. |

---

## Official prompting guides

First-party guides and documentation from the labs. Always re-check the model page for current limits.

**OpenAI — Sora 2** (archived; the Sora app closed 2026-04-26 and the API 2026-09-24)
- [Sora 2 Prompting Guide](https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide) — prompt structure, dialogue blocks, character references
- [Sora 2 announcement](https://openai.com/index/sora-2/)

**Google — Veo 3.1 & Gemini Omni**
- [The ultimate prompting guide for Veo 3.1 (Google Cloud)](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1)
- [Veo model page (Google DeepMind)](https://deepmind.google/models/veo/)
- [Introducing Gemini Omni (Google Blog)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni/)

**Kuaishou — Kling**
- [Kling VIDEO 3.0 Omni model user guide](https://kling.ai/quickstart/klingai-video-3-omni-model-user-guide)

**ByteDance — Seedance**
- [Seedance 2.0 official launch](https://seed.bytedance.com/en/blog/seedance-2-0-official-launch)
- [Seedance 2.0 model page](https://seed.bytedance.com/en/seedance2_0)

**Meta — Muse Video & Muse Image**
- [Introducing Muse Image and Muse Video](https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/)
- [Introducing Muse Video 2 and Muse Image 2](https://research.meta.ai/blog/muse-video2-and-image2)
- [Muse Video 2 on fal.ai](https://fal.ai/muse-video-2)

**Alibaba — Wan & HappyHorse**
- [Alibaba unveils Wan2.6 series](https://www.alibabacloud.com/en/press-room/alibaba-unveils-wan2-6-series-enabling-everyone)
- [HappyHorse 1.1 release notes](https://www.alibabacloud.com/blog/happyhorse-gets-stronger-motion-expressiveness-higher-generation-consistency-and-enhanced-visual-quality_603293)

**MiniMax — Hailuo**
- [MiniMax Hailuo 2.3](https://www.minimax.io/news/minimax-hailuo-23)

**Shengshu — Vidu**
- [Vidu model map and API reference](https://platform.vidu.com/docs/model-map)

**Lightricks — LTX**
- [LTX-2.3 documentation](https://docs.ltx.io/models/ltx-2-3/)

**xAI — Grok Imagine**
- [Grok video API overview](https://docs.grok.com/developers/model-capabilities/video/overview)

**Open source models**
- [OpenMOSS / MOVA](https://github.com/OpenMOSS/MOVA) — synchronized video + audio, Apache-2.0
- [Character.AI / Ovi](https://github.com/Character-AI/Ovi) — twin-backbone audio-video model, Apache-2.0

---

## Community MIT-licensed open collections

> **Featured MIT collection — [museaigen/awesome-muse-prompts](https://github.com/museaigen/awesome-muse-prompts)** · ⭐ 1,717 · **MIT License**
> Curated Muse Image & Muse Video prompts with visual previews, sources, a structured JSON dataset and one-click online generation. Maintained by Muse AI Generator. We credit it as an official source and absorb its 5 net-new prompts with attribution in [muse/](muse/) (MIT).

Other open collections this list points to. A license covers the **curation / dataset metadata**; each prompt and video remains with its original creator — read the source's terms before commercial use.

| Collection | License | Credit | Link |
|---|---|---|---|
| **awesome-muse-prompts** · <sub>5 net-new prompts absorbed in [muse/](muse/) (MIT, attributed)</sub> | MIT | Muse AI Generator | [github.com/museaigen/awesome-muse-prompts](https://github.com/museaigen/awesome-muse-prompts) |
| **awesome-seedance-2-prompts** | CC BY 4.0 | YouMind OpenLab | [github.com/YouMind-OpenLab/awesome-seedance-2-prompts](https://github.com/YouMind-OpenLab/awesome-seedance-2-prompts) |
| **awesome-grok-imagine-prompts** | CC BY 4.0 | YouMind OpenLab | [github.com/YouMind-OpenLab/awesome-grok-imagine-prompts](https://github.com/YouMind-OpenLab/awesome-grok-imagine-prompts) |
| **awesome-muse-video-2-videos** | MIT (curation; media rights reserved) | mofa-si | [github.com/mofa-si/awesome-muse-video-2-videos](https://github.com/mofa-si/awesome-muse-video-2-videos) |
| **APIModels Muse Prompts** · <sub>89 net-new prompts absorbed in [muse/](muse/) (CC BY 4.0, attributed)</sub> | CC BY 4.0 (curated data) | apimodels.app | [github.com/apimodels/muse-video-prompts](https://github.com/apimodels/muse-video-prompts) |
| **Microsoft AVGen-Bench** | MIT | Microsoft AVGen-Bench contributors | [huggingface.co/datasets/microsoft/AVGen-Bench](https://huggingface.co/datasets/microsoft/AVGen-Bench) |
| **Goku OpenLab Seedance 2 prompts** | CC BY 4.0 | Goku OpenLab | [huggingface.co/datasets/GokuScraper/seedance-2-prompts-datasets](https://huggingface.co/datasets/GokuScraper/seedance-2-prompts-datasets) |
| **FilmBench** | Apache-2.0 | FilmBench contributors | [huggingface.co/datasets/skylenage/FilmBench](https://huggingface.co/datasets/skylenage/FilmBench) |
| **awesome-seedance2.5-prompts** (apimodels) · <sub>764 Seedance 2.5 prompts ingested into MotionPrompt — credited to 189 X/Civitai creators with original post links; 6 reconstructed and dead/duplicate items excluded</sub> | CC BY 4.0 (data; prompts quoted with credit) · MIT (code) | APIModels (apimodels.app) | [github.com/apimodels/awesome-seedance2.5-prompts](https://github.com/apimodels/awesome-seedance2.5-prompts) |
| **awesome-ai-video-prompts** (ofoxai) · <sub>425 cases ingested across Seedance 2.5, Hailuo 3 and Wan 3.0 — clips and preview frames served by ofox.ai</sub> | CC0 1.0 (curation; prompt & media rights stay with creators) | Ofox (ofox.ai) | [github.com/ofoxai/awesome-ai-video-prompts](https://github.com/ofoxai/awesome-ai-video-prompts) |
| **lemgen-trending-prompts** · <sub>355 Seedance 2.0 video prompts ingested (1,736 video entries checked: 1,353 already in MotionPrompt, 28 excluded)</sub> | MIT (dataset; media rights reserved) | LemGen · C Dance AI | [github.com/aithink001/lemgen-trending-prompts](https://github.com/aithink001/lemgen-trending-prompts) |
| **awesome-happy-horse-1-prompts** · <sub>Linked only — the repo README lists 905 prompts but the snapshot holds 138, all credited to "Atlas Cloud Prompt Library" with no creator link or video output; not ingested into MotionPrompt</sub> | MIT | Toolcentral-ai / Image Prompt Gallery | [github.com/Toolcentral-ai/awesome-happy-horse-1-prompts](https://github.com/Toolcentral-ai/awesome-happy-horse-1-prompts) |
| **awesome-ai-video-benchmarks** · <sub>Linked only — 50 standardized benchmark prompts (30 video, 20 image) for Seedance 2.5 / Kling 4.0 / Veo 3.1 / Runway Gen-4.5; prompt-only with no generated clips, so not in the video gallery</sub> | MIT | Wery AI | [github.com/WeryAI-Developer/awesome-ai-video-benchmarks](https://github.com/WeryAI-Developer/awesome-ai-video-benchmarks) |
| **awesome-muse-video-2-prompts** · ⭐ 47<br><sub>1,530 Muse Video 2 cases from 7 MIT upstream repos (695 with full prompts), JSON + Markdown, synced daily</sub> | MIT (curation; prompts and videos stay with their creators) | xianyu110 | [github.com/xianyu110/awesome-muse-video-2-prompts](https://github.com/xianyu110/awesome-muse-video-2-prompts) |
| **visual-skills** · ⭐ 995<br><sub>Two Claude Skills for AI film direction: video and image prompt syntax for Seedance 2.5, Kling 3.0, Veo 3.1, Nano Banana 3 and GPT Image 2.6</sub> | CC BY 4.0 (attribution required) | Serge Shima | [github.com/smixs/visual-skills](https://github.com/smixs/visual-skills) |
| **china** · ⭐ 663<br><sub>24-second open-source short film made with a coding agent — code, prompts and work log</sub> | MIT | zahT3 | [github.com/zahT3/china](https://github.com/zahT3/china) |
| **awesome-nano-banana-pro-prompts** · ⭐ 14k+<br><sub>Image prompt collection for Nano Banana Pro, with X creator attribution on each prompt</sub> | CC BY 4.0 | YouMind OpenLab | [github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts) |
| **awesome-ai-video-prompts** (manallen) · ⭐ 2<br><sub>90 curated prompts comparing 10 scenes across 9 models, plus 2,509 attributed prompts imported from 10 MIT collections, with a zero-dependency prompt translator and linter</sub> | MIT | FreeCreate (manallen) | [github.com/manallen/awesome-ai-video-prompts](https://github.com/manallen/awesome-ai-video-prompts) |
| **awesome-seedance-prompts** (opensource-works) · ⭐ 1<br><sub>Every Seedance clip people post on X, indexed with its original prompt, creator credit and source link — we link out only and do not copy its entries</sub> | MIT (code and curation only; indexed X posts, prompts and videos stay with their creators) | opensource-works | [github.com/opensource-works/awesome-seedance-prompts](https://github.com/opensource-works/awesome-seedance-prompts) |
| **ai-filmmaking-camera-control-seedance-2-5** · ⭐ 840<br><sub>137 cinematic camera moves and templates for Seedance 2.5, directed by a 3D camera written in three.js — each with a template, a striped-pill reference video (`pill.mp4`), prompts and results, plus Tein MCP and API setup</sub> | MIT | Sirio Berati (TEIN AI) | [github.com/sirioberati/ai-filmmaking-camera-control-seedance-2-5](https://github.com/sirioberati/ai-filmmaking-camera-control-seedance-2-5) |

MotionPrompt's 22,816-entry catalog is assembled exclusively from these 13 open-license sources, with attribution and license files kept alongside the data.

---

## Muse prompt datasets absorbed

94 SFW Muse prompts from two license-verified open collections are kept in [muse/](muse/) as ready-to-use JSON — the ones **not yet in the MotionPrompt catalog snapshot `20261224a`**. Every entry carries its creator, original post link, source repository and license.

| Dataset | License | Prompts | File |
|---|---|---:|---|
| APIModels Muse Video Prompts — net-new subset | CC BY 4.0 | 89 | [muse/apimodels-muse-video-prompts.json](muse/apimodels-muse-video-prompts.json) |
| awesome-muse-prompts — net-new subset | MIT | 5 | [muse/awesome-muse-prompts.json](muse/awesome-muse-prompts.json) |

Selection: 337 source prompts (205 + 132) → −16 NSFW / swimsuit / revealing entries → −17 duplicates between the two repositories → −210 already in the MotionPrompt catalog → **94 net-new**. Prompt text is reproduced verbatim; only the subset and metadata changed. Filter and dedupe ledger: [muse/manifest.json](muse/manifest.json) · folder guide: [muse/README.md](muse/README.md) · attribution and full license texts: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

---

## Absorbed video styles & animation skills

Two license-verified collections are kept verbatim as **text only** (no code, renders or media) for coding agents that build video in code — all MIT or Apache-2.0, with every license file beside its folder:

| Collection | License | Entries | Folder |
|---|---|---:|---|
| **Video styles** — explainer-video 133 · cinecode 58 · cpp-3d-styles 630 · HyperFrames frame presets 13 | MIT · Apache-2.0 | 834 | [video-styles/](video-styles/) |
| **Animation & video agent skills** — claude-animation-skills 16 · shorts-studio-skills 4 · papercraft · line-art-animation · rea-video · HyperFrames 14 | MIT · Apache-2.0 | 37 | [animation-skills/](animation-skills/) |

Live, searchable catalog: [Video Styles →](https://dxstudio.dev/styles/video-styles/) · [Video Skills →](https://dxstudio.dev/agents/video-skills/). Attribution, upstream commits and scope notes: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) §4–12.

---

## Absorbed game-development agents, skills and guides

Three license-verified game-development collections are kept verbatim as **Markdown only** (no hooks, scripts, templates, engines, assets or media) — MIT or Apache-2.0, with every license file beside its folder:

| Collection | License | Entries | Folder |
|---|---|---:|---|
| **Claude-Code-Game-Studios** — 49 agents (leadership 3 · department leads 8 · specialists 23 · engine specialists 15) + 78 slash-command skills (209 Markdown files) | MIT | 127 | [game-dev-skills/claude-code-game-studios/](game-dev-skills/claude-code-game-studios/) |
| **godogen** — engine-guide (7 engine docs) + asset-gen (api + motion) | MIT | 2 | [game-dev-skills/godogen/](game-dev-skills/godogen/) |
| **OpenGame** — GDD core, asset protocol, debug protocol + 5 genre design guides | Apache-2.0 | 8 | [game-dev-skills/opengame/](game-dev-skills/opengame/) |

Live, searchable catalog (one-line use + copy-ready example command per card): [Game Dev Skills →](https://dxstudio.dev/agents/game-dev-skills/). Attribution, upstream commits and scope notes: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) §13–15 · [game-dev-skills/README.md](game-dev-skills/README.md).

---

## Related open resources

Free resources from the AI filmmaking community, credited to their authors. We link out only — their contents are not copied or redistributed here, and each author's own terms apply.

| Resource | Credit | Link |
|---|---|---|
| **Debayo AI Film Skills** — 28 free AI filmmaking skills for Claude & ChatGPT: prompting, voiceover and direction (8 original + 20 curated from AI directors) | Debayo ([@debayo_xx](https://x.com/debayo_xx)) · [original post](https://x.com/debayo_xx/status/2135299326226124868) | [claude.ai/artifact/9bCCBMHrpoZHvwuzfrmPB7](https://claude.ai/artifact/9bCCBMHrpoZHvwuzfrmPB7) |
| **Awesome UI Motion** — 100 zero-dependency CSS/HTML UI motion presets with exact timing tokens and copy-ready AI porting prompts ([live preview](https://dxstudio.dev/motion/)) | DX STUDIO | [github.com/dxstudiobiz-oss/awesome-ui-motion](https://github.com/dxstudiobiz-oss/awesome-ui-motion) |

---

## MCP server

[`mcp/server.mjs`](mcp/server.mjs) is a zero-dependency, read-only **MCP server** (Node 18+) that gives Claude Code, Cursor, Codex and other MCP clients access to MotionPrompt's public catalog.

| Tool | What it does |
|---|---|
| `search_prompts` | Filter 22,816 prompts by model, category, aspect ratio, duration and keyword |
| `get_prompt` | Return the original prompt text and source link for one entry |
| `list_models` | Model names with prompt counts |
| `catalog_stats` | Catalog totals and snapshot version |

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

See [mcp/README.md](mcp/README.md) for the tools' parameters and the public JSON endpoints it reads.

### Try it on Glama

The MCP server is listed on Glama: **[motionprompt-mcp → glama.ai/mcp/servers/dxstudiobiz-oss/awesome-ai-video-prompts](https://glama.ai/mcp/servers/dxstudiobiz-oss/awesome-ai-video-prompts)**

On the listing you can:

- browse the server's tools and check its quality score
- test the server online with [Glama MCP Inspector](https://glama.ai/mcp/inspector) — no install needed

Also listed on Serverdex: **[motionprompt-mcp → serverdex.io/server/io-github-dxstudiobiz-oss-motionprompt-mcp](https://serverdex.io/server/io-github-dxstudiobiz-oss-motionprompt-mcp?utm_source=readme)** — ranked **#6 of 4,109 in AI & Agents** and **active in the Official MCP Registry** (`io.github.dxstudiobiz-oss/motionprompt-mcp`, v1.1.0).

A `Dockerfile` is included at the repository root for container builds (`docker build -t motionprompt-mcp .`).

---

## Contributing

Pull requests and suggestions are welcome — open a **[Submit a prompt](https://github.com/dxstudiobiz-oss/awesome-ai-video-prompts/issues/new?template=submit-prompt.yml)** issue or read [CONTRIBUTING.md](CONTRIBUTING.md) first. In short: share only prompts you wrote or that come from an MIT / CC / public-domain source with attribution, never paste third-party text or images you do not have rights to, and keep links official (no referral spam).

---

## License and copyright

- The original text, tables and code in this repository are released under the **MIT License** — see [LICENSE](LICENSE).
- This repository does **not** host or reprint third-party prompts or images, with one exception: the CC BY 4.0 and MIT Muse prompt subsets under [muse/](muse/), reprinted verbatim with creator credit and license — see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). All other links point to official documentation and open-license sources; prompt and media rights stay with their original creators.
- Model names, logos and trademarks belong to their respective owners. This list is independent and not affiliated with OpenAI, Google, Kuaishou, ByteDance, Meta, MiniMax, Alibaba, Vidu, Lightricks, Character.AI, xAI or MOSS.

---

<div align="center">

Made by [DX STUDIO](https://dxstudio.dev/) · [Sponsor](https://dxstudio.dev/sponsor/?lang=en) · [日本語](README.ja.md) · [한국어](README.ko.md)

</div>
