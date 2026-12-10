// ------------------------------------------------------------
// こなゆき・ぼたんゆき（深掘り図解版：粉雪vs牡丹雪・0℃接着科学・天からの手紙）
// ------------------------------------------------------------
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

// 六角形の雪の結晶SVG
function snowCrystalSvg(x, y, r, col = '#4a90d9') {
  let spokes = '';
  for (let i = 0; i < 6; i++) {
    const a = i * 60;
    spokes += `<g transform="rotate(${a})">
      <line x1="0" y1="0" x2="0" y2="${-r}" stroke="${col}" stroke-width="${(r * 0.11).toFixed(1)}" stroke-linecap="round"/>
      <line x1="0" y1="${(-r * 0.58).toFixed(1)}" x2="${(r * 0.26).toFixed(1)}" y2="${(-r * 0.82).toFixed(1)}" stroke="${col}" stroke-width="${(r * 0.085).toFixed(1)}" stroke-linecap="round"/>
      <line x1="0" y1="${(-r * 0.58).toFixed(1)}" x2="${(-r * 0.26).toFixed(1)}" y2="${(-r * 0.82).toFixed(1)}" stroke="${col}" stroke-width="${(r * 0.085).toFixed(1)}" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${x} ${y})">${spokes}<circle cx="0" cy="0" r="${(r * 0.14).toFixed(1)}" fill="${col}"/></g>`;
}

// 粉雪 vs 牡丹雪 比較図解
function snowCompareSvg(x, y, t, s = 1) {
  const f = (t * 28) % 24;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左：粉雪（-10℃ サラサラ1粒） -->
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="28" font-weight="900" fill="${C.blueUi}">粉雪（氷点下・乾燥）</text>
      ${snowCrystalSvg(-95, -35 + f * 0.4, 28, C.blueUi)}
      ${snowCrystalSvg(0, -65 + f * 0.6, 26, '#5ea8e6')}
      ${snowCrystalSvg(92, -25 + f * 0.3, 28, C.blueUi)}
      ${snowCrystalSvg(-42, 42 + f * 0.5, 24, '#5ea8e6')}
      ${snowCrystalSvg(58, 48 + f * 0.4, 24, C.blueUi)}
      <text x="0" y="138" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">くっつかず 1粒ずつサラサラ！</text>
    </g>
    <!-- 右：牡丹雪（0℃近く 水のりで合体） -->
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#fff5f8" stroke="#d95b7a" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="28" font-weight="900" fill="#d95b7a">牡丹雪（0℃近く・湿気）</text>
      <!-- 結晶が何個もくっついた大きな塊 -->
      <circle cx="0" cy="-6" r="88" fill="#d9eefc" opacity="0.65" stroke="#85c4f2" stroke-width="4" stroke-dasharray="10 7"/>
      ${snowCrystalSvg(-34, -36, 30, C.blueUi)}
      ${snowCrystalSvg(34, -34, 30, '#d95b7a')}
      ${snowCrystalSvg(0, 0, 34, C.blueUi)}
      ${snowCrystalSvg(-36, 34, 28, '#d95b7a')}
      ${snowCrystalSvg(36, 32, 28, C.blueUi)}
      <text x="0" y="114" text-anchor="middle" font-size="23" font-weight="900" fill="#d95b7a">表面の水がノリになって合体！</text>
      <text x="0" y="146" text-anchor="middle" font-size="23" font-weight="900" fill="${C.ink}">大きな牡丹の花みたいにフワフワ</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('こなゆき・ぼたんゆきの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#eef7fc', stroke: C.blueUi }), t, 0.25, 960, 445);
    out += pop(
      snowCrystalSvg(-125, -20, 62, C.blueUi) +
      text(-125, 92, 'サラサラ粉雪', { size: 30, w: 900, fill: C.blueUi }) +
      text(0, -10, 'vs', { size: 42, w: 900, fill: C.ochre }) +
      `<circle cx="130" cy="-16" r="76" fill="#fff" stroke="#d95b7a" stroke-width="4"/>` +
      snowCrystalSvg(106, -34, 28, C.blueUi) + snowCrystalSvg(154, -26, 28, '#d95b7a') + snowCrystalSvg(128, 12, 30, C.blueUi) +
      text(130, 92, '大きな牡丹雪', { size: 30, w: 900, fill: '#d95b7a' }),
      t, 0.45, 700, 445);
    out += pop(
      card(470, 290, { fill: '#fff', stroke: C.blueUi }) +
      text(0, -76, '同じ空の雪なのに', { size: 34, w: 900, fill: C.ink }) +
      text(0, -4, 'なぜ 大きさも', { size: 36, w: 900, fill: C.blueUi }) +
      text(0, 72, '手ざわりも違うの！？', { size: 38, w: 900, fill: C.redUi }),
      t, 0.8, 1265, 445);
    out += kidShow('S', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, 'サラサラの粉雪が 大きな牡丹雪へ\n変身する 決め手は なに？', [
      ['1', '雲の 色の ちがい', '白い雲と グレーの雲？'],
      ['2', '風の 音の ちがい', '風の強さで 決まる？'],
      ['3', '気温と湿気・くっつきやすさ', '0℃近くで 結晶が合体！'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：極寒で1粒ずつ降る「粉雪」', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(580, 450, { fill: '#eef7fc', stroke: C.blueUi }) +
      g(badge('とても冷たく乾いた空', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      snowCrystalSvg(-95, -24, 38, C.blueUi) +
      snowCrystalSvg(0, -52, 42, '#5ea8e6') +
      snowCrystalSvg(95, -18, 38, C.blueUi) +
      text(0, 72, '結晶が1粒ずつサラサラ！', { size: 32, w: 900, fill: C.blueUi }) +
      text(0, 128, '小麦粉みたい →「粉雪」', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 620, 445);
    out += pop(
      card(580, 450, { fill: '#fffaf0', stroke: C.accent }) +
      g(badge('スキー場で大人気！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, 'パウダースノー！', { size: 48, w: 900, fill: C.accent }) +
      text(0, 44, '握っても固まりにくい', { size: 32, w: 900, fill: C.ink }) +
      text(0, 108, 'ふわふわ軽い雪だよ！', { size: 30, w: 700, fill: C.blueUi }),
      t, 0.9, 1300, 445);
    out += kidShow('K', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return out;
  }
});

// ---------- 5. 結晶合体の科学（crystal） ----------
SCENES.push({
  id: 'crystal',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：気温0℃近くで合体する「牡丹雪」の科学', { fill: '#d95b7a', size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(snowCompareSvg(0, 0, t, 1.24), t, 0.3, 960, 445);
    out += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：雪は天から送られた手紙', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#1e2c48', stroke: '#7bb8f0' }), t, 0.25, 960, 445);
    out += pop(snowCrystalSvg(0, 0, 128, '#aee0ff'), t, 0.45, 670, 445);
    out += pop(
      text(0, -104, '雪の博士・中谷宇吉郎の名言', { size: 30, w: 900, fill: '#ffd46b' }) +
      text(0, -24, '「雪は 天から 送られた 手紙」', { size: 40, w: 900, fill: '#fff' }) +
      text(0, 52, '結晶の形を見るだけで', { size: 32, w: 700, fill: '#aee0ff' }) +
      text(0, 108, '上空の気温と湿気がわかる！', { size: 34, w: 900, fill: '#8fe6b8' }),
      t, 0.85, 1205, 445);
    out += pop(owl(t, { holdBook: true }), t, 0.4, 1735, 860, { s: 0.50 });
    return out;
  }
});

// ---------- 7. こたえ＋チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = paperBg();
    out += g(badge('せいかいは 3ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '③ 空の気温と湿気による 結晶のくっつきやすさ！', { size: 44, w: 900, fill: C.redUi }) +
      text(0, 46, '極寒でサラサラ粉雪、0℃近くでくっつき合って大きな牡丹雪！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '雪の日に 黒い紙や 上着のそでで 結晶を 観察しよう！', { size: 35, w: 900, fill: C.ink }) +
      text(0, 68, '1粒サラサラか 合体フワフワかで、上空の気温を 予想してみてね！', { size: 27, w: 700, fill: C.accent }),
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
    out += g(badge('こなゆき・ぼたんゆき', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
