<div align="center">

# Awesome AI 動画プロンプト

**著作権セーフな AI 動画プロンプトエンジニアリングのキュレーションガイド — 30モデル、チートシート1枚、ライセンス検証済み Muse プロンプト 94 件（クレジット完全）。**

[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Models](https://img.shields.io/badge/models-30-4f46e5.svg)](#モデル比較マトリクス)
[![Prompts](https://img.shields.io/badge/prompts-22%2C816-f97316.svg)](https://dxstudio.dev/prompts/)
[![MCP server](https://img.shields.io/badge/MCP-server-111827.svg)](mcp/README.md)
[![GitHub stars](https://img.shields.io/github/stars/dxstudiobiz-oss/awesome-ai-video-prompts?style=social)](https://github.com/dxstudiobiz-oss/awesome-ai-video-prompts/stargazers)

[ライブギャラリー](https://dxstudio.dev/prompts/) · [トレンドレーダー](https://dxstudio.dev/radar/) · [モデルガイド](https://dxstudio.dev/prompts/models/) · [デザインスタイル](https://dxstudio.dev/styles/) · [English](README.md) · [한국어](README.ko.md)

</div>

---

## スポンサー

> **Founding Sponsor — 1枠のみ、月額 $49。**
> [MotionPrompt](https://dxstudio.dev/prompts/)（動画プロンプト 22,816 件）と [Styles](https://dxstudio.dev/styles/)（DESIGN.md 752 件）の単独バナーに、あなたの AI ツール・モデル API・クリエイター向けプロダクトを掲載。期間は自由、いつでも解約可能。
> **→ [Founding Sponsor に申し込む — 月額 $49](https://dxstudio.dev/sponsor/?lang=ja)**
>
> **MCP 実績:** MotionPrompt MCP は **Serverdex の AI & Agents 4,109 件中 #6**、**Official MCP Registry に active で登録済み** — [レジストリ登録](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.dxstudiobiz-oss%2Fmotionprompt-mcp)。

---

## これは何？

手仕事でキュレーションしたリストであり、**プロンプトの転載集ではありません**。プロンプトの権利はすべて原作者に帰属します。本リポジトリは公式ドキュメント・オープンライセンスのコレクション・ライブ検索へリンクし、[muse/](muse/) にある MIT / CC BY 4.0 の Muse 部分集合だけを、原作者・元ポストへのリンク・ライセンス表示つきで原文どおり収録します。

- **30モデル比較マトリクス**（ライブのプロンプト件数つき）
- **プロンプト構造チートシート**と、モデルを問わず通用する8つの原則
- **深掘りガイド：[カメラと物理で書くプロンプティング](guides/camera-physics-prompting.md)** — 空っぽの褒め言葉をレンズ・照明・物理・速度の言葉に置き換える
- **トピックコレクション**（ワンクリックフィルター：Fashion Close-Up、Selfie Vlog、Cinematic Story、Dance、Documentary、Transitions、Anime …）
- **厳選した公式プロンプティングガイド** — OpenAI、Google、Kuaishou、ByteDance、Meta、MiniMax、Alibaba、Vidu、LTX、OpenMOSS、Character.AI、xAI
- **コミュニティの MIT / CC ライセンス・オープンコレクション**（クレジットとリンクつき）
- **取り込み済み Muse プロンプトデータセット** — Muse プロンプト 94 件（CC BY 4.0 89 + MIT 5）、各項目に原作者・元ポスト・ライセンス — [muse/](muse/)
- **取り込んだコード動画スタイル・エージェントスキル** — ビデオスタイル 834 種（MIT・Apache-2.0）[video-styles/](video-styles/)、アニメーション・動画スキル 37 種 [animation-skills/](animation-skills/)
- **取り込んだゲーム開発エージェント・スキル・ガイド** — Claude-Code-Game-Studios エージェント 49 種 + スラッシュコマンド 78 種（MIT）、godogen エンジン・アセットスキル 2 種（MIT）、OpenGame ジャンル設計ガイド 8 編（Apache-2.0）[game-dev-skills/](game-dev-skills/)
- **依存ゼロの MCP サーバー** — コーディングエージェントから 22,816 件のプロンプトを1回のツール呼び出しで検索

### 目次

- [ライブギャラリー](#ライブギャラリー)
- [トピックコレクション](#トピックコレクション)
- [プロンプト構造チートシート](#プロンプト構造チートシート)
- [プロンプティングの8原則](#プロンプティングの8原則)
- [ガイド](#ガイド)
- [モデル比較マトリクス](#モデル比較マトリクス)
- [カテゴリー別プロンプトレシピ](#カテゴリー別プロンプトレシピ)
- [公式プロンプティングガイド](#公式プロンプティングガイド)
- [コミュニティの MIT ライセンス・オープンコレクション](#コミュニティの-mit-ライセンスオープンコレクション)
- [取り込み済み Muse プロンプトデータセット](#取り込み済み-muse-プロンプトデータセット)
- [取り込んだゲーム開発エージェント・スキル・ガイド](#取り込んだゲーム開発エージェントスキルガイド)
- [関連オープンリソース](#関連オープンリソース)
- [MCP サーバー](#mcp-サーバー)
- [コントリビュート](#コントリビュート)
- [ライセンスと著作権](#ライセンスと著作権)

---

## ライブギャラリー

**[MotionPrompt → dxstudio.dev/prompts/](https://dxstudio.dev/prompts/)** — **30モデル・26カテゴリー、22,816 件の AI 動画と元のプロンプト**。無料・ログイン不要。

- **モデル・長さ・アスペクト比・解像度・生成方式**（テキスト→動画 / 画像→動画）・**出典**で絞り込み
- 同じプロンプトを別モデルで生成した結果を**比較**
- プロンプトを**リミックス** — 被写体・カメラワーク・照明・アスペクト比・雰囲気を差し替えてからコピー
- モデル別ガイド：[モデルガイド一覧](https://dxstudio.dev/prompts/models/) — [Seedance 2.0](https://dxstudio.dev/prompts/models/seedance-2-0/) · [Kling 3.0 Omni](https://dxstudio.dev/prompts/models/kling-3-0-omni/) · [Veo 3.1](https://dxstudio.dev/prompts/models/veo-3-1/) · [Sora 2](https://dxstudio.dev/prompts/models/sora-2/) · [Grok Imagine Video](https://dxstudio.dev/prompts/models/grok-imagine-video/) · [Muse Video](https://dxstudio.dev/prompts/models/muse-video/) · [Muse Video 2](https://dxstudio.dev/prompts/models/muse-video-2/)
- いま伸びているモデルを確認：**[Prompt Trend Radar → dxstudio.dev/radar/](https://dxstudio.dev/radar/)**
- 動画と合わせてページも作るなら：**[Styles → dxstudio.dev/styles/](https://dxstudio.dev/styles/)** — 実在するウェブデザイン 752 種の `DESIGN.md`（ライト 535・ダーク 217）を Cursor・Claude Code・Codex に貼るだけ

> **データのスナップショット：** 下記のプロンプト件数は MotionPrompt の公開カタログマニフェスト（`https://dxstudio.dev/prompts/data/manifest.json`、バージョン `20261224a`）を **2026-12-24 KST** 時点で確認した値です。カタログは [コミュニティの MIT ライセンス・オープンコレクション](#コミュニティの-mit-ライセンスオープンコレクション) に挙げたオープンライセンスの出典のみで構成されています。

---

## トピックコレクション

ワンクリックで MotionPrompt が該当フィルター適用済みで開きます。Radar 列から今日伸びているモデルを確認できます。

| トピックコレクション | こんなものが見つかります | MotionPrompt（ワンクリックフィルター） | ライブトレンド |
|---|---|---|---|
| **Fashion Close-Up** | ビューティー・スキンケア・エディトリアルな顔アップ | [顔アップ · 36](https://dxstudio.dev/prompts/?collection=face-closeup) · [人物 · 351](https://dxstudio.dev/prompts/?category=portrait) · [実写女性 · 59](https://dxstudio.dev/prompts/?collection=realistic-women) | [Radar →](https://dxstudio.dev/radar/) |
| **Selfie Vlog** | スマホ手持ち自撮り、POV ブイログ、彼女 POV | [スマホ撮影 · 76](https://dxstudio.dev/prompts/?collection=smartphone) · [ブイログ · 421](https://dxstudio.dev/prompts/?category=vlog) · [彼女POV · 31](https://dxstudio.dev/prompts/?collection=girlfriend-pov) | [Radar →](https://dxstudio.dev/radar/) |
| **Cinematic Story** | フィルムルック、ワンテイク、予告編 | [シネマティック · 6,408](https://dxstudio.dev/prompts/?category=cinematic) · [映画予告編 · 264](https://dxstudio.dev/prompts/?category=movie_trailer) · [ワンテイク · 74](https://dxstudio.dev/prompts/?collection=one-take) | [Radar →](https://dxstudio.dev/radar/) |
| **Dance** | 振付、身体の動き、ビート同期カット | [ダンス · 307](https://dxstudio.dev/prompts/?category=dance) · [ミュージックビデオ · 180](https://dxstudio.dev/prompts/?category=music) | [Radar →](https://dxstudio.dev/radar/) |
| **Documentary** | 自然で観察的なドキュメンタリー映像 | [ドキュメンタリー · 79](https://dxstudio.dev/prompts/?category=documentary) · [ニュース · 261](https://dxstudio.dev/prompts/?category=news) | [Radar →](https://dxstudio.dev/radar/) |
| **Transitions** | マッチカット、モーフィング、VFX トランジション | [トランジション · 300](https://dxstudio.dev/prompts/?category=effects) | [Radar →](https://dxstudio.dev/radar/) |
| **Anime** | アニメ、2D セル、3D アニメーション、様式化された動き | [アニメーション · 4,057](https://dxstudio.dev/prompts/?category=animation) | [Radar →](https://dxstudio.dev/radar/) |
| **Action** | チェイス、スタント、物理に基づく衝撃 | [アクション · 2,173](https://dxstudio.dev/prompts/?category=action) | [Radar →](https://dxstudio.dev/radar/) |
| **Fantasy** | クリーチャー、魔法、異世界 | [ファンタジー · 2,321](https://dxstudio.dev/prompts/?category=fantasy) | [Radar →](https://dxstudio.dev/radar/) |
| **ASMR** | マクロの質感と重ねた音 | [ASMR · 305](https://dxstudio.dev/prompts/?category=asmr) | [Radar →](https://dxstudio.dev/radar/) |
| **Ads & Products** | 商品ヒーローショット、ブランドスポット | [広告・商品 · 1,245](https://dxstudio.dev/prompts/?category=ads) | [Radar →](https://dxstudio.dev/radar/) |
| **Animals** | 野生動物、ペット、微細な仕草 | [動物 · 639](https://dxstudio.dev/prompts/?category=animals) | [Radar →](https://dxstudio.dev/radar/) |

ヒント：フィルターは URL に載っています（`?category=…`、`?collection=…`、`?model=…`）。ブックマークや共有が可能です。キーワード検索はギャラリー内の検索ボックスを使ってください。

---

## プロンプト構造チートシート

2026年の強いプロンプトは、ほぼ同じ9つのスロットから組み立てられています。上から順に埋めましょう — 冒頭の語句ほどモデルへの影響が大きくなります。

```
[Shot + angle], [camera move]: [subject + details] [action] in [setting], [lighting], [look]. [Timing]. Audio: [SFX / ambience / dialogue / music]. No text, no watermark.
```

| スロット | 書く内容 | 例 |
|---|---|---|
| **Shot + angle** | フレームサイズと角度 | `low-angle wide shot`、`over-the-shoulder medium close-up`、`macro` |
| **Camera move** | 1ショット1ムーブ | `slow dolly-in`、`handheld tracking`、`orbit right`、`static tripod` |
| **Subject** | 誰・何 + 具体的なディテール2〜3 | `a ceramicist in a clay-stained apron` |
| **Action** | はっきりした物理的な動作を1つ | `steadies a wobbly clay bowl on the wheel` |
| **Setting** | 場所・時間帯・天気 | `sunlit studio, early morning, dust in the air` |
| **Light** | 光源と質感 | `soft window light from camera left` |
| **Look** | レンズ、フィルム / レンダリングの質感 | `50 mm, shallow depth of field, fine 35 mm grain` |
| **Timing** | 長さとテンポ | `4 seconds, slow push-in, one continuous take` |
| **Audio** | セリフ・効果音・環境音・音楽（または `no music`） | `Audio: soft wheel hum, wet clay slaps, no music` |
| **Constraints** | 入れてはいけないもの・守るべき条件 | `no on-screen text, no watermark, no morphing` |

**テキスト→動画の例**

```text
Close-up, 50 mm lens, shallow depth of field: a ceramicist's hands steady a wobbly clay bowl on a spinning wheel in a sunlit studio, fine dust drifting through the light. Slow push-in, 4 seconds, one continuous take. Audio: soft wheel hum, wet clay slaps, no music. No text, no watermark.
```

**セリフの例**（話す台詞は引用符で囲み、話者ごとに1行）

```text
Medium two-shot, 40 mm, handheld: two cooks in a narrow midnight kitchen plate noodles side by side. One says "More broth." The other shakes her head and slides the bowl away. Hard cut to a close-up of steam. Audio: bubbling pot, metallic clatter, quiet rain outside. No subtitles, no text.
```

---

## プロンプティングの8原則

1. **最初に「被写体 + 動作」。**「a beautiful epic ocean video」より「a lone surfer paddling into a grey dawn swell」。モデルは冒頭の語を最も重く扱います。
2. **1プロンプト1ショット。** プロンプトは脚本ではなくショットリストの1項目。長い物語は 4〜8 秒のショットに分けて繋ぐか、マルチショット記法のあるモデル（例：Kling 3.0 Omni の `shot 1, 3, …; shot 2, 5, …;` ストーリーボード、Muse Video 2 のタイムドカット）を使いましょう。
3. **カメラを演出する。** フレームサイズ、角度、1ショットにつき1つのカメラムーブ。「Camera: slow dolly-in from a low angle」は形容詞10個分の価値があります。
4. **欲しい音を書く。** ネイティブ音声対応モデルではセリフを引用符で書き、効果音を動作のタイミングに合わせて名指しし、スコアが不要なら `no music` と明記します。
5. **コンテナの値は UI / API で指定。** 長さ・解像度・アスペクト比は 2026 年の多くのモデルではパラメーターです。プロンプトは内容の説明に徹します。
6. **同一性はリファレンスで。** 顔・商品・セットを一貫させるには、毎回説明し直すのではなく参照画像や要素（Wan reference-to-video、Kling Elements、Seedance のマルチモーダル参照、Veo の「ingredients」）を渡します。
7. **制約を明記する。** `no on-screen text`、`no logo`、`single continuous take`、`no morphing hands` — 明確な否定形は「願う」より効きます。
8. **一度に1変数ずつ試す。** カメラ → 照明 → 動作の順に変え、他は固定して何が結果を動かしたかを学びます。Remix・比較機能が役立ちます。

---

## ガイド

チートシートの先へ踏み込む独自の実践ガイド：

- **[カメラと物理で書くプロンプティング](guides/camera-physics-prompting.md)** — 「映画的」「高級感」「超高画質」のような空っぽの褒め言葉を、レンズ・照明・物理・速度の指令に置き換える方法。置換表、4ステップの再現チェックリスト（ハードスペック実測 → 座標と本物の瑕疵の読み取り → ショット別テンプレート → モデル別の落とし穴）、EN・KO・JA・ZH の要約つき。Inspired by Eric（[@LiEvancool](https://x.com/LiEvancool)）。
- **[モデル別プロンプト構文：クロスモデル・シンタックス](guides/cross-model-syntax.md)** — 1 つの場面を 8 つのプロンプト形式ファミリー（Kling のラベルブロック、Wan の 4 ブロック、Veo の段落＋音声、Seedance の 8 要素段落、HappyHorse の圧縮散文、Hailuo の短い文、Gemini Omni の指示文、Runway の編集動詞）へ書き直す方法。ラベル対応表、長さと音声のルール、5 つの方言で書いた同一場面の例、安全な移行手順、公式確認済みの Sora 2 API 終了の注記、EN・KO・JA・ZH 要約つき。MIT ライセンスの [manallen/awesome-ai-video-prompts](https://github.com/manallen/awesome-ai-video-prompts) を土台に独自の文章で書き直しました。
- **[15秒タイムコード POV 演出ガイド](guides/timecode-pov-directing.md)** — 0.00〜15.00 秒を7つのタイムコード・ビートに分け、カットなしの一人称 POV ワンテイクで演出するテンプレート。呼吸・ためらい・停止・わずかな後退というカメラ自身の身体演技、伏線のマイクロテルと BGM なしの静寂、現場音の設計、光と影の連続性、コピペ用の空欄テンプレートとカフェ注文の作例、チェックリスト、韓国語要約を収録。

---

## モデル比較マトリクス

プロンプト件数は **2026-12-24** 時点の MotionPrompt 公開カタログ（マニフェスト `20261224a`）のスナップショットです。モデル名は出典データセットの表記に従います。

| モデル | 開発元 | プロンプト数 | 特徴 | 公式 |
|---|---|---:|---|---|
| **Seedance 2.0** | ByteDance | 8,200 | 統合マルチモーダル音声映像モデル。最大15秒のマルチショット、テキスト＋最大9枚の画像・3本の動画・3本の音声を参照、2チャンネル音声 | [seed.bytedance.com](https://seed.bytedance.com/en/seedance2_0) |
| **Seedance 2.5** | ByteDance | 860 | 4〜30秒、最大1080p、参照アセット最大50点、局所編集、同期オーディオ — APIModels 764件＋Ofox 106件 | [seed.bytedance.com](https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5) |
| **HappyHorse 1.0** | Alibaba | 1,840 | T2V / I2V / reference-to-video、3〜15秒、720p・1080p | [happyhorse.com](https://www.happyhorse.com/) |
| **Seedance 1.0** | ByteDance | 1,543 | 初代 Seedance。短尺のシネマティック映像 | [Dreamina](https://dreamina.capcut.com/tools/seedance-2-0) |
| **Grok Imagine Video** | xAI | 1,242 | テキスト・画像から動画、ネイティブ音声、1〜15秒、grok-imagine-video-1.5 は最大1080p | [grok.com/imagine](https://grok.com/imagine) |
| **Veo 3.1** | Google DeepMind | 1,169 | 4 / 6 / 8 秒、720p・1080p・4K、ネイティブ音声とセリフ、一貫性のための参照「ingredients」 | [deepmind.google/models/veo](https://deepmind.google/models/veo/) |
| **Kling 3.0 Omni** | Kuaishou | 1,169 | 1回の生成で最大15秒、ネイティブ音声、マルチショット・ストーリーボード、要素と音声リファレンス | [Kling 3.0 Omni ガイド](https://kling.ai/quickstart/klingai-video-3-omni-model-user-guide) |
| **HappyHorse 1.1** | Alibaba | 1,169 | 1.0 から動き・キャラクター一貫性・音声同期を強化、3〜15秒、720p / 1080p | [Alibaba Cloud](https://www.alibabacloud.com/blog/happyhorse-gets-stronger-motion-expressiveness-higher-generation-consistency-and-enhanced-visual-quality_603293) |
| **Vidu Q2 Pro** | Shengshu | 654 | Reference-to-video とスタイライズドなストーリーテリング | [vidu.com](https://www.vidu.com/) |
| **Kling 3.0** | Kuaishou | 515 | 15秒、ストーリーボードのマルチショット、ネイティブ音声（標準ティア） | [kling.ai](https://kling.ai/) |
| **Vidu Q3 Pro** | Shengshu | 515 | 1〜16秒、音声同期、インテリジェントなショット切り替え、最大1080p | [Vidu モデルマップ](https://platform.vidu.com/docs/model-map) |
| **Hailuo 2.3** | MiniMax | 515 | 768p で 6 / 10 秒、1080p で 6 秒、`[camera]` コマンド記法、表情の微細な表現に強い | [MiniMax](https://www.minimax.io/news/minimax-hailuo-23) |
| **Hailuo 3**（MiniMax H3） | MiniMax | 180 | テキスト・画像・参照→動画、ネイティブ音声、最大15秒 — Ofox の事例 | [MiniMax H3 モデルカード](https://huggingface.co/MiniMaxAI/MiniMax-H3) |
| **Ovi 11** | Character.AI（オープンソース） | 235 | 映像＋音声の同時生成、960×960 で10秒、Apache-2.0 ウェイト | [github.com/Character-AI/Ovi](https://github.com/Character-AI/Ovi) |
| **Wan 2.2 + Foley** | Alibaba | 235 | Wan のクリップにモデル生成のフォーリー効果音を付与 | [wan.video](https://wan.video/) |
| **LTX-2.3** | Lightricks | 235 | オープンウェイト、最大4K、6〜20秒（fast ティア）、ネイティブ縦型・音声 | [docs.ltx.io](https://docs.ltx.io/models/ltx-2-3/) |
| **MOVA 360p (Emu3.5)** | OpenMOSS / MOSS AI | 235 | オープンソースの映像＋音声同期モデル、360p、8秒 | [github.com/OpenMOSS/MOVA](https://github.com/OpenMOSS/MOVA) |
| **LTX-2** | Lightricks | 235 | 前世代 LTX、アーカイブ用プロンプト | [ltx.io](https://ltx.io/) |
| **MOVA 360p (NanoBanana 2)** | OpenMOSS / MOSS AI | 235 | 出典データセット内の2つめの 360p MOVA バリアント | [github.com/OpenMOSS/MOVA](https://github.com/OpenMOSS/MOVA) |
| **Veo 3.1 Fast** | Google DeepMind | 234 | 高速・低コストの Veo 3.1 ティア | [Google Flow](https://flow.google.com/) |
| **Veo 3.1 Quality** | Google DeepMind | 234 | 高忠実度の Veo 3.1 ティア | [deepmind.google/models/veo](https://deepmind.google/models/veo/) |
| **Seedance 1.5 Pro** | ByteDance | 232 | 1080p、マルチショット、音声 | [Dreamina](https://dreamina.capcut.com/tools/seedance-2-0) |
| **Kling 2.6** | Kuaishou | 227 | 前世代 Kling。Kling 3.0 へ進化 | [kling.ai](https://kling.ai/) |
| **Sora 2** | OpenAI | 219 | 同期セリフと効果音、物理表現に強み。⚠️ **サービス終了** — アプリ 2026-04-26、API 2026-09-24。プロンプトは参考資料として有用 | [OpenAI Sora 2](https://openai.com/index/sora-2/) |
| **Wan 2.6** | Alibaba | 218 | マルチショットのストーリーテリング、最大15秒、音声付き reference-to-video | [Alibaba Cloud](https://www.alibabacloud.com/en/press-room/alibaba-unveils-wan2-6-series-enabling-everyone) |
| **Wan 3.0** | Alibaba | 139 | 2〜30秒、最大1080p、参照・先頭/末尾フレーム・編集・延長 — Ofox の事例 | [Wan 3.0 ショーケース](https://www.aliyun.com/benefit/scene/wan) |
| **Muse Video** | Meta | 207 | Meta Superintelligence Labs のネイティブ音声つき動画モデル。9:16 の実写手持ち風の作例が多い | [Meta AI](https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/) · [fal.ai](https://fal.ai/muse-video-2) |
| **Gemini Omni 1.0** | Google | 66 | Gemini Omni Flash：動画生成＋会話形式の動画編集。Gemini アプリの Veo を置き換え | [Google Blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni/) |
| **Muse Video 2** | Meta | 48 | 2026-12-17 公開の第2世代 Muse 動画モデル。タイミング指定のマルチショット切替とネイティブ音声 | [research.meta.ai](https://research.meta.ai/blog/muse-video2-and-image2) · [fal.ai](https://fal.ai/muse-video-2) |
| **Muse Image** | Meta | 11 | Muse Video の静止画モデル（ファーストフレーム、参照画像向け） | [fal.ai/muse-image](https://fal.ai/muse-image) |

<sub>合計 **30** モデル・**22,816** 件。件数はカタログの更新に伴って変わります — 最新の数値はライブのマニフェストまたはギャラリーで確認してください。</sub>

---

## カテゴリー別プロンプトレシピ

MotionPrompt の各カテゴリーで、強いプロンプトが共通してどう書かれているか（カテゴリー件数は同じ 2026-12-24 時点）。

| カテゴリー | 件数 | レシピ |
|---|---:|---|
| **シネマティック** | 6,408 | フォーマットとレンズから始める（`anamorphic 2.39:1, 24 mm wide`）。カメラの動きは動機のある1つだけ、実用的な光源を名指しし、最後に `no text, no watermark`。 |
| **アニメーション** | 4,057 | 媒体を明示（2D セル、3D レンダー、ストップモーション、アニメ）。全ショットで同じキャラクター描写を繰り返し、誇張したタイミングを求める。 |
| **ファンタジー** | 2,321 | クリーチャーや素材の物理を描写（`translucent wings catch rim light`）、身近な物を基準にスケールを与える。 |
| **アクション** | 2,173 | 1クリップに1拍：溜め → 衝撃 → フォロースルー。破片・砂塵・リアクションのカットで重みを出す。 |
| **広告・商品** | 1,245 | ヒーローショット、3点照明、マクロのディテール。画面内テキストは生成に任せず（文字が崩れる）、後で合成。 |
| **コメディ** | 752 | デッドパンな演技＋リアクションのアップ。セリフは話者つきで引用符に入れ、オチのタイミングを指定。 |
| **動物** | 639 | 種＋毛並み＋具体的な微細動作（`ears flick, paws knead`）。望遠のネイチャードキュメンタリー風。 |
| **スポーツ** | 616 | 連続アクションのショット。身体の力学と用具の接触を描写し、インパクトでスローモーションを指定。 |
| **料理** | 408 | 質感と音を重ねる（`wet sizzle, crust crack`）。真上または45°のマクロに暖かい実用照明。 |
| **ASMR** | 305 | 超接写マクロ、質感重視の動作を1つ、すべての音のレイヤーを明示的に列挙。 |
| **ホラー・スリラー** | 308 | 余白と明滅する実用灯りを使い、明かす瞬間を最後の1秒まで引っ張る。 |
| **人物** | 351 | 顔のアップ。肌の質感と微細な表情を指定（`no beauty filter, no soft focus`）、柔らかいキーライト。 |

---

## 公式プロンプティングガイド

モデル開発元による一次資料です。最新の制限はモデルページで必ず再確認してください。

**OpenAI — Sora 2**（アーカイブ。Sora アプリは 2026-04-26、API は 2026-09-24 に終了）
- [Sora 2 Prompting Guide](https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide) — プロンプト構造、セリフのブロック、キャラクター参照
- [Sora 2 発表](https://openai.com/index/sora-2/)

**Google — Veo 3.1 & Gemini Omni**
- [The ultimate prompting guide for Veo 3.1（Google Cloud）](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1)
- [Veo モデルページ（Google DeepMind）](https://deepmind.google/models/veo/)
- [Introducing Gemini Omni（Google Blog）](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni/)

**Kuaishou — Kling**
- [Kling VIDEO 3.0 Omni モデルユーザーガイド](https://kling.ai/quickstart/klingai-video-3-omni-model-user-guide)

**ByteDance — Seedance**
- [Seedance 2.0 公式ローンチ](https://seed.bytedance.com/en/blog/seedance-2-0-official-launch)
- [Seedance 2.0 モデルページ](https://seed.bytedance.com/en/seedance2_0)

**Meta — Muse Video & Muse Image**
- [Introducing Muse Image and Muse Video](https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/)
- [Introducing Muse Video 2 and Muse Image 2](https://research.meta.ai/blog/muse-video2-and-image2)
- [Muse Video 2（fal.ai）](https://fal.ai/muse-video-2)

**Alibaba — Wan & HappyHorse**
- [Alibaba unveils Wan2.6 series](https://www.alibabacloud.com/en/press-room/alibaba-unveils-wan2-6-series-enabling-everyone)
- [HappyHorse 1.1 リリースノート](https://www.alibabacloud.com/blog/happyhorse-gets-stronger-motion-expressiveness-higher-generation-consistency-and-enhanced-visual-quality_603293)

**MiniMax — Hailuo**
- [MiniMax Hailuo 2.3](https://www.minimax.io/news/minimax-hailuo-23)

**Shengshu — Vidu**
- [Vidu モデルマップ / API リファレンス](https://platform.vidu.com/docs/model-map)

**Lightricks — LTX**
- [LTX-2.3 ドキュメント](https://docs.ltx.io/models/ltx-2-3/)

**xAI — Grok Imagine**
- [Grok 動画 API 概要](https://docs.grok.com/developers/model-capabilities/video/overview)

**オープンソースモデル**
- [OpenMOSS / MOVA](https://github.com/OpenMOSS/MOVA) — 映像＋音声の同期生成、Apache-2.0
- [Character.AI / Ovi](https://github.com/Character-AI/Ovi) — デュアルバックボーンの音声映像モデル、Apache-2.0

---

## コミュニティの MIT ライセンス・オープンコレクション

> **注目の MIT コレクション — [museaigen/awesome-muse-prompts](https://github.com/museaigen/awesome-muse-prompts)** · ⭐ 1,717 · **MIT License**
> ビジュアルプレビュー、出典、構造化 JSON データ、オンライン生成ワンクリック付きの Muse Image & Muse Video プロンプト集。Muse AI Generator が運営。公式出典としてクレジットし、新規の 5 件をクレジットつきで [muse/](muse/) に取り込んでいます（MIT）。

本リストが参照するその他のオープンコレクション。ライセンスは**キュレーション／データセットのメタデータ**に適用され、各プロンプトと動画の権利は原作者に残ります。商用利用の前に出典の条件を確認してください。

| コレクション | ライセンス | クレジット | リンク |
|---|---|---|---|
| **awesome-muse-prompts** · <sub>[muse/](muse/) に新規 5 件を取り込み（MIT、クレジットつき）</sub> | MIT | Muse AI Generator | [github.com/museaigen/awesome-muse-prompts](https://github.com/museaigen/awesome-muse-prompts) |
| **awesome-seedance-2-prompts** | CC BY 4.0 | YouMind OpenLab | [github.com/YouMind-OpenLab/awesome-seedance-2-prompts](https://github.com/YouMind-OpenLab/awesome-seedance-2-prompts) |
| **awesome-grok-imagine-prompts** | CC BY 4.0 | YouMind OpenLab | [github.com/YouMind-OpenLab/awesome-grok-imagine-prompts](https://github.com/YouMind-OpenLab/awesome-grok-imagine-prompts) |
| **awesome-muse-video-2-videos** | MIT（キュレーション。メディアの権利は留保） | mofa-si | [github.com/mofa-si/awesome-muse-video-2-videos](https://github.com/mofa-si/awesome-muse-video-2-videos) |
| **APIModels Muse Prompts** · <sub>[muse/](muse/) に新規 89 件を取り込み（CC BY 4.0、クレジットつき）</sub> | CC BY 4.0（キュレーションデータ） | apimodels.app | [github.com/apimodels/muse-video-prompts](https://github.com/apimodels/muse-video-prompts) |
| **Microsoft AVGen-Bench** | MIT | Microsoft AVGen-Bench contributors | [huggingface.co/datasets/microsoft/AVGen-Bench](https://huggingface.co/datasets/microsoft/AVGen-Bench) |
| **Goku OpenLab Seedance 2 prompts** | CC BY 4.0 | Goku OpenLab | [huggingface.co/datasets/GokuScraper/seedance-2-prompts-datasets](https://huggingface.co/datasets/GokuScraper/seedance-2-prompts-datasets) |
| **FilmBench** | Apache-2.0 | FilmBench contributors | [huggingface.co/datasets/skylenage/FilmBench](https://huggingface.co/datasets/skylenage/FilmBench) |
| **awesome-seedance2.5-prompts** (apimodels) · <sub>MotionPrompt に取り込んだ Seedance 2.5 プロンプト 764 件 — X・Civitai の原作者 189 名、元ポストへのリンク付き。reconstructed 6 件と再生不可・重複項目を除外</sub> | CC BY 4.0（データ、プロンプトは出典表示の引用）・MIT（コード） | APIModels (apimodels.app) | [github.com/apimodels/awesome-seedance2.5-prompts](https://github.com/apimodels/awesome-seedance2.5-prompts) |
| **awesome-ai-video-prompts** (ofoxai) · <sub>Seedance 2.5・Hailuo 3・Wan 3.0 の事例 425 件を取り込み — 動画とプレビュー画像は ofox.ai が配信</sub> | CC0 1.0（キュレーション、プロンプト・メディアの権利は原作者） | Ofox (ofox.ai) | [github.com/ofoxai/awesome-ai-video-prompts](https://github.com/ofoxai/awesome-ai-video-prompts) |
| **lemgen-trending-prompts** · <sub>Seedance 2.0 動画プロンプト 355 件を取り込み（動画項目 1,736 件を確認: 1,353 件は既に MotionPrompt にあり、28 件を除外）</sub> | MIT（データセット、メディアの権利は留保） | LemGen · C Dance AI | [github.com/aithink001/lemgen-trending-prompts](https://github.com/aithink001/lemgen-trending-prompts) |
| **awesome-happy-horse-1-prompts** · <sub>リンクのみ — リポジトリの README は 905 件と書いていますが実際のスナップショットは 138 件で、すべて "Atlas Cloud Prompt Library" への帰属だけで原作者リンクも動画出力もないため MotionPrompt には取り込んでいません</sub> | MIT | Toolcentral-ai / Image Prompt Gallery | [github.com/Toolcentral-ai/awesome-happy-horse-1-prompts](https://github.com/Toolcentral-ai/awesome-happy-horse-1-prompts) |
| **awesome-ai-video-benchmarks** · <sub>リンクのみ — Seedance 2.5・Kling 4.0・Veo 3.1・Runway Gen-4.5 向けの標準ベンチマークプロンプト 50 件（動画 30・画像 20）。生成動画のないプロンプト専用のため動画ギャラリーには入れていません</sub> | MIT | Wery AI | [github.com/WeryAI-Developer/awesome-ai-video-benchmarks](https://github.com/WeryAI-Developer/awesome-ai-video-benchmarks) |
| **awesome-muse-video-2-prompts** · ⭐ 47<br><sub>MIT 上流リポジトリ 7 本から集めた Muse Video 2 の 1,530 事例（うち完全プロンプト 695 件）、JSON + Markdown、毎日自動同期</sub> | MIT（キュレーション。プロンプトと動画の権利は原作者に帰属） | xianyu110 | [github.com/xianyu110/awesome-muse-video-2-prompts](https://github.com/xianyu110/awesome-muse-video-2-prompts) |
| **visual-skills** · ⭐ 995<br><sub>AI 映像演出のための Claude Skill 2 種：Seedance 2.5、Kling 3.0、Veo 3.1、Nano Banana 3、GPT Image 2.6 の動画・画像プロンプト構文</sub> | CC BY 4.0（要クレジット表示） | Serge Shima | [github.com/smixs/visual-skills](https://github.com/smixs/visual-skills) |
| **china** · ⭐ 663<br><sub>コーディングエージェントで作った 24 秒のオープンソース短編映画 — コード・プロンプト・制作記録</sub> | MIT | zahT3 | [github.com/zahT3/china](https://github.com/zahT3/china) |
| **awesome-nano-banana-pro-prompts** · ⭐ 14k+<br><sub>Nano Banana Pro 向け画像プロンプト集。各プロンプトに X の原作者クレジット付き</sub> | CC BY 4.0 | YouMind OpenLab | [github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts) |
| **awesome-ai-video-prompts** (manallen) · ⭐ 2<br><sub>10 シーンを 9 モデルで比較した厳選プロンプト 90 件と、MIT コレクション 10 本から取り込んだ出典つきプロンプト 2,509 件。依存ゼロの変換・検証 CLI 付き</sub> | MIT | FreeCreate (manallen) | [github.com/manallen/awesome-ai-video-prompts](https://github.com/manallen/awesome-ai-video-prompts) |
| **awesome-seedance-prompts** (opensource-works) · ⭐ 1<br><sub>X に投稿される Seedance 動画を、元のプロンプト・作者クレジット・元ポストへのリンクとともに集めたインデックス — リンクのみで、項目は転載しません</sub> | MIT（コードとキュレーションのみ。収録された X 投稿・プロンプト・動画の権利は原作者に帰属） | opensource-works | [github.com/opensource-works/awesome-seedance-prompts](https://github.com/opensource-works/awesome-seedance-prompts) |
| **ai-filmmaking-camera-control-seedance-2-5** · ⭐ 840<br><sub>three.js のコードで書いた 3D カメラで Seedance 2.5 のカメラワークを演出する 137 のシネマティック・カメラムーブとテンプレート — テンプレートごとにストライプのピルによる 3D 参照動画（`pill.mp4`）、プロンプト、結果を収録し、Tein MCP・API 設定付き</sub> | MIT | Sirio Berati (TEIN AI) | [github.com/sirioberati/ai-filmmaking-camera-control-seedance-2-5](https://github.com/sirioberati/ai-filmmaking-camera-control-seedance-2-5) |

MotionPrompt の 22,816 件のカタログは、これら13のオープンライセンス出典のみで構成され、クレジットとライセンスファイルをデータと一緒に保持しています。

---

## 取り込み済み Muse プロンプトデータセット

ライセンスを確認したオープンコレクション 2 本の SFW な Muse プロンプト 94 件を、すぐ使える JSON として [muse/](muse/) に保管しています — MotionPrompt カタログのスナップショット `20261224a` に **まだ入っていない**項目だけです。各項目に原作者、元ポストへのリンク、出典リポジトリ、ライセンスを付記しています。

| データセット | ライセンス | プロンプト | ファイル |
|---|---|---:|---|
| APIModels Muse Video Prompts — 新規部分集合 | CC BY 4.0 | 89 | [muse/apimodels-muse-video-prompts.json](muse/apimodels-muse-video-prompts.json) |
| awesome-muse-prompts — 新規部分集合 | MIT | 5 | [muse/awesome-muse-prompts.json](muse/awesome-muse-prompts.json) |

選抜: 原本 337 件（205 + 132）→ −16 NSFW・水着・露出系 → −17 2 リポジトリ間の重複 → −210 MotionPrompt カタログに既存 → **新規 94 件**。プロンプト原文はそのまま、部分集合の選別とメタデータのみ整備しました。フィルターと重複除去の台帳: [muse/manifest.json](muse/manifest.json) · フォルダガイド: [muse/README.md](muse/README.md) · クレジットとライセンス全文: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

---

## 取り込んだコード動画スタイル・アニメーションスキル

ライセンスを確認した2つのオープンソースコレクションを、**テキストのみ原文のまま**収録しました（コード・レンダー・メディアは含みません）。すべて MIT または Apache-2.0 で、各フォルダの隣にライセンス全文があります。

| コレクション | ライセンス | 件数 | フォルダ |
|---|---|---:|---|
| **ビデオスタイル** — explainer-video 133 · cinecode 58 · cpp-3d-styles 630 · HyperFrames フレームプリセット 13 | MIT · Apache-2.0 | 834 | [video-styles/](video-styles/) |
| **アニメーション・動画エージェントスキル** — claude-animation-skills 16 · shorts-studio-skills 4 · papercraft · line-art-animation · rea-video · HyperFrames 14 | MIT · Apache-2.0 | 37 | [animation-skills/](animation-skills/) |

検索できるライブカタログ：[ビデオスタイル →](https://dxstudio.dev/styles/video-styles/) · [動画スキル →](https://dxstudio.dev/agents/video-skills/)。出典・コミット・範囲は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) §4–12 を参照。

---

## 取り込んだゲーム開発エージェント・スキル・ガイド

ライセンスを確認したゲーム開発オープンソース3コレクションを、**Markdown のみ原文のまま**収録しました（フック・スクリプト・テンプレート・エンジン・アセット・メディアは含みません）。すべて MIT または Apache-2.0 で、各フォルダの隣にライセンス全文があります。

| コレクション | ライセンス | 件数 | フォルダ |
|---|---|---:|---|
| **Claude-Code-Game-Studios** — エージェント 49 種（リーダー 3・部門リード 8・スペシャリスト 23・エンジン別 15）+ スラッシュコマンドスキル 78 種（Markdown 209 件） | MIT | 127 | [game-dev-skills/claude-code-game-studios/](game-dev-skills/claude-code-game-studios/) |
| **godogen** — engine-guide（エンジン文書 7 篇）+ asset-gen（api + motion） | MIT | 2 | [game-dev-skills/godogen/](game-dev-skills/godogen/) |
| **OpenGame** — GDD コアルール、アセットプロトコル、デバッグプロトコル + ジャンル設計ガイド 5 篇 | Apache-2.0 | 8 | [game-dev-skills/opengame/](game-dev-skills/opengame/) |

検索できるライブカタログ（カードごとにやさしい用途 1 行 + すぐ貼れる例コマンド）：[ゲーム開発スキル →](https://dxstudio.dev/agents/game-dev-skills/)。出典・コミット・範囲は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) §13–15 · [game-dev-skills/README.md](game-dev-skills/README.md) を参照。

---

## 関連オープンリソース

AI 映像制作コミュニティの無料リソースを原作者のクレジット付きで紹介します。本リポジトリはリンクのみで、内容のコピー・再配布は行わず、利用条件は各原作者のものに従います。

| リソース | クレジット | リンク |
|---|---|---|
| **Debayo AI Film Skills** — Claude・ChatGPT 向けの無料 AI 映像制作スキル 28 種：プロンプティング、ボイスオーバー、演出（オリジナル 8 種 + AI 監督による厳選 20 種） | Debayo ([@debayo_xx](https://x.com/debayo_xx)) · [元ポスト](https://x.com/debayo_xx/status/2135299326226124868) | [claude.ai/artifact/9bCCBMHrpoZHvwuzfrmPB7](https://claude.ai/artifact/9bCCBMHrpoZHvwuzfrmPB7) |
| **Awesome UI Motion** — 正確なタイミングトークンとコピーするだけの AI 移植プロンプト付き、依存ゼロの CSS/HTML UI モーションプリセット100種（[ライブプレビュー](https://dxstudio.dev/motion/)） | DX STUDIO | [github.com/dxstudiobiz-oss/awesome-ui-motion](https://github.com/dxstudiobiz-oss/awesome-ui-motion) |

---

## MCP サーバー

[`mcp/server.mjs`](mcp/server.mjs) は依存ゼロ・読み取り専用の **MCP サーバー**（Node 18+）です。Claude Code、Cursor、Codex などの MCP クライアントから MotionPrompt の公開カタログにアクセスできます。

| ツール | 内容 |
|---|---|
| `search_prompts` | 22,816 件のプロンプトをモデル・カテゴリー・アスペクト比・長さ・キーワードで絞り込み |
| `get_prompt` | 1件の元のプロンプトテキストと出典リンクを返す |
| `list_models` | モデル名とプロンプト件数 |
| `catalog_stats` | カタログの合計とスナップショットのバージョン |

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

ツールのパラメーターと参照する公開 JSON エンドポイントは [mcp/README.md](mcp/README.md) を参照してください。

---

## コントリビュート

Pull Request と提案を歓迎します — **[プロンプトを投稿する](https://github.com/dxstudiobiz-oss/awesome-ai-video-prompts/issues/new?template=submit-prompt.yml)** Issue を作成するか、先に [CONTRIBUTING.md](CONTRIBUTING.md) をお読みください。要点は3つ：自分で書いたプロンプトか MIT / CC / パブリックドメインの出典（クレジット必須）のみ共有すること、権利のない第三者テキストや画像を貼らないこと、公式リンクのみを載せること（アフィリエイトのスパムは不可）。

---

## ライセンスと著作権

- 本リポジトリのオリジナルの文章・表・コードは **MIT License** で公開しています — [LICENSE](LICENSE) を参照。
- 本リポジトリは第三者のプロンプトや画像をホスト・転載**しません**。唯一の例外は [muse/](muse/) 配下の CC BY 4.0・MIT の Muse プロンプト部分集合で、原作者クレジットとライセンスつきで原文どおり収録しています — [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 参照。それ以外のリンクは公式ドキュメントとオープンライセンスの出典を指し、プロンプトとメディアの権利はすべて原作者に帰属します。
- モデル名・ロゴ・商標は各所有者に帰属します。本リストは独立したもので、OpenAI、Google、Kuaishou、ByteDance、Meta、MiniMax、Alibaba、Vidu、Lightricks、Character.AI、xAI、MOSS とは提携していません。

---

<div align="center">

Made by [DX STUDIO](https://dxstudio.dev/) · [スポンサー](https://dxstudio.dev/sponsor/?lang=ja) · [English](README.md) · [한국어](README.ko.md)

</div>
