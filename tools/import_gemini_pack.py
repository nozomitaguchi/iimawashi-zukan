"""Validate and optionally import a script pack ZIP produced by the Gemini app.

Expected ZIP structure:
  <slug>/
    script.md
    narration.json
    youtube-description.txt
    visual_plan.md        (optional but recommended)
    n_text.txt            (optional; auto-generated from narration.json if omitted)
"""

import argparse
import json
import pathlib
import re
import shutil
import subprocess
import tempfile
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent


def existing_slugs(include_videos_md: bool = True) -> set[str]:
    slugs = set()
    if include_videos_md:
        videos_md = ROOT / "VIDEOS.md"
        if videos_md.is_file():
            for line in videos_md.read_text(encoding="utf-8").splitlines():
                if line.startswith("|"):
                    cells = line.strip("|").split("|")
                    s = cells[0].strip().strip("`").rstrip("/")
                    if re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", s):
                        slugs.add(s)
    for d in ROOT.iterdir():
        if d.is_dir() and (d / "narration.json").is_file():
            slugs.add(d.name)
    return slugs


def find_episode_dirs(base: pathlib.Path) -> list[pathlib.Path]:
    dirs = []
    for p in sorted(base.rglob("narration.json")):
        if "__MACOSX" in p.parts:
            continue
        dirs.append(p.parent)
    return dirs


def validate_episode(ep_dir: pathlib.Path, taken: set[str]) -> tuple[list[str], dict]:
    errors = []
    slug = ep_dir.name
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
        errors.append(f"slug が半角英小文字＋ハイフン形式ではありません: {slug}")
    if slug in taken:
        errors.append(f"VIDEOS.md または既存フォルダと重複しています: {slug}")

    for req in ("script.md", "narration.json", "youtube-description.txt"):
        if not (ep_dir / req).is_file():
            errors.append(f"必須ファイルがありません: {req}")
    if errors:
        return errors, {}

    # Validate narration.json
    try:
        nar_data = json.loads((ep_dir / "narration.json").read_text(encoding="utf-8-sig"))
        lines = nar_data["lines"]
    except Exception as e:
        return [f"narration.json のJSON解析エラー: {e}"], {}

    n_lines = []
    for i, l in enumerate(lines):
        who = l.get("who")
        txt = (l.get("text") or "").strip()
        scene = (l.get("scene") or "").strip()
        if who not in ("N", "S", "B", "K"):
            errors.append(f"narration.json[{i}]: who が不正 ({who})")
        if not scene or not txt:
            errors.append(f"narration.json[{i}]: scene または text が空")
        if who == "N":
            n_lines.append(txt)
            if "（" in txt or "(" in txt or "）" in txt or ")" in txt:
                errors.append(f"narration.json[{i}]: TTS誤読防止のため括弧を含めないでください: {txt}")
            if len(txt) > 48:
                errors.append(f"narration.json[{i}]: 48文字超 ({len(txt)}文字): {txt}")
            if "No." in txt:
                errors.append(f"narration.json[{i}]: No. 表記は禁止です")
    if len(n_lines) < 15 or len(n_lines) > 25:
        errors.append(f"narration.json: ナレーター(N)行数が想定範囲外 ({len(n_lines)}行 / 目安19行)")

    # Validate youtube-description.txt
    desc_raw = (ep_dir / "youtube-description.txt").read_text(encoding="utf-8-sig")
    m = re.fullmatch(r"\s*【タイトル案】\s*([^\n]+)\n\s*【概要欄】\s*(.+)", desc_raw, re.S)
    title, desc = "", ""
    if not m:
        errors.append("youtube-description.txt に【タイトル案】と【概要欄】の書式が必要です")
    else:
        title, desc = m.group(1).strip(), m.group(2).strip()
        if len(title) > 100:
            errors.append(f"タイトルが100文字を超えています ({len(title)}文字)")
        if len(desc.encode("utf-8")) > 4800:
            errors.append(f"概要欄が4800バイトを超えています ({len(desc.encode('utf-8'))}B)")
        if "<" in title or ">" in title or "<" in desc or ">" in desc:
            errors.append("タイトルまたは概要欄に < > が含まれています")
        if "No." in title or "No." in desc:
            errors.append("タイトルまたは概要欄に No. 表記は禁止です")
        if "みぢかなことば図鑑" not in title:
            errors.append("タイトルに「みぢかなことば図鑑」（ぢ）を入れてください")

    return errors, {"slug": slug, "title": title, "n_lines": n_lines, "dir": ep_dir}


def apply_episode(info: dict) -> None:
    slug = info["slug"]
    ep_dir: pathlib.Path = info["dir"]
    subprocess.run(["./new_video.sh", slug], cwd=ROOT, check=True)
    subprocess.run(["python3", "set_bgm.py", slug, "auto"], cwd=ROOT, check=True)
    dest = ROOT / slug
    for fn in ("script.md", "narration.json", "youtube-description.txt", "visual_plan.md"):
        src = ep_dir / fn
        if src.is_file():
            shutil.copy2(src, dest / fn)
    (dest / "n_text.txt").write_text("\n\n".join(info["n_lines"]) + "\n", encoding="utf-8")
    print(f"IMPORTED: {slug} -> {dest}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pack", type=pathlib.Path, help="Geminiアプリから受け取ったZIPファイルまたはフォルダ")
    parser.add_argument("--apply", action="store_true", help="検証通過後にリポジトリへ取り込む")
    parser.add_argument(
        "--allow-registered",
        action="store_true",
        help="VIDEOS.mdに候補登録済みのパック（ideas/gemini_packs/等）を取り込むことを許可する",
    )
    args = parser.parse_args()

    taken = existing_slugs(include_videos_md=not args.allow_registered)
    with tempfile.TemporaryDirectory() as tmp:
        work = pathlib.Path(tmp)
        if args.pack.is_file() and args.pack.suffix.lower() == ".zip":
            with zipfile.ZipFile(args.pack) as zf:
                zf.extractall(work)
            base = work
        elif args.pack.is_dir():
            base = args.pack
        else:
            raise SystemExit(f"ZIPファイルまたはフォルダを指定してください: {args.pack}")

        ep_dirs = find_episode_dirs(base)
        if not ep_dirs:
            raise SystemExit("narration.json を含むエピソードフォルダが見つかりませんでした。")

        valid = []
        has_error = False
        seen_in_pack = set()
        for ep in ep_dirs:
            errs, info = validate_episode(ep, taken | seen_in_pack)
            if errs:
                has_error = True
                print(f"[NG] {ep.name}:")
                for e in errs:
                    print(f"  - {e}")
            else:
                seen_in_pack.add(ep.name)
                valid.append(info)
                print(f"[OK] {ep.name}: {info['title']} ({len(info['n_lines'])}行)")

        if has_error:
            raise SystemExit("検証エラーがあるため取り込みを中止しました。")

        if args.apply:
            for info in valid:
                apply_episode(info)
            print(f"\n合計 {len(valid)} 本を取り込みました。VIDEOS.md への登録と scenes2.js / thumb.html 作成へ進んでください。")
        else:
            print(f"\n検証OK（{len(valid)}本）。取り込むには --apply を付けて実行してください。")


if __name__ == "__main__":
    main()
