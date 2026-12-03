#!/usr/bin/env bash
# みぢかなことば図鑑：マルチモデル自動リレー実行スクリプト（Claude / Codex / Gemini + GitHub Actions）
# 使い方:
#   bash tools/multi_model_runner.sh
# 環境変数で調整可能:
#   MODEL_ORDER="claude codex gemini"   # 実行する順番（入っている CLI だけ自動実行）
#   MAX_DAILY_UPLOADS=5                 # 24時間以内の完成本数ブレーキ（YouTube API 上限対策）
#   SYNC_MOVIES=1                       # 完成4K動画をローカルへ同期（0で無効）

set -u

REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"
REPO_SLUG="nozomitaguchi/iimawashi-zukan"
LOCK_DIR="/tmp/mijikana-kotoba-runner.lock"
MODEL_ORDER="${MODEL_ORDER:-claude codex gemini}"
MAX_DAILY_UPLOADS="${MAX_DAILY_UPLOADS:-5}"
SYNC_MOVIES="${SYNC_MOVIES:-1}"

log() {
  printf '[%s] %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*"
}

# 多重起動防止（mkdir はアトミック）
if ! mkdir "$LOCK_DIR" 2>/dev/null; then
  log "別プロセスが実行中のためスキップします ($LOCK_DIR)"
  exit 0
fi
trap 'rmdir "$LOCK_DIR" 2>/dev/null || true' EXIT

cd "$REPO_DIR" || exit 1

log "=== リポジトリ同期 ==="
git pull --rebase origin main || { log "git pull 失敗"; exit 1; }

# 現在のキュー状況を集計
read_counts() {
  python3 - <<'PY'
from pathlib import Path
text = Path("VIDEOS.md").read_text(encoding="utf-8")
counts = {"完成": 0, "仕上げ待ち": 0, "ナレーション待ち": 0, "候補": 0, "作業中": 0}
for line in text.splitlines():
    if not line.startswith("|"):
        continue
    cells = [c.strip() for c in line.strip("|").split("|")]
    if len(cells) < 3 or cells[0] in ("フォルダ", "動画ID", "---"):
        continue
    st = cells[-1]
    if st in counts:
        counts[st] += 1
    elif "中" in st:
        counts["作業中"] += 1
print(f"完成={counts['完成']} 仕上げ待ち={counts['仕上げ待ち']} ナレーション待ち={counts['ナレーション待ち']} 候補={counts['候補']} 作業中={counts['作業中']}")
PY
}

log "キュー状況: $(read_counts)"

# GitHub Actions の詰まりチェック（gh CLI がログイン済みなら自動キック）
if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  # 1) ナレーション待ちがあり、現在 narration.yml が動いていなければ起動（直近2.5時間以内に実行がなければ）
  WAIT_NAR=$(grep -c '| ナレーション待ち |$' VIDEOS.md || true)
  if [ "$WAIT_NAR" -gt 0 ]; then
    NEED_NAR=$(python3 - <<'PY'
import json, subprocess, datetime
out = subprocess.check_output(
    ["gh", "run", "list", "-R", "nozomitaguchi/iimawashi-zukan", "--workflow", "narration.yml", "--limit", "5", "--json", "status,event,createdAt"],
    text=True
)
runs = json.loads(out)
now = datetime.datetime.now(datetime.timezone.utc)
for r in runs:
    if r["event"] == "push":
        continue
    if r["status"] in ("queued", "in_progress"):
        print("no")
        raise SystemExit
    dt = datetime.datetime.fromisoformat(r["createdAt"].replace("Z", "+00:00"))
    if (now - dt).total_seconds() < 9000:  # 2.5時間以内
        print("no")
        raise SystemExit
print("yes")
PY
    )
    if [ "$NEED_NAR" = "yes" ]; then
      log "ナレーション待ち ${WAIT_NAR} 本あり → narration.yml を起動します"
      gh workflow run narration.yml -R "$REPO_SLUG" --ref main || log "narration.yml 起動失敗（続行）"
    fi
  fi

  # 2) 仕上げ待ちで lines/ があるのに audio_review.md が未作成の動画があれば audio-review.yml を起動
  UNREVIEWED=$(python3 - <<'PY'
from pathlib import Path
slugs = []
for line in Path("VIDEOS.md").read_text(encoding="utf-8").splitlines():
    if line.startswith("|") and line.rstrip().endswith("| 仕上げ待ち |"):
        slug = line.strip("|").split("|")[0].strip().strip("`")
        ep = Path(slug)
        if (ep / "lines").is_dir() and any((ep / "lines").glob("N_*.wav")) and not (ep / "audio_review.md").exists():
            slugs.append(slug)
print(" ".join(slugs[:4]))
PY
  )
  if [ -n "$UNREVIEWED" ]; then
    log "未レビューの音声を検出 ($UNREVIEWED) → audio-review.yml (realign=yes) を起動します"
    gh workflow run audio-review.yml -R "$REPO_SLUG" --ref main -f slugs="$UNREVIEWED" -f realign=yes || log "audio-review.yml 起動失敗（続行）"
  fi
fi

# モデル別の共通プロンプト生成
build_prompt() {
  local label="$1"
  local role="$2"
  cat <<EOF
リポジトリ \`$REPO_SLUG\`（チャンネル名：みぢかなことば図鑑）の \`CLAUDE.md\`・\`docs/channel-concept.md\`・\`VIDEOS.md\` を読み、承認を求めずに自律的に作業を進めてください。あなたのモデルラベルは \`$label\` です。

【役割優先度】
$role

【必須ルール】
1. 開始前に \`git pull --rebase origin main\` を実行し、2時間以上放置された \`〜中\` ロックがあれば引き継ぐ。
2. 着手する行は \`VIDEOS.md\` に \`仕上げ中（$label $(date '+%m/%d %H:%M')）\` または \`下書き中（$label $(date '+%m/%d %H:%M')）\` と書いて即 commit・push する。
3. 直近24時間以内の \`完成\` 遷移が ${MAX_DAILY_UPLOADS} 本以上のときは、YouTube API 上限保護のためステージC（仕上げ）を控え、ステージA（新規下書きづくり）に回ること。
4. ステージCは \`audio_review.md\` が「問題 0行」の動画だけ仕上げる（\`build_timeline.py\` → \`build_scenes.sh\` → \`review.py 3.0\` 目視検品 → チャプター同期 → \`youtube_upload.py check\` → 一時ファイル削除 → \`VIDEOS.md\` を \`完成\` にして commit・push）。
5. ステージAは6歳〜親子向け・新動物キャラ（みみ/まめ/はかせ）・\`sfx.py\` 絵本風効果音・\`cast.py\`・\`set_bgm.py\` を守り、全シーン＆サムネイルを目視検品して1本ごとに \`ナレーション待ち\` で即 commit・push する。\`候補\` が少なければ、ことわざだけでなく身近な言葉（あいさつ・食べ物・数え方・季節など）も追加する。
6. 1本ごとに必ず commit・push し、トークン切れでも作業が消えないようにする。
EOF
}

run_model() {
  local model="$1"
  local prompt=""

  case "$model" in
    claude)
      command -v claude >/dev/null 2>&1 || { log "claude CLI 未導入のためスキップ"; return 0; }
      prompt="$(build_prompt "Claude" "最優先：ステージC（仕上げ→完成を最大2本）。対象がなければステージA（新規下書きを最大2本）。")"
      log "=== Claude を起動します ==="
      claude -p "$prompt" --dangerously-skip-permissions || log "Claude 終了/上限到達（次のモデルへリレー）"
      ;;
    codex)
      command -v codex >/dev/null 2>&1 || { log "codex CLI 未導入のためスキップ"; return 0; }
      prompt="$(build_prompt "Codex" "最優先：incoming/ の未分割WAV切り分け＆ステージA（新規下書きを最大2本）。余力があればステージC（最大1本）。")"
      log "=== Codex (ChatGPT) を起動します ==="
      codex exec --full-auto "$prompt" || log "Codex 終了/上限到達（次のモデルへリレー）"
      ;;
    gemini)
      command -v gemini >/dev/null 2>&1 || { log "gemini CLI 未導入のためスキップ"; return 0; }
      prompt="$(build_prompt "Gemini" "両対応スイーパー：仕上げ待ち（問題0行）があればステージCを最大2本、なければステージAの新規下書きを最大2本。")"
      log "=== Gemini を起動します ==="
      gemini -p "$prompt" --yolo || log "Gemini 終了/上限到達（次のモデルへリレー）"
      ;;
    *)
      log "不明なモデル指定: $model"
      ;;
  esac

  # リレー前に毎回最新化
  git pull --rebase origin main >/dev/null 2>&1 || true
}

for m in $MODEL_ORDER; do
  run_model "$m"
done

# 完成した4K MP4をローカルへ同期
if [ "$SYNC_MOVIES" = "1" ] && command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  log "=== 4K 動画ローカル同期 ==="
  sh tools/sync_movies.sh || log "sync_movies.sh スキップ/失敗"
fi

log "=== 完了: $(read_counts) ==="
