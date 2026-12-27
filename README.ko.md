<div align="center">

# Awesome AI 영상 프롬프트

**저작권 걱정 없는 AI 영상 프롬프트 엔지니어링 큐레이션 가이드 — 30개 모델, 치트시트 1장, 라이선스 검증 Muse 프롬프트 94건(출처 표기 완비).**

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Models](https://img.shields.io/badge/models-30-4f46e5.svg)](#모델-비교-매트릭스)
[![Prompts](https://img.shields.io/badge/prompts-22%2C816-f97316.svg)](https://dxstudio.dev/prompts/)
[![MCP server](https://img.shields.io/badge/MCP-server-111827.svg)](mcp/README.md)
[![GitHub stars](https://img.shields.io/github/stars/dxstudiobiz-oss/awesome-ai-video-prompts?style=social)](https://github.com/dxstudiobiz-oss/awesome-ai-video-prompts/stargazers)

[라이브 갤러리](https://dxstudio.dev/prompts/) · [트렌드 레이더](https://dxstudio.dev/radar/) · [모델 가이드](https://dxstudio.dev/prompts/models/) · [디자인 스타일](https://dxstudio.dev/styles/) · [English](README.md) · [日本語](README.ja.md)

</div>

---

## 스폰서

> **Founding Sponsor — 1자리 한정, 월 $49.**
> [MotionPrompt](https://dxstudio.dev/prompts/)(영상 프롬프트 22,816건)와 [Styles](https://dxstudio.dev/styles/)(DESIGN.md 752종)의 단독 배너에 AI 툴·모델 API·크리에이터 제품을 노출합니다. 기간 자유, 언제든 해지.
> **→ [Founding Sponsor 자리 신청 — 월 $49](https://dxstudio.dev/sponsor/?lang=ko)**
>
> **MCP 실적:** MotionPrompt MCP는 **Serverdex AI & Agents 4,109개 중 #6**, **Official MCP Registry active 등록** — [레지스트리 항목](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.dxstudiobiz-oss%2Fmotionprompt-mcp).

---

## 무엇인가요?

직접 고른 큐레이션 리스트이며, **프롬프트 복사본 모음이 아닙니다**. 모든 프롬프트의 권리는 원작자에게 있습니다. 이 저장소는 공식 문서, 오픈 라이선스 컬렉션, 라이브 검색으로 연결하고, [muse/](muse/)에 있는 MIT / CC BY 4.0 Muse 부분집합만 원작자·원문 링크·라이선스 표기와 함께 원문 그대로 수록합니다.

- **30개 모델 비교 매트릭스** — 실시간 프롬프트 건수 포함
- **프롬프트 구조 치트시트**와 모델을 가리지 않고 통하는 8가지 원칙
- **심화 가이드: [카메라·물리 언어로 프롬프트 쓰기](guides/camera-physics-prompting.md)** — 빈 수식어를 렌즈·조명·물리·속도 언어로 바꾸는 방법
- **토픽 컬렉션** — 원클릭 필터: Fashion Close-Up, Selfie Vlog, Cinematic Story, Dance, Documentary, Transitions, Anime …
- **공식 프롬프트 가이드 엄선** — OpenAI, Google, Kuaishou, ByteDance, Meta, MiniMax, Alibaba, Vidu, LTX, OpenMOSS, Character.AI, xAI
- **커뮤니티 MIT / CC 라이선스 오픈 컬렉션** — 출처 표기와 링크만
- **흡수한 Muse 프롬프트 데이터셋** — Muse 프롬프트 94건(CC BY 4.0 89 + MIT 5), 항목마다 원작자·원문 링크·라이선스 표기 — [muse/](muse/)
- **흡수한 코드 영상 스타일·에이전트 스킬** — 비디오 스타일 834종(MIT · Apache-2.0) [video-styles/](video-styles/), 애니메이션·영상 스킬 37종 [animation-skills/](animation-skills/)
- **흡수한 게임 개발 에이전트·스킬·지침서** — Claude-Code-Game-Studios 에이전트 49종 + 슬래시 명령 78종(MIT), godogen 엔진·에셋 스킬 2종(MIT), OpenGame 장르 설계 지침서 8편(Apache-2.0) [game-dev-skills/](game-dev-skills/)
- **의존성 없는 MCP 서버** — 코딩 에이전트가 도구 호출 1번으로 22,816건을 검색

### 목차

- [라이브 갤러리](#라이브-갤러리)
- [토픽 컬렉션](#토픽-컬렉션)
- [프롬프트 구조 치트시트](#프롬프트-구조-치트시트)
- [프롬프트 작성 8원칙](#프롬프트-작성-8원칙)
- [가이드](#가이드)
- [모델 비교 매트릭스](#모델-비교-매트릭스)
- [카테고리별 프롬프트 레시피](#카테고리별-프롬프트-레시피)
- [공식 프롬프트 가이드](#공식-프롬프트-가이드)
- [커뮤니티 MIT 라이선스 오픈 컬렉션](#커뮤니티-mit-라이선스-오픈-컬렉션)
- [흡수한 Muse 프롬프트 데이터셋](#흡수한-muse-프롬프트-데이터셋)
- [흡수한 게임 개발 에이전트·스킬·지침서](#흡수한-게임-개발-에이전트스킬지침서)
- [관련 오픈 리소스](#관련-오픈-리소스)
- [MCP 서버](#mcp-서버)
- [기여하기](#기여하기)
- [라이선스와 저작권](#라이선스와-저작권)

---

## 라이브 갤러리

**[MotionPrompt → dxstudio.dev/prompts/](https://dxstudio.dev/prompts/)** — **30개 모델, 26개 카테고리, AI 영상과 원본 프롬프트 22,816건**. 무료, 로그인 불필요.

- **모델·길이·화면비·해상도·생성 방식**(텍스트→영상 / 이미지→영상)·**출처**로 필터
- 같은 프롬프트를 다른 모델로 만든 결과를 **비교**
- 프롬프트 **리믹스** — 복사 전에 주제·카메라 무빙·조명·화면비·분위기 교체
- 모델별 가이드: [모델 가이드 목록](https://dxstudio.dev/prompts/models/) — [Seedance 2.0](https://dxstudio.dev/prompts/models/seedance-2-0/) · [Kling 3.0 Omni](https://dxstudio.dev/prompts/models/kling-3-0-omni/) · [Veo 3.1](https://dxstudio.dev/prompts/models/veo-3-1/) · [Sora 2](https://dxstudio.dev/prompts/models/sora-2/) · [Grok Imagine Video](https://dxstudio.dev/prompts/models/grok-imagine-video/) · [Muse Video](https://dxstudio.dev/prompts/models/muse-video/) · [Muse Video 2](https://dxstudio.dev/prompts/models/muse-video-2/)
- 지금 뜨는 모델 확인: **[Prompt Trend Radar → dxstudio.dev/radar/](https://dxstudio.dev/radar/)**
- 영상과 함께 랜딩도 만든다면: **[Styles → dxstudio.dev/styles/](https://dxstudio.dev/styles/)** — 실제 웹 디자인 752종의 `DESIGN.md`(라이트 535·다크 217)를 Cursor·Claude Code·Codex에 붙여넣기

> **데이터 스냅샷:** 아래 프롬프트 건수는 MotionPrompt 공개 카탈로그 매니페스트(`https://dxstudio.dev/prompts/data/manifest.json`, 버전 `20261224a`)를 **2026-12-24 KST** 기준으로 확인한 값입니다. 카탈로그는 [커뮤니티 MIT 라이선스 오픈 컬렉션](#커뮤니티-mit-라이선스-오픈-컬렉션)에 정리한 오픈 라이선스 출처만으로 구성됩니다.

---

## 토픽 컬렉션

한 번 누르면 해당 필터가 적용된 MotionPrompt가 열립니다. Radar 열에서 오늘 뜨는 모델을 확인하세요.

| 토픽 컬렉션 | 이런 걸 찾습니다 | MotionPrompt (원클릭 필터) | 라이브 트렌드 |
|---|---|---|---|
| **Fashion Close-Up** | 뷰티·스킨케어·에디토리얼 얼굴 클로즈업 | [얼굴 클로즈업 · 36](https://dxstudio.dev/prompts/?collection=face-closeup) · [인물 · 351](https://dxstudio.dev/prompts/?category=portrait) · [실사 여성 · 59](https://dxstudio.dev/prompts/?collection=realistic-women) | [Radar →](https://dxstudio.dev/radar/) |
| **Selfie Vlog** | 스마트폰 셀피, POV 브이로그, 여자친구 POV | [스마트폰 촬영 · 76](https://dxstudio.dev/prompts/?collection=smartphone) · [브이로그 · 421](https://dxstudio.dev/prompts/?category=vlog) · [여자친구 POV · 31](https://dxstudio.dev/prompts/?collection=girlfriend-pov) | [Radar →](https://dxstudio.dev/radar/) |
| **Cinematic Story** | 필름 룩, 원테이크, 예고편 | [시네마틱 · 6,408](https://dxstudio.dev/prompts/?category=cinematic) · [영화 예고편 · 264](https://dxstudio.dev/prompts/?category=movie_trailer) · [원테이크 · 74](https://dxstudio.dev/prompts/?collection=one-take) | [Radar →](https://dxstudio.dev/radar/) |
| **Dance** | 안무, 신체 움직임, 비트 동기화 컷 | [댄스 · 307](https://dxstudio.dev/prompts/?category=dance) · [뮤직비디오 · 180](https://dxstudio.dev/prompts/?category=music) | [Radar →](https://dxstudio.dev/radar/) |
| **Documentary** | 자연스럽고 관찰적인 다큐멘터리 영상 | [다큐멘터리 · 79](https://dxstudio.dev/prompts/?category=documentary) · [뉴스 · 261](https://dxstudio.dev/prompts/?category=news) | [Radar →](https://dxstudio.dev/radar/) |
| **Transitions** | 매치 컷, 모프, VFX 전환 | [전환 효과 · 300](https://dxstudio.dev/prompts/?category=effects) | [Radar →](https://dxstudio.dev/radar/) |
| **Anime** | 애니메이션, 2D 셀, 3D 애니, 양식화된 움직임 | [애니메이션 · 4,057](https://dxstudio.dev/prompts/?category=animation) | [Radar →](https://dxstudio.dev/radar/) |
| **Action** | 추격전, 스턴트, 물리에 기반한 타격 | [액션 · 2,173](https://dxstudio.dev/prompts/?category=action) | [Radar →](https://dxstudio.dev/radar/) |
| **Fantasy** | 크리처, 마법, 이세계 | [판타지 · 2,321](https://dxstudio.dev/prompts/?category=fantasy) | [Radar →](https://dxstudio.dev/radar/) |
| **ASMR** | 매크로 질감과 레이어드 사운드 | [ASMR · 305](https://dxstudio.dev/prompts/?category=asmr) | [Radar →](https://dxstudio.dev/radar/) |
| **Ads & Products** | 제품 히어로 샷, 브랜드 스팟 | [광고·제품 · 1,245](https://dxstudio.dev/prompts/?category=ads) | [Radar →](https://dxstudio.dev/radar/) |
| **Animals** | 야생동물, 반려동물, 미세 행동 | [동물 · 639](https://dxstudio.dev/prompts/?category=animals) | [Radar →](https://dxstudio.dev/radar/) |

팁: 필터는 URL에 담겨 있습니다(`?category=…`, `?collection=…`, `?model=…`). 북마크·공유가 가능하고, 키워드 검색은 갤러리 안의 검색창을 쓰세요.

---

## 프롬프트 구조 치트시트

2026년에 결과가 잘 나온 프롬프트는 대부분 같은 9개 칸으로 만들어진다. 위에서부터 채우되, 앞머리의 단어가 모델에 가장 크게 작용한다.

```
[Shot + angle], [camera move]: [subject + details] [action] in [setting], [lighting], [look]. [Timing]. Audio: [SFX / ambience / dialogue / music]. No text, no watermark.
```

| 칸 | 적을 내용 | 예시 |
|---|---|---|
| **Shot + angle** | 프레임 크기와 앵글 | `low-angle wide shot`, `over-the-shoulder medium close-up`, `macro` |
| **Camera move** | 한 샷에 무빙 하나 | `slow dolly-in`, `handheld tracking`, `orbit right`, `static tripod` |
| **Subject** | 누구/무엇 + 구체적 디테일 2~3개 | `a ceramicist in a clay-stained apron` |
| **Action** | 분명한 물리 동작 하나 | `steadies a wobbly clay bowl on the wheel` |
| **Setting** | 장소·시간대·날씨 | `sunlit studio, early morning, dust in the air` |
| **Light** | 광원과 질 | `soft window light from camera left` |
| **Look** | 렌즈, 필름/렌더 질감 | `50 mm, shallow depth of field, fine 35 mm grain` |
| **Timing** | 길이와 템포 | `4 seconds, slow push-in, one continuous take` |
| **Audio** | 대사·효과음·환경음·음악, 또는 `no music` | `Audio: soft wheel hum, wet clay slaps, no music` |
| **Constraints** | 나오면 안 되는 것·지켜야 할 것 | `no on-screen text, no watermark, no morphing` |

**텍스트→영상 예시**

```text
Close-up, 50 mm lens, shallow depth of field: a ceramicist's hands steady a wobbly clay bowl on a spinning wheel in a sunlit studio, fine dust drifting through the light. Slow push-in, 4 seconds, one continuous take. Audio: soft wheel hum, wet clay slaps, no music. No text, no watermark.
```

**대사 예시** (말하는 대사는 따옴표로 감싸고 화자별로 한 줄씩)

```text
Medium two-shot, 40 mm, handheld: two cooks in a narrow midnight kitchen plate noodles side by side. One says "More broth." The other shakes her head and slides the bowl away. Hard cut to a close-up of steam. Audio: bubbling pot, metallic clatter, quiet rain outside. No subtitles, no text.
```

---

## 프롬프트 작성 8원칙

1. **주제 + 동작을 맨 앞에.** "a beautiful epic ocean video"보다 "a lone surfer paddling into a grey dawn swell"이 낫습니다. 모델은 앞머리 단어에 가장 큰 가중치를 둡니다.
2. **한 프롬프트에 한 샷.** 프롬프트는 대본이 아니라 샷 리스트의 한 항목입니다. 긴 이야기는 4~8초 샷으로 나눠 이어 붙이거나, 멀티샷 문법을 지원하는 모델(Kling 3.0 Omni의 `shot 1, 3, …; shot 2, 5, …;` 스토리보드, Muse Video 2의 타임드 컷 등)을 쓰세요.
3. **카메라를 연출하세요.** 프레임 크기, 앵글, 그리고 샷당 무빙 하나. "Camera: slow dolly-in from a low angle"은 형용사 열 개의 값어치가 있습니다.
4. **원하는 소리를 쓰세요.** 네이티브 오디오 모델에는 대사를 따옴표로, 효과음은 동작 타이밍에 맞춰 하나씩 이름을 붙이고, 음악이 없어야 하면 `no music`이라고 명시하세요.
5. **규격 값은 UI/API에서.** 길이·해상도·화면비는 2026년 대부분 모델에서 파라미터입니다. 프롬프트는 내용 설명에 집중하세요.
6. **일관성은 레퍼런스로.** 얼굴·제품·세트를 유지하려면 매번 다시 설명하지 말고 참조 이미지나 요소(Wan reference-to-video, Kling Elements, Seedance 멀티모달 참조, Veo "ingredients")를 넘기세요.
7. **제약을 적으세요.** `no on-screen text`, `no logo`, `single continuous take`, `no morphing hands` — 명시적 부정이 "바라기"보다 잘 듣습니다.
8. **한 번에 변수 하나씩.** 카메라 → 조명 → 동작 순으로 바꾸고 나머지는 고정해 무엇이 결과를 움직였는지 확인하세요. Remix·비교 기능이 도움이 됩니다.

---

## 가이드

치트시트 너머로 들어가는 자체 실전 가이드:

- **[카메라·물리 언어로 프롬프트 쓰기](guides/camera-physics-prompting.md)** — "영화 같은", "고급스러운", "초고화질" 같은 빈 수식어를 렌즈·조명·물리·속도 언어로 바꾸는 치환표, 4단계 복제 체크리스트(하드 스펙 측정 → 좌표·실제 결함 읽기 → 샷 타입별 템플릿 → 모델별 함정), EN·KO·JA·ZH 요약을 담았습니다. Inspired by Eric ([@LiEvancool](https://x.com/LiEvancool)).
- **[모델별 프롬프트 문법: 크로스 모델 신택스](guides/cross-model-syntax.md)** — 한 장면을 8가지 프롬프트 형식 패밀리(Kling 라벨 블록, Wan 4블록, Veo 문단+오디오, Seedance 8요소 문단, HappyHorse 압축 문단, Hailuo 짧은 문장, Gemini Omni 지시문, Runway 편집 동사)로 바꿔 쓰는 방법. 라벨 대응표, 길이·오디오 규칙, 5개 형식으로 쓴 같은 장면 예시, 안전한 변환 절차, 공식 확인을 거친 Sora 2 API 종료 안내, EN·KO·JA·ZH 요약 수록. MIT 라이선스 [manallen/awesome-ai-video-prompts](https://github.com/manallen/awesome-ai-video-prompts)를 바탕으로 자체 문장으로 다시 썼습니다.
- **[15초 타임코드 POV 연출 가이드](guides/timecode-pov-directing.md)** — 0.00~15.00초를 일곱 타임코드 비트로 나눠 컷 없는 1인칭 POV 한 테이크로 연출하는 템플릿. 호흡·망설임·정지·미세 후퇴라는 카메라의 신체 연기, 복선 마이크로텔과 BGM 없는 정적, 현장 오디오 설계, 빛과 그림자 연속성, 바로 복사해 쓰는 빈칸 템플릿과 카페 주문 예시, 체크리스트, 한국어 요약 수록.

---

## 모델 비교 매트릭스

프롬프트 건수는 **2026-12-24** 기준 MotionPrompt 공개 카탈로그(매니페스트 `20261224a`) 스냅샷입니다. 모델명은 출처 데이터셋 표기를 따릅니다.

| 모델 | 개발사 | 프롬프트 | 알아둘 점 | 공식 |
|---|---|---:|---|---|
| **Seedance 2.0** | ByteDance | 8,200 | 통합 멀티모달 오디오·비디오 모델. 최대 15초 멀티샷, 텍스트+최대 이미지 9장·영상 3개·오디오 3개 참조, 2채널 오디오 | [seed.bytedance.com](https://seed.bytedance.com/en/seedance2_0) |
| **Seedance 2.5** | ByteDance | 860 | 4~30초, 최대 1080p, 참조 자산 최대 50개, 부분 편집, 동기화 오디오 — APIModels 764건 + Ofox 106건 | [seed.bytedance.com](https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5) |
| **HappyHorse 1.0** | Alibaba | 1,840 | T2V / I2V / reference-to-video, 3~15초, 720p·1080p | [happyhorse.com](https://www.happyhorse.com/) |
| **Seedance 1.0** | ByteDance | 1,543 | 1세대 Seedance. 짧은 시네마틱 영상 | [Dreamina](https://dreamina.capcut.com/tools/seedance-2-0) |
| **Grok Imagine Video** | xAI | 1,242 | 텍스트·이미지→영상, 네이티브 오디오, 1~15초, grok-imagine-video-1.5 최대 1080p | [grok.com/imagine](https://grok.com/imagine) |
| **Veo 3.1** | Google DeepMind | 1,169 | 4 / 6 / 8초, 720p·1080p·4K, 네이티브 오디오와 대사, 일관성용 참조 "ingredients" | [deepmind.google/models/veo](https://deepmind.google/models/veo/) |
| **Kling 3.0 Omni** | Kuaishou | 1,169 | 1회 최대 15초, 네이티브 오디오, 멀티샷 스토리보드, 요소·목소리 레퍼런스 | [Kling 3.0 Omni 가이드](https://kling.ai/quickstart/klingai-video-3-omni-model-user-guide) |
| **HappyHorse 1.1** | Alibaba | 1,169 | 1.0 대비 움직임·캐릭터 일관성·오디오 동기화 강화, 3~15초, 720p/1080p | [Alibaba Cloud](https://www.alibabacloud.com/blog/happyhorse-gets-stronger-motion-expressiveness-higher-generation-consistency-and-enhanced-visual-quality_603293) |
| **Vidu Q2 Pro** | Shengshu | 654 | Reference-to-video, 스타일라이즈드 스토리텔링 | [vidu.com](https://www.vidu.com/) |
| **Kling 3.0** | Kuaishou | 515 | 15초, 스토리보드 멀티샷, 네이티브 오디오(표준 티어) | [kling.ai](https://kling.ai/) |
| **Vidu Q3 Pro** | Shengshu | 515 | 1~16초, 오디오 동기화, 지능형 샷 전환, 최대 1080p | [Vidu 모델 맵](https://platform.vidu.com/docs/model-map) |
| **Hailuo 2.3** | MiniMax | 515 | 768p 6/10초, 1080p 6초, `[camera]` 명령 문법, 미세 표정에 강함 | [MiniMax](https://www.minimax.io/news/minimax-hailuo-23) |
| **Hailuo 3** (MiniMax H3) | MiniMax | 180 | 텍스트·이미지·참조→영상, 네이티브 오디오, 최대 15초 — Ofox 사례 | [MiniMax H3 모델 카드](https://huggingface.co/MiniMaxAI/MiniMax-H3) |
| **Ovi 11** | Character.AI (오픈소스) | 235 | 영상+오디오 동시 생성, 960×960 10초, Apache-2.0 가중치 | [github.com/Character-AI/Ovi](https://github.com/Character-AI/Ovi) |
| **Wan 2.2 + Foley** | Alibaba | 235 | 모델이 생성한 폴리 효과음을 얹은 Wan 클립 | [wan.video](https://wan.video/) |
| **LTX-2.3** | Lightricks | 235 | 오픈 가중치, 최대 4K, 6~20초(fast 티어), 네이티브 세로·오디오 | [docs.ltx.io](https://docs.ltx.io/models/ltx-2-3/) |
| **MOVA 360p (Emu3.5)** | OpenMOSS / MOSS AI | 235 | 오픈소스 영상+오디오 동기 모델, 360p, 8초 | [github.com/OpenMOSS/MOVA](https://github.com/OpenMOSS/MOVA) |
| **LTX-2** | Lightricks | 235 | 이전 세대 LTX, 아카이브 프롬프트 | [ltx.io](https://ltx.io/) |
| **MOVA 360p (NanoBanana 2)** | OpenMOSS / MOSS AI | 235 | 출처 데이터셋의 두 번째 360p MOVA 변형 | [github.com/OpenMOSS/MOVA](https://github.com/OpenMOSS/MOVA) |
| **Veo 3.1 Fast** | Google DeepMind | 234 | 더 빠르고 저렴한 Veo 3.1 티어 | [Google Flow](https://flow.google.com/) |
| **Veo 3.1 Quality** | Google DeepMind | 234 | 고충실도 Veo 3.1 티어 | [deepmind.google/models/veo](https://deepmind.google/models/veo/) |
| **Seedance 1.5 Pro** | ByteDance | 232 | 1080p, 멀티샷, 오디오 | [Dreamina](https://dreamina.capcut.com/tools/seedance-2-0) |
| **Kling 2.6** | Kuaishou | 227 | 이전 세대 Kling. Kling 3.0으로 업그레이드 | [kling.ai](https://kling.ai/) |
| **Sora 2** | OpenAI | 219 | 동기화된 대사·효과음, 물리 표현에 강점. ⚠️ **서비스 종료** — 앱 2026-04-26, API 2026-09-24. 프롬프트는 참고 자료로 유용 | [OpenAI Sora 2](https://openai.com/index/sora-2/) |
| **Wan 2.6** | Alibaba | 218 | 멀티샷 스토리텔링, 최대 15초, 목소리 포함 reference-to-video | [Alibaba Cloud](https://www.alibabacloud.com/en/press-room/alibaba-unveils-wan2-6-series-enabling-everyone) |
| **Wan 3.0** | Alibaba | 139 | 2~30초, 최대 1080p, 참조·첫/마지막 프레임·편집·연장 워크플로 — Ofox 사례 | [Wan 3.0 쇼케이스](https://www.aliyun.com/benefit/scene/wan) |
| **Muse Video** | Meta | 207 | Meta Superintelligence Labs의 네이티브 오디오 영상 모델. 9:16 실사 스마트폰 풍 사례가 많음 | [Meta AI](https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/) · [fal.ai](https://fal.ai/muse-video-2) |
| **Gemini Omni 1.0** | Google | 66 | Gemini Omni Flash: 영상 생성 + 대화식 영상 편집. Gemini 앱의 Veo를 대체 | [Google Blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni/) |
| **Muse Video 2** | Meta | 48 | 2026-12-17 공개된 2세대 Muse 영상 모델. 타임드 멀티샷 컷과 네이티브 오디오 | [research.meta.ai](https://research.meta.ai/blog/muse-video2-and-image2) · [fal.ai](https://fal.ai/muse-video-2) |
| **Muse Image** | Meta | 11 | Muse Video의 정지 이미지 모델(첫 프레임·참조 이미지용) | [fal.ai/muse-image](https://fal.ai/muse-image) |

<sub>합계 **30개** 모델 · **22,816건**. 건수는 카탈로그가 갱신되면 달라지므로 최신 수치는 라이브 매니페스트나 갤러리에서 확인하세요.</sub>

---

## 카테고리별 프롬프트 레시피

MotionPrompt 각 카테고리에서 결과가 좋은 프롬프트가 공통적으로 어떻게 쓰이는지 (카테고리 건수는 같은 2026-12-24 기준).

| 카테고리 | 건수 | 레시피 |
|---|---:|---|
| **시네마틱** | 6,408 | 포맷과 렌즈로 시작(`anamorphic 2.39:1, 24 mm wide`), 동기가 분명한 카메라 무빙 하나, 실제 광원 하나를 지목하고 `no text, no watermark`로 마무리. |
| **애니메이션** | 4,057 | 매체를 명시(2D 셀, 3D 렌더, 스톱모션, 애니). 모든 샷에 같은 캐릭터 묘사를 반복하고 과장된 타이밍을 요청. |
| **판타지** | 2,321 | 크리처·소재의 물리를 묘사(`translucent wings catch rim light`), 익숙한 물체로 스케일 제시. |
| **액션** | 2,173 | 한 클립에 한 박자: 예비동작 → 충격 → 후속 동작. 파편·먼지·반응 컷으로 무게감. |
| **광고·제품** | 1,245 | 히어로 샷, 3점 조명, 매크로 디테일. 화면 속 텍스트는 생성에 맡기지 말고(글자가 뭉개짐) 후합성. |
| **코미디** | 752 | 데드팬 연기 + 리액션 클로즈업. 대사는 화자와 함께 따옴표로, 펀치 타이밍 지정. |
| **동물** | 639 | 종 + 털 + 구체적 미세 행동(`ears flick, paws knead`). 망원 야생 다큐멘터리 룩. |
| **스포츠** | 616 | 연속 액션 샷. 몸의 역학과 장비 접촉을 묘사하고 임팩트 순간 슬로모션 요청. |
| **요리** | 408 | 질감과 소리를 겹치기(`wet sizzle, crust crack`). 탑뷰 또는 45° 매크로 + 따뜻한 실사 조명. |
| **ASMR** | 305 | 초근접 매크로, 질감 중심 동작 하나, 모든 소리 레이어를 명시적으로 나열. |
| **공포·스릴러** | 308 | 여백과 깜빡이는 실사 조명, 반전은 마지막 1초까지 끌기. |
| **인물** | 351 | 얼굴 클로즈업. 피부 질감과 미세 표정 요청(`no beauty filter, no soft focus`), 부드러운 키 라이트. |

---

## 공식 프롬프트 가이드

모델 개발사가 직접 내놓은 1차 자료입니다. 최신 제한은 모델 페이지에서 다시 확인하세요.

**OpenAI — Sora 2** (아카이브. Sora 앱 2026-04-26, API 2026-09-24 종료)
- [Sora 2 Prompting Guide](https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide) — 프롬프트 구조, 대사 블록, 캐릭터 참조
- [Sora 2 발표](https://openai.com/index/sora-2/)

**Google — Veo 3.1 & Gemini Omni**
- [The ultimate prompting guide for Veo 3.1 (Google Cloud)](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1)
- [Veo 모델 페이지 (Google DeepMind)](https://deepmind.google/models/veo/)
- [Introducing Gemini Omni (Google Blog)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni/)

**Kuaishou — Kling**
- [Kling VIDEO 3.0 Omni 모델 사용자 가이드](https://kling.ai/quickstart/klingai-video-3-omni-model-user-guide)

**ByteDance — Seedance**
- [Seedance 2.0 공식 런치](https://seed.bytedance.com/en/blog/seedance-2-0-official-launch)
- [Seedance 2.0 모델 페이지](https://seed.bytedance.com/en/seedance2_0)

**Meta — Muse Video & Muse Image**
- [Introducing Muse Image and Muse Video](https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/)
- [Introducing Muse Video 2 and Muse Image 2](https://research.meta.ai/blog/muse-video2-and-image2)
- [Muse Video 2 (fal.ai)](https://fal.ai/muse-video-2)

**Alibaba — Wan & HappyHorse**
- [Alibaba unveils Wan2.6 series](https://www.alibabacloud.com/en/press-room/alibaba-unveils-wan2-6-series-enabling-everyone)
- [HappyHorse 1.1 릴리스 노트](https://www.alibabacloud.com/blog/happyhorse-gets-stronger-motion-expressiveness-higher-generation-consistency-and-enhanced-visual-quality_603293)

**MiniMax — Hailuo**
- [MiniMax Hailuo 2.3](https://www.minimax.io/news/minimax-hailuo-23)

**Shengshu — Vidu**
- [Vidu 모델 맵 / API 레퍼런스](https://platform.vidu.com/docs/model-map)

**Lightricks — LTX**
- [LTX-2.3 문서](https://docs.ltx.io/models/ltx-2-3/)

**xAI — Grok Imagine**
- [Grok 영상 API 개요](https://docs.grok.com/developers/model-capabilities/video/overview)

**오픈소스 모델**
- [OpenMOSS / MOVA](https://github.com/OpenMOSS/MOVA) — 영상+오디오 동기 생성, Apache-2.0
- [Character.AI / Ovi](https://github.com/Character-AI/Ovi) — 듀얼 백본 오디오·비디오 모델, Apache-2.0

---

## 커뮤니티 MIT 라이선스 오픈 컬렉션

> **주목할 MIT 컬렉션 — [museaigen/awesome-muse-prompts](https://github.com/museaigen/awesome-muse-prompts)** · ⭐ 1,717 · **MIT License**
> 시각적 미리보기, 출처, 구조화된 JSON 데이터셋, 온라인 생성 원클릭까지 갖춘 Muse Image & Muse Video 프롬프트 컬렉션. Muse AI Generator가 운영합니다. 공식 출처로 표기하고, 새로 더할 5건을 출처 표기와 함께 [muse/](muse/)에 흡수합니다(MIT).

이 목록이 연결하는 다른 오픈 컬렉션입니다. 라이선스는 **큐레이션/데이터셋 메타데이터**에 적용되고, 각 프롬프트와 영상의 권리는 원작자에게 있습니다. 상업 이용 전에 출처의 조건을 확인하세요.

| 컬렉션 | 라이선스 | 출처 | 링크 |
|---|---|---|---|
| **awesome-muse-prompts** · <sub>[muse/](muse/)에 새 프롬프트 5건 흡수(MIT, 출처 표기)</sub> | MIT | Muse AI Generator | [github.com/museaigen/awesome-muse-prompts](https://github.com/museaigen/awesome-muse-prompts) |
| **awesome-seedance-2-prompts** | CC BY 4.0 | YouMind OpenLab | [github.com/YouMind-OpenLab/awesome-seedance-2-prompts](https://github.com/YouMind-OpenLab/awesome-seedance-2-prompts) |
| **awesome-grok-imagine-prompts** | CC BY 4.0 | YouMind OpenLab | [github.com/YouMind-OpenLab/awesome-grok-imagine-prompts](https://github.com/YouMind-OpenLab/awesome-grok-imagine-prompts) |
| **awesome-muse-video-2-videos** | MIT(큐레이션, 미디어 권리 유보) | mofa-si | [github.com/mofa-si/awesome-muse-video-2-videos](https://github.com/mofa-si/awesome-muse-video-2-videos) |
| **APIModels Muse Prompts** · <sub>[muse/](muse/)에 새 프롬프트 89건 흡수(CC BY 4.0, 출처 표기)</sub> | CC BY 4.0(큐레이션 데이터) | apimodels.app | [github.com/apimodels/muse-video-prompts](https://github.com/apimodels/muse-video-prompts) |
| **Microsoft AVGen-Bench** | MIT | Microsoft AVGen-Bench contributors | [huggingface.co/datasets/microsoft/AVGen-Bench](https://huggingface.co/datasets/microsoft/AVGen-Bench) |
| **Goku OpenLab Seedance 2 prompts** | CC BY 4.0 | Goku OpenLab | [huggingface.co/datasets/GokuScraper/seedance-2-prompts-datasets](https://huggingface.co/datasets/GokuScraper/seedance-2-prompts-datasets) |
| **FilmBench** | Apache-2.0 | FilmBench contributors | [huggingface.co/datasets/skylenage/FilmBench](https://huggingface.co/datasets/skylenage/FilmBench) |
| **awesome-seedance2.5-prompts** (apimodels) · <sub>MotionPrompt에 편입한 Seedance 2.5 프롬프트 764건 — X·Civitai 원작자 189명, 원본 게시물 링크 포함. reconstructed 6건과 재생 불가·중복 항목 제외</sub> | CC BY 4.0(데이터, 프롬프트는 출처 표기 인용) · MIT(코드) | APIModels (apimodels.app) | [github.com/apimodels/awesome-seedance2.5-prompts](https://github.com/apimodels/awesome-seedance2.5-prompts) |
| **awesome-ai-video-prompts** (ofoxai) · <sub>Seedance 2.5·Hailuo 3·Wan 3.0 사례 425건 편입 — 영상·미리보기 프레임은 ofox.ai 제공</sub> | CC0 1.0(큐레이션, 프롬프트·미디어 권리는 원작자) | Ofox (ofox.ai) | [github.com/ofoxai/awesome-ai-video-prompts](https://github.com/ofoxai/awesome-ai-video-prompts) |
| **lemgen-trending-prompts** · <sub>Seedance 2.0 영상 프롬프트 355건 편입(영상 항목 1,736건 확인: 1,353건은 이미 MotionPrompt에 있고 28건 제외)</sub> | MIT(데이터셋, 미디어 권리 유보) | LemGen · C Dance AI | [github.com/aithink001/lemgen-trending-prompts](https://github.com/aithink001/lemgen-trending-prompts) |
| **awesome-happy-horse-1-prompts** · <sub>링크만 연결 — 저장소 README는 905건을 적었지만 실제 스냅샷은 138건이고, 전부 "Atlas Cloud Prompt Library"로만 귀속되며 원작자 링크·영상 출력이 없어 MotionPrompt에 편입하지 않음</sub> | MIT | Toolcentral-ai / Image Prompt Gallery | [github.com/Toolcentral-ai/awesome-happy-horse-1-prompts](https://github.com/Toolcentral-ai/awesome-happy-horse-1-prompts) |
| **awesome-ai-video-benchmarks** · <sub>링크만 연결 — Seedance 2.5·Kling 4.0·Veo 3.1·Runway Gen-4.5용 표준 벤치마크 프롬프트 50건(영상 30·이미지 20). 생성 영상이 없는 프롬프트 전용이라 영상 갤러리에는 편입하지 않음</sub> | MIT | Wery AI | [github.com/WeryAI-Developer/awesome-ai-video-benchmarks](https://github.com/WeryAI-Developer/awesome-ai-video-benchmarks) |
| **awesome-muse-video-2-prompts** · ⭐ 47<br><sub>MIT 상위 저장소 7곳에서 모은 Muse Video 2 사례 1,530건(전문 프롬프트 695건), JSON + Markdown, 매일 자동 동기화</sub> | MIT(큐레이션, 프롬프트·영상 권리는 원작자에게) | xianyu110 | [github.com/xianyu110/awesome-muse-video-2-prompts](https://github.com/xianyu110/awesome-muse-video-2-prompts) |
| **visual-skills** · ⭐ 995<br><sub>AI 영상 연출용 Claude Skill 2종: Seedance 2.5, Kling 3.0, Veo 3.1, Nano Banana 3, GPT Image 2.6의 영상·이미지 프롬프트 문법</sub> | CC BY 4.0(출처 표기 필수) | Serge Shima | [github.com/smixs/visual-skills](https://github.com/smixs/visual-skills) |
| **china** · ⭐ 663<br><sub>코딩 에이전트로 만든 24초 오픈소스 단편 영화 — 코드·프롬프트·작업 기록</sub> | MIT | zahT3 | [github.com/zahT3/china](https://github.com/zahT3/china) |
| **awesome-nano-banana-pro-prompts** · ⭐ 14k+<br><sub>Nano Banana Pro 이미지 프롬프트 모음. 각 프롬프트에 X 원작자 출처 표기</sub> | CC BY 4.0 | YouMind OpenLab | [github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts) |
| **awesome-ai-video-prompts** (manallen) · ⭐ 2<br><sub>10개 장면을 9개 모델로 비교한 큐레이션 프롬프트 90건 + MIT 컬렉션 10곳에서 가져온 출처 표기 프롬프트 2,509건, 의존성 없는 프롬프트 변환·검사 CLI 포함</sub> | MIT | FreeCreate (manallen) | [github.com/manallen/awesome-ai-video-prompts](https://github.com/manallen/awesome-ai-video-prompts) |
| **awesome-seedance-prompts** (opensource-works) · ⭐ 1<br><sub>X에 올라오는 Seedance 영상을 원본 프롬프트·작성자 출처·원문 링크와 함께 모은 인덱스 — 아웃바운드 링크만 걸며 항목을 복사하지 않습니다</sub> | MIT(코드·큐레이션만, 수록된 X 게시물·프롬프트·영상 권리는 원작자에게) | opensource-works | [github.com/opensource-works/awesome-seedance-prompts](https://github.com/opensource-works/awesome-seedance-prompts) |
| **ai-filmmaking-camera-control-seedance-2-5** · ⭐ 840<br><sub>three.js 코드로 만든 3D 카메라로 Seedance 2.5 카메라 무빙을 연출하는 137개 시네마틱 카메라 무빙·템플릿 — 템플릿마다 줄무늬 필(pill) 3D 참조 영상(`pill.mp4`), 프롬프트, 결과물을 담고 Tein MCP·API 설정 포함</sub> | MIT | Sirio Berati (TEIN AI) | [github.com/sirioberati/ai-filmmaking-camera-control-seedance-2-5](https://github.com/sirioberati/ai-filmmaking-camera-control-seedance-2-5) |

MotionPrompt의 22,816건 카탈로그는 이 오픈 라이선스 출처 13곳만으로 구성되며, 출처 표기와 라이선스 파일을 데이터와 함께 보관합니다.

---

## 흡수한 Muse 프롬프트 데이터셋

라이선스를 검증한 오픈 컬렉션 2곳의 SFW Muse 프롬프트 94건을 [muse/](muse/)에 바로 쓸 수 있는 JSON으로 보관합니다 — MotionPrompt 카탈로그 스냅샷 `20261224a`에 **아직 없는** 항목만입니다. 모든 항목에 원작자, 원문 게시물 링크, 출처 저장소, 라이선스가 붙습니다.

| 데이터셋 | 라이선스 | 프롬프트 | 파일 |
|---|---|---:|---|
| APIModels Muse Video Prompts — 새 항목 부분집합 | CC BY 4.0 | 89 | [muse/apimodels-muse-video-prompts.json](muse/apimodels-muse-video-prompts.json) |
| awesome-muse-prompts — 새 항목 부분집합 | MIT | 5 | [muse/awesome-muse-prompts.json](muse/awesome-muse-prompts.json) |

선별: 원본 337건(205 + 132) → −16 NSFW / 수영복·노출 항목 → −17 두 저장소 간 중복 → −210 MotionPrompt 카탈로그 기존재 → **새 항목 94건**. 프롬프트 원문은 그대로 두고 부분집합 선별과 메타데이터만 정리했습니다. 필터·중복 제거 대장: [muse/manifest.json](muse/manifest.json) · 폴더 안내: [muse/README.md](muse/README.md) · 출처 표기와 라이선스 전문: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

---

## 흡수한 코드 영상 스타일·애니메이션 스킬

라이선스를 확인한 두 오픈소스 컬렉션을 **텍스트만 원문 그대로** 흡수했습니다(코드·렌더·미디어 없음). 모두 MIT 또는 Apache-2.0이고, 각 폴더 옆에 라이선스 원문이 있습니다.

| 컬렉션 | 라이선스 | 항목 | 폴더 |
|---|---|---:|---|
| **비디오 스타일** — explainer-video 133 · cinecode 58 · cpp-3d-styles 630 · HyperFrames 프레임 프리셋 13 | MIT · Apache-2.0 | 834 | [video-styles/](video-styles/) |
| **애니메이션·영상 에이전트 스킬** — claude-animation-skills 16 · shorts-studio-skills 4 · papercraft · line-art-animation · rea-video · HyperFrames 14 | MIT · Apache-2.0 | 37 | [animation-skills/](animation-skills/) |

검색 가능한 라이브 사전: [비디오 스타일 →](https://dxstudio.dev/styles/video-styles/) · [영상 스킬 →](https://dxstudio.dev/agents/video-skills/). 출처·커밋·범위는 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) §4–12 참고.

---

## 흡수한 게임 개발 에이전트·스킬·지침서

라이선스를 확인한 게임 개발 오픈소스 컬렉션 3곳을 **마크다운 원문만** 흡수했습니다(훅·스크립트·템플릿·엔진·에셋·미디어 없음). 모두 MIT 또는 Apache-2.0이고, 각 폴더 옆에 라이선스 원문이 있습니다.

| 컬렉션 | 라이선스 | 항목 | 폴더 |
|---|---|---:|---|
| **Claude-Code-Game-Studios** — 에이전트 49종(리더십 3 · 부서장 8 · 전문가 23 · 엔진별 15) + 슬래시 명령 스킬 78종(마크다운 209개) | MIT | 127 | [game-dev-skills/claude-code-game-studios/](game-dev-skills/claude-code-game-studios/) |
| **godogen** — engine-guide(엔진 문서 7편) + asset-gen(api + motion) | MIT | 2 | [game-dev-skills/godogen/](game-dev-skills/godogen/) |
| **OpenGame** — GDD 핵심 규칙, 에셋 프로토콜, 디버그 프로토콜 + 장르 설계 가이드 5편 | Apache-2.0 | 8 | [game-dev-skills/opengame/](game-dev-skills/opengame/) |

검색 가능한 라이브 사전(카드마다 쉬운 용도 한 줄 + 복붙용 예시 명령): [게임 개발 스킬 →](https://dxstudio.dev/agents/game-dev-skills/). 출처·커밋·범위는 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) §13–15 · [game-dev-skills/README.md](game-dev-skills/README.md) 참고.

---

## 관련 오픈 리소스

AI 영상 제작 커뮤니티의 무료 리소스를 원작자 표기와 함께 소개합니다. 이 저장소는 링크만 걸며 내용은 복사·재배포하지 않으며, 이용 조건은 각 원작자의 것을 따릅니다.

| 리소스 | 출처 | 링크 |
|---|---|---|
| **Debayo AI Film Skills** — Claude·ChatGPT용 무료 AI 영상 제작 스킬 28종: 프롬프팅·보이스오버·연출(독자 제작 8종 + AI 감독 스킬 20종 큐레이션) | Debayo ([@debayo_xx](https://x.com/debayo_xx)) · [원글](https://x.com/debayo_xx/status/2135299326226124868) | [claude.ai/artifact/9bCCBMHrpoZHvwuzfrmPB7](https://claude.ai/artifact/9bCCBMHrpoZHvwuzfrmPB7) |
| **Awesome UI Motion** — 정확한 타이밍 토큰과 바로 붙여 넣는 AI 이식 프롬프트가 포함된 의존성 0개의 CSS/HTML UI 모션 프리셋 100종 ([라이브 미리보기](https://dxstudio.dev/motion/)) | DX STUDIO | [github.com/dxstudiobiz-oss/awesome-ui-motion](https://github.com/dxstudiobiz-oss/awesome-ui-motion) |

---

## MCP 서버

[`mcp/server.mjs`](mcp/server.mjs)는 의존성 없는 읽기 전용 **MCP 서버**(Node 18+)입니다. Claude Code, Cursor, Codex 등 MCP 클라이언트에서 MotionPrompt 공개 카탈로그를 쓸 수 있습니다.

| 도구 | 기능 |
|---|---|
| `search_prompts` | 22,816건을 모델·카테고리·화면비·길이·키워드로 필터 |
| `get_prompt` | 한 항목의 원문 프롬프트 텍스트와 출처 링크 반환 |
| `list_models` | 모델명과 프롬프트 건수 |
| `catalog_stats` | 카탈로그 합계와 스냅샷 버전 |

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

도구 매개변수와 참조하는 공개 JSON 엔드포인트는 [mcp/README.md](mcp/README.md)를 보세요.

---

## 기여하기

Pull Request와 제안을 환영합니다 — **[프롬프트 제출](https://github.com/dxstudiobiz-oss/awesome-ai-video-prompts/issues/new?template=submit-prompt.yml)** 이슈를 열거나 먼저 [CONTRIBUTING.md](CONTRIBUTING.md)를 읽어 주세요. 요지는 세 가지: 직접 쓴 프롬프트나 MIT / CC / 퍼블릭 도메인 출처(출처 표기 필수)만 공유할 것, 권리가 없는 타사 텍스트·이미지를 붙이지 말 것, 공식 링크만 넣고 제휴 스팸은 금지.

---

## 라이선스와 저작권

- 이 저장소의 자체 글·표·코드는 **MIT License**로 배포합니다 — [LICENSE](LICENSE) 참고.
- 이 저장소는 제3자의 프롬프트나 이미지를 호스팅하거나 전재하지 **않습니다**. 단 하나의 예외는 [muse/](muse/) 아래의 CC BY 4.0·MIT Muse 프롬프트 부분집합으로, 원작자 표기와 라이선스와 함께 원문 그대로 수록합니다 — [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 참고. 그 밖의 링크는 공식 문서와 오픈 라이선스 출처를 가리키며, 프롬프트와 미디어의 권리는 모두 원작자에게 있습니다.
- 모델 이름·로고·상표는 각 소유자에게 있습니다. 이 목록은 독립적이며 OpenAI, Google, Kuaishou, ByteDance, Meta, MiniMax, Alibaba, Vidu, Lightricks, Character.AI, xAI, MOSS와 제휴 관계가 아닙니다.

---

<div align="center">

Made by [DX STUDIO](https://dxstudio.dev/) · [스폰서](https://dxstudio.dev/sponsor/?lang=ko) · [English](README.md) · [日本語](README.ja.md)

</div>
