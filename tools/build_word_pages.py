"""ことば図鑑のサイト（web/）に、ことばごとのページと共有カードを書き出す。

リンクを貼ったときに出る絵と言葉は、LINE や X などが HTML から読みとる（JavaScript は動かさず、# のうしろも見ない）。
そこで、公開ずみの動画（docs/youtube-map.json）1本ごとに、次の2つを作る。
- web/<動画ID>.html        中身は web/index.html と同じで、題・説明・絵だけがそのことばのもの
- web/share/<動画ID>.jpg   そのことばの絵。動画のサムネイル（<動画ID>/brand/thumb.jpg）をそのまま使う

公開のたびに .github/workflows/pages.yml が動かす。書き出したものは git に入れない。
"""

import hashlib
import html
import json
import pathlib
import re
import shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
WEB = ROOT / "web"
SITE = "https://nozomitaguchi.github.io/iimawashi-zukan/"
NAME = "みぢかなことば図鑑"
DESCRIPTION_LIMIT = 120


def replace_once(page: str, pattern: str, new: str) -> str:
    """pattern の1つ目のかっこの中だけを new に置きかえる。見つからなければ止める。"""
    found = re.search(pattern, page)
    if not found:
        raise SystemExit(f"web/index.html に見つかりません: {pattern}")
    return page[: found.start(1)] + new + page[found.end(1) :]


def set_tags(page: str, tags: dict[str, str]) -> str:
    """<meta> の content と、<link rel="canonical"> の href を書きかえる。"""
    for name, value in tags.items():
        pattern = rf'<(?:meta (?:name|property)|link rel)="{re.escape(name)}" (?:content|href)="([^"]*)"'
        page = replace_once(page, pattern, html.escape(value))
    return page


def versioned(path: pathlib.Path) -> str:
    """絵の URL。中身が変わると URL も変わるので、SNS が覚えている前の絵のままにならない。"""
    digest = hashlib.sha256(path.read_bytes()).hexdigest()[:8]
    return f"{SITE}{path.relative_to(WEB).as_posix()}?v={digest}"


def sentences(text: str) -> list[str]:
    """文の終わりで分ける。「」や（）の中の「。！？」では分けない。"""
    found, start, depth = [], 0, 0
    for mark in re.finditer(r"[「『（(]|[」』）)]|[。！？!?]+", text):
        if mark[0] in "「『（(":
            depth += 1
        elif mark[0] in "」』）)":
            depth = max(0, depth - 1)
        elif depth == 0:
            found.append(text[start : mark.end()])
            start = mark.end()
    return found + [text[start:]] if text[start:].strip() else found


def description(slug: str) -> str:
    """YouTube の概要欄の、はじめの段落。長いときは文の切れ目で短くする。"""
    source = ROOT / slug / "youtube-description.txt"
    about = source.read_text(encoding="utf-8").partition("【概要欄】")[2].strip() if source.exists() else ""
    paragraph = "".join(line.strip() for line in re.split(r"\n\s*\n", about)[0].splitlines())
    result = ""
    for sentence in sentences(paragraph):
        if result and len(result + sentence) > DESCRIPTION_LIMIT:
            break
        result += sentence
    return result if len(result) <= DESCRIPTION_LIMIT else result[: DESCRIPTION_LIMIT - 1] + "…"


def main() -> None:
    top = (WEB / "index.html").read_text(encoding="utf-8")
    card = versioned(WEB / "share.jpg")
    top = set_tags(top, {"og:image": card, "twitter:image": card})
    (WEB / "index.html").write_text(top, encoding="utf-8")

    (WEB / "share").mkdir(exist_ok=True)
    videos = json.loads((ROOT / "docs/youtube-map.json").read_text(encoding="utf-8"))["videos"]
    without_picture = []
    for slug, video in videos.items():
        title = video["title"].split("｜")[0]
        about = description(slug)
        tags = {"canonical": SITE + slug, "og:url": SITE + slug, "og:type": "article", "og:title": title, "twitter:title": title}
        if about:
            tags |= {"description": about, "og:description": about, "twitter:description": about}
        thumbnail = ROOT / slug / "brand/thumb.jpg"
        if thumbnail.exists():
            picture = WEB / "share" / f"{slug}.jpg"
            shutil.copyfile(thumbnail, picture)
            url, alt = versioned(picture), f"動画「{title}」のサムネイル"
            # サムネイルは、いつも 1280×720（tools/render_thumb.py）
            tags |= {"og:image": url, "og:image:width": "1280", "og:image:height": "720", "og:image:alt": alt, "twitter:image": url, "twitter:image:alt": alt}
        else:
            without_picture.append(slug)  # トップの絵のまま
        page = set_tags(top, tags)
        page = replace_once(page, r"<title>([^<]*)</title>", html.escape(f"{title}｜{NAME}"))
        # はじめから、一覧ではなくことばのほうを出しておく
        page = replace_once(page, r'<section id="home"()>', " hidden")
        page = replace_once(page, r'<article id="detail"[^>]*( hidden)>', "")
        (WEB / f"{slug}.html").write_text(page, encoding="utf-8")

    print("ことばのページ:", len(videos))
    if without_picture:
        print("サムネイルがなく、トップの絵にしたことば:", ", ".join(without_picture))


if __name__ == "__main__":
    main()
