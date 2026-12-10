// ------------------------------------------------------------
// はなふぶき（深掘り図解版：離層スイッチ・空気抵抗・花いかだ）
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

// 舞い散る桜の花びらアート
function sakuraFlurrySvg(x, y, t, s = 1) {
  const petals = [
    [-110, -70, 22], [-40, -15, -18], [30, -65, 35],
    [95, -20, -28], [-80, 52, 40], [10, 48, -12], [90, 62, 18]
  ];
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -150 -80 Q -30 -50 150 -95" fill="none" stroke="#f7b2c4" stroke-width="5" stroke-dasharray="10 8" opacity="0.65"/>
    <path d="M -145 20 Q 0 55 155 5" fill="none" stroke="#f7b2c4" stroke-width="5" stroke-dasharray="10 8" opacity="0.65"/>
    ${petals.map(([px, py, rot], i) => {
      const dx = px + Math.sin(t * 2.2 + i) * 16;
      const dy = py + Math.cos(t * 1.8 + i * 1.3) * 14;
      const r = rot + Math.sin(t * 3 + i) * 18;
      return `<g transform="translate(${dx.toFixed(1)} ${dy.toFixed(1)}) rotate(${r.toFixed(1)})">
        <path d="M 0 -22 C 16 -12 18 10 0 22 C -18 10 -16 -12 0 -22 Z" fill="#ffb8cc" stroke="#d95b7a" stroke-width="2.5"/>
        <path d="M -4 -18 L 0 -11 L 4 -18" fill="#fffaf0"/>
      </g>`;
    }).join('')}
  </g>`;
}

// 空気抵抗（紙玉 vs ひらひら花びら）比較図解
function airDragSvg(x, y, t, s = 1) {
  const fastY = -85 + ((t * 150) % 180);
  const slowY = -85 + ((t * 52) % 180);
  const sway = Math.sin(t * 4.5) * 42;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左：丸い玉（ストン！） -->
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="28" font-weight="900" fill="${C.ochre}">丸い玉・花ごと</text>
      <circle cx="0" cy="${fastY.toFixed(1)}" r="26" fill="${C.ochre}" stroke="#7c5228" stroke-width="4"/>
      <line x1="0" y1="-90" x2="0" y2="95" stroke="${C.ochre}" stroke-width="4" stroke-dasharray="8 8" opacity="0.5"/>
      <text x="0" y="138" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ink}">空気を切って ストンと落下！</text>
    </g>
    <!-- 右：薄いカーブ花びら（ヒラヒラ！） -->
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#fff4f7" stroke="#d95b7a" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="28" font-weight="900" fill="#d95b7a">薄いカーブ花びら</text>
      <!-- 下からの空気抵抗矢印 -->
      ${[-65, 0, 65].map(ax => `
        <line x1="${ax}" y1="88" x2="${ax}" y2="28" stroke="${C.blueUi}" stroke-width="5"/>
        <polygon points="${ax},18 ${ax - 9},34 ${ax + 9},34" fill="${C.blueUi}"/>`).join('')}
      <!-- ゆれながら落ちる花びら -->
      <g transform="translate(${sway.toFixed(1)} ${slowY.toFixed(1)}) rotate(${(sway * 0.5).toFixed(1)})">
        <path d="M -36 -6 Q 0 18 36 -6 Q 0 -24 -36 -6 Z" fill="#ffb8cc" stroke="#d95b7a" stroke-width="4"/>
      </g>
      <text x="0" y="114" text-anchor="middle" font-size="23" font-weight="900" fill="${C.blueUi}">空気抵抗が 下から押し上げる！</text>
      <text x="0" y="146" text-anchor="middle" font-size="24" font-weight="900" fill="#d95b7a">秒速1m以下で ゆっくり舞う！</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('はなふぶきの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fff5f8', stroke: '#d95b7a' }), t, 0.25, 960, 445);
    out += pop(sakuraFlurrySvg(0, 0, t, 1.48), t, 0.45, 700, 445);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: '#d95b7a' }) +
      text(0, -76, 'ツバキは花ごとポトッ', { size: 32, w: 900, fill: C.ink }) +
      text(0, -4, 'なぜ桜だけ', { size: 36, w: 900, fill: C.blueUi }) +
      text(0, 72, '1枚ずつ舞うの！？', { size: 44, w: 900, fill: '#d95b7a' }),
      t, 0.8, 1260, 445);
    out += kidShow('S', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '桜の花びらが ゆっくり ヒラヒラ\n舞い落ちる 大きな理由は？', [
      ['1', '薄くて軽く 空気抵抗を受ける', '風をキャッチして ゆっくり舞う！'],
      ['2', '花びらに 軽いガスがある', '風船みたいに 浮いてる？'],
      ['3', 'ミツバチが 羽であおぐ', 'みんなで 応援してる？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：付け根の切り取り線スイッチ「離層」！', { fill: '#d95b7a', size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fff5f8', stroke: '#d95b7a' }) +
      g(badge('付け根のヒミツ', { fill: '#d95b7a', size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -52, '離層（りそう）スイッチ', { size: 42, w: 900, fill: '#d95b7a' }) +
      text(0, 24, '花粉を運ぶ役目が終わると', { size: 30, w: 900, fill: C.ink }) +
      text(0, 96, '切り取り線から 1枚ずつ離れる！', { size: 28, w: 900, fill: C.accent }),
      t, 0.3, 620, 445);
    out += g(arrowH(110, '#d95b7a'), { x: 910, y: 445, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.redUi }) +
      g(badge('一斉に舞い散る！', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      sakuraFlurrySvg(0, 10, t, 1.0) +
      text(0, 165, '冬の吹雪みたい →「花吹雪」！', { size: 28, w: 900, fill: C.redUi }),
      t, 1.0, 1300, 445);
    out += kidShow('B', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return out;
  }
});

// ---------- 5. 流体力学（fluid） ----------
SCENES.push({
  id: 'fluid',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：お椀カーブ×空気抵抗でゆっくり舞う！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(airDragSvg(0, 0, t, 1.24), t, 0.3, 960, 445);
    out += kidShow('S', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：川に浮かぶ「花いかだ」', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 470, { fill: '#eef7fc', stroke: C.blueUi }) +
      // 川の水面と花びらいかだ
      `<rect x="-610" y="-45" width="1220" height="190" rx="18" fill="#a8daf7"/>` +
      `<ellipse cx="-260" cy="48" rx="190" ry="42" fill="#ffc4d6" stroke="#d95b7a" stroke-width="3"/>` +
      `<ellipse cx="190" cy="64" rx="220" ry="46" fill="#ffc4d6" stroke="#d95b7a" stroke-width="3"/>` +
      text(0, -148, '散った桜が川にびっしり浮かぶ「花いかだ」！', { size: 42, w: 900, fill: '#d95b7a' }) +
      text(0, -88, '空では「花吹雪」、水面では「花いかだ」――日本のステキな言葉！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 960, 445);
    out += pop(owl(t, { holdBook: true }), t, 0.4, 1735, 860, { s: 0.50 });
    return out;
  }
});

// ---------- 7. こたえ＋チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = paperBg();
    out += g(badge('せいかいは 1ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '① 薄くて軽く、空気の抵抗をたっぷり受ける！', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 46, '付け根の離層スイッチと空気抵抗がつくる春の科学アート！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '同じ紙を「まるめた玉」と「ひらひら1枚」で 同時に落とそう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, '重さは同じなのに 落ちる速さがガラッと変わる 空気抵抗を体感してね！', { size: 27, w: 700, fill: C.accent }),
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
    out += g(badge('はなふぶき', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
