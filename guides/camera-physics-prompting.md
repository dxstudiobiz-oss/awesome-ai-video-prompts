# Camera & Physics Prompting

**How to turn empty praise words ("cinematic", "premium", "ultra-realistic") into direction a video model can actually execute — plus a 4-step checklist for replicating a reference clip.**

> **Inspired by Eric ([@LiEvancool](https://x.com/LiEvancool))**, whose December 2026 teardown of one-to-one viral video replication on X ([/LiEvancool/status/2129942885785325971](https://x.com/LiEvancool/status/2129942885785325971)) laid out many of these ideas.
> This page is an **independent rewrite and summary in our own words** — it does not reprint or translate the original article, and every example prompt below is generic and written for this guide. All credit for the original method stays with the author.

---

## Contents

1. [Why "reverse-prompt this video" rarely works](#1-why-reverse-prompt-this-video-rarely-works)
2. [The substitution table: vague praise → executable spec](#2-the-substitution-table-vague-praise--executable-spec)
3. [Step 1 — Measure the hard specs with tools](#3-step-1--measure-the-hard-specs-with-tools)
4. [Step 2 — Read coordinates and real-world flaws](#4-step-2--read-coordinates-and-real-world-flaws)
5. [Step 3 — Pick a template by shot type](#5-step-3--pick-a-template-by-shot-type)
6. [Step 4 — Dodge the common pitfalls](#6-step-4--dodge-the-common-pitfalls)
7. [One-page checklist](#7-one-page-checklist)
8. [Summaries — 한국어 · 日本語 · 中文](#8-summaries)
9. [Sources and attribution](#9-sources-and-attribution)
10. [Related guides](#related-guides)

---

## 1. Why "reverse-prompt this video" rarely works

Paste a reference clip into a multimodal chat and ask for a prompt, and the model does what language models do best: **it summarizes**. You get a pleasant one-liner such as "a gorgeous young woman smiling and making a heart at a dark restaurant table, cinematic premium look, full of atmosphere".

A person reads that and nods. A video model reads it and has nothing to render:

- **Empty praise is not a constraint.** Words like "premium", "gorgeous", "smooth" or "cinematic" leave every decision to the sampler. Each seed fills the gap differently — the face wanders, the shot size jumps, the model quietly adds slow motion.
- **It erases the numbers.** Exact seconds, cut points, subject position in frame, beat peaks and camera motion are the things that actually make a replica look like the source. A summary throws all of them away.
- **It loses the imperfections.** Real footage has grain, slight motion blur, uneven blinks and a shadow direction. Those "flaws" are what readers use to tell real footage from generated footage.

The fix has two halves: **translate adjectives into camera / light / physics / speed instructions**, and **measure the reference with tools instead of guessing by eye**.

---

## 2. The substitution table: vague praise → executable spec

Every abstract compliment maps to something a camera or a physics engine can execute. Left column is what a chat model tends to write; right column is what you write instead.

| Vague praise (what the chat model says) | Executable spec (what the video model can render) |
|---|---|
| **Cinematic / premium / film quality** | `35 mm lens, shallow depth of field falling off behind the subject; single soft window key light from camera left; neutral, slightly cool white balance; shadow detail preserved with light high-ISO grain` |
| **Full of atmosphere / beautiful mood** | `3200 K warm practical lamp in the background + cool blue dusk window light on the subject; a light evening breeze lifts two strands of hair at the cheek; soft bokeh highlights behind` |
| **Gorgeous / perfect features / refined face** | `soft oval face, horizontally wide almond eyes with natural lower-lid fullness, taper double eyelid, straight narrow nasal bridge, thin coral lip` — describe the geometry you want, not a compliment |
| **Smooth motion / strong energy** | `1x real-time speed, no slow motion; weight lands on each step; crisp hold on the beat into a 180-degree turn with a hair whip; slight motion blur on fast arms` |
| **Ultra-realistic 8K / looks real** | `front phone camera look, mild 720p compression, pores visible at the nose wings, natural skin texture, no HDR over-sharpening, handheld breathing drift` |
| **Soft / gentle / dreamy** | `soft key light at 45° from camera left, 1:4 contrast ratio, slow 6-second dolly-in, 2% handheld sway, gentle blink, slow breath` |
| **High quality / sharp / 4K** | `1080p, 24 fps, clean edges, no sharpening halo, fine 35 mm grain` — say the delivery spec you will actually keep, and leave the rest to post |
| **Epic / grand scale** | `24 mm wide lens, low camera position, horizon in the lower third, foreground silhouette framing the subject, slow orbit right` |

**How to use it**

1. Write the draft prompt as you normally would.
2. Underline every adjective that describes *vibe* rather than *physics*.
3. Replace each one with a lens, a light source and temperature, a movement with a speed, or a texture with a concrete signature.
4. Read it back: if you could draw what the sentence says, a video model can probably render it.

> **Note on the "8K → 720p" row.** That substitution is for a phone-camera aesthetic, not a universal rule. The point is to *match the spec to the look you want*. If you want glossy commercial footage, say so with a format, lens and lighting setup — never with the word "premium".

---

## 3. Step 1 — Measure the hard specs with tools

Guessing duration by eye or beats by ear is how replicas fall apart. A six-second outfit-change clip may look like "a change every two or three seconds"; get the cut wrong by half a second and every beat, pose and transition is off.

Before writing a single word of prompt, collect **four hard facts**:

1. **Real frame size and exact duration** (width × height, fps, seconds to two decimals).
2. **Single take or cuts** — and if cuts, the timestamp of each one.
3. **A timestamped contact sheet** so you can talk about "at 0.0 s" and "at 3.50 s".
4. **A separated audio track with beat / energy peaks.**

### Getting the source

- On public platforms, a CLI downloader such as [yt-dlp](https://github.com/yt-dlp/yt-dlp) can fetch the highest-quality MP4 directly.
- On platforms whose web player checks fresh cookies or blocks direct grabs, just save the MP4 from the mobile or desktop app, then analyze it locally. Do not burn time fighting the download.

### Four commands that produce the evidence

Everything below uses free [FFmpeg](https://ffmpeg.org/ffmpeg.html) (`brew install ffmpeg` on macOS, `apt install ffmpeg` on Linux).

```bash
# 1) Container facts: width, height, fps, duration
ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,r_frame_rate,nb_frames:format=duration \
  -of default=noprint_wrappers=1 input.mp4

# 2) Timestamped contact sheet — 2 thumbnails per second, 8 columns
ffmpeg -i input.mp4 -vf "fps=2,scale=270:-1,drawtext=text='%{pts\\:hms}':x=6:y=6:fontsize=16:fontcolor=white:box=1:boxcolor=black@0.5,tile=8x4" \
  -frames:v 1 contact.png

# 3) Split audio for beat / energy analysis
ffmpeg -i input.mp4 -vn -ac 1 -ar 16000 audio.wav

# 4) Optional: scene-cut timestamps
ffmpeg -i input.mp4 -vf "select='gt(scene,0.3)',showinfo" -f null - 2>&1 | grep -o "pts_time:[0-9.]*"
```

### Reading the numbers

- **Frame size and fps can differ from what the model outputs natively.** Write the prompt against the *source's true seconds*, but plan delivery at the model's native resolution and frame rate (see [Step 4](#6-step-4--dodge-the-common-pitfalls)).
- **Beat peaks are the timing skeleton.** Plot the audio energy envelope (or run an onset detector): a 120 BPM electronic track has one beat every 0.50 s. If strong onsets land at 2.00 s and 4.00 s, those two moments are your outfit changes, your turns, your cut points. Put those timestamps in the prompt.
- **Cut detection saves you from re-timing.** Feed the scene-change timestamps straight into your segmentation plan.

---

## 4. Step 2 — Read coordinates and real-world flaws

With the contact sheet and the audio track in hand, resist the urge to start writing motion. Look at three things first — this is where the fidelity gap between "kind of similar" and "the same video" comes from.

### 4.1 Lock the framing with a 10% grid

Replicas often start with a matching first frame, then by second three the camera has pushed in or drifted back on its own. The cause is simple: the prompt said "medium close-up" without saying **how much of the frame the subject fills**, or **whether the camera moves or the person does**.

Overlay a 10% coordinate grid on the keyframes and write the readouts into the prompt:

- **Head top** and **eye line** as a percentage of frame height, at t = 0 and at t = the turning point.
- Whether those numbers change because of **subject movement** (leaning in, sitting back) or **camera movement** (push-in, tilt).
- If the camera never moves, say so: `locked-off tripod, no digital zoom, no push-in`.

Example readout: at 0.0 s the subject leans toward the phone, head top at 2% of frame height and eye line at 26–31%; at 3.50 s she sits back and folds her arms, head top at 20%, exposing the wooden ceiling and string lights on the right. The tripod never moved — the whole framing change is her own lean and lean-back. That paragraph, plus `locked-off tripod, no digital zoom`, pins the shot.

Two extra pins that save identity:

- **An always-visible anchor object.** A thin bag strap that stays outside the sweater, a watch, a ring — name it once and repeat it in every segment. Models drift far less when something must stay put.
- **Viewer's perspective.** Open with `all left and right are from the viewer's perspective` — it stops the model from swapping left and right hands.

### 4.2 Reverse-engineer the real imaging flaws

A viewer can tell real footage from generated footage in half a second, and the tell is usually the *rough edges* of a real camera. Look for four things on the contact sheet:

- High-ISO grain in the shadows.
- Slight motion blur on fast hand or hair movement.
- Uneven blink intervals (not metronomic).
- Which side of the nose wing and jaw the light casts shadow on.

Then write **human motion in the order a real body moves**:

> `eyes move first → eyelids follow half a beat later → head turns → shoulders and neck rise slightly → hair and hem lag and settle last`

Written in that order, the puppet feel drops sharply.

### 4.3 Clean the first frame before image-to-video

In image-to-video, the most common failure is not the prompt — it is the **frame you casually screenshotted at 0.0 s**.

- **Original overlays get baked in.** If the first frame has a sticker, a corner watermark, a platform logo or a mosaic block, the model will paint that sticker into the whole clip. Fix: write a clean still description and regenerate a clean first frame in an image model (or pick a frame without overlays) before going to video.
- **Do not take the midpoint frame blindly.** Splitting a 10.87 s clip in half can land exactly on a blink — a half-closed eye becomes the seed for the whole segment. Shift the split by a few hundredths of a second (e.g. 5.50 s → 5.43 s) and check that eyes are open. Even an automated script should be eyeballed: no black frame, no blink, no motion blur before upload.

---

## 5. Step 3 — Pick a template by shot type

After tearing down a set of reference clips, one counter-intuitive lesson stands out: **longer prompts are not automatically more accurate.**

- A dense, 2,000-character paragraph about lower-lid shadows, nose-wing fuzz and a quiet breath can push a tight single-take close-up very close to real footage.
- Paste that same paragraph onto a full-body dance or an outfit-change clip and the model's attention is consumed by facial micro-texture: the body motion shrinks, stiffens and misses the beat.

So choose a tier before you write.

### Tier A — Micro-physiology (close-up and selfie)

**Use for:** single continuous take under ~10 s, close or extreme close-up, micro-expressions, front-phone selfie.
**Budget:** roughly **200–450 English words** (≈ 1,200–3,500 characters in CJK text).

```text
[Shot size + angle], [lens], locked-off tripod, no digital zoom, all left and right from the viewer's perspective:
[subject — 3–4 concrete facial/clothing details], [anchor object].
The subject [one slow micro-action: leans in toward the lens / glances up / breathes in].
[Light: source, colour temperature, direction]. [Real-camera texture: fine grain, mild 720p compression,
natural skin texture, no HDR over-sharpening], handheld breathing drift.
Timing: [x.x] seconds, one continuous take.
Audio: [soft breath, room tone, faint cloth rustle], no music.
```

### Tier B — Strong-verb (full-body dance, hard cuts, outfit changes, clips over 10 s)

**Use for:** full-body choreography, multi-shot edits, outfit-change clips, and anything longer than 10 s that has to be cut into segments.
**Budget:** roughly **80–200 English words** (≈ 500–1,200 characters) **per segment**, with the weight on body verbs and cut rhythm.

```text
[Shot size + angle], [camera: locked-off tripod / whip-pan / hard cut], [subject + outfit], [anchor].
Beats: 0.0 s [opening pose], 0.5 s [step + weight shift], 1.0 s [180-degree turn, hair whip],
1.5 s [settle, crisp hold]. 1x real-time speed, no slow motion; slight motion blur on fast limbs.
[Setting + light: e.g. warm practical lamp + cool dusk window].
Audio: 120 BPM 8-bit electronic beat, one beat every 0.50 s, no dialogue.
```

### Tier C — Clean first frame for image-to-video

When the first frame is covered by overlays or you do not want the original face: turn "subject + scene + opening composition" into an 80–120-word English photographic description, render a clean still in Muse Image / Nano Banana Pro or another image model, and feed that still back into Tier A or B as the first frame.

### Splitting clips over 10 seconds

- Cut on the source's own cut points first.
- For a single continuous take, split at even intervals, **carry the last frame of segment N over as the first frame of segment N+1**, and **reuse the subject/scene paragraph verbatim** — do not reword it between segments.

---

## 6. Step 4 — Dodge the common pitfalls

The prompt is only half the job. The other half is the model's engineering limits. These pitfalls were surfaced by real replication runs on the **Meta Muse Video** family (Muse Video / Muse Video 2); several apply to other 2026 video models too — check your model's limits.

| # | Pitfall | What goes wrong | Fix |
|---|---|---|---|
| 1 | **Non-ASCII file names** | A first-frame file name with CJK characters can trigger an HTTP 400 from the upload API before the job is even queued | ASCII letters, digits and underscores only (`v01_first_frame.png`); upload **image first, text second** |
| 2 | **Hard ~10 s cap per generation** | Forcing an 11–15 s reference into one prompt makes the model fast-forward, swallow the middle of a dance, or break the motion | Split anything over 10 s into segments of ≤ 10 s, preferably on the source's cut points; for one-take clips chain the previous final frame as the next first frame and keep the subject text unchanged |
| 3 | **Native audio, but not your song** | Omit the audio layer and the model invents mismatched music or odd sounds; typing a song title does not reproduce the track | Always write the audio layer explicitly (even for a quiet shot: room tone, breath, `no music`). For copyrighted tracks, hold the timing with a same-BPM instrumental beat; lay the original track in your editor afterwards |
| 4 | **Native output ceiling of 720p / 24 fps** | Asking a 4K/60 source to come out 4K/60 spends prompt weight on a spec the model cannot deliver | Write rhythm against the true seconds, judge the output at native 720p/24fps, upscale in post if you need more detail |
| 5 | **Fast spins + small props, and big mirrors** | Small handbags teleport or deform mid-spin; a large mirror on the wall spawns a second out-of-sync body | Drop small handheld props from high-energy choreography, avoid large mirror walls, write a same-colour under-layer into the outfit for spinning skirts, and simplify fine finger interactions into broad limb moves |
| 6 | **Long Mandarin / Cantonese dialogue** | Lip-sync is weak on long lines — odd vowels or drifting mouths | Perform with a closed mouth or minimal mouth movement, then dub with a lip-sync tool in post |
| 7 | **Long multi-person choreography (20 s+)** | Drift in faces, costumes and background perspective accumulates across 3+ chained segments | Cut into 6–10 s highlight shots, or hide the seams behind hard-cut rhythm |
| 8 | **Commercial 4K 60 fps master** | Native output does not reach it, and post interpolation cannot invent optical detail | Use it for concept testing, channel seeding and animatics; shoot live or pick a higher-end model for final delivery |

**Also worth knowing (model-agnostic)**

- A failed first pass that got the big picture right should not be thrown away. Feed the reference contact sheet and the failed output back to an agent and ask it to **fix one dimension only** (framing, timing, light, or texture) — not to rewrite the whole prompt.
- Keep a fixed seed / reference set per shot so "one variable at a time" testing stays meaningful.

---

## 7. One-page checklist

- [ ] **Hard specs measured** — width × height, fps, exact seconds, cut timestamps, audio peaks
- [ ] **Contact sheet** built with timestamps, plus a 10% grid over the keyframes
- [ ] **Coordinates written** — head-top %, eye-line % at start and turning point; camera locked or moving
- [ ] **Viewer's perspective** stated (`all left and right from the viewer's perspective`)
- [ ] **Anchor object** named (strap, watch, ring, hair strand)
- [ ] **Real flaws kept** — grain, motion blur, uneven blink, shadow side; human motion order written
- [ ] **First frame clean** — no sticker/watermark/mosaic; eyes open; no blur
- [ ] **Tier chosen** — A (close-up, dense) or B (motion, verb-heavy)
- [ ] **Segments planned** — ≤ 10 s each, cut on cuts, chained frames, subject text verbatim
- [ ] **Audio layer written** — or `no music` / room tone stated
- [ ] **Pitfall scan** — ASCII file names, no mirror walls or small handbags, native output ceiling accepted

---

## 8. Summaries

### 한국어 요약

- **추상어를 실행 가능한 언어로 바꾼다.** "고급짐·분위기·예쁨·부드러움·초고화질" 같은 빈 수식어는 렌즈·조명(색온도·방향)·물리·속도 지시로 치환한다. 예: `35mm shallow DOF`, `3200K warm practical + blue dusk window light`, `1x real-time speed, no slow motion`, `handheld breathing drift`, `natural skin texture, no HDR over-sharpening`.
- **4단계 체크리스트.** ① 도구로 하드 스펙 측정(해상도·fps·정확한 초·컷 타임스탬프·오디오 피크) → ② 10% 그리드로 좌표(정수리·눈높이 %)와 진짜 촬영 결함 읽기 → ③ 샷 타입별 템플릿(근접·셀피 = 마이크로-피지올로지 / 전신·다수 샷 = 강한 동사) → ④ 모델별 함정 회피.
- **Muse Video 계열 함정.** 비ASCII 파일명(업로드 전 영어·숫자·밑줄로, 이미지 먼저 → 텍스트 나중), 단일 생성 10초 상한(컷 포인트에서 분할·프레임 연결·주체 문단 그대로), 사운드 층은 항상 명시, 네이티브 출력 720p/24fps 전제, 격한 회전 시 작은 소품·큰 벽면 거울 금지, 긴 중국어 대사 립싱크는 약함.
- **출처.** Inspired by Eric ([@LiEvancool](https://x.com/LiEvancool)) — 원문을 전재·번역하지 않고 아이디어를 바탕으로 자체 재작성한 가이드입니다.

### 日本語要約

- **抽象語を、レンズ・照明・物理・速度の指示に置き換える。** 「高級感」「雰囲気」「美しさ」「柔らかさ」「超高画質」のような空の修飾語は、`35mm の浅い被写界深度`、`3200K の暖色実用灯＋夕暮れの青い窓光`、`1倍速・スローモーションなし`、`手持ちの呼吸程度の揺れ`、`肌の質感そのまま・HDR の過剰シャープなし` のように書き換えます。
- **4ステップのチェックリスト。** ① ツールでハードスペック実測（解像度・fps・正確な秒数・カット位置・音声のピーク）→ ② 10% グリッドで座標（頭頂・目線の高さ %）と本物の撮影瑕疵を読む → ③ ショット別テンプレート（近接・自撮り＝微細描写型／全身・マルチショット＝動詞強め型）→ ④ モデル別の落とし穴を回避。
- **Muse Video 系の落とし穴。** 非 ASCII ファイル名（英数字とアンダースコア、画像→テキストの順）、1回あたり最大 10 秒（カット点で分割、末フレームを次へ接続、主体の記述はそのまま）、音声レイヤーは必ず明記、ネイティブ出力は 720p / 24fps 前提、激しい回転での小型小物・大きな鏡は避ける、長い中国語セリフのリップシンクは弱い。
- **クレジット.** Inspired by Eric（[@LiEvancool](https://x.com/LiEvancool)）— 原文の転載・翻訳ではなく、要点を独自に書き直したガイドです。

### 中文摘要

- **把空泛形容词换成相机、布光、物理与速度语言。** 例如"高级感"→`35mm 浅景深、单侧柔窗光、中性略冷白平衡、保留暗部细节与轻微高感颗粒`；"氛围感"→`3200K 暖黄实景灯 + 窗外蓝灰暮光`；"流畅/张力"→`1 倍速实时、无慢动作、落步重心与干脆顿点`；"超写实"→`前置手机直出感、720p 轻微压缩、自然皮肤质感、禁 HDR 过锐化`。
- **四步清单。** ① 用工具量硬指标（分辨率、帧率、精确秒数、镜头切换时间戳、音频节拍峰值）→ ② 叠 10% 网格读坐标（头顶、眼线占画高百分比）与真实拍摄瑕疵 → ③ 按景别选模板（近景/自拍 = 微生理细描档；全身舞/多镜/变装 = 强动词档）→ ④ 避开各模型实测坑。
- **Muse Video 系常见坑。** 文件名避免中文（英文数字下划线，先图后文）；单条上限 10 秒（按切点分段，末帧接下一段，主体段落原样复用）；声音层必须写明；原生输出上限 720p / 24fps；剧烈转身时去掉小型手持物、避开大面积镜面；普通话长台词口型偏弱。
- **致谢。** Inspired by Eric（[@LiEvancool](https://x.com/LiEvancool)）— 本文为独立改写与摘要，不转载原文。

---

## 9. Sources and attribution

- **Original inspiration** — Eric ([@LiEvancool](https://x.com/LiEvancool)) on X: <https://x.com/LiEvancool/status/2129942885785325971> (December 2026). Thanks for sharing the method publicly.
- **FFmpeg documentation** — <https://ffmpeg.org/ffmpeg.html> (ffprobe, contact sheets, audio split, scene detection).
- **yt-dlp** — <https://github.com/yt-dlp/yt-dlp> (command-line downloader for public video platforms).
- **Meta — Muse Video 2 / Muse Image 2** — <https://research.meta.ai/blog/muse-video2-and-image2> · <https://fal.ai/muse-video-2>
- **MotionPrompt model guides** — <https://dxstudio.dev/prompts/models/>
- **AI filmmaking camera control with Seedance 2.5 — the pill pipeline** — [sirioberati/ai-filmmaking-camera-control-seedance-2-5](https://github.com/sirioberati/ai-filmmaking-camera-control-seedance-2-5) (MIT, ⭐ 840): 137 camera moves and templates for Seedance 2.5, with a 3D camera written in three.js and striped-pill reference videos (`pill.mp4`).

> This document is released under the repository's **MIT License** (see [LICENSE](../LICENSE)). It is an independent write-up: no third-party prompt text, image or video is reproduced here. The original method credit belongs to Eric (@LiEvancool).

---

## Related guides

- **[Timecode POV Directing](timecode-pov-directing.md)** — a 15-second first-person template that splits 0.00–15.00 s into seven timestamped beats (Setup → Subtle Cue → Approach → Turning Point → Silent Beat → Reaction → Closing Loop) and makes the camera itself act through breath, hesitation and micro-retreat, with location audio, micro-tells, clean silence, shadow continuity and a copy-paste blank skeleton.
- **[Cross-Model Prompt Syntax](cross-model-syntax.md)** — how to reshape one prompt for eight prompt format families.
