"""ナレーションの「耳のレビュー」。1行ずつの音声を Gemini に聞かせて、台本どおりかを確かめる。
  python tools/review_audio.py <slug> [<slug> ...]
余分な言葉（次の行の出だしなど）・欠け・読みまちがいがあれば <slug>/audio_review.md に書き、終了コード1で終わる。
問題がなければ「OK」と書く。GEMINI_API_KEY が要る（GitHub Actions の「ナレーションの耳レビュー」から使う）。"""
import base64, json, os, pathlib, sys, time

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
from narrate_gemini import request  # noqa: E402

MODELS = os.environ.get("REVIEW_MODELS", "gemini-3.8-flash gemini-3.6-flash gemini-2.5-flash gemini-2.5-flash-lite gemini-2.5-pro").split()
MODEL = MODELS[0]
_dead = set()   # 今日の上限に当たった・使えないモデル
_discovered = False


def _discover_models(key):
    """利用可能な Gemini 音声対応モデルを /models から補完する。"""
    global _discovered
    if _discovered or os.environ.get("REVIEW_MODELS"):
        return
    _discovered = True
    try:
        data = request(key, "/models?pageSize=100")
    except Exception as error:
        print(f"モデル一覧の取得をスキップ: {str(error)[:80]}")
        return
    skip = ("tts", "image", "embedding", "live", "native-audio", "robotics", "computer", "deep-research", "customtools", "lite-001", "tuning", "aqa", "vision")
    found = []
    for item in data.get("models", []):
        methods = item.get("supportedGenerationMethods", [])
        if "generateContent" not in methods:
            continue
        name = item.get("name", "").removeprefix("models/")
        if not name.startswith("gemini-"):
            continue
        if any(s in name for s in skip):
            continue
        if not any(tag in name for tag in ("flash", "pro")):
            continue
        if name.startswith(("gemini-1.", "gemini-pro")):
            continue
        if name not in MODELS:
            found.append(name)
    # 新しいバージョン（3.x → 2.5 → 2.0 → その他）を優先
    def rank(n):
        ver = 0 if n.startswith("gemini-3") else 1 if n.startswith("gemini-2.5") else 2 if n.startswith("gemini-2.0") else 3
        kind = 0 if "flash" in n and "lite" not in n else 1 if "pro" in n else 2
        return (ver, kind, n)
    found.sort(key=rank)
    if found:
        print(f"追加候補モデルを検出: {', '.join(found[:12])}")
        MODELS.extend(found[:10])


def generate(key, payload):
    """聞かせて答えをもらう。ない名前（404）のモデルは次のモデルに切りかえ、分あたり上限（429）は他モデルを試して65秒待ってやり直す。混雑（503）も待ってやり直す。"""
    global MODEL
    key = os.environ.get("GEMINI_LISTEN_KEY") or key   # 聞くほうは、有料枠のキーがあればそちらを使う（読み上げは無料枠のまま）
    last = None
    for round_idx in range(2):
        hit_429 = False
        idx = 0
        while idx < len(MODELS):
            model = MODELS[idx]
            idx += 1
            if model in _dead: continue
            for attempt in range(3):
                try:
                    response = request(key, f"/models/{model}:generateContent", payload)
                    MODEL = model
                    return response
                except RuntimeError as error:
                    last = error
                    if "HTTP 404" in str(error) or "HTTP 400" in str(error):
                        print(f"{model}: 使えません（{str(error)[16:24]}）。次のモデルへ。"); _dead.add(model); break
                    if "HTTP 429" in str(error):
                        print(f"{model}: 一時上限（429）。次のモデルへ。"); hit_429 = True
                        if not _discovered and idx >= 2:
                            _discover_models(key)
                        break
                    if attempt == 2 or not any(c in str(error) for c in ("HTTP 503", "HTTP 500")): raise
                    time.sleep(30 * (attempt + 1))
        if not hit_429 or round_idx == 1:
            break
        print("429 回復待ち（65秒）...", flush=True)
        time.sleep(65)
    raise last or RuntimeError("使えるモデルがありません")
PROMPT = """あなたは子ども向け動画のナレーションの検品係です。
このあと「行 N」「台本: …」に続けて、その行の音声が1つずつ入っています。
それぞれの音声を実際に聞いて、台本と同じ言葉が、過不足なく読まれているかを確かめてください。
とくに次を見つけてください。
- 台本にない言葉が、はじめや終わりに入っている（別の行の言葉がまぎれこんでいる）
- 台本の言葉が、はじめや終わりで欠けている
- 読みまちがい（別の言葉に聞こえる）
漢字とかなの違い、句読点、間の長さは問題にしません。
同じ単語の自然な母音の伸び・幼児向けの口語的な発音（例：まるい→まあるい）で、意味が同じで明瞭に聞き取れる場合も問題にしません。ただし、言い直し・重複、別の語に聞こえる読み方、欠落、混入、ノイズや途中で途切れる音声は引き続き問題として報告してください。
JSON の配列だけを返してください。要素は {"line": 行番号, "ok": true/false, "heard": "聞こえたとおりの文", "problem": "問題の説明（okなら空）"} です。
すべての行について1つずつ返してください。"""


def review(key, slug):
    root = pathlib.Path(slug)
    texts = [l["text"] for l in json.load(open(root / "narration.json"))["lines"] if l["who"] == "N"]
    parts = [{"text": PROMPT}]
    for i, text in enumerate(texts):
        wav = root / "lines" / f"N_{i:02d}.wav"
        parts.append({"text": f"行 {i}\n台本: {text}"})
        parts.append({"inline_data": {"mime_type": "audio/wav", "data": base64.b64encode(wav.read_bytes()).decode()}})
    payload = {
        "contents": [{"role": "user", "parts": parts}],
        "generationConfig": {"temperature": 0, "responseMimeType": "application/json", "maxOutputTokens": 16384},
    }
    response = generate(key, payload)
    out = "".join(p.get("text", "") for p in response["candidates"][0]["content"]["parts"])
    rows = {int(r["line"]): r for r in json.JSONDecoder().raw_decode(out[out.index("["):])[0]}
    lines = [f"# {slug} ナレーションの耳レビュー（{MODEL}）", ""]
    bad = []
    for i, text in enumerate(texts):
        r = rows.get(i)
        if r is None:
            bad.append(i); lines.append(f"- 行 {i}: 判定なし（台本: {text}）")
        elif not r.get("ok"):
            bad.append(i)
            lines.append(f"- 行 {i}: **{r.get('problem', '')}**\n  - 台本: {text}\n  - 聞こえた: {r.get('heard', '')}")
    lines.insert(2, f"{len(texts)}行のうち、問題 {len(bad)}行。" + ("" if bad else " OK"))
    (root / "audio_review.md").write_text("\n".join(lines) + "\n")
    print("\n".join(lines))
    return bad


if __name__ == "__main__":
    key = os.environ["GEMINI_API_KEY"]
    failed = []
    for slug in sys.argv[1:]:
        try:
            if review(key, slug):
                failed.append(slug)
        except Exception as error:  # 1本でつまずいても、ほかの動画は見る
            print(f"# {slug}: レビューできませんでした（{type(error).__name__}: {str(error)[:120]}）")
            failed.append(slug)
    sys.exit(1 if failed else 0)
