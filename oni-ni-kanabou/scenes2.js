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
// おににかなぼう（深掘り図解版：金棒イラスト・重心と回転物理・虎に翼）
// ------------------------------------------------------------

// 鉄の金棒（先っぽ重心＆トゲトゲ）イラスト
function kanabouSvg(x, y, t, s = 1) {
  const swing = Math.sin(t * 3.5) * 8;
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${(-24 + swing).toFixed(1)})">
    <!-- 持ち手から先っぽへ太くなる鉄棒 -->
    <polygon points="-14,115 14,115 44,-102 -44,-102" fill="#52606d" stroke="#1f2933" stroke-width="5"/>
    <ellipse cx="0" cy="-102" rx="44" ry="15" fill="#7b8794" stroke="#1f2933" stroke-width="4.5"/>
    <ellipse cx="0" cy="115" rx="14" ry="6" fill="#323f4b" stroke="#1f2933" stroke-width="3.5"/>
    <!-- 持ち手グリップ -->
    <rect x="-15" y="65" width="30" height="42" rx="6" fill="${C.redUi}" stroke="#7d2214" stroke-width="3.5"/>
    <!-- トゲトゲスタッズ -->
    ${[[-22,-68],[22,-68],[0,-40],[-20,-12],[20,-12],[0,16]].map(([sx,sy]) =>
      `<circle cx="${sx}" cy="${sy}" r="9" fill="#d9e2ec" stroke="#1f2933" stroke-width="3"/>`
    ).join('')}
  </g>`;
}

// 野球バット＆金棒の重心・回転パワー物理図解
function leverPowerSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.blueUi}">先っぽが太くて重い！</text>
      ${kanabouSvg(0, 8, t, 0.85)}
      <!-- 重心マーク -->
      <circle cx="24" cy="-36" r="18" fill="${C.redUi}" stroke="#fff" stroke-width="3"/>
      <text x="86" y="-28" text-anchor="middle" font-size="22" font-weight="900" fill="${C.redUi}">重心！</text>
      <text x="0" y="138" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">持ち手から遠いほど加速！</text>
    </g>
    <g transform="translate(-40 5)">${arrowH(88, C.redUi)}</g>
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#fff5f2" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.redUi}">同じ物理のなかまたち！</text>
      ${[
        [-58, '野球バット', '遠くへホームラン！', C.redUi],
        [18,  '金づち', 'クギを一撃で打つ！', C.ochre],
        [94,  'ゴルフクラブ', '先端の重みで飛ばす！', C.accent],
      ].map(([cy, name, sub, col]) => `
        <rect x="-172" y="${cy - 28}" width="344" height="58" rx="14" fill="#fff" stroke="${col}" stroke-width="3"/>
        <text x="-154" y="${cy + 7}" font-size="21" font-weight="900" fill="${col}">${name}</text>
        <text x="154" y="${cy + 7}" text-anchor="end" font-size="18" font-weight="700" fill="${C.ink}">${sub}</text>`).join('')}
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('おににかなぼう', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.redUi }), t, 0.25, 960, 445);
    out += pop(kanabouSvg(0, 8, t, 1.32), t, 0.45, 700, 445);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '刀や弓じゃなく', { size: 34, w: 900, fill: C.ink }) +
      text(0, -4, 'なぜ「金棒」？', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 72, '野球バット同じ物理！', { size: 36, w: 900, fill: C.blueUi }),
      t, 0.8, 1260, 445);
    out += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '金棒の先っぽが 太くて重たく\n作られている 物理のヒミツは？', [
      ['1', '遠くからかわいく見える', 'おしゃれデザイン？'],
      ['2', '重心が先にあるほど衝撃UP', '大きく振るとパワー何倍も！'],
      ['3', '中におやつを入れられる', 'ひみつの収納スペース？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：怪力の鬼 ＋ 鉄の金棒 ＝ 無敵タッグ！', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(540, 450, { fill: '#fff5f2', stroke: C.redUi }) +
      g(badge('もともと最強！', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, '怪力の「鬼」', { size: 52, w: 900, fill: C.redUi }) +
      text(0, 46, '岩も持ち上げる すごいパワー！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 620, 445);
    out += g(text(0, 0, '×', { size: 78, w: 900, fill: C.ochre }), { x: 960, y: 445, o: prog(t, 0.85, 0.3) });
    out += pop(
      card(540, 450, { fill: '#eef6ff', stroke: C.blueUi }) +
      g(badge('さらに最強の武器！', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      kanabouSvg(0, 6, t, 0.92) +
      text(0, 152, '強い力に強力な味方が加わる！', { size: 27, w: 900, fill: C.blueUi }),
      t, 1.0, 1300, 445);
    out += kidShow('S', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return out;
  }
});

// ---------- 5. パワーの物理（physics） ----------
SCENES.push({
  id: 'physics',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：野球のバットと同じ「重心＆回転パワー」の物理！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(leverPowerSvg(0, 0, t, 1.24), t, 0.3, 960, 445);
    out += kidShow('K', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：最強タッグの仲間ことわざ！', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1360, 470, { fill: '#fffaf0', stroke: C.accent }) +
      text(0, -168, '「強み × 強み」の掛け算を表す 仲間ことわざがいっぱい！', { size: 34, w: 900, fill: C.accent }),
      t, 0.25, 960, 445);
    const items = [
      [-410, '鬼に金棒', '怪力 × 鉄の武器', C.redUi],
      [0,    '虎に翼', '猛獣 × 空を飛ぶ力', C.ochre],
      [410,  '弁慶になぎなた', '達人 × 得意な武器', C.blueUi],
    ];
    items.forEach(([dx, title, sub, col], idx) => {
      out += pop(
        card(360, 230, { fill: '#fff', stroke: col }) +
        text(0, -34, title, { size: 38, w: 900, fill: col }) +
        text(0, 46, sub, { size: 26, w: 900, fill: C.ink }),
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
      text(0, -28, '② 重心が先っぽにあるほど 振った衝撃が大きくなる！', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 46, '野球バットや金づちと同じ 物理パワーが隠れていたんだね！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '自分の「得意なこと」と「覚えたいスキル」の最強タッグを考えよう！', { size: 32, w: 900, fill: C.ink }) +
      text(0, 68, '2つを掛け合わせると きみだけのスーパーパワーになるよ！', { size: 27, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    out += kidShow('B', t, 195, 855, { s: 0.46, start: 0.5, bubble: false });
    out += kidShow('S', t, 1725, 855, { s: 0.46, start: 0.7, bubble: false });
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
    out += g(badge('おににかなぼう', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
