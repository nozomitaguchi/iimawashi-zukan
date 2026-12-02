# いいまわし図鑑 動画

YouTube「いいまわし図鑑」（ことわざ・慣用句・四字熟語をコード図解とクイズで解説する親子・小学生向けアニメ）の動画生成リポジトリです。

[チャンネル設計書](docs/channel-concept.md) に配色・演出ルールを、[動画ネタ帳](ideas/README.md) に企画・図解アイデアをまとめています。制作に入る候補と進捗は [制作一覧](VIDEOS.md)、制作手順は [CLAUDE.md](CLAUDE.md) を参照してください。

[GitHub Actionsからの4K書き出し・YouTube非公開アップロード](docs/youtube-upload.md)

## コンセプト

1. **「ありがちな誤解を混ぜたクイズ → 仕組みの解説」の型**
   導入で「知ってるつもり」になりがちな誤解を混ぜた3択クイズを出し、大人も子どもも「へえ！」となる納得感につなげます。
2. **コード図解を武器にする**
   ことわざや慣用句の多くは「空間・動き・因果関係」の比喩でできています。ルート比較図・循環ループ図・2方向ベクトル図・天秤の釣り合い図など、SVGアニメーションならではの幾何学的な動きで意味の構造をひと目で見せます。
3. **小学生の国語・中学受験の入り口にも安心して見せられる品質**
   辞典や文化庁「国語に関する世論調査」などの確かな根拠にもとづき、小学生が読めるふりがな・やさしい表現で、親子で何度でも見返せる解説を目指します。

## しくみ

- `template/`：新しい動画を作るためのひな形一式（`./new_video.sh <slug>` でコピー）
- `video.html` + `head.js` + `helpers.js` + `opening.js` + `scenes2.js` + `characters.js`：SVGで1コマずつ描くアニメーション（`show(場面, 秒)`）
- `narration.json` → Gemini TTS（GitHub Actions または Google AI Studio）で音声 → `split_batch.py` / `split2.py` で1行ずつ `lines/*.wav` に分割
- `tools/realign.py` / `tools/review_audio.py`：耳レビューによる切れ目補正・読み上げ検品
- `build_timeline.py` → `timeline.js`（ナレーションに合わせて場面の長さを決める）
- `mix.py` + `bgm.py` → `mix.wav`（ナレーション・自動生成BGM・効果音）
- `render.py`（`SCALE=2` で4K）→ 場面ごとのmp4 → `ffmpeg` の concat で結合して音をのせる

mp4・wavなどの生成物は git に入れない（スクリプトから作り直せる）。ただし `lines/*.wav`（分割済みナレーション）は作り直しに手間がかかるので入れる。
