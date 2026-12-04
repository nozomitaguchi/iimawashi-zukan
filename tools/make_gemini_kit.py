"""Build a lightweight (< 1 MB) ZIP starter kit for the Gemini app to generate original episode script packs."""

import argparse
import pathlib
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent

EXAMPLE_SLUGS = ["irasshaimase-yurai", "sannin-yoreba", "osechi-no-yurai"]
EXAMPLE_FILES = ["script.md", "narration.json", "n_text.txt", "youtube-description.txt"]

README_CONTENT = """# 「みぢかなことば図鑑」Geminiアプリ用 台本パック制作マニュアル

このZIPには、YouTubeチャンネル **「みぢかなことば図鑑」**（6歳〜小学生・親子向け）の制作ルール・既存全エピソード一覧（重複防止用）・最新のお手本3本が入っています。

---

## あなたの役割（Geminiアプリに任せる仕事）

同梱の `VIDEOS.md` に載っている **既存の全テーマ（制作済み＋候補）と1つも被らない、完全オリジナルの新しい言葉・ことわざ・身のまわりの由来ネタ** を企画し、そのまま制作チームへ渡せる **「台本パック（3〜5本分）」** を作ってください。

> ※ GitHub操作や動画のコード実装（`scenes2.js` 等）は別チームが担当します。あなたは **企画・台本・ナレーション文・概要欄・図解メモ** に集中してください！

---

## 絶対ルール（守らないと自動取り込みでエラーになります）

1. **重複絶対禁止**
   - 同梱の `VIDEOS.md` に載っている全スラッグ・全テーマと**意味も題材も被らない新ネタ**だけを選んでください。
   - 継続して2回目以降を作る場合は、あなたが過去に作ったスラッグ一覧（`generated_slugs.txt`）とも被らないようにしてください。
2. **チャンネル名の表記**
   - 必ず **「みぢかなことば図鑑」**（`じ` ではなく **`ぢ`**）で統一してください。
3. **`No.` 表記の全面禁止**
   - タイトル・概要欄・台本・ナレーションのどこにも `No.001` などの連番を書かないでください。
4. **ナレーション（`narration.json`）のTTS誤読防止ルール（超重要）**
   - Gemini TTS がそのまま読み上げるため、**`who: "N"` の `text` に括弧ルビ（例：`木（こ）`、`風邪（ふうじゃ）`）を絶対に入れないでください**（2回読んでしまいます）。
   - 6歳が耳で聞いてすぐわかる**ひらがな中心の自然な話し言葉**にしてください（読み間違いやすい漢字はひらがなにする）。
   - `who: "N"` は **全19行**（各行 **45文字以内**・字幕が2行に収まる長さ）。
   - 登場キャラは声なし吹き出しの3匹（`S`＝うさぎのみみ、`B`＝しばいぬのまめ、`K`＝ふくろうのはかせ）。1本の中で3匹を1回ずつ登場させ、毎回順番を変えてください。
   - 3たくクイズの正解番号（1 / 2 / 3）も毎回偏らないように散らしてください。
5. **事実確認と出典**
   - 国語辞典（デジタル大辞泉・広辞苑など）に基づく正確な解説にし、諸説ある場合は断定せず「〜というお話が有名だよ」と伝えてください。確認できない作り話や数字は入れないでください。
6. **`youtube-description.txt` の厳格フォーマット**
   - 必ず以下の見出し構造にしてください（機械検証されます）：
     ```text
     【タイトル案】
     （100文字以内・末尾に「｜みぢかなことば図鑑」・< > と No. 禁止）

     【概要欄】
     （4800バイト以内・導入文・▼ チャプター（仮タイムスタンプ）・▼ 参考資料・出典・ハッシュタグ）
     ```
7. **デザイン配慮メモ（`visual_plan.md`）**
   - 視認性のため「オレンジ／黄色背景に黒文字」はNG（黄土色＋白文字、または白地ベースを推奨）というルールを前提に、各シーンで描くわかりやすい図解アイデアを書いてください。

---

## 出力してほしいフォルダ構成（1回につき 3〜5本）

各エピソードごとに半角英小文字＋ハイフンのスラッグ（例：`ohayou-yurai`）を決め、以下の5ファイルをフォルダにまとめて **ZIPファイル**（Python実行環境が使える場合）またはファイルごとのコードブロックで出力してください。

```text
gemini_pack_01/
├── generated_slugs.txt          # 今回作成したスラッグと一行概要の記録（次回以降の重複防止用）
├── <slug-1>/
│   ├── script.md                # 構成・正解番号・キャラ順・出典メモ
│   ├── narration.json           # examples/ と完全同一スキーマ（N=19行 + S/B/K=各1行）
│   ├── n_text.txt               # Nの19行を空行区切りで並べたテキスト
│   ├── youtube-description.txt  # 【タイトル案】＋【概要欄】
│   └── visual_plan.md           # 各シーン（hook/guess/origin/場面5/trivia/answer）の図解・アイコン案＋サムネ見出し案
├── <slug-2>/
│   └── ...
```

---

## そのままコピペして使える初回プロンプト（ユーザー用）

以下の文章を、このZIPと一緒にGeminiアプリへ送ってください：

> このZIP（`mijikana_gemini_app_kit.zip`）の中身（特に `README_GEMINI_APP.md`、`CLAUDE.md`、`VIDEOS.md`、`examples/` の3本）をすべて読み込んでください。
> そのうえで、`VIDEOS.md` にある既存104本と1つも被らない「6歳〜小学生・親子が楽しく学べる身近な言葉・ことわざ・身のまわりの由来」の新ネタを **5本** 提案し、まずは一覧を見せてください。
> OKを出したら、ルールどおりに5本分の台本パック（`<slug>/script.md`, `narration.json`, `n_text.txt`, `youtube-description.txt`, `visual_plan.md` と `generated_slugs.txt`）をZIPファイルにまとめて出力してください。

---

## 2回目以降の継続依頼プロンプト

> 前回作った `generated_slugs.txt` と `VIDEOS.md` のどちらとも被らない新ネタを、さらに **5本** 提案してください（季節・食べ物・あいさつ・ことわざ・体の言葉などジャンルをバランスよく混ぜてください）。OKを出したら同じ形式でZIP出力してください。
"""


def build_kit(out_zip: pathlib.Path) -> pathlib.Path:
    out_zip.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(out_zip, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("README_GEMINI_APP.md", README_CONTENT.lstrip())
        for root_file in ("CLAUDE.md", "VIDEOS.md"):
            p = ROOT / root_file
            if p.is_file():
                zf.write(p, root_file)
        for slug in EXAMPLE_SLUGS:
            for fn in EXAMPLE_FILES:
                p = ROOT / slug / fn
                if p.is_file():
                    zf.write(p, f"examples/{slug}/{fn}")
    print(f"built {out_zip} ({out_zip.stat().st_size:,} bytes)")
    return out_zip


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "-o",
        "--output",
        type=pathlib.Path,
        default=ROOT / "mijikana_gemini_app_kit.zip",
        help="出力するZIPファイルのパス",
    )
    args = parser.parse_args()
    build_kit(args.output)


if __name__ == "__main__":
    main()
