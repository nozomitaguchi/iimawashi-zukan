// 0. オープニング（サウンドロゴに合わせる：い・い・ま・わ・し → 図鑑）
const NOTE = [0.5, 0.65, 0.8, 0.95, 1.1], ZUKAN = 1.35;
const icons = {
  // ひらめきの星
  star: `<path d="M 0 -46 L 13 -14 L 46 -12 L 20 10 L 29 44 L 0 24 L -29 44 L -20 10 L -46 -12 L -13 -14 Z" fill="${C.gold}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>`,
  // 巡るループ（因果・循環）
  loop: `<path d="M -34 -24 A 40 40 0 1 1 34 -24" fill="none" stroke="${C.sig}" stroke-width="11" stroke-linecap="round"/><path d="M 18 -34 L 38 -20 L 20 -6" fill="none" stroke="${C.sig}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M 34 24 A 40 40 0 1 1 -34 24" fill="none" stroke="${C.ochre}" stroke-width="11" stroke-linecap="round"/><path d="M -18 34 L -38 20 L -20 6" fill="none" stroke="${C.ochre}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
  // 2方向ベクトル（分岐・比較）
  vectors: `<circle cx="-40" cy="18" r="10" fill="${C.ink}"/><path d="M -34 14 L 40 -30 M 22 -34 L 42 -30 L 34 -10" fill="none" stroke="${C.redUi}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M -34 22 L 40 38 M 24 22 L 42 38 L 20 48" fill="none" stroke="${C.blueUi}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
  // 吹き出し（言い回し）
  speech: `<rect x="-56" y="-38" width="112" height="68" rx="34" fill="${C.redUi}"/><path d="M -20 26 L -40 50 L 4 28 Z" fill="${C.redUi}"/><circle cx="-24" cy="-4" r="7" fill="#fffaf0"/><circle cx="0" cy="-4" r="7" fill="#fffaf0"/><circle cx="24" cy="-4" r="7" fill="#fffaf0"/>`,
  // 天秤（つり合い・対比）
  scale: `<path d="M -30 42 L 30 42 L 6 -28 L -6 -28 Z" fill="${C.ochre}"/><line x1="-54" y1="-20" x2="54" y2="-20" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/><path d="M -54 -20 L -70 16 L -38 16 Z" fill="${C.greenUi}"/><path d="M 54 -20 L 38 16 L 70 16 Z" fill="${C.accent}"/>`,
  // 羅針盤・ルート
  compass: `<circle cx="0" cy="0" r="46" fill="#fffaf0" stroke="${C.accent}" stroke-width="9"/><path d="M 0 -30 L 12 0 L 0 30 L -12 0 Z" fill="${C.redUi}"/><path d="M 0 0 L 12 0 L 0 30 L -12 0 Z" fill="${C.blueUi}"/><circle cx="0" cy="0" r="6" fill="#fff"/>`,
};
SCENES.push({
  id: 'opening', dur: 4.5,
  caps: [],
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>`;
    const bg = eo(prog(t, 0.0, 1.1));
    out += `<circle cx="960" cy="540" r="${1150 * bg}" fill="${C.goldSoft}"/>`;
    out += `<circle cx="960" cy="540" r="${1150 * eo(prog(t, 0.25, 1.05))}" fill="${C.paper}"/>`;
    // まわりのことばアイコン
    const ring = [['star', 440, 230], ['loop', 1480, 225], ['vectors', 320, 620], ['speech', 1600, 600], ['scale', 740, 175], ['compass', 1200, 175]];
    ring.forEach(([k, x, y], i) => {
      const st = ZUKAN + 0.05 + i * 0.07;
      out += pop(g(icons[k], { r: Math.sin(t * 2 + i) * 6 }), t, st, x, y + Math.sin(t * 2.2 + i) * 8, { s: 1.02 });
    });
    // ひらく絵本アイコン（上にちょこんと）
    out += pop(g(storyBookIcon(), { r: Math.sin(t * 2.4) * 4 }), t, 0.12, 960, 255, { s: 0.92 });
    // い・い・ま・わ・し
    const chars = ['い', 'い', 'ま', 'わ', 'し'], cols = [C.accent, C.blueUi, C.redUi, C.gold, C.accent];
    const x0 = 960 - 525 + 75;
    chars.forEach((ch, i) => {
      out += pop(text(0, 0, ch, { size: 146, w: 900, fill: cols[i], ls: 0 }), t, NOTE[i], x0 + i * 150, 515 - (1 - eo(prog(t, NOTE[i], 0.3))) * 56, { d: 0.45 });
    });
    // 図鑑（ふりがな「ずかん」付き）：上からぽんと着地
    const zk = prog(t, ZUKAN, 0.5);
    if (zk > 0) {
      const sq = zk < 1 ? 1 + 0.18 * Math.sin(Math.PI * zk) * (zk > 0.5 ? 1 : 0) : 1;
      const zy = lerp(280, 515, eo(zk));
      out += g(
        text(0, -108, 'ず か ん', { size: 34, w: 900, fill: C.muted, ls: 0.16 }) +
        text(0, 0, '図鑑', { size: 162, w: 900, fill: C.ink, ls: 0 }),
        { x: x0 + 5 * 150 + 95, y: zy, s: sq, o: prog(t, ZUKAN, 0.1) }
      );
      const sp = prog(t, ZUKAN + 0.35, 0.7);
      if (sp > 0 && sp < 1) for (let k = 0; k < 10; k++) {
        const a = k / 10 * Math.PI * 2, r = 150 + 140 * eo(sp);
        out += `<circle cx="${x0 + 845 + Math.cos(a) * r}" cy="${515 + Math.sin(a) * r * 0.7}" r="${9 * (1 - sp)}" fill="${[C.yellow, C.sig, C.red][k % 3]}"/>`;
      }
    }
    out += g(text(0, 0, 'ことばの ふしぎ、いっしょに のぞこう！', { size: 46, w: 700, fill: C.muted }), { x: 960, y: 678, o: prog(t, 1.85, 0.5) });
    // うさぎのみみ・しばいぬのまめ・ふくろうのはかせが下からひょっこり登場
    out += pop(rabbit(t, { pose: 'wave', eyes: 'smile', mouth: 'open' }), t, 1.65, 290, 1085, { s: 0.62 });
    out += pop(shiba(t, { pose: 'cheer', eyes: 'smile', mouth: 'open' }), t, 1.85, 510, 1090, { s: 0.60 });
    out += pop(owl(t, { holdBook: true, eyes: 'open', mouth: 'smile' }), t, 2.05, 1610, 1075, { s: 0.76 });
    return out;
  },
});
