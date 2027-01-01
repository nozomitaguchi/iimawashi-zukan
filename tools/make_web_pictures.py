"""ことば図鑑のサイト（web/）のトップの共有カードと、アイコンの絵を作る。

    python3 tools/make_web_pictures.py

- web/share.jpg             1200×630。トップのリンクを貼ったときに出る絵
- web/favicon.ico           タブの絵（16・32・48px）
- web/favicon-96.png        検索結果などの絵
- web/apple-touch-icon.png  ホーム画面の絵（180×180。角は iOS が丸める）

キャラクターは、動画と同じ template/characters.js で描く。絵を変えたいときだけ動かして、できた絵を git に入れる。
ことばごとの共有カードは動画のサムネイルを使うので、ここでは作らない（tools/build_word_pages.py）。
用意するもの: playwright、Pillow、Noto Sans CJK JP（fonts-noto-cjk）
"""

import io
import pathlib

from PIL import Image
from playwright.sync_api import Page, sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
WEB = ROOT / "web"

DRAW = r"""
// 左に言葉、右に3人。左下は X がサイト名を重ねるので、何も置かない
function shareCard() {
  const SKY = '#dceada', PAPER = '#fff4dc', DEEP = '#245443', BROWN = '#5d4630', RULE = '#d9ab55';
  const words = (x, y, size, str, { w = 900, fill = DEEP, ls = 0 } = {}) =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" letter-spacing="${ls}em">${str}</text>`;
  const stand = (inner, x, y, s, shade) => `<ellipse cx="${x}" cy="${y - 2}" rx="${shade}" ry="${shade * 0.11}" fill="#ecd9b5"/>` + g(inner, { x, y, s });
  return DEFS + `<rect width="1200" height="630" fill="${PAPER}"/>`
    + `<path d="M 0 0 H 1200 V 132 C 1040 66 850 44 640 74 S 190 112 0 40 Z" fill="${SKY}"/>`
    + `<path d="M 1200 148 C 1130 118 1040 94 940 84" fill="none" stroke="#b9d2b9" stroke-width="2.5" stroke-linecap="round"/>`
    + `<path d="M 1200 630 H 600 C 740 574 880 612 1010 592 S 1140 552 1200 556 Z" fill="${SKY}"/>`
    + words(64, 236, 114, 'みぢかな')
    + words(464, 292, 26, 'ずかん', { w: 700, ls: 0.34 })
    + words(64, 404, 114, 'ことば図鑑')
    + `<line x1="90" y1="450" x2="614" y2="450" stroke="${RULE}" stroke-width="2.5"/><circle cx="75" cy="450" r="6" fill="${RULE}"/><circle cx="629" cy="450" r="6" fill="${RULE}"/>`
    + words(68, 502, 30.5, 'ことばの ふしぎ、いっしょに のぞこう！', { w: 700, fill: BROWN })
    + stand(rabbit(0.3, { pose: 'wave', mouth: 'open', look: [-3, 2] }), 944, 568, 0.84, 66)
    + stand(owl(0.2), 783, 574, 0.9, 80)
    + stand(shiba(0.5, { eyes: 'smile', mouth: 'open' }), 1094, 574, 0.78, 64)
    + g(bubble(150, 116, '？', { size: 80 }), { x: 1090, y: 180, s: 0.9 });
}
// ふくろうのはかせの顔。タブの絵は小さいので、線を減らして目を大きくする
function smallFace() {
  const eye = x => `<circle cx="${x}" cy="32" r="13.5" fill="${CH.owlBelly}" stroke="${CH.beak}" stroke-width="4"/><circle cx="${x}" cy="32" r="6.4" fill="${CH.line}"/><circle cx="${x + 2.2}" cy="29.6" r="2" fill="#fff"/>`;
  return `<path d="M 7 5 L 23 12 Q 32 9.5 41 12 L 57 5 Q 60 20 59 34 Q 57 60 32 60 Q 7 60 5 34 Q 4 20 7 5 Z" fill="${CH.owlBody}"/>`
    + eye(19.5) + eye(44.5) + `<path d="M 26 42 H 38 L 32 52 Z" fill="${CH.beak}"/>`;
}
const homeFace = () => `<rect width="64" height="64" fill="${C.accent}"/>` + g(owl(0.2, { holdBook: false }), { x: 32, y: 98, s: 0.315 });
function show(width, height, viewBox, inner) {
  document.body.innerHTML = `<svg id="measure" width="0" height="0" style="position:absolute"></svg><svg width="${width}" height="${height}" viewBox="${viewBox}" style="display:block">${inner}</svg>`;
}
"""


def draw(page: Page, width: int, height: int, call: str) -> Image.Image:
    view = f"0 0 {width} {height}" if width != height else "0 0 64 64"
    page.set_viewport_size({"width": width, "height": height})
    page.evaluate(f"show({width}, {height}, '{view}', {call})")
    page.evaluate("document.fonts.ready.then(() => true)")
    return Image.open(io.BytesIO(page.screenshot(omit_background=True)))


def main() -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--no-sandbox"])
        page = browser.new_page()
        page.set_content('<!doctype html><html lang="ja"><style>body{margin:0;font-family:"Noto Sans CJK JP",sans-serif}</style></html>')
        for script in ("head.js", "characters.js"):
            page.add_script_tag(path=ROOT / "template" / script)
        page.add_script_tag(content=DRAW)

        draw(page, 1200, 630, "shareCard()").convert("RGB").save(WEB / "share.jpg", quality=90, optimize=True, progressive=True)
        draw(page, 180, 180, "homeFace()").convert("RGB").save(WEB / "apple-touch-icon.png", optimize=True)
        draw(page, 96, 96, "smallFace()").save(WEB / "favicon-96.png", optimize=True)
        small, medium, large = (draw(page, size, size, "smallFace()") for size in (16, 32, 48))
        large.save(WEB / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)], append_images=[small, medium])
        browser.close()
    for name in ("share.jpg", "apple-touch-icon.png", "favicon-96.png", "favicon.ico"):
        print(name, (WEB / name).stat().st_size, "bytes")


if __name__ == "__main__":
    main()
