# Timecode POV Directing

**A 15-second first-person template — break 0.00–15.00 s into seven timestamped beats, and make the camera itself act through breath, hesitation, a stop and a micro-retreat, in one continuous take with no third-person cut.**

> **About this guide.** This is an in-house write-up of general directing craft — timecode breakdowns, first-person camera language, and practical location sound — written for this repository. It does not reprint or translate any third-party script, prompt or scenario. Every line of the template and the worked example is original and generic. See [11. Sources and attribution](#11-sources-and-attribution).

---

## Contents

1. [Why timecode POV works](#1-why-timecode-pov-works)
2. [The seven-beat skeleton (0.00–15.00 s)](#2-the-seven-beat-skeleton-0001500-s)
3. [The camera is the actor — POV physical rules](#3-the-camera-is-the-actor--pov-physical-rules)
4. [Micro-tells and clean silence](#4-micro-tells-and-clean-silence)
5. [Location audio design](#5-location-audio-design)
6. [Light and shadow continuity](#6-light-and-shadow-continuity)
7. [Blank skeleton (copy-paste)](#7-blank-skeleton-copy-paste)
8. [A filled example — café counter order](#8-a-filled-example--café-counter-order)
9. [Pre-generation checklist and common pitfalls](#9-pre-generation-checklist-and-common-pitfalls)
10. [Summaries — 한국어](#10-summaries)
11. [Sources and attribution](#11-sources-and-attribution)

---

## 1. Why timecode POV works

A first-person shot goes wrong in a predictable way: the prompt describes a *mood* ("warm, intimate, like remembering someone"), the model has no idea where to put the camera, and it falls back on a conventional third-person shot with cuts. A timecode breakdown removes that freedom.

- **Time is the spine.** When every sentence owns an explicit second range (`[3.00-6.00s]`), the model has to spend the 15 seconds the way you wrote them. Pacing stops being a guess.
- **The camera is a body, not a camera.** In POV, the lens is the person's eyes. Breathing, hesitation, a stop that overshoots a little, half a step back — those are acting decisions, and they are what make a single take feel emotional without cutting to anyone's face.
- **Silence is a beat you have to write.** Most video models default to filling every second with music. Naming one second of no music is often the difference between a clip that feels staged and one that feels observed.
- **It is format-agnostic.** The same seven beats fit a 9:16 vertical short, a 16:9 scene, a phone-camera clip for a feed, or a product reveal. Only the subject and the object change.

The guide assumes a video model that accepts a long structured prompt and roughly 15 seconds of output. If your model caps at 5–10 seconds, use the first five beats and move the closing loop to a second generation, chaining the last frame as the next first frame (see the pitfalls in [section 9](#9-pre-generation-checklist-and-common-pitfalls)).

---

## 2. The seven-beat skeleton (0.00–15.00 s)

Divide the full 15.00 s into seven beats. Each beat is **0.5–1.5 s**, with the two working beats (Approach, Reaction) allowed to stretch to 2.5 s. Write every beat as a closed bracket range with two decimals — `[0.00-1.50s]` — followed by the beat name in capitals.

| # | Beat | Time (s) | Length | What the camera (the person) does | What the frame shows |
|---|---|---|---|---|---|
| 1 | **SETUP** | 0.00–1.50 | 1.0–1.5 s | Holds at eye height and settles; one calm breath cycle. | The room, the light source and the subject's starting position are all readable. The subject is not looking at the lens. |
| 2 | **SUBTLE CUE** | 1.50–3.00 | 0.5–1.0 s | A 2–5 cm drift or a 2–3° tilt — almost accidental. | A small tell from the subject: eyes lift, a hand stops mid-reach, an ear turns. Attention has been noticed, not yet returned. |
| 3 | **APPROACH** | 3.00–6.00 | 1.5–2.5 s | Two or three unhurried steps forward; each footfall bobs the lens 2–4 cm; handheld sway at breath rate. | The subject grows in frame. The camera operator's shadow begins to slide in from the lower edge and dim the subject. |
| 4 | **TURNING POINT** | 6.00–8.00 | 1.0–1.5 s | Forward motion stops in about 0.1 s; the lens overshoots 1–2 cm and settles back. | The decisive action: the subject turns to the lens, a hand reaches out, an object is offered, a door opens. |
| 5 | **SILENT BEAT** | 8.00–9.50 | 1.0–1.5 s | Nearly still; breath held or shallow; no drift larger than 1°. | The subject's reaction is just beginning — a blink, a swallow, a small head tilt. No music. Room tone only. |
| 6 | **REACTION** | 9.50–12.50 | 1.5–2.5 s | A half-step back or a slight lowering of the lens; the frame widens about 10%; the breath releases. | The subject answers in action — a suppressed smile, a nod, a hand covering the mouth, an object pulled closer. |
| 7 | **CLOSING LOOP** | 12.50–15.00 | 1.5–2.5 s | Drifts back, tilts down, or returns toward the starting framing so the clip can loop cleanly. | The room returns to its opening composition; the last second fades to the same room tone as the first. |

**Rules for the table**

- **One action per beat.** A beat with two verbs ("she smiles and picks up the cup and turns away") gives the model too much to schedule and timecodes drift.
- **Keep the total at 15.00 s.** If you shorten a beat, shorten its range; do not leave gaps.
- **SILENT BEAT is not optional.** It is the only beat where nothing has to happen, and it is what makes REACTION read as a response rather than a pose.
- **The turning point belongs to the subject.** The camera has been leading for 6 seconds; at 6.00 s control passes to the person or animal in front of it.

---

## 3. The camera is the actor — POV physical rules

The single rule: **the camera only moves the way a person holding a phone at eye height can move.** Anything a drone, crane or slider does is out. Write the physical cause for every movement.

- **Eye height, stated once.** Standing eye height is about 1.55–1.70 m; seated about 1.15–1.25 m; a child's POV, 0.95–1.10 m. Put the number in the style line so the model does not float between heights.
- **One take, no cuts.** Say `one continuous take, no cuts, no third-person shot` in both the format line and the negative list. If the model ever shows the operator's face or hands from outside, the POV has broken.
- **Walking is the zoom.** Do not write `zoom in` or `dolly`. Write `two steps forward, about 0.6 m each`. Lens equivalent for a phone is roughly 24–28 mm; write it once and never change it.
- **Inertia on every start and stop.** A body does not start or stop a movement at constant speed. Forward motion starts with a half step, stops with a tiny overshoot and settles back. Tilting the gaze upward has a slower start and a small correction at the end.
- **Breath is the baseline shake.** Write `handheld drift of 1–2°, one cycle every 3–4 seconds` for a calm baseline. Closer to the subject, the breathing gets shorter and shallower; in the silent beat it stops; in the reaction beat it releases with an audible exhale.
- **Hands enter sparingly.** A right forearm or hand may enter from a frame edge once or twice in the whole clip — to take an object, push a door, or cover the lens slightly. Never let a hand cross the center of frame during the turning point or the silent beat.
- **Gaze direction is a tilt with weight.** Looking at a face means tilting the lens up 5–10°; looking at an object in the subject's hands means tilting down 10–20°. Each tilt gets a small settle.
- **No floating.** Forbid `orbit, crane, drone, smooth gimbal glide, seamless zoom`. A phone POV is allowed to be a little imperfect.

**Movement vocabulary — write the spec, not the adjective**

| What you mean | What to write |
|---|---|
| Settle / landing | `camera descends 3 cm and settles within 0.3 s` |
| Breath sway | `handheld drift, 1–2°, one cycle every 3–4 s; baseline breathing` |
| Step forward | `two unhurried steps; lens advances about 0.6 m per step; vertical bob 3 cm on each footfall` |
| Hesitation | `holds for 0.3 s, drifts 1 cm to the left, then resumes forward` |
| Abrupt stop | `forward motion stops in 0.1 s; lens overshoots 2 cm and settles back` |
| Micro-retreat | `one half-step back; frame widens about 10%; tilt drops 3°` |
| Hand enters | `right forearm enters from the lower-right edge, palm up` |
| Gaze shift | `tilts up 6° to the subject's eyes, with a small settle` |

---

## 4. Micro-tells and clean silence

### Micro-tells

A micro-tell is a small, visible action that hints at what the subject is about to do or feel. It replaces emotion adjectives. "She is touched" is unfilmable; "her fingers stop on the handle and her eyes lift" is a shot.

- **One tell per key beat**, and only in SUBTLE CUE, TURNING POINT and REACTION. SETUP and CLOSING LOOP should stay quiet.
- **Make it smaller than you think.** A 3–5° head tilt, a half-second pause, a thumb tightening on a strap.
- **Pick tells that are visible in a 9:16 close crop.** If the subject is three steps away, a blink will not read; a hand stopping mid-air will.
- **For animals and objects:** an ear rotating toward the camera, a tail stopping mid-swing, a lid lifting on a box, a mug sliding half a centimeter. The same principle — the world notices the camera before it responds to it.

Good micro-tell phrases (generic): `her eyes lift from the counter to the lens, then away for half a second` · `his hand stops halfway to the door handle` · `the dog's ears rotate forward, head still` · `a breath catches, shoulders stop rising` · `the corner of a smile is suppressed, not shown`.

### Clean silence

Place **0.8–1.5 s of clean silence immediately after the turning point** — the SILENT BEAT. No score, no dialogue, no added effects. Only room tone, the operator's held breath, and the soft sound of cloth. Then let the reaction beat release it: one exhale, one object placed down, one footstep.

- Write it twice: inside the beat (`no music, no sound effects, room tone only`) and in the negative list (`no background music, no score, no riser, no whoosh`).
- Contrast makes silence audible. The approach beat should have the loudest natural sound in the clip (footsteps, cloth rustle, ambient room tone). The silent beat is only quiet because what came before it was not.
- If your model still inserts music, move the phrase `no background music` to the very start of the prompt and keep it inside the silent beat too.

---

## 5. Location audio design

POV sound is built from four layers. Write all four; leave any layer out and the model will invent one (usually a music bed).

1. **Room tone (base layer, runs the whole clip).** One sentence naming the place and its constant sound: `quiet morning café — low refrigerator hum, occasional spoon on ceramic, faint traffic through glass`, or `small living room at night — clock ticking, distant building hum`.
2. **Camera operator foley (the body we are inside).** Two or three footsteps, a jacket sleeve rustle as the arm rises, one or two audible breaths at the beats you choose. This is what tells the ear the camera is a person.
3. **Subject foley (the event).** The turning point and reaction actions get a specific sound: a paper bag crinkle, a cup set on wood, a door latch, a collar shifting. One sound per action.
4. **Voice — at most one line.** Keep dialogue to a single line of eight words or fewer, or none at all. If the subject speaks, face them toward the lens; if lip sync is weak on your model, write `the subject's voice is heard softly off-screen` instead of on-camera speech.

**What stays out**

- No background music or score at any point. Many models add it automatically — forbid it in both the `[SOUND]` header and the `[NEGATIVE]` line.
- No exaggerated effects: no whoosh, riser, impact hit, heartbeat thump, vinyl crackle or laugh track. These read as edited promotion, not as a recording.
- No voice-over narration unless the whole piece is a narrated first-person vlog; in that case state the language clearly.
- No slow motion. Write `1x real-time speed`; without it, emotional POV prompts often drift into 60 fps slow motion.

**Breath control across the beats:** normal in SETUP → slightly held in SUBTLE CUE → audible inhale during APPROACH → held or stopped in SILENT BEAT → one audible exhale in REACTION → normal in CLOSING LOOP.

---

## 6. Light and shadow continuity

In a real POV, the operator's body gets in the way of the light. That is a gift: the shadow becomes a free visual cue for closeness and withdrawal — as long as the light itself never changes.

- **Write the light source once, in the header, and treat it as a lock.** Source, direction and color temperature: `single window key light from camera left, 5000 K morning daylight, soft shadow falling to camera right`. Then do not mention a different source later.
- **Approach = shadow enters.** As the camera walks toward the subject, its owner's shadow slides into the lit area from the camera side: `the camera operator's shadow enters from the bottom of frame and dims the subject's face by about half a stop; the highlight on the cheek narrows`. The subject effectively enters partial shade.
- **Turning point = the shadow is most present.** The light on the subject is at its lowest, which makes the decision moment feel closer and more private.
- **Retreat = the shadow opens.** On the half-step back: `the shadow retreats toward the lower frame; the key light returns to the subject's face`. The face lightens exactly when the reaction arrives.
- **Natural exposure breathing is allowed — once.** If the light really changes (passing a window, opening a curtain), allow a smooth 0.2–0.4 s brightness ramp. Never let exposure flicker.
- **Keep the shadow human.** Describe it as cast by the camera operator's own body, so the model does not turn it into the silhouette of a second, separate person standing next to the camera. The outline should read as a head and shoulders, one arm raised.
- **Color temperature stays fixed** from first frame to last unless the story provides a source (someone switches on a lamp). No unmotivated warm-to-cool drift.

---

## 7. Blank skeleton (copy-paste)

Replace every `{...}`. Keep the bracket format and the beat names exactly as they are.

```text
[FORMAT] {9:16 vertical | 16:9 horizontal}, 24 fps, one continuous take, 15.00 s, 1x real-time speed.
[FIRST FRAME] {one sentence: the starting composition, where the subject is, what is in the foreground}.
[STYLE] handheld phone-camera POV, {24–28} mm equivalent, eye height {1.60} m, {natural light | practical lamp light}, mild phone compression, fine grain, no cinematic grade.
[SCENE] {place, time of day, one detail that makes it specific}.
[LIGHT] {one key source}, from {camera left | camera right | behind}, about {5000} K, {soft | hard} shadow; constant for the entire take.
[SUBJECT] {age range, clothing, position in frame}; begins noticing nothing.
[OBJECT] {the one object or other living thing the scene revolves around}; {its starting position}.
[SOUND] room tone: {constant ambient sound}; camera operator foley: footsteps and cloth rustle; no background music, no sound effects, no score.
[0.00-1.50s] SETUP — Camera holds at eye height and settles; {subject's starting action}; the room, light and subject are readable.
[1.50-3.00s] SUBTLE CUE — Camera drifts {2–5} cm {forward | sideways}; {one micro-tell from the subject that attention has been noticed}.
[3.00-6.00s] APPROACH — {two or three} unhurried steps forward, {0.6} m per step, vertical bob {3} cm per footfall; {subject} grows in frame; the camera operator's shadow enters from the bottom edge and dims the subject by about half a stop.
[6.00-8.00s] TURNING POINT — Camera stops in 0.1 s, overshoots 2 cm and settles; {the decisive action: subject turns to lens / hand offers object / door opens}.
[8.00-9.50s] SILENT BEAT — Camera nearly still, drift under 1°, breath held; no music, no sound effects, room tone only; {subject's reaction begins: blink, swallow, small tilt}.
[9.50-12.50s] REACTION — Camera takes one half-step back, frame widens about 10%, one audible exhale; the operator's shadow retreats and key light returns; {subject answers in visible action}.
[12.50-15.00s] CLOSING LOOP — Camera drifts back to the opening framing; {room settles}; sound returns to the opening room tone so the clip can loop.
[NEGATIVE] no background music, no score, no third-person shot, no cuts, no zoom, no camera orbit, no drone, no slow motion, no subtitles, no text overlay, no extra people.
[CONTINUITY LOCK] {subject's clothing}, {object}, light direction, camera height and lens stay unchanged from 0.00 s to 15.00 s.
```

**Filling the four blanks for common scenarios**

| Scenario | Subject & object | Micro-tell (subtle cue → turning point) | Subject foley (turning point) | Shadow cue |
|---|---|---|---|---|
| **Café order** | Barista behind the counter; the cup | Hand stops over the register → eyes lift to the lens | Cup set on the counter, paper sleeve crinkle | Window key from camera left; shadow slides across the counter as you step up |
| **Pet eye-line** | A dog on the floor, ball in its mouth | Ears rotate forward → head tilts 5°, tail stops mid-swing | Collar tag clinks once; soft whine | Lamp light from behind you; your shadow lifts from the floor as you crouch and settle |
| **Unboxing** | Own hands, a box on a table | Fingers pause on the tape → flap lifts | Tape peel, cardboard flap opening | Overhead lamp; your shadow covers the box as you lean in, then moves off the lid as you lean back |
| **Gift reveal** | Someone across a table; a wrapped box | Their gaze drops to the box → hands reach toward it | Wrapping paper rustle; the box slides on the table | Window light from the side; your shadow crosses the box when you push it forward, then retreats |

---

## 8. A filled example — café counter order

A generic 9:16 clip to show the density each beat should carry. Swap the place, subject and object to reuse it.

```text
[FORMAT] 9:16 vertical, 24 fps, one continuous take, 15.00 s, 1x real-time speed.
[FIRST FRAME] A small neighbourhood café counter seen at standing eye height; a plain paper cup sits on the counter left of centre, a barista in a dark green apron stands two steps behind it, morning window light falls across the counter from camera left.
[STYLE] handheld phone-camera POV, 26 mm equivalent, eye height 1.60 m, natural light, mild phone compression, fine grain, no cinematic grade.
[SCENE] Small independent café, early morning, near empty; the espresso machine is the only bright metal in the frame.
[LIGHT] Single window key light from camera left, about 5000 K daylight, soft shadow to camera right; constant for the entire take.
[SUBJECT] Barista, late 20s, dark green apron over a white shirt, hair tied back; starts left of centre, looking down at the register.
[OBJECT] A plain kraft paper cup on the counter; the barista's marker pen beside it.
[SOUND] Room tone: low refrigerator hum and faint traffic through the glass; camera operator foley: two footsteps, jacket sleeve rustle; one quiet exhale in the reaction beat; no background music, no sound effects, no score.
[0.00-1.50s] SETUP — Camera holds steady at eye height and settles; the barista writes on the cup; the cup sits on the counter's left, the barista right of centre; both are clearly readable.
[1.50-3.00s] SUBTLE CUE — Camera drifts 4 cm forward and tilts down 4° toward the cup, then back up; the barista's pen stops mid-stroke and her eyes lift toward the lens.
[3.00-6.00s] APPROACH — Two unhurried steps forward, about 0.6 m each, a 3 cm vertical bob on each footfall; the barista grows in frame; the camera operator's shadow enters from the bottom edge and dims her apron by about half a stop.
[6.00-8.00s] TURNING POINT — Camera stops in 0.1 s, overshoots 2 cm and settles back; the barista slides the paper cup forward to the counter edge closest to the lens and her lips start to form a greeting.
[8.00-9.50s] SILENT BEAT — Camera nearly still, drift under 1°, breath held; no music, no sound effects, room tone only; she blinks once and her mouth closes around a small smile, eyes on the lens.
[9.50-12.50s] REACTION — Camera takes one half-step back, frame widens about 10%, one audible exhale; the operator's shadow retreats and the window light returns to her face; she gives a small nod and taps the cup once with one finger.
[12.50-15.00s] CLOSING LOOP — Camera drifts back to the opening framing and tilts level; the barista returns to the register; sound returns to the opening room tone so the clip can loop.
[NEGATIVE] no background music, no score, no third-person shot, no cuts, no zoom, no camera orbit, no drone, no slow motion, no subtitles, no text overlay, no extra people.
[CONTINUITY LOCK] The barista's green apron and tied-back hair, the kraft cup, window light from camera left, 1.60 m eye height and 26 mm equivalent lens stay unchanged from 0.00 s to 15.00 s.
```

**What to vary for another scene:** change `[SCENE]`, `[SUBJECT]`, `[OBJECT]` and the four beat actions; keep FORMAT, STYLE, LIGHT's single-source rule, SOUND's no-music rule, SILENT BEAT and CONTINUITY LOCK as they are.

---

## 9. Pre-generation checklist and common pitfalls

**Checklist before you generate**

- [ ] **Total is 15.00 s** and all seven beats are written as closed `[0.00-1.50s]` ranges with no gaps or overlaps; each beat is 0.5–1.5 s (Approach and Reaction up to 2.5 s)
- [ ] **One action per beat**; SETUP and CLOSING LOOP carry no more than the subject's resting action
- [ ] **Format declared**: 9:16 vertical or 16:9 horizontal, fps, duration, `1x real-time speed`
- [ ] **Camera height and lens equivalent** written once in `[STYLE]`
- [ ] **First frame is your own** — generated by the model or shot by you for this scene; do not upload another creator's clip frame, a film still, a celebrity image or a face you do not have the right to use as a first-frame reference. Avoid stickers, watermarks, mosaics or blur; eyes open if a face is visible in frame 1
- [ ] **Light source is locked** — one source, one direction, one color temperature; no mention of a second light later
- [ ] **Shadow continuity plotted** — enters on Approach, strongest at Turning Point, retreats on Reaction
- [ ] **One micro-tell per key beat**, written as a visible action, no emotion adjectives
- [ ] **SILENT BEAT** explicitly says `no music, no sound effects, room tone only`
- [ ] **Dialogue** is zero or one line of eight words or fewer; lip-sync risk noted
- [ ] **Negative list** includes: background music, score, third-person shot, cuts, zoom, orbit, drone, slow motion, subtitles, text overlay, extra people
- [ ] **Continuity lock** lists clothing, object, light direction, camera height, lens
- [ ] **Model limit checked** — if the model caps below 15 s, split at the Turning Point and feed the last frame as the first frame of part two

**Common pitfalls**

| Symptom | Cause | Fix |
|---|---|---|
| A music bed creeps in during the silent beat | Models default to score; a single mention is not enough | Put `no background music` at the very start of the prompt, inside the silent beat, and in `[NEGATIVE]` |
| Beats land late or early | Too many verbs in one timestamp, or vague ranges | One action per beat; keep every range closed and to two decimals |
| Camera seems to fly or orbit | Words like sweep, glide, orbit, circle, sweep in | Replace with body verbs — step, stop, tilt, drift, half-step back |
| The shadow reads as a second person | Shadow described without an owner | Write `the camera operator's own shadow`, head-and-shoulders outline, one raised arm |
| Everything is slow motion | The model's default for "emotional" prompts | Add `1x real-time speed` in `[FORMAT]` and `no slow motion` in `[NEGATIVE]` |
| Lips do not match the voice | On-camera speech too long, or face turned away | Cut to one short line, face the lens, or make the voice off-screen |
| The clip breaks the POV with a cut to the operator | Third-person shot not forbidden | Add `one continuous take, no cuts, no third-person shot` in `[FORMAT]` and `[NEGATIVE]` |

---

## 10. Summaries

### 한국어 요약

- **15초를 7개 타임코드 비트로 쪼갠다.** 0.00~15.00초를 `[0.00-1.50s]` 형식으로 나눠 **Setup → Subtle Cue → Approach → Turning Point → Silent Beat → Reaction → Closing Loop** 일곱 비트로 구성합니다. 각 비트는 0.5~1.5초(Approach·Reaction은 최대 2.5초), 한 비트에 동작은 하나만 씁니다. **Silent Beat(8.00~9.50초 부근)** 는 반드시 넣습니다.
- **카메라 자체가 연기한다.** 컷 없는 원테이크 1인칭 POV로, 렌즈는 인물의 눈입니다. 카메라 높이는 눈높이(서서 1.55~1.70m, 앉아 1.15~1.25m), 렌즈는 24~28mm 상당으로 한 번만 명시합니다. 줌·돌리·오빗·드론은 금지하고 "두 걸음 앞으로, 걸음당 0.6m, 발마다 3cm 상하 흔들림"처럼 몸의 움직임으로 씁니다. 호흡 흔들림(1~2°, 3~4초 주기), 망설임(0.3초 정지 후 1cm 옆으로), 급정지(0.1초에 멈추고 2cm 오버슈트 후 안정), 미세 후퇴(반 걸음 뒤로, 화면 10% 넓어짐, 3° 아래로)가 연기 도구입니다.
- **복선(마이크로텔)과 깨끗한 정적.** 감정 형용사 대신 눈이 렌즈로 올라왔다가 피하기, 손이 문손잡이 중간에서 멈추기, 개 귀가 앞으로 돌아가기 같은 작은 행동 단서를 핵심 비트마다 하나씩 넣습니다. 전환점 직후 0.8~1.5초는 **BGM·대사·효과음 없이 현장음만** 두고, 반응 비트에서 exhale·컵 내려놓기 같은 소리 하나로 풉니다.
- **현장 오디오 4층.** ① 방 전체에 깔리는 룸톤 ② 카메라 주인의 발소리·옷 마찰음·호흡(화자가 몸을 가진 사람임을 알려주는 층) ③ 피사체 소리(컵, 종이봉투, 문고리) ④ 대사는 최대 한 줄 8단어 이하. BGM·스코어·whoosh·라이저·하트비트·슬로모션은 전부 배제하고 `[SOUND]`와 `[NEGATIVE]` 양쪽에 적습니다. 호흡은 Setup 평상 → Subtle Cue 약간 참음 → Approach 들리는 날숨 → Silent Beat 멈춤 → Reaction 날숨 → Closing Loop 평상으로 흐릅니다.
- **빛과 그림자 연속성.** 광원·방향·색온도는 헤더에 한 번만 쓰고 바꾸지 않습니다. 다가가면 카메라 주인의 그림자가 아래에서 들어와 피사체를 반 스톱 정도 어둡게 하고, Turning Point에서 가장 짙어지며, 반 걸음 물러나면 그림자가 물러나 빛이 다시 엽니다. 자연스러운 노출 변화는 0.2~0.4초 한 번까지만 허용, 깜빡임은 금지. 그림자는 반드시 "카메라 주인 자신의 머리·어깨 윤곽"으로 씁니다.
- **빈칸 템플릿·체크리스트.** `[FORMAT] [FIRST FRAME] [STYLE] [SCENE] [LIGHT] [SUBJECT] [OBJECT] [SOUND] [0.00-1.50s] … [NEGATIVE] [CONTINUITY LOCK]` 구조를 그대로 복사해 카페 주문·반려견 시선·언박싱·선물 공개 등에 채워 씁니다. 생성 전에는 9:16/16:9·fps·15.00초 명시, 첫 프레임 참조 이미지는 타인 클립 프레임·영화 스틸·초상권 없는 얼굴을 쓰지 말고 직접 생성·촬영한 프레임만, 의상·소품·광원 방향·카메라 높이·렌즈 연속성 잠금을 확인합니다.
- **출처.** 이 문서는 이 저장소에서 일반 연출 기법(타임코드 분할, 1인칭 카메라 언어, 현장음 설계)을 바탕으로 자체 작성한 가이드이며, 어떤 제3자 스크립트·프롬프트·시나리오도 전재·번역하지 않았습니다.

---

## 11. Sources and attribution

- **General directing craft** — timecode scene breakdowns, first-person camera language, and location sound layering, compiled in-house for this guide.
- **Companion guides in this repository** — [Camera & Physics Prompting](camera-physics-prompting.md) (how to replace vague praise with executable camera, light and speed specs) and [Cross-Model Prompt Syntax](cross-model-syntax.md) (how to reshape the same prompt for different model families).
- **No third-party material** — no original script, prompt, scenario or translated text from any other creator is reproduced in this document.

> This document is released under the repository's **MIT License** (see [LICENSE](../LICENSE)). It is an independent write-up: all templates and examples are generic and original to this repository.
