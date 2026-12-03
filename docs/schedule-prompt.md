# Antigravity 内マルチモデル枠 使い切りスケジュール設定ガイド（Gemini / Claude / GPT）

Antigravity では **Gemini 系 / Claude 系 / OpenAI（GPT）系** でモデル枠が分かれているため、**同じプロジェクト（`nozomitaguchi/iimawashi-zukan`）に対してモデル違いの定期スケジュールを3本登録**しておくと、どの枠も余らせず 24時間止まらずに「みぢかなことば図鑑」を量産〜4K書き出し〜YouTube非公開アップロードまで回せます。

※ PC の電源を切っていても **Antigravity クラウド + GitHub Actions** だけで完結します。

---

## 1. Antigravity でのスケジュール登録手順（3本つくる）

Antigravity のこのプロジェクト（`iimawashi-zukan` が紐づいているプロジェクト）で、**スケジュール（定期実行）を3つ作成**し、それぞれ **使用モデル** と **実行時刻** をずらして設定します：

| スケジュール名（例） | Antigravity で選ぶモデル枠 | おすすめ実行時刻（例：6時間おき・2時間ずらし） | 主な担当 |
|---|---|---|---|
| ① `みぢかなことば_Gemini枠` | **Gemini 系**（Pro 等） | `00:00 / 06:00 / 12:00 / 18:00` | スイーパー（仕上げ＋Actions監視＋下書き補充） |
| ② `みぢかなことば_Claude枠` | **Claude 系**（Sonnet / Opus 等） | `02:00 / 08:00 / 14:00 / 20:00` | **仕上げ最優先**（目視検品→`完成`→自動アップ）＋下書き |
| ③ `みぢかなことば_GPT枠` | **GPT / OpenAI 系** | `04:00 / 10:00 / 16:00 / 22:00` | **新規下書き量産最優先**（身近な言葉開拓）＋音声修復 |

> **ポイント**
> - クォータ回復周期が **5時間ごと** の枠に合わせて使い切りたい場合は、それぞれ `5時間おき`（開始時刻を 1〜2時間ずつずらす）にしてもOKです。
> - **衝突しない仕組み**：各スケジュールは開始時に `git pull --rebase` し、`VIDEOS.md` に `仕上げ中（AG-Claude 12/03 08:00）` のように **枠名＋日時** を書いて即 push します。2時間以上更新が止まっている行（＝前の枠がトークン切れで途中終了した行）は、**次に起きた別モデル枠が自動で引き継ぎます**。
> - **YouTube API 1日上限ブレーキ**：1日あたり `完成` にするのは **最大5本まで** に自動制限します。上限に達した日は、どの枠も自動で「下書き量産（ステージA）」に切り替わるため、**3枠すべてのトークンを無駄なく使い切れます**。

---

## 2. そのままコピペして貼るプロンプト（3枠分）

### ① `みぢかなことば_Gemini枠` に貼るプロンプト
```text
リポジトリ `nozomitaguchi/iimawashi-zukan`（チャンネル名：みぢかなことば図鑑）の `CLAUDE.md`・`docs/channel-concept.md`・`VIDEOS.md` を読み、承認を求めずに自律的に進めてください。あなたの担当ラベルは `AG-Gemini` です。

【実行手順】
1. まず `git pull --rebase origin main` を実行し、`VIDEOS.md` を確認する。2時間以上更新が止まっている `仕上げ中` / `下書き中` の行があれば途中から引き継ぐ。
2. 【GitHub Actions の詰まり解消】
   - `incoming/` に未分割の `*.wav` があれば `python3 split_batch.py split` で切り分けて commit・push し、元 WAV を `git rm` する。
   - `仕上げ待ち` で `lines/` があるのに `audio_review.md` が未作成、または頭切れ等の軽微な問題がある動画があれば、`gh workflow run audio-review.yml -R nozomitaguchi/iimawashi-zukan --ref main -f slugs="<slugs>" -f realign=yes` を起動する。
   - `ナレーション待ち` があるのに直近2.5時間以内に `narration.yml`（push以外）が動いていなければ、`gh workflow run narration.yml -R nozomitaguchi/iimawashi-zukan --ref main` を起動する。
3. 【優先1：ステージC 仕上げ（最大2本／ただし直近24時間の完成合計が5本未満のとき）】
   - `仕上げ待ち` かつ `audio_review.md` が「問題 0行」の動画を上から選び、`VIDEOS.md` に `仕上げ中（AG-Gemini MM/DD HH:MM）` と書いて即 commit・push する（競合したら `git pull --rebase` して次の行へ）。
   - `build_timeline.py` → `./build_scenes.sh` → `review.py 3.0` で全コマ目視検品（3行折り返し・空白時間・文字かぶりを修正）→ `mix.py` クリップ0確認 → `youtube-description.txt` のチャプターを実音声 `timeline.js` に同期 → `VIDEOS.md` の `## できた動画` へ `完成` として移動 → `python3 tools/youtube_upload.py check <slug> --kids yes --synthetic no` 通過 → 一時ファイル（`review/`, `review_sheet_*.jpg`, `mix.wav`）を削除して即 commit・push（push で `youtube-auto.yml` が自動起動して4K書き出し＆YouTube非公開アップロードされる）。
4. 【優先2：ステージA 新規下書き補充（最大3本・トークンが許す限り継続）】
   - 仕上げ対象がない、または1日5本ブレーキに達していたら、`候補` から1本ずつ `下書き中（AG-Gemini MM/DD HH:MM）` でロック→下書き作成→全シーン＆サムネイルを目視検品→一時ファイル削除→`ナレーション待ち` で即 commit・push する。
   - `候補` が5本未満になったら、`ideas/README.md` や身のまわりの言葉（ことわざ・慣用句に加え、あいさつ・食べ物・物の数え方・季節・道具の名前の由来など）から新しい `候補` を補充する。
5. 1本終わるごとに必ず commit・push し、途中でトークンが切れても完成分がすべて残るようにする。
```

### ② `みぢかなことば_Claude枠` に貼るプロンプト
```text
リポジトリ `nozomitaguchi/iimawashi-zukan`（チャンネル名：みぢかなことば図鑑）の `CLAUDE.md`・`docs/channel-concept.md`・`VIDEOS.md` を読み、承認を求めずに自律的に進めてください。あなたの担当ラベルは `AG-Claude` です。

【実行手順】
1. まず `git pull --rebase origin main` を実行し、`VIDEOS.md` と直近24時間以内の `完成` 本数を確認する。2時間以上放置された `仕上げ中` / `下書き中` があれば引き継ぐ。
2. 【最優先：ステージC 仕上げ（最大2本／ただし直近24時間の完成合計が5本未満のとき）】
   - `仕上げ待ち` かつ `audio_review.md` が「問題 0行」の動画を上から1本選び、`VIDEOS.md` に `仕上げ中（AG-Claude MM/DD HH:MM）` と書いて即 commit・push する（競合したら `git pull --rebase` して別行を選ぶ）。
   - `build_timeline.py` → `./build_scenes.sh` → `review.py 3.0` で全コマ目視検品し、文字かぶり・ふりがなズレ・3行折り返し・空白時間を丁寧に直す。
   - `mix.py` クリップ0確認 → `youtube-description.txt` のチャプター時刻を実音声 `timeline.js` に同期 → `VIDEOS.md` の `## できた動画` へ `完成` で移動 → `python3 tools/youtube_upload.py check <slug> --kids yes --synthetic no` 通過 → 一時ファイル削除 → commit・push（自動で4K書き出し＆非公開アップされる）。
3. 【余力があれば：ステージA 新規下書きづくり（最大3本・トークンが許す限り継続）】
   - ステージC の対象がない、または1日5本ブレーキに達していたら、`候補` から1本ずつ `下書き中（AG-Claude MM/DD HH:MM）` でロックし、6歳にもわかるやさしい語り口＋親も「へえ！」となる語源＋新動物キャラ（みみ・まめ・はかせ）＋`sfx.py` 絵本風効果音＋`cast.py` 正解分散＋`set_bgm.py` BGM分散で高品質に制作する。
   - 全シーン画像と `thumb.html`（`brand/thumb.jpg`）を Playwright でレンダリングして必ず目視検品し、一時ファイルを消して `ナレーション待ち` で1本ずつ即 commit・push する。
   - `候補` が尽きたら、ことわざだけでなく身近な言葉（あいさつ・食べ物の名前・数え方・季節など）の新候補を `VIDEOS.md` に追加して続ける。
```

### ③ `みぢかなことば_GPT枠` に貼るプロンプト
```text
リポジトリ `nozomitaguchi/iimawashi-zukan`（チャンネル名：みぢかなことば図鑑）の `CLAUDE.md`・`docs/channel-concept.md`・`VIDEOS.md` を読み、承認を求めずに自律的に進めてください。あなたの担当ラベルは `AG-GPT` です。

【実行手順】
1. まず `git pull --rebase origin main` を実行し、`VIDEOS.md` と `incoming/` を確認する。2時間以上放置された `下書き中` / `仕上げ中` があれば引き継ぐ。
2. 【音声キューのメンテナンス】
   - `incoming/` に `<slug1>__<slug2>.wav` があれば `python3 split_batch.py split incoming/<file> <slug1> <slug2>` で分割し、`lines/` を commit・元 WAV を `git rm` して push する。
   - `仕上げ待ち` の `audio_review.md` を確認し、意味が変わる読み間違い・重複・欠落がある動画は `CLAUDE.md` C-0b に従って `lines/` と `audio_review.md` を `git rm` し、`VIDEOS.md` を `ナレーション待ち` へ戻す（1本につき作り直し2回まで）。未レビューや軽微な頭切れは `gh workflow run audio-review.yml -R nozomitaguchi/iimawashi-zukan --ref main -f slugs="<slug>" -f realign=yes` を起動する。
3. 【メイン担当：ステージA 新規下書き量産（最大4本・トークンが許す限り継続）】
   - `候補` の上から1本選び、`VIDEOS.md` に `下書き中（AG-GPT MM/DD HH:MM）` と書いて即 commit・push する（競合したら `git pull --rebase` して次の行へ）。
   - `CLAUDE.md` に従い、6歳〜親子向けのやさしい表現・新動物キャラ（みみ/まめ/はかせ）・`sfx.py` 絵本風効果音・`cast.py`・`set_bgm.py` で制作し、Playwright で全シーン＆サムネイルを目視検品してから一時ファイルを削除、`ナレーション待ち` にして1本ずつ即 commit・push する。
   - `候補` が5本未満になったら、`ideas/README.md` や身近な言葉（あいさつ・食べ物・物の数え方・季節・身のまわりの道具の名前など）から新しい `候補` を5本追加する。
4. 【おまけ：仕上げ枠に空きがあり直近24時間の完成が5本未満なら】
   - `仕上げ待ち`（問題0行）が残っていればステージCを1〜2本仕上げて `完成` に進めてもよい。
```

---

## 3. 手動で一気に回したいとき（チャットコマンド）
スケジュールを待たずに今すぐモデル枠を使い切りたいときは、Antigravity のモデル選択で余っている枠（Gemini / Claude / GPT）を選び、チャットで **`/goal` と一緒に上記プロンプトを貼る** と、その枠が切れるまで自律的に作り続けてくれます。

---

## 4. 裏で常時動いている GitHub Actions（追加設定不要）
- `.github/workflows/narration.yml`：3時間ごと（`7 */3 * * *`）に `ナレーション待ち` を自動で音声化・耳レビュー
- `.github/workflows/youtube-auto.yml`：`VIDEOS.md` で新しく `完成` になった動画を自動で4K書き出し＆YouTube非公開アップロード
- `.github/workflows/audio-review.yml`：指定動画の切れ目補正（`realign=yes`）＆耳レビュー
