// ------------------------------------------------------------
// げたばこ（深掘り図解版：下足札システム・衛生の科学・言葉の化石）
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

// げた箱＋下駄とスニーカーのイラスト
function getaShelfSvg(x, y, t, s = 1) {
  const wiggle = Math.sin(t * 2.5) * 3;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-155" y="-110" width="310" height="220" rx="18" fill="#d9a56b" stroke="#7c5228" stroke-width="5"/>
    <rect x="-138" y="-92" width="128" height="82" rx="8" fill="#fff8ec" stroke="#8c6134" stroke-width="3"/>
    <rect x="10" y="-92" width="128" height="82" rx="8" fill="#fff8ec" stroke="#8c6134" stroke-width="3"/>
    <rect x="-138" y="8" width="128" height="82" rx="8" fill="#fff8ec" stroke="#8c6134" stroke-width="3"/>
    <rect x="10" y="8" width="128" height="82" rx="8" fill="#fff8ec" stroke="#8c6134" stroke-width="3"/>
    <!-- スニーカー左 -->
    <g transform="translate(-74 -44)">
      <path d="M -42 14 Q -36 -18 4 -12 L 26 2 Q 44 4 44 16 L -42 16 Z" fill="${C.blueUi}" stroke="#1e1d19" stroke-width="3.2"/>
      <rect x="-44" y="14" width="90" height="10" rx="4" fill="#fff" stroke="#1e1d19" stroke-width="2.5"/>
      <line x1="-14" y1="-8" x2="2" y2="-2" stroke="#fff" stroke-width="3"/>
    </g>
    <!-- スニーカー右 -->
    <g transform="translate(74 -44)">
      <path d="M -42 14 Q -36 -18 4 -12 L 26 2 Q 44 4 44 16 L -42 16 Z" fill="${C.redUi}" stroke="#1e1d19" stroke-width="3.2"/>
      <rect x="-44" y="14" width="90" height="10" rx="4" fill="#fff" stroke="#1e1d19" stroke-width="2.5"/>
    </g>
    <!-- 上履き左下 -->
    <g transform="translate(-74 56)">
      <path d="M -38 14 Q -32 -12 8 -8 L 36 8 Q 40 14 36 16 L -38 16 Z" fill="#fff" stroke="#1e1d19" stroke-width="3"/>
      <path d="M -18 -4 Q 0 -10 18 2" fill="none" stroke="${C.accent}" stroke-width="5"/>
    </g>
    <!-- 下駄（！？）右下 -->
    <g transform="translate(74 54) rotate(${wiggle.toFixed(1)})">
      <rect x="-40" y="-6" width="80" height="14" rx="5" fill="#e6b97a" stroke="#6b441d" stroke-width="3"/>
      <rect x="-26" y="8" width="12" height="16" fill="#c79555" stroke="#6b441d" stroke-width="2.8"/>
      <rect x="14" y="8" width="12" height="16" fill="#c79555" stroke="#6b441d" stroke-width="2.8"/>
      <path d="M -24 -6 Q 0 -24 24 -6" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
    </g>
  </g>`;
}

// 江戸の下足札（木札）
function gesokufudaSvg(x, y, t, s = 1) {
  const swing = Math.sin(t * 2.4) * 5;
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${swing.toFixed(1)})">
    <path d="M -42 -110 L 42 -110 L 50 -86 L 50 112 L -50 112 L -50 -86 Z" fill="#f0c888" stroke="#7c5228" stroke-width="5"/>
    <circle cx="0" cy="-82" r="9" fill="#fff8ec" stroke="#7c5228" stroke-width="3.5"/>
    <path d="M 0 -91 Q 10 -126 -4 -146" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <text x="0" y="-26" text-anchor="middle" font-size="28" font-weight="900" fill="#4a2e10">下足</text>
    <text x="0" y="30" text-anchor="middle" font-size="28" font-weight="900" fill="${C.redUi}">三十二</text>
    <rect x="-34" y="62" width="68" height="28" rx="6" fill="${C.accent}"/>
    <text x="0" y="81" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">木札カギ</text>
  </g>`;
}

// 玄関の段差でばい菌ブロック図解
function hygieneShieldSvg(x, y, t, s = 1) {
  const p = (t * 0.7) % 1;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 外の地面 -->
    <rect x="-310" y="35" width="290" height="90" rx="8" fill="#d9ccb8" stroke="#8a7a64" stroke-width="3.5"/>
    <text x="-165" y="90" text-anchor="middle" font-size="21" font-weight="900" fill="#6b5742">そと（土・花粉・ばい菌）</text>
    <!-- 室内（段差アップ） -->
    <rect x="-20" y="-15" width="330" height="140" rx="8" fill="#e6f5ed" stroke="${C.accent}" stroke-width="4"/>
    <text x="145" y="70" text-anchor="middle" font-size="26" font-weight="900" fill="${C.accent}">へやの中（ピカピカ！）</text>
    <!-- バリアシールド -->
    <line x1="-20" y1="-115" x2="-20" y2="35" stroke="${C.accent}" stroke-width="7" stroke-dasharray="12 8"/>
    <g transform="translate(-20 -75)">
      <path d="M 0 -42 L 42 -26 L 38 14 Q 0 40 0 40 Q 0 40 -38 14 L -42 -26 Z" fill="${C.accent}" stroke="#fff" stroke-width="4"/>
      <text x="0" y="6" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">ブロック</text>
    </g>
    <!-- 靴＋泥・花粉の粒子が跳ね返る -->
    <g transform="translate(-185 -10)">
      <path d="M -52 24 Q -42 -22 8 -14 L 44 6 Q 58 10 56 26 L -52 26 Z" fill="${C.blueUi}" stroke="#1e1d19" stroke-width="4"/>
      <rect x="-54" y="24" width="112" height="12" rx="5" fill="#fff" stroke="#1e1d19" stroke-width="3"/>
    </g>
    <circle cx="${(-95 + Math.sin(p * Math.PI) * 42).toFixed(1)}" cy="${(-20 - Math.sin(p * Math.PI) * 18).toFixed(1)}" r="10" fill="${C.ochre}"/>
    <circle cx="${(-75 + Math.sin(p * Math.PI) * 26).toFixed(1)}" cy="${(8 + Math.sin(p * Math.PI) * 14).toFixed(1)}" r="8" fill="${C.redUi}"/>
    <!-- キラキラ -->
    <text x="36" y="-66" text-anchor="start" font-size="21" font-weight="900" fill="${C.accent}">玄関の段差でしっかりガード！</text>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('げたばこの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 415, { fill: '#fffaf0', stroke: C.accent }), t, 0.25, 960, 395);
    out += pop(getaShelfSvg(0, 0, t, 1.32), t, 0.45, 700, 395);
    out += pop(
      card(460, 265, { fill: '#fff', stroke: C.redUi }) +
      text(0, -74, '中はスニーカーばかり', { size: 32, w: 900, fill: C.blueUi }) +
      text(0, -8, 'なのに なぜ', { size: 34, w: 900, fill: C.ink }) +
      text(0, 64, '「げたばこ」！？', { size: 46, w: 900, fill: C.redUi }),
      t, 0.8, 1270, 395);
    out += kidShow('S', t, 1745, 1025, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
    
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '江戸の銭湯で 下駄を預けたとき\nもらった 木の番号札は どれ？', [
      ['1', 'くつ チケット', '江戸の銭湯に あったかな？'],
      ['2', '下足札（げそくふだ）', '番号つきの 木札カギ！'],
      ['3', 'げた パスポート', '旅行みたいで おもしろいね'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：江戸の銭湯「下足札」の大発明！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(540, 415, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('江戸の銭湯・芝居小屋', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -158 }) +
      getaShelfSvg(0, 6, t, 0.94) +
      text(0, 158, 'そっくりな下駄の 取り違え防止！', { size: 24, w: 900, fill: C.ink }),
      t, 0.3, 620, 395);
    out += g(arrowH(120, C.redUi), { x: 905, y: 395, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(540, 415, { fill: '#fffaf0', stroke: C.redUi }) +
      g(badge('木札システム誕生！', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -158 }) +
      gesokufudaSvg(0, 12, t, 0.88) +
      text(0, 158, '靴の時代も「げたばこ」の名が残った', { size: 24, w: 900, fill: C.redUi }),
      t, 1.0, 1300, 395);
    out += kidShow('K', t, 200, 1015, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 28 });
    return out;
  }
});

// ---------- 5. 衛生の科学（hygiene） ----------
SCENES.push({
  id: 'hygiene',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：靴を脱ぐ「衛生の科学」', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(card(1380, 415, { fill: '#fff', stroke: C.accent }), t, 0.25, 960, 395);
    out += pop(hygieneShieldSvg(0, 6, t, 1.38), t, 0.45, 960, 395);
    out += kidShow('B', t, 1745, 1020, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
    
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：言葉のタイムカプセル', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1360, 470, { fill: '#fffaf0', stroke: C.blueUi }) +
      text(0, -172, '中身が変わっても 昔のなまえが残る「言葉の化石」！', { size: 34, w: 900, fill: C.blueUi }),
      t, 0.25, 960, 445);
    const items = [
      [-410, 'げたばこ', '下駄 → スニーカー', C.redUi],
      [0,    'ふでばこ', '筆 → ペン・えんぴつ', C.accent],
      [410,  'こくばん', '黒 → 深みどり色', C.blueUi],
    ];
    items.forEach(([dx, title, sub, col], idx) => {
      out += pop(
        card(360, 230, { fill: '#fff', stroke: col }) +
        text(0, -44, title, { size: 42, w: 900, fill: col }) +
        text(0, 36, sub, { size: 26, w: 900, fill: C.ink }),
        t, 0.55 + idx * 0.4, 960 + dx, 485);
    });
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
      text(0, -28, '② 下足札（げそくふだ）', { size: 54, w: 900, fill: C.redUi }) +
      text(0, 46, '江戸の銭湯・芝居小屋で生まれた 番号つきの木札！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '玄関で 脱いだ靴の かかとを ピタッと そろえよう！', { size: 36, w: 900, fill: C.ink }) +
      text(0, 68, 'つぎに はきやすくて、玄関も スッキリ 気持ちいいよ！', { size: 28, w: 700, fill: C.accent }),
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
    out += g(badge('げたばこ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
