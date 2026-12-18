const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
function arrowH(len, col) { return arrow(-len / 2, 0, len / 2, 0, { color: col, width: 10, head: 24, progress: 1 }); }
function quizScene(t, qText, items) {
  let o = paperBg();
  const title1 = qText.replace(/\n/g, ' ');
  o += g(badge('3たくクイズ：' + title1, { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.2) / 0.5)) });
  const cols = [C.redUi, C.ochre, C.blueUi];
  items.forEach(([num, head, sub], idx) => {
    const k = back(clamp((t - cue(idx + 1)) / 0.5));
    if (k <= 0.01) return;
    const col = cols[idx % 3];
    o += g(
      card(530, 480, { fill: '#fff', stroke: col, sw: 4.5, rx: 30 }) +
      `<circle cx="0" cy="-130" r="56" fill="${col}"/>` +
      ctext(0, -126, num, { size: 58, w: 900, fill: '#fff' }) +
      ctext(0, 20, head, { size: 32, w: 900, fill: C.ink }) +
      ctext(0, 110, sub, { size: 24, w: 700, fill: C.muted }),
      { x: 360 + idx * 600, y: 470, s: k }
    );
  });
  const thinkStart = cueE(3) + 0.15;
  if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
  return o;
}
// ------------------------------------------------------------
// もなか（深掘り図解版：平安の満月和歌・水分移動の科学・お吸い物最中）
// ------------------------------------------------------------

// 満月もなかイラスト
function monakaSvg(x, y, t, s = 1) {
  const glow = 0.9 + 0.1 * Math.sin(t * 3);
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="${(118 * glow).toFixed(1)}" fill="#fde9b8" opacity="0.5"/>
    <circle cx="0" cy="0" r="96" fill="#e6b877" stroke="#9e6d32" stroke-width="5"/>
    <circle cx="0" cy="0" r="80" fill="none" stroke="#b88444" stroke-width="3" stroke-dasharray="10 6"/>
    <text x="0" y="14" text-anchor="middle" font-size="48" font-weight="900" fill="#7c4e18">最中</text>
  </g>`;
}

// 水分移動 vs 食べる直前サクサク比較図解
function crispMoistureSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.ochre}">時間がたつと…</text>
      <rect x="-120" y="-58" width="240" height="32" rx="10" fill="#e6b877" stroke="#9e6d32" stroke-width="3.5"/>
      <rect x="-112" y="-22" width="224" height="58" rx="12" fill="#5e3226"/>
      <rect x="-120" y="40" width="240" height="32" rx="10" fill="#e6b877" stroke="#9e6d32" stroke-width="3.5"/>
      <text x="0" y="14" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">あんこの水分↑↓</text>
      <text x="0" y="128" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">皮の小さな穴が水分を吸収</text>
    </g>
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#eef8f3" stroke="${C.accent}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.accent}">食べる直前にパカッ！</text>
      <rect x="-120" y="-76" width="240" height="30" rx="10" fill="#f0c888" stroke="#9e6d32" stroke-width="3.5"/>
      <rect x="-142" y="-14" width="284" height="44" rx="12" fill="#5e3226"/>
      <rect x="-120" y="56" width="240" height="30" rx="10" fill="#f0c888" stroke="#9e6d32" stroke-width="3.5"/>
      <text x="0" y="14" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">水分移動をストップ！</text>
      <text x="0" y="132" text-anchor="middle" font-size="26" font-weight="900" fill="${C.redUi}">焼きたて級 サクサク食感！</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('もなかの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.ochre }), t, 0.25, 960, 425);
    out += pop(monakaSvg(0, 0, t, 1.32), t, 0.45, 700, 425);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '「もなか」と', { size: 36, w: 900, fill: C.ochre }) +
      text(0, -4, '「さいちゅう」は', { size: 38, w: 900, fill: C.ink }) +
      text(0, 72, '同じ「最中」！？', { size: 46, w: 900, fill: C.redUi }),
      t, 0.8, 1260, 425);
    out += kidShow('S', t, 1735, 965, { s: 0.46, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1120, 795, 1650, 865, 28);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '和菓子「最中（もなか）」の名前は\n空にうかぶ 何が 由来？', [
      ['1', '夏の 入道雲', 'もくもく 大きな雲？'],
      ['2', '秋の満月「最中の月」', '秋のまんなかの丸い月！'],
      ['3', '冬の 流れ星', 'キラッと 光る星？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：平安のお月見「最中の月」が語源！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(540, 450, { fill: '#1e2c48', stroke: '#ffd46b' }) +
      g(badge('平安時代の和歌', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      `<circle cx="0" cy="-24" r="68" fill="#ffd46b"/>` +
      text(0, 88, '秋のまんなか＝「最中の月」', { size: 30, w: 900, fill: '#ffd46b' }) +
      text(0, 142, '丸くて美しい満月のこと！', { size: 25, w: 700, fill: '#fff' }),
      t, 0.3, 620, 425);
    out += g(arrowH(110, C.redUi), { x: 960, y: 425, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(540, 450, { fill: '#fffaf0', stroke: C.redUi }) +
      g(badge('江戸であんこを挟む！', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      monakaSvg(0, -10, t, 0.95) +
      text(0, 142, '2枚の皮であんこを挟み大進化！', { size: 27, w: 900, fill: C.redUi }),
      t, 1.0, 1300, 425);
    out += kidShow('B', t, 200, 965, { s: 0.46, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('B', 760, 795, 285, 865, 28);
    return out;
  }
});

// ---------- 5. サクサク科学（crisp） ----------
SCENES.push({
  id: 'crisp',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：サクサク食感の「水分移動」科学', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(crispMoistureSvg(0, 0, t, 1.24), t, 0.3, 960, 425);
    out += kidShow('S', t, 1735, 965, { s: 0.46, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1100, 795, 1650, 865, 28);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：食べられるカプセル「お吸い物最中」！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.ochre }), t, 0.25, 960, 445);
    out += pop(monakaSvg(0, 0, t, 1.25), t, 0.45, 690, 445);
    out += pop(
      card(520, 310, { fill: '#fff', stroke: C.accent }) +
      text(0, -86, 'お吸い物・お茶漬け最中！', { size: 34, w: 900, fill: C.accent }) +
      text(0, -10, 'お湯を注ぐと もち米の皮が', { size: 30, w: 900, fill: C.ink }) +
      text(0, 52, 'とろっと溶けて お餅みたいに！', { size: 32, w: 900, fill: C.redUi }) +
      text(0, 114, '和の食べられるエコカプセル！', { size: 26, w: 700, fill: C.blueUi }),
      t, 0.85, 1245, 445);
    out += pop(owl(t, { holdBook: true }), t, 0.4, 1735, 860, { s: 0.50 });
    return out;
  }
});

// ---------- 7. こたえ＋チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = paperBg();
    out += g(badge('せいかいは 2ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '② 秋のまんなかに出る満月「最中の月」！', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 46, '平安の和歌から生まれた ロマンチックな和菓子だよ！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '最中やクッキーを食べるとき、湿気る前のサクサク音を聴こう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, '水分から守る工夫が おいしい音と食感を 支えているんだね！', { size: 27, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    out += kidShow('S', t, 195, 855, { s: 0.46, start: 0.5, bubble: false });
    out += kidShow('B', t, 1725, 855, { s: 0.46, start: 0.7, bubble: false });
    return out;
  }
});

// ---------- 8. エンディング（end） ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge('もなか', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
    out += g(text(0, 0, 'ことばの ふしぎ、いっしょに のぞこう！', { size: 44, w: 700, fill: '#e8f5ef' }), { x: 960, y: 552, o: prog(t, 0.9, 0.5) });
    out += g(text(0, 0, 'さんこうしりょう・しゅってんは がいようらんに まとめています', { size: 30, w: 700, fill: '#cce7dc' }), { x: 960, y: 685, o: prog(t, 1.6, 0.5) });
    const [kL, kR] = END_SWAP ? ['B', 'S'] : ['S', 'B'];
    out += kidShow(kL, t, 175, 1060, { s: 0.56, start: 0.8, n: 0, bubble: false });
    out += kidShow(kR, t, 365, 1060, { s: 0.56, start: 1.0, n: 1, bubble: false });
    out += pop(owl(NOW.t, { holdBook: true }), t, 1.2, 1650, 1045, { s: 0.78 });
    const headTop = w => 1060 - KID_HEAD[w][0] * 0.56, face = w => 1060 - KID_HEAD[w][2] * 0.56;
    out += talkBubble(kL, 210, headTop(kL) - 110, 185, headTop(kL) - 8) + talkBubble(kR, 635, face(kR), 430, face(kR));
    out += `<rect width="1920" height="1080" fill="#000" opacity="${prog(t, D - 1.0, 1.0)}"/>`;
    return out;
  }
});

// ---------- 描く ----------
const svg = document.getElementById('stage');
const capEl = document.querySelector('#cap span');
function sceneDur(i) { return window.TL ? TL.scenes[i].dur : 10; }
function show(i, t) {
  const sc = SCENES[i];
  const D = sceneDur(i);
  NOW = { i, t };
  const edge = i === 0 ? 1 - prog(t, D - 0.3, 0.3) : i === SCENES.length - 1 ? prog(t, 0, 0.3) : Math.min(prog(t, 0, 0.3), 1 - prog(t, D - 0.3, 0.3));
  svg.innerHTML = DEFS + sc.draw(t) + (edge < 1 ? `<rect width="1920" height="1080" fill="${C.paper}" opacity="${1 - edge}"/>` : '');
  const L = SL().find(l => l.who === 'N' && l.text && t >= l.start - 0.15 && t < l.end + 0.35);
  capEl.textContent = L ? L.text : '';
  const capMax = L ? Math.max(...L.text.split('\n').map(x => x.length)) : 0;
  capEl.style.fontSize = capMax > 28 ? Math.floor(1552 / (capMax * 1.04)) + 'px' : '';
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
