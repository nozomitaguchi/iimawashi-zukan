"""Render <slug>/thumb.html into <slug>/brand/thumb_full.png (1920x1080) and <slug>/brand/thumb.jpg (1280x720)."""

import argparse
import pathlib
import shutil
import subprocess
from playwright.sync_api import sync_playwright


def _save_jpeg(full_png: pathlib.Path, thumb_jpg: pathlib.Path) -> None:
    if shutil.which("ffmpeg"):
        for q in ("2", "5"):
            subprocess.run(
                [
                    "ffmpeg", "-y", "-v", "error",
                    "-i", str(full_png),
                    "-vf", "scale=1280:720:flags=lanczos",
                    "-q:v", q,
                    str(thumb_jpg),
                ],
                check=True,
            )
            if thumb_jpg.is_file() and 0 < thumb_jpg.stat().st_size <= 2 * 1024 * 1024:
                return
    else:
        from PIL import Image
        im = Image.open(full_png).convert("RGB").resize((1280, 720), Image.Resampling.LANCZOS)
        for q in (92, 82):
            im.save(thumb_jpg, "JPEG", quality=q, optimize=True)
            if thumb_jpg.is_file() and 0 < thumb_jpg.stat().st_size <= 2 * 1024 * 1024:
                return

    if not thumb_jpg.is_file() or thumb_jpg.stat().st_size == 0 or thumb_jpg.stat().st_size > 2 * 1024 * 1024:
        raise SystemExit(f"サムネイルの書き出しに失敗しました: {thumb_jpg}")


def render_thumb(slug: str) -> pathlib.Path:
    folder = pathlib.Path(slug).resolve()
    thumb_html = folder / "thumb.html"
    if not thumb_html.is_file():
        raise SystemExit(f"thumb.html が見つかりません: {thumb_html}")

    brand = folder / "brand"
    brand.mkdir(parents=True, exist_ok=True)
    full_png = brand / "thumb_full.png"
    thumb_jpg = brand / "thumb.jpg"

    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"])
        page = browser.new_page(viewport={"width": 1920, "height": 1080})
        page.goto(thumb_html.as_uri(), wait_until="load", timeout=60000)
        page.evaluate(
            "() => { if (typeof drawThumb === 'function') drawThumb(); "
            "return document.fonts ? document.fonts.ready : true; }"
        )
        page.wait_for_timeout(150)
        page.screenshot(path=str(full_png))
        browser.close()

    _save_jpeg(full_png, thumb_jpg)
    print(f"rendered thumbnail: {thumb_jpg} ({thumb_jpg.stat().st_size} bytes)")
    return thumb_jpg


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slug", help="動画フォルダID (例: isogaba-maware)")
    args = parser.parse_args()
    render_thumb(args.slug)


if __name__ == "__main__":
    main()
