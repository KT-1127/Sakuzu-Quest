# 宝さがし作図隊

中学校1年生「平面図形」を、コンパスと 定規を うごかして 学ぶ Web アプリ。

**お話**：6つの 線（垂直二等分線・角の 二等分線・垂線 2つ・円の 接線・平行線）の かき方が、宝さがしの **武器**。武器を 身に つけ、組み合わせて 宝の 地図の 問題を とくと、**宝石**が 手に 入る。

**言葉の 決まり**：線の 特ちょうは「**性質**」と 言う。「力」など、数学に ない 言い方は しない（信じて しまう 生徒が いる）。声の セリフは `weapons.test.js` で たしかめて いる。

- トップ：左の 青い 設計図が **基本**（作図の 武器を 身に つけよう）、右の 古い 地図が **発展**（宝の 地図 34問）
- 身に つける：かき方の アニメを さいごまで 見る →「身に つける」→ 性質の 質問 1つに 正解。トップの 紙に 色と 性質が 出る。かき方は、問題の 画面の「📐 線の かき方」からも 見られる（こちらは 質問なし）
- 宝の 地図：まずは知ろう → 🌱はじめの一歩 8問 → ⭐きほん 9問＋質問 3つ → 🔥チャレンジ 9問 → 👑難問 8問。どこからでも 始められる（武器が そろって いなくても よい）
- 問題が とけると、使った 武器が 出る。段階を ぜんぶ とくと、道の おわりの ×が 宝石に なる（緑・金・赤・紫）
- 点が こみあった とき：重なる 交点は 1つに まとめ、使い道の ない 交点は 小さく 出す。定規の 1つ目を えらぶと、組に なる 点と 弧だけが 目立つ。使い終わった 弧は うすく なる（`dots.js`）
- きろくは この 端末だけに 保存。Chromebook（1366×609 くらい）で、どの 画面も スクロールなしで 入る

## 動かし方

- `npm install` のあと `npm run dev`
- `npm test` … 計算・判定・問題の たしかめ
- `npm run build` … `dist/`（GitHub に 上げる 用。上げ方は [公開のしかた.md](公開のしかた.md)）
- `npm run build:file` … `dist-file/`。`index.html` を ダブルクリックで 開ける（`voice` フォルダと いっしょに くばる）

## 公開用の build だけに 入る もの

- **アクセス解析**（Googleアナリティクス、`scripts/pages/vitePlugin.js`）：見られた ページの 題名と URL など。名前や 問題の 答えは 送らない。`dist-file` と `npm run dev` には 入れない
- **検索の ための 情報**：正しい URL・紹介画像（`public/og.png`）・`sitemap.xml`。URLの もとは `site.json`。アプリの 題名と 説明文は `index.html`
- **紹介ページ**（`kakikata/`、目次と 6つの 線）：検索から 来る 人の ため。`npm run build` が 毎回 つくり直すので、`kakikata/` の 中は 手で 直さない。文は `src/pages/content.js`、理由と「よくある まちがい」の 図は `src/pages/figs.js`、手順は アプリと 同じ `methods.js`
- **声**：GitHub の 画面からは 1回に 100ファイルまでなので、421この 声を 31この ファイルに まとめる（`scripts/voice/pack.js`）。鳴らす ときに 切り出す（`src/common/voice.js`）

## チャッピーの 声（VOICEVOX:ずんだもん）

クレジット表記（トップの 下）は 消さないこと。セリフを 直したら、VOICEVOX を 起動して：

- `npm run voice` … たりない 声だけ つくる
- `npm run voice -- --yomi` … 読みの 一覧。直すときは `scripts/voice/synth.js` の `WORDS`
- `npm run voice -- --check` … 声の ない セリフを 数える（VOICEVOX は いらない）

ふりがなは `npm run furigana`（直しは `scripts/furigana/build.mjs` の `FIX`）。

## フォルダ

- `src/geom/` … 作図の しくみ（ほかの 作図の ステージでも 使える）
  - `geo.js` 交点などの 計算 ／ `judge.js` 手順の 判定 ／ `dots.js` 押せる 点の 見せ方と えらび方 ／ `legit.js` お手本と ちがう やり方でも 正しいか ／ `Board.jsx` さわる 盤 ／ `Script.jsx` お手本の アニメ
  - `show.js` 説明の 絵の 部品（同じ 長さ・直角・角度・折る・すべる 点 など） ／ `Show.jsx` それを かく ／ `Explain.jsx` 質問や ことばの カードに 入れる 図
- `src/stages/bisector/` … `problems.js`・`basic.js`（🌱⭐）・`advanced.js`（🔥👑）問題 ／ `steps.js` 手順を つくる 道具 ／ `texts.js` セリフ ／ `Play.jsx` とく 画面 ／ `Fx.jsx` 正解の あとの アニメ ／ 説明の 絵：`hints.js`（ヒント・えらぶ 問題の ×・正解の あと）・`diag.js`（「できた！」で まだ／× の とき。旗から はかった 長さと 角度）・`pics.js`（質問・ことば）
- `src/stages/lines/` … 線の かき方と 武器（`methods.js` 手順 ／ `weapons.js` 性質・質問・どの 問題で 使うか ／ `Gain.jsx` 身に つける ところ ／ `gained.js` きろく）
- `src/top/` … `Top.jsx` トップ ／ `Figure.jsx` 小さな 作図（`methods.js` の 手順から かく） ／ `Chart.jsx` 問題の 一覧。地図の 紙は `scripts/art/paper.mjs`
- `src/art/` … 3Dで つくった 絵（帽子・コンパス・小屋など）。形や 色は `scripts/art/scene.js` に あり、`scripts/art/render.mjs` で 焼き直す（`node scripts/art/render.mjs hat` の ように 名前で えらべる）。チャッピーが 身に つける もの（帽子・首の 布・コンパス）は `scripts/art/paint.js`。チャッピーの 絵と 同じ 描き方（こい 細い ふち・内がわの 明るい 帯・小さな つや・青みどりの 影）と 同じ 向きに そろえる
- `src/common/` … 「脱！退屈」から 写した 部品（チャッピー・声・ことば・ふりがな など）

## 問題を ふやす とき

`basic.js` か `advanced.js` に 書き、`problems.js` の `PROBLEMS` に id を ならべる。使う 線を `weapons.js` の `USES` に 書く。答えの 座標は 手で 書かず、`meet()` などで 計算する。`solve`（お手本の 手順）は、解説の アニメと テストの 両方に 使う。

- **言葉だけの 説明は つくらない**。手順には `show`（かき終わってから 出す 絵）か `intro`（かき始めに 出す 絵）を、ヒントには `hints.js` に 絵を つける。`show.test.js` が、絵の ない 説明と、うその しるし（「同じ 長さ」なのに ちがう、「90°」なのに 90°で ない など）を 見つける
- えらぶ 問題は `pick`（選択肢・答え・まちがいごとの 説明）と `art`（図の 線）。とちゅうから はじめる 問題は `start`
- 判定は `goal` と `use` に 線の 作り方（`bis` 垂直二等分線・`angle` 角の 二等分線・`perp` 垂線）を 書く。その 問題だけの たしかめは `check`
