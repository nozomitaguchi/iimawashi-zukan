# みぢかなことば図鑑 動画

YouTube「みぢかなことば図鑑」（ことわざ・慣用句・故事成語から、あいさつ・食べ物・季節・数え方など身のまわりの身近な言葉の由来までを、動物キャラクター・コード図解・絵本風効果音で楽しく解説する、6歳〜親子向けの横型アニメ）の動画生成リポジトリです。

[チャンネル設計書](docs/channel-concept.md) にキャラクター・配色・音づくり・演出ルールを、[動画ネタ帳](ideas/README.md) に企画・図解アイデアをまとめています。制作に入る候補と進捗は [制作一覧](VIDEOS.md)、制作手順は [CLAUDE.md](CLAUDE.md) を参照してください。

[GitHub Actionsからの4K書き出し・YouTube非公開アップロード](docs/youtube-upload.md)

## コンセプト

1. **6歳にもわかるやさしい語り口＋親も「へえ！」となる語源・豆知識**
   むずかしい熟語をかみくだき、ひらがな中心＋ふりがな付きで6歳のお子さまが楽しく見られるようにしつつ、歴史や元の歌などの豆知識もそっと添えて親子で楽しめる内容にします。
2. **コード図解＋絵本風効果音（`sfx.py`）で「見て・聴いて」わかる**
   ルート比較図・循環ループ図・2方向ベクトル図・天秤の釣り合い図などのSVGアニメーションに、風・波・足音・木琴・すずなどのやさしい絵本風効果音（numpy 合成・著作権フリー）を合わせます。
3. **みぢかなことば図鑑オリジナルの動物キャラクター**
   うさぎの「みみ」、しばいぬの「まめ」、ふくろうの「はかせ」が声なし吹き出しと専用の効果音でリアクションします。

## しくみ

- `template/`：新しい動画を作るためのひな形一式（`./new_video.sh <slug>` でコピー）
- `video.html` + `head.js` + `helpers.js` + `opening.js` + `scenes2.js` + `characters.js`：SVGで1コマずつ描くアニメーション（`show(場面, 秒)`）
- `narration.json` → Gemini TTS（GitHub Actions または Google AI Studio）で音声 → `split_batch.py` / `split2.py` で1行ずつ `lines/*.wav` に分割
- `tools/realign.py` / `tools/review_audio.py`：耳レビューによる切れ目補正・読み上げ検品
- `build_timeline.py` → `timeline.js`（ナレーションに合わせて場面の長さを決める）
- `mix.py` + `bgm.py` + `sfx.py` → `mix.wav`（ナレーション・自動生成BGM・絵本風効果音）
- `render.py`（`SCALE=2` で4K）→ 場面ごとのmp4 → `ffmpeg` の concat で結合して音をのせる

mp4・wavなどの生成物は git に入れない（スクリプトから作り直せる）。ただし `lines/*.wav`（分割済みナレーション）は作り直しに手間がかかるので入れる。

## ことば図鑑のサイト

[みぢかなことば図鑑](https://nozomitaguchi.github.io/iimawashi-zukan/) のサイトは `web/` にあります。`main` に push すると、`.github/workflows/pages.yml` が組み立てて公開します。

- 公開ずみの動画（`docs/youtube-map.json`）1本ごとに、`tools/build_word_pages.py` がページと共有カードを作ります。`…/iimawashi-zukan/<動画ID>` のリンクを LINE や X などに貼ると、その動画の題とサムネイル（`<動画ID>/brand/thumb.jpg`）が出ます。説明は `youtube-description.txt` の【概要欄】のはじめの段落です。新しい動画の分も、公開のたびに自動で増えます。
- トップの共有カード（`web/share.jpg`）とアイコンは `tools/make_web_pictures.py` で描いた絵です。変えたいときだけ動かして、できた絵を commit します。
