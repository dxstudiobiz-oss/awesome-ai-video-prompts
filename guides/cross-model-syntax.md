# Cross-Model Prompt Syntax

**One idea, eight prompt dialects — how the major video models want their prompts shaped, what breaks when you paste one model's prompt into another, and a safe way to move a prompt across.**

> **Credit.** The format-family framing and the cross-model observations in this guide are based on the MIT-licensed [manallen/awesome-ai-video-prompts](https://github.com/manallen/awesome-ai-video-prompts) (Copyright (c) 2026 FreeCreate).
> This page is an **independent rewrite in our own words with our own examples** — it does not reprint or translate that repository's prompts or text, and it contains no third-party prompt text. See [13. Sources and attribution](#13-sources-and-attribution).
>
> **Caveat.** Format habits are not vendor specifications. Most models accept several prompt shapes; the families below describe which shape gave the most reliable results in a curated 10-scene × 9-model comparison (October 2026). Re-check the current vendor guide for your model and tier before you rely on a rule.

---

## Contents

1. [Why one prompt does not fit every model](#1-why-one-prompt-does-not-fit-every-model)
2. [The eight format families](#2-the-eight-format-families)
3. [The same beat in five dialects](#3-the-same-beat-in-five-dialects)
4. [Label vocabulary: one concept, four names](#4-label-vocabulary-one-concept-four-names)
5. [Density: how much text each family wants](#5-density-how-much-text-each-family-wants)
6. [Audio policy: where ported prompts fail](#6-audio-policy-where-ported-prompts-fail)
7. [Negative constraints](#7-negative-constraints)
8. [Camera doctrine](#8-camera-doctrine)
9. [A safe transfer workflow](#9-a-safe-transfer-workflow)
10. [Asking an LLM to rewrite (with gap reporting)](#10-asking-an-llm-to-rewrite-with-gap-reporting)
11. [Retired: Sora 2 and the OpenAI Videos API](#11-retired-sora-2-and-the-openai-videos-api)
12. [Summaries — 한국어 · 日本語 · 中文](#12-summaries)
13. [Sources and attribution](#13-sources-and-attribution)

---

## 1. Why one prompt does not fit every model

Most prompt collections on GitHub are one person writing in one style and pasting the same text across every model. That fails for a simple reason: **the models disagree on the container, not just the content.**

- **Veo 3.1** generates synchronized dialogue and sound on its own. Say nothing about audio and you can end up with a score you never asked for.
- **HappyHorse 1.0** collapses past roughly 55 words. A dense Seedance paragraph pasted into it loses its subject.
- **Kling 3.0** reads labeled blocks. Flatten those blocks into prose and the camera instruction dissolves into the action.
- **Wan 2.7** treats sound as a first-class block. Leave `Sound:` out and the source's tests report the model inventing background music.
- **Sora 2** had an excellent layered structure — and its API was shut down in September 2026 (verified in [section 11](#11-retired-sora-2-and-the-openai-videos-api)), so its format is historical reference only.

So before writing the content, pick the **format family** the target model expects: labeled blocks, a four-block template, prose plus audio lines, or one dense paragraph.

---

## 2. The eight format families

| Family | Models | Shape | Common failure if you get it wrong |
|---|---|---|---|
| **Labeled blocks** | Kling 3.0 · Sora 2 (retired, archival) | `Label: value` lines. Kling: `Scene:` `Characters:` `Action:` `Camera:` `Audio & Style:` `Negative:`. Sora 2: `Style:` `Cinematography:` `Actions:` `Background Sound:` `Dialogue:` | Prose-ifying blends the camera into the action and the exclusions disappear |
| **Four-block** | Wan 2.7 | `Entity:` / `Scene:` / `Motion:` / `Sound:` | Leaving `Sound:` empty — in the source's tests it auto-fills background music |
| **Prose + audio** | Veo 3.1 | A flowing paragraph, then `Dialogue:` and `Audio:` lines | No explicit `No music.` → an unsolicited score |
| **Eight-element prose** | Seedance 2.0 | One dense paragraph that hits about eight beats | Runaway length; stacking camera moves destabilises the frame |
| **Compact prose** | HappyHorse 1.0 | Roughly 30–55 words | Past ~60 words the subject dilutes |
| **Terse prose** | Hailuo 02 | 1–3 sentences | Padding degrades physical accuracy |
| **Instruction** | Gemini Omni | Imperative prompt you can edit in follow-up turns | Describing a vibe instead of giving an instruction |
| **Prose + edit verbs** | Runway Gen-4.5 / Aleph | Generation description, or edit verbs (`add` / `remove` / `change` / `replace` / `re-light` / `re-style`) | Using generation wording for an editing task |

**The eight beats of a Seedance paragraph.** In the curated set, a Seedance 2.0 prompt reads as one paragraph that walks through roughly these eight elements in order:

1. **Subject(s)** — who or what, with one or two wardrobe / material details
2. **Action** — the physical sequence, in order
3. **Setting and light** — place, time, practical light sources
4. **Camera** — framing, angle and exactly one move
5. **Look** — depth of field, grade, realism notes
6. **Audio / dialogue** — spoken lines in double quotes, ambience, `no music`
7. **Stability clause** — what must stay consistent throughout (`Keep both faces stable and distinct`)
8. **Exclusions** — `no subtitles, no watermark, no extra characters`

---

## 3. The same beat in five dialects

The anchor is identical in every version below: *a courier in a yellow rain jacket sets a small parcel on a wet stone doorstep at dawn and turns to leave; light rain, one warm porch lamp, two-shot at chest height, slow push-in, no music.*

**Kling 3.0 — labeled blocks**

```text
Scene: A narrow brownstone doorstep at dawn, light rain, one warm porch lamp above wet stone.
Characters: A courier in a yellow rain jacket, hood up, breath visible.
Action: He climbs the last step, sets a small cardboard parcel down on the stone, straightens, exhales, and turns to leave.
Camera: Medium handheld shot from chest height, slow push in that settles as the parcel lands.
Audio & Style: Rain on the awning, a dull cardboard thud, wet footsteps, no music. Naturalistic early-morning grade.
Negative: no text, no watermark, no extra people, no door opening.
```

**Wan 2.7 — four-block**

```text
Entity: A courier in a yellow rain jacket, hood up; a small cardboard parcel.
Scene: Narrow brownstone doorstep at dawn, light rain, one warm porch lamp on wet stone.
Motion: He climbs the last step, sets the parcel down, straightens and exhales, turns to leave. Medium handheld shot from chest height, slow push in that settles.
Sound: Rain on the awning, a dull cardboard thud, wet footsteps, no music.
```

**Veo 3.1 — prose + audio lines**

```text
A courier in a yellow rain jacket climbs the last step to a narrow brownstone doorstep at dawn, light rain falling, a single warm porch lamp above wet stone. He sets a small cardboard parcel down on the step, straightens, exhales, and turns to leave. Medium handheld shot from chest height, slow push in that settles as the parcel lands, shallow depth of field, naturalistic early-morning grade.

Dialogue: none.
Audio: Rain on the awning, a dull cardboard thud, wet footsteps. No music.
```

**Seedance 2.0 — one dense paragraph**

```text
A courier in a yellow rain jacket with the hood up climbs the last step to a narrow brownstone doorstep at dawn, light rain drumming on the awning and a single warm porch lamp glowing above wet stone. He sets a small cardboard parcel down on the step, straightens, exhales once and turns to leave. Medium handheld shot at chest height, slow push in that settles as the parcel lands, shallow depth of field, naturalistic early-morning grade. Rain and a dull cardboard thud, no music. Keep the jacket and the parcel the same throughout. No text, no watermark, no extra people, no door opening.
```

**HappyHorse 1.0 — compact prose (about 40 words)**

```text
Dawn rain on a brownstone doorstep. A courier in a yellow rain jacket sets a cardboard parcel on the wet stone, exhales, turns to leave. Warm porch lamp, medium handheld push-in. Rain and a dull thud audible.
```

**Hailuo 02 — terse prose (two sentences)**

```text
A courier in a yellow rain jacket sets a cardboard parcel on a wet stone doorstep at dawn under one warm porch lamp, then turns to leave. Rain on the awning, medium handheld slow push-in.
```

Notice what stays fixed — subject, action, light, camera, sound — and what changes: the **skeleton**. That is the whole point of writing one anchor and rendering it per family.

---

## 4. Label vocabulary: one concept, four names

The same idea carries different labels in each structured family:

| Concept | Sora 2 (retired) | Kling 3.0 | Wan 2.7 | Veo 3.1 |
|---|---|---|---|---|
| Who | implicit in prose | `Characters:` | `Entity:` | sentence subject |
| How it moves | `Actions:` | `Action:` | `Motion:` | verb clauses |
| How it is shot | `Cinematography:` | `Camera:` | inside `Motion:` | clause in the body |
| Sound | `Background Sound:` | `Audio & Style:` | `Sound:` | `Audio:` |
| Speech | `Dialogue:` | inside `Audio & Style:` | inside `Sound:` | `Dialogue:` |
| Exclusions | none | `Negative:` | separate `negative_prompt` parameter | none documented — fold into the prose |

Two collisions worth knowing:

- **Kling's `Audio & Style:` is one field holding two concepts** — sound and visual style. Keep them together rather than guessing where to split them.
- **Sora 2 had no negative field and Veo 3.1 documents none.** Exclusions have to be rewritten as prose (`avoid…`, `no…`) rather than dropped.

---

## 5. Density: how much text each family wants

The productive length bands observed in the curated set:

| Family | Words | Shape of the text |
|---|---|---|
| HappyHorse 1.0 | 30–55 | one or two sentences |
| Hailuo 02 | 40–90 | two or three sentences |
| Kling 3.0 | 80–140 | spread across labeled blocks |
| Veo 3.1 | 90–150 | paragraph plus audio lines |
| Seedance 2.0 | 100–160 | one paragraph |
| Wan 2.7 | 90–150 | spread across four blocks |

In the imported corpus analysed by manallen (October 2026), the median prompt lengths of two families were about **eight times apart** — HappyHorse around 35 words, Seedance and MiniMax around 270. Copy-pasting between the ends of that range loses either the detail or the subject. Cutting a 120-word Seedance paragraph to 40 words for HappyHorse is not translation; it is deletion. Reword deliberately.

---

## 6. Audio policy: where ported prompts fail

| Model | Default behaviour | What you must write |
|---|---|---|
| Veo 3.1 | Generates synchronized audio on every request | Put spoken lines in `Dialogue:` and write `No music.` — or get a score |
| Wan 2.7 | Auto BGM / SFX when no audio is supplied | Name the ambience in `Sound:`, or pass an audio track |
| Seedance 2.0 | Audio generation defaults on (per the source's notes) | Quote spoken lines, name the sound, say `no music` |
| Kling 3.0 | Audio optional per request | Put sound (and style) in `Audio & Style:` |
| Hailuo / HappyHorse | Native audio on tiers that expose it | Name one sound cue, or expect silence / a generic bed |
| Runway Gen-4.5 / Aleph | No native audio | Add sound in post |

A prompt moved from Runway to Veo without an audio sentence comes back with music nobody asked for. Audio is the first thing to check after any port.

---

## 7. Negative constraints

- **Kling 3.0** has a `Negative:` block — wrap exclusions there.
- **Wan 2.7** takes a separate `negative_prompt` parameter (with its own length cap) — write a short standalone string.
- **Veo 3.1** documents no negative parameter — fold exclusions into the prose body as explicit `no…` / `avoid…` sentences.
- **Seedance 2.0** reads them naturally at the end of the paragraph (`No subtitles, no watermark, no extra characters`).
- **Sora 2** had no negative field at all — its prompts simply omitted exclusions.

Porting a prompt between a model that excludes a lot (Pika-style tails) and one that excludes little can flip you between over- and under-constrained without touching the scene.

---

## 8. Camera doctrine

- **Kling and Veo** respond to film vocabulary directly — lens, angle, push-in, dolly, orbit.
- **Hailuo and HappyHorse** degrade when the camera sentence competes with the subject sentence. Give them one short camera phrase, not a paragraph.
- **Seedance** wants exactly one camera move per shot. Asking for a push-in and a pan in the same beat makes the frame unstable.
- Everywhere: **one shot per prompt, one motivated move per shot.**

---

## 9. A safe transfer workflow

There are two kinds of translation, and only one of them is mechanical.

**Structural translation — deterministic.** When the source is labeled blocks, the labels are the meaning. Moving them into another model's labels is a lookup.
**Semantic rewriting — not mechanical.** When the source is unstructured prose, no rule maps it to `Characters:` / `Action:` / `Camera:`. Someone — you or a language model — has to decide which clause is which. Never let a tool guess silently.

The workflow that holds:

1. **Identify the source family.** Labeled blocks, four-block, or prose? If prose and the target is structured, this is a rewrite, not a lookup.
2. **Extract the field bag.** Who, what happens, where, how it is shot, how it looks, how it sounds, what must not appear.
3. **Render into the target family.** Keep the target's labels, and never invent a field the source does not have.
4. **Report the gaps.** If the source never mentions sound, do not let the target's audio block fill itself — write the missing field down and fill it before generating.
5. **Validate.** Check for unresolved template placeholders, contradictions (4K plus heavy grain, slow-motion plus real-time), missing labels, length overflow and unspecified audio before spending credits.

---

## 10. Asking an LLM to rewrite (with gap reporting)

If you want a semantic rewrite, give the model a strict instruction. The key clause is *return null and list the gaps* — ask for the gaps explicitly and the model stops inventing them.

```text
You are converting a video prompt from one model to another.

1. Extract these fields from the source prompt. If the source does not state a
   field, return null for it — do not invent anything:
   subject, action, setting, lighting, camera, style, sound, dialogue, exclusions

2. Render the extracted fields into <TARGET MODEL> using only its own labels
   and its own prompt shape:
   <paste the target's format family and label list here>

Rules:
- Never add a fact the source does not contain.
- Never drop a fact the source does contain.
- If the target has no field for something (for example exclusions on Veo),
  fold it explicitly into the prose body.
- Output the prompt only, then list every field you returned as null.
```

---

## 11. Retired: Sora 2 and the OpenAI Videos API

Sora 2's labeled format (`Style:` / `Cinematography:` / `Actions:` / `Background Sound:` / `Dialogue:`) is still a useful teaching example, but it is **historical reference only**:

- **OpenAI Help Center — "What to know about the Sora discontinuation":** the Sora web and app experiences were discontinued on **April 26, 2026**, and the Sora API was discontinued on **September 24, 2026** — <https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation> (checked 2026-12-23).
- **OpenAI API deprecations page:** lists the Videos API and the `sora-2` model aliases/snapshots as shut down on **2026-09-24** with no recommended replacement — <https://developers.openai.com/api/docs/deprecations>.

Practical consequence: do not generate against Sora 2. Port its layered prompts structurally into Kling 3.0 (also labeled blocks) or rewrite them for Veo 3.1 / Seedance 2.0. Anything that still claims a current Sora 2 API is out of date.

---

## 12. Summaries

### 한국어 요약

- **모델마다 컨테이너가 다르다.** 같은 장면이라도 Kling 3.0은 라벨 블록(`Scene:` `Characters:` `Action:` `Camera:` `Audio & Style:` `Negative:`), Wan 2.7은 4블록(`Entity:` `Scene:` `Motion:` `Sound:`), Veo 3.1은 문단 + `Dialogue:`/`Audio:`, Seedance 2.0은 8요소를 담은 한 문단, HappyHorse 1.0은 30~55단어 압축 문단, Hailuo 02는 1~3문장, Gemini Omni는 지시문형(후속 턴 편집), Runway Gen-4.5/Aleph는 서술 또는 편집 동사(`add`/`remove`/`re-light`)로 쓴다.
- **자주 터지는 지점.** Veo는 오디오를 자동 생성하니 `No music.`을 꼭 쓰고, Wan은 `Sound:`를 비우면 BGM을 지어내고, Seedance는 카메라 무브를 한 샷에 하나만, HappyHorse·Hailuo는 카메라 문장이 주체 문장과 경쟁하면 무너진다. 부정 제약은 Kling `Negative:`, Wan `negative_prompt`, Veo는 본문 `no…`/`avoid…`로 옮긴다.
- **안전한 이동 절차.** ① 원본 패밀리 확인(라벨 = 구조적 변환, 산문 = 의미적 재작성) → ② 필드 뽑기 → ③ 대상 라벨로 렌더 → ④ 원본에 없던 필드는 지어내지 말고 빈칸으로 보고 → ⑤ 검증. LLM에 맡길 때는 "없는 필드는 null로 반환하고 목록으로 보고하라"는 조항이 핵심.
- **Sora 2는 종료됨(공식 확인).** 웹·앱 2026-04-26, API 2026-09-24 종료(OpenAI 헬프센터). Sora 2 라벨 프롬프트는 참고용으로만 두고 Kling·Veo·Seedance로 옮겨 쓴다.
- **출처.** 기반은 MIT 라이선스 [manallen/awesome-ai-video-prompts](https://github.com/manallen/awesome-ai-video-prompts)(© 2026 FreeCreate)이며, 이 문서는 자체 문장과 자체 예시로 다시 쓴 독립 가이드입니다.

### 日本語要約

- **モデルごとに「器」が違う。** Kling 3.0 はラベルブロック（`Scene:` `Characters:` `Action:` `Camera:` `Audio & Style:` `Negative:`）、Wan 2.7 は4ブロック（`Entity:` `Scene:` `Motion:` `Sound:`）、Veo 3.1 は段落＋`Dialogue:`/`Audio:`、Seedance 2.0 は8要素を詰めた1段落、HappyHorse 1.0 は30〜55語の圧縮散文、Hailuo 02 は1〜3文、Gemini Omni は指示文型（追加ターンで編集）、Runway Gen-4.5 / Aleph は記述または編集動詞（`add`/`remove`/`re-light`）。
- **つまずきどころ。** Veo は音声を自動生成するので `No music.` を明記、Wan は `Sound:` を空けると BGM を作り出す、Seedance はカメラの動きを1ショットに1つ、HappyHorse と Hailuo はカメラ文が主題文と競合すると崩れる。否定条件は Kling の `Negative:`、Wan の `negative_prompt`、Veo は本文の `no…`/`avoid…` へ移す。
- **安全な移し替え手順。** ① 元の系統を判定（ラベル付き＝構造変換、散文＝意味の書き直し）→ ② フィールドを抽出 → ③ 先方のラベルへ描画 → ④ 元にない項目は捏造せず「空欄」として報告 → ⑤ 検証。LLM に頼むときは「欠けた項目は null で返し、一覧で報告せよ」の一文が要点。
- **Sora 2 は終了済み（公式確認）。** ウェブ・アプリは 2026-04-26、API は 2026-09-24 に終了（OpenAI ヘルプセンター）。Sora 2 のラベル形式は参考資料にとどめ、Kling・Veo・Seedance へ書き換えて使う。
- **出典。** MIT ライセンスの [manallen/awesome-ai-video-prompts](https://github.com/manallen/awesome-ai-video-prompts)（© 2026 FreeCreate）を土台に、独自の文章と例で書き直したガイドです。

### 中文摘要

- **不同模型需要的"容器"不同。** Kling 3.0 用标签块（`Scene:` `Characters:` `Action:` `Camera:` `Audio & Style:` `Negative:`），Wan 2.7 用四块（`Entity:` `Scene:` `Motion:` `Sound:`），Veo 3.1 用段落加 `Dialogue:`/`Audio:`，Seedance 2.0 用一段密集散文串起八个要素，HappyHorse 1.0 是 30–55 词的压缩散文，Hailuo 02 是一到三句，Gemini Omni 是指令式（可在后续回合修改），Runway Gen-4.5 / Aleph 用描述或编辑动词（`add`/`remove`/`re-light`）。
- **常见翻车点。** Veo 会自动生成同步音频，必须写明 `No music.`；Wan 空着 `Sound:` 会自行补上配乐；Seedance 一个镜头只给一个运镜动作；HappyHorse 和 Hailuo 里镜头句与主体句争抢篇幅就会崩。否定约束分别放进 Kling 的 `Negative:`、Wan 的 `negative_prompt`，Veo 则写进正文的 `no…`/`avoid…`。
- **安全的迁移流程。** ① 判断原格式（标签块＝结构变换，散文＝语义重写）→ ② 抽出字段 → ③ 按目标标签渲染 → ④ 原稿没有的字段绝不编造，列为空缺 → ⑤ 校验。让 LLM 改写时，"缺失字段返回 null 并逐项列出"是整套提示的关键。
- **Sora 2 已停服（官方确认）。** 网页与 App 于 2026-04-26 停用，API 于 2026-09-24 停用（OpenAI Help Center）。Sora 2 的标签格式只作历史参考，请改写为 Kling、Veo 或 Seedance 的写法。
- **致谢。** 本文以 MIT 许可的 [manallen/awesome-ai-video-prompts](https://github.com/manallen/awesome-ai-video-prompts)（© 2026 FreeCreate）为基础，用我们自己的文字和例子独立改写。

---

## 13. Sources and attribution

- **Format-family basis** — [manallen/awesome-ai-video-prompts](https://github.com/manallen/awesome-ai-video-prompts), MIT License, Copyright (c) 2026 FreeCreate (https://freecreate.app). Their curated 10-scene × 9-model set, cross-model translation notes and corpus analysis informed the families, label map, density bands and audio notes here. This guide is an independent rewrite; no prompt text is reproduced.
- **OpenAI Help Center — What to know about the Sora discontinuation** — <https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation> (web/app discontinued 2026-04-26; API discontinued 2026-09-24; checked 2026-12-23).
- **OpenAI API deprecations** — <https://developers.openai.com/api/docs/deprecations> (Videos API and `sora-2` aliases shut down 2026-09-24).
- **MotionPrompt model guides** — <https://dxstudio.dev/prompts/models/>.

> This document is released under the repository's **MIT License** (see [LICENSE](../LICENSE)). It contains no third-party prompt text, image or video. Format-family credit belongs to manallen/awesome-ai-video-prompts (FreeCreate).
