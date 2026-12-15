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
// しちごさん（深掘り図解版：3儀式・奇数の縁起＆3+5+7=15・千歳飴）
// ------------------------------------------------------------

// 千歳飴袋＆紅白あめイラスト
function chitoseAmeSvg(x, y, t, s = 1) {
  const sway = Math.sin(t * 2.5) * 4;
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${sway.toFixed(1)})">
    <!-- 紅白あめ -->
    <rect x="-26" y="-128" width="18" height="90" rx="9" fill="${C.redUi}" stroke="#8f2d14" stroke-width="3"/>
    <rect x="8" y="-134" width="18" height="96" rx="9" fill="#fff" stroke="${C.redUi}" stroke-width="3"/>
    <!-- 袋本体 -->
    <rect x="-58" y="-65" width="116" height="190" rx="12" fill="#fffaf0" stroke="${C.redUi}" stroke-width="5"/>
    <rect x="-58" y="-65" width="116" height="32" rx="8" fill="${C.redUi}"/>
    <circle cx="0" cy="-49" r="9" fill="#fffaf0"/>
    <text x="0" y="18" text-anchor="middle" font-size="34" font-weight="900" fill="${C.redUi}">千歳</text>
    <text x="0" y="64" text-anchor="middle" font-size="34" font-weight="900" fill="${C.accent}">あめ</text>
    <text x="0" y="106" text-anchor="middle" font-size="18" font-weight="900" fill="${C.ochre}">1000年の願い</text>
  </g>`;
}

// 3 + 5 + 7 = 15 奇数の縁起図解
function oddNumberSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-440" y="-175" width="880" height="350" rx="24" fill="#fffaf0" stroke="${C.redUi}" stroke-width="4.5"/>
    <text x="0" y="-125" text-anchor="middle" font-size="30" font-weight="900" fill="${C.redUi}">2で割り切れない「奇数（陽の数）」はおめでたい！</text>
    ${[[-285, '3', C.redUi], [-105, '5', C.ochre], [75, '7', C.accent]].map(([cx, num, col]) => `
      <circle cx="${cx}" cy="-12" r="56" fill="${col}"/>
      <text x="${cx}" y="6" text-anchor="middle" font-size="54" font-weight="900" fill="#fff">${num}</text>`).join('')}
    <text x="-195" y="4" text-anchor="middle" font-size="48" font-weight="900" fill="${C.ink}">＋</text>
    <text x="-15" y="4" text-anchor="middle" font-size="48" font-weight="900" fill="${C.ink}">＋</text>
    <text x="165" y="4" text-anchor="middle" font-size="48" font-weight="900" fill="${C.ink}">＝</text>
    <rect x="215" y="-68" width="185" height="112" rx="20" fill="${C.blueUi}"/>
    <text x="307" y="4" text-anchor="middle" font-size="54" font-weight="900" fill="#fff">15日！</text>
    <text x="0" y="108" text-anchor="middle" font-size="30" font-weight="900" fill="${C.blueUi}">11月15日も ぜんぶ奇数＋3＋5＋7＝15！</text>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('しちごさんの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.redUi }), t, 0.25, 960, 420);
    out += pop(chitoseAmeSvg(0, 12, t, 1.32), t, 0.45, 700, 420);
    out += pop(
      card(490, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, 'なぜ 2・4・6さい', { size: 34, w: 900, fill: C.ink }) +
      text(0, -4, 'じゃなく', { size: 34, w: 900, fill: C.blueUi }) +
      text(0, 72, '「3・5・7さい」！？', { size: 46, w: 900, fill: C.redUi }),
      t, 0.8, 1260, 420);
    out += kidShow('S', t, 1745, 965, { s: 0.45, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1320, 795, 1695, 805, 25);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '昔 3さいのお祝い「髪置き」は\nどんな節目の 儀式だった？', [
      ['1', '歯がぜんぶ生えそろう', 'ごはんを モリモリ食べる！'],
      ['2', 'はじめて1人で走る', 'かけっこデビュー！？'],
      ['3', '髪を伸ばし始めるお祝い', 'それまでそっていた髪を伸ばす！'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：江戸時代の3つの成長儀式が合体！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    const rituals = [
      [-430, '3さい', '髪置き（かみおき）', '髪を伸ばし始める', C.redUi],
      [0,    '5さい', '袴着（はかまぎ）', 'はじめて袴をはく', C.ochre],
      [430,  '7さい', '帯解き（おびとき）', '大人の帯をむすぶ', C.accent],
    ];
    rituals.forEach(([dx, age, name, sub, col], idx) => {
      out += pop(
        card(390, 410, { fill: '#fff', stroke: col, sw: 4.5 }) +
        `<circle cx="0" cy="-106" r="56" fill="${col}"/>` +
        ctext(0, -104, age, { size: 34, w: 900, fill: '#fff' }) +
        ctext(0, 22, name, { size: 32, w: 900, fill: col }) +
        ctext(0, 108, sub, { size: 26, w: 700, fill: C.ink }),
        t, 0.35 + idx * 0.4, 960 + dx, 425);
    });
    out += kidShow('K', t, 175, 965, { s: 0.44, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('K', 620, 795, 240, 805, 25);
    return out;
  }
});

// ---------- 5. 奇数の秘密（odd） ----------
SCENES.push({
  id: 'odd',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：奇数のおめでたさ＆「3＋5＋7＝15」！', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(oddNumberSvg(0, 0, t, 1.32), t, 0.3, 960, 420);
    out += kidShow('B', t, 1745, 965, { s: 0.45, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('B', 1300, 795, 1690, 805, 25);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：千歳飴＝1000年の願い！', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.redUi }), t, 0.25, 960, 445);
    out += pop(chitoseAmeSvg(0, 12, t, 1.28), t, 0.45, 690, 445);
    out += pop(
      card(520, 310, { fill: '#fff', stroke: C.accent }) +
      text(0, -90, '千歳（ちとせ）＝1000年！', { size: 36, w: 900, fill: C.redUi }) +
      text(0, -14, '江戸の浅草で生まれた', { size: 32, w: 900, fill: C.ink }) +
      text(0, 48, '細く長〜い 縁起物あめ', { size: 34, w: 900, fill: C.accent }) +
      text(0, 112, '「元気に長生きしてね」の愛情！', { size: 25, w: 700, fill: C.ink }),
      t, 0.8, 1245, 445);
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
      text(0, -28, '③ それまでそっていた 髪を伸ばし始めるお祝い！', { size: 44, w: 900, fill: C.redUi }) +
      text(0, 46, '3さい髪置き・5さい袴着・7さい帯解きが1つになった「七五三」！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '自分が3さい・5さいだったころの 思い出を聞いてみよう！', { size: 35, w: 900, fill: C.ink }) +
      text(0, 68, 'こんなに大きく成長したんだねと 家族みんなで うれしくなれるよ！', { size: 27, w: 700, fill: C.accent }),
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
    out += g(badge('しちごさん', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
