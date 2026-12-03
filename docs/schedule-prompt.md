# マルチモデル自動量産・スケジュール運用ガイド（Gemini / Claude / ChatGPT 全部使い切り版）

このリポジトリ（`nozomitaguchi/iimawashi-zukan`／チャンネル名：**みぢかなことば図鑑**）は、**`VIDEOS.md` を分散ロック兼チェックポイント**として設計されています。  
**Gemini・Claude・ChatGPT（Codex）・GitHub Actions の4レーンを同時・リレーで回し、どれかのトークンが切れても止まらずに量産〜4K書き出し〜YouTube非公開アップロードまで走り続けられます。**

---

## 1. 全体アーキテクチャ（衝突ゼロの役割分担）

| レーン | 担当タスク | 自動化先 | おすすめ間隔 |
|---|---|---|---|
| **GitHub Actions（完全自動）** | `narration.yml`（Gemini TTS音声生成・耳レビュー）<br>`youtube-auto.yml`（`完成`→4K書き出し→非公開アップ） | GitHub クラウド<br>（PC電源オフでも稼働） | `narration.yml`: 3時間ごと自動<br>`youtube-auto.yml`: push時自動 |
| **Claude**（Claude Code / Scheduled Tasks） | **ステージC：仕上げ最優先**（1回最大2本→`完成`）<br>＋余力でステージA（新規下書き） | Claude クラウド定期実行 または ローカル `claude` CLI | 4〜6時間ごと |
| **ChatGPT / Codex**（Codex Cloud / Tasks） | **ステージA：新規下書き量産**（ことわざ＋身近な言葉の新ジャンル開拓）<br>＋`incoming/` 切り分け・耳レビュー修復 | Codex Cloud / ローカル `codex` CLI | 4〜6時間ごと |
| **Gemini**（Antigravity / Gemini CLI） | **両対応スイーパー**（`仕上げ待ち`→仕上げ、`ナレーション待ち`不足→下書き補充、Actions詰まり解消） | Antigravity 定期実行 または ローカル `gemini` CLI | 4〜6時間ごと |

> **YouTube 1日上限の安全ブレーキ**  
> YouTube Data API の既定クォータは 1日 10,000 unit（動画1本 ≒ 1,600 unit）のため、**1日あたり `完成` にする動画は最大 5本まで** に抑えます。枠に達したら、その日の残りトークンはすべて **ステージA（下書き量産）** に自動で回るため、どのモデルの枠も無駄に余りません。

---

## 2. 複数モデル共通のロック規約（衝突防止）

全モデルが次の3つを守るだけで、同時実行しても二重作業・コンフリクトが起きません：
1. **作業開始前に `git pull --rebase origin main`** を必ず実行する。
2. 着手する行の `VIDEOS.md` の状態を **`仕上げ中（Claude 12/03 09:00）` / `下書き中（Codex 12/03 09:00）` / `仕上げ中（Gemini 12/03 09:00）`** のように **モデル名＋日時つき** で即 commit・push する（push が競合したら `git pull --rebase` して別行を選ぶ）。
3. **2時間以上更新されていない `〜中` ロック** だけ（トークン切れで途中停止したとみなし）別モデルが自動引き継ぎする。

---

## 3. 各クラウドAIにそのまま貼れるスケジュール用プロンプト

### ① Claude 用（Claude Code Web / Scheduled Tasks）
```text
リポジトリ `nozomitaguchi/iimawashi-zukan`（チャンネル名：みぢかなことば図鑑）の `CLAUDE.md`・`docs/channel-concept.md`・`VIDEOS.md` を読み、承認を求めずに自律的に制作を進めてください。あなたの役割ラベルは `Claude` です。

【実行手順】
1. `git pull --rebase origin main` を実行し、`VIDEOS.md` と直近24時間以内の `完成` 本数（`git log --since="24 hours ago" --grep="Finish Episode"` 等）を確認する。
2. 【最優先：ステージC 仕上げ（最大2本／ただし直近24時間の完成合計が5本未満のとき）】
   - `仕上げ待ち` のうち `<slug>/audio_review.md` が「問題 0行」の動画を上から1本選び、`VIDEOS.md` を `仕上げ中（Claude MM/DD HH:MM）` に書き換えて即 commit・push する（競合したら `git pull --rebase` して次の行へ）。
   - `build_timeline.py` → `./build_scenes.sh` → `review.py 3.0` で全コマを目視確認し、字幕の3行折り返し・空白時間・文字かぶりを直す。
   - `youtube-description.txt` のチャプター時刻を実音声 `timeline.js` に合わせ、`python3 tools/youtube_upload.py check <slug> --kids yes --synthetic no` を通す（`VIDEOS.md` を `完成` に移して確認）。
   - 一時ファイル（`review/`, `review_sheet_*.jpg`, `mix.wav`）を削除し、commit・push する（push で `youtube-auto.yml` が自動起動して4K書き出し＆非公開アップロードされる）。
3. 【余力があれば：ステージA 新規下書きづくり（最大2本）】
   - ステージC の対象がない、または1日5本ブレーキに達していたら、`候補` から上から1本ずつ `下書き中（Claude MM/DD HH:MM）` でロック→下書き作成→全シーン＆サムネ目視検品→`ナレーション待ち` で即 commit・push する。
   - チャンネル名「みぢかなことば図鑑」に合わせ、ことわざだけでなく「あいさつ・食べ物の名前・物の数え方・季節の言葉」などの身近な言葉も `ideas/README.md` や新規案から積極的に `候補` に追加してよい。
4. 1本完了するごとに必ず commit・push し、トークン切れでも成果がすべて残るようにする。
```

### ② ChatGPT / Codex 用（Codex Cloud / OpenAI Scheduled Tasks）
```text
リポジトリ `nozomitaguchi/iimawashi-zukan`（チャンネル名：みぢかなことば図鑑）の `CLAUDE.md`・`docs/channel-concept.md`・`VIDEOS.md` を読み、承認を求めずに自律的に進めてください。あなたの役割ラベルは `Codex` です。

【実行手順】
1. `git pull --rebase origin main` を実行し、`VIDEOS.md` と `incoming/` を確認する。
2. 【前処理：未分割WAVの切り分け＆耳レビュー修復】
   - `incoming/` に `<slug1>__<slug2>.wav` があれば `python3 split_batch.py split incoming/<file> <slug1> <slug2>` で分割し、`lines/` を commit・元WAVを `git rm` して push する。
   - `仕上げ待ち` で `audio_review.md` に致命的な読み間違い・重複・欠落があるものは `CLAUDE.md` C-0b に従い、`lines/` と `audio_review.md` を `git rm` して `ナレーション待ち` へ戻す（1本につき作り直し2回まで）。軽微な頭切れ等は `gh workflow run audio-review.yml -R nozomitaguchi/iimawashi-zukan --ref main -f slugs="<slug>" -f realign=yes` を起動する。
3. 【メイン担当：ステージA 新規下書き量産（最大3本）】
   - 2時間以上放置された `下書き中（...）` があれば引き継ぎ、なければ `候補` の上から1本選び `下書き中（Codex MM/DD HH:MM）` として即 commit・push する。
   - `CLAUDE.md` の手順どおり（6歳向けやさしい語り口＋親も「へえ！」となる語源＋新動物キャラ みみ/まめ/はかせ＋`sfx.py` 絵本風効果音＋`cast.py` 正解分散＋`set_bgm.py` BGM分散）で制作し、Playwright で全シーン＆サムネイルを目視検品する。
   - 1本完成するごとに一時ファイルを消し、`VIDEOS.md` を `ナレーション待ち` にして即 commit・push する。
   - `候補` が5本未満になったら、`ideas/README.md` や身のまわりの言葉（あいさつ・食べ物・数え方・季節・道具の名前の由来など）から新しい `候補` を5本追加しておく。
```

### ③ Gemini 用（Antigravity 定期実行 / Gemini CLI）
```text
リポジトリ `nozomitaguchi/iimawashi-zukan`（チャンネル名：みぢかなことば図鑑）の `CLAUDE.md`・`docs/channel-concept.md`・`VIDEOS.md` を読み、承認を求めずに自律的にパイプライン全体を進めてください。あなたの役割ラベルは `Gemini` です。

【実行手順】
1. `git pull --rebase origin main` を実行し、`VIDEOS.md` を確認する。2時間以上放置された `仕上げ中` / `下書き中` があれば引き継ぐ。
2. 【詰まり解消】
   - `ナレーション待ち` があるのに直近3時間以内に `narration.yml` が動いていなければ、`gh workflow run narration.yml -R nozomitaguchi/iimawashi-zukan --ref main` を起動する。
   - `仕上げ待ち` で `audio_review.md` が未作成または頭切れ等の問題がある動画があれば、`gh workflow run audio-review.yml -R nozomitaguchi/iimawashi-zukan --ref main -f slugs="<slugs>" -f realign=yes` を起動する。
3. 【優先1：ステージC 仕上げ（最大2本、直近24時間の完成合計が5本未満のとき）】
   - `仕上げ待ち` かつ `audio_review.md` が「問題 0行」の動画を選び、`仕上げ中（Gemini MM/DD HH:MM）` でロック→全コマ `review.py 3.0` 目視検品＆微修正→チャプター同期→`youtube_upload.py check` 通過→`VIDEOS.md` を `完成` にして commit・push する。
4. 【優先2：ステージA 下書き補充（最大2本）】
   - 仕上げ対象がなくなったら、`候補` から新規下書きを作成し（ことわざ＋身近な言葉の新ジャンル）、全シーン＆サムネ目視検品後 `ナレーション待ち` にして1本ずつ commit・push する。
```

---

## 4. Mac / Linux で3モデルを自動リレー実行するローカル設定（`tools/multi_model_runner.sh`）

手元の Mac（または常時起動の Linux / VPS）に `claude`・`codex`・`gemini` のいずれか（または全部）の CLI を入れておくと、**1つのモデルがトークン切れ・レート制限で止まった瞬間に次のモデルへ自動リレー**できます。

### 初回セットアップ（Mac のターミナル）
```bash
# 1. リポジトリを最新にする
cd ~/iimawashi-zukan
git pull

# 2. GitHub CLI（未導入なら）とログイン
brew install gh
gh auth login

# 3. 使いたい AI CLI を入れてログイン（入っているものだけ自動で使われます）
#   - Claude Code CLI: npm i -g @anthropic-ai/claude-code  → claude login
#   - OpenAI Codex CLI: npm i -g @openai/codex             → codex login
#   - Gemini CLI:       npm i -g @google/gemini-cli        → gemini

# 4. 動作テスト（1回手動で走らせてログ確認）
bash tools/multi_model_runner.sh
```

### 定期実行の登録方法（A: `crontab` ／ B: Mac 標準 `launchd`）

#### 方法A：`crontab`（いちばん簡単・3時間ごと実行）
```bash
crontab -e
```
以下を1行追加して保存（例：毎日 0:15, 3:15, 6:15, 9:15, 12:15, 15:15, 18:15, 21:15 に実行）：
```cron
PATH=/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin
15 */3 * * * /bin/bash "$HOME/iimawashi-zukan/tools/multi_model_runner.sh" >> "$HOME/mijikana-runner.log" 2>&1
```

#### 方法B：Mac 標準 `launchd`（スリープ復帰後も取りこぼさない・おすすめ）
`~/Library/LaunchAgents/com.mijikana.kotoba.runner.plist` を作成：
```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.mijikana.kotoba.runner</string>
  <key>ProgramArguments</key>
  <array>
    <string>/bin/bash</string>
    <string>/Users/nozomitaguchi/iimawashi-zukan/tools/multi_model_runner.sh</string>
  </array>
  <key>EnvironmentVariables</key>
  <dict>
    <key>PATH</key>
    <string>/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin</string>
  </dict>
  <key>StartInterval</key>
  <integer>10800</integer>
  <key>StandardOutPath</key>
  <string>/Users/nozomitaguchi/mijikana-runner.log</string>
  <key>StandardErrorPath</key>
  <string>/Users/nozomitaguchi/mijikana-runner.log</string>
  <key>RunAtLoad</key>
  <true/>
</dict>
</plist>
```
有効化コマンド：
```bash
launchctl load -w ~/Library/LaunchAgents/com.mijikana.kotoba.runner.plist
# 状態確認・ログ確認
launchctl list | grep mijikana
tail -f ~/mijikana-runner.log
```

---

## 5. 各サービスのクラウド定期実行を組み合わせる場合（Mac を閉じていても止まらない）

ローカル Mac がスリープ中でも止めたくない場合は、以下を併用してください：
1. **GitHub Actions**（設定済み・すでに自動稼働中）：`narration.yml`（3時間ごと）／`youtube-auto.yml`（`完成` push ごと）
2. **Claude / ChatGPT(Codex) / Antigravity(Gemini) のクラウド定期実行** に、上記「3.」のモデル別プロンプトをそれぞれ **4〜6時間おき（時間をずらして登録：例 0時 Claude / 2時 Codex / 4時 Gemini）** に設定する
3. これで **PC を閉じていても、どれかのモデルがトークン上限に達しても、2時間後に次のモデルが引き継いで 24時間止まらずに回り続けます！**
