// みぢかなことば図鑑 第29話：「ありがとう」って、どうして「あるのが むずかしい」なの？

function cloverIcon(x, y, s = 1, leaves = 3, col = C.accent, glow = false) {
  let lf = '';
  for (let i = 0; i < leaves; i++) {
    const a = (i / leaves) * 360 - 90;
    lf += `<g transform="rotate(${a})"><ellipse cx="0" cy="-18" rx="12" ry="15" fill="${col}" stroke="#2f5d47" stroke-width="2.5"/></g>`;
  }
  const aura = glow ? `<circle cx="0" cy="0" r="44" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4" stroke-dasharray="8 6"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${s})">${aura}<path d="M 0 6 Q 4 24 12 34" fill="none" stroke="#2f5d47" stroke-width="4" stroke-linecap="round"/>${lf}<circle cx="0" cy="0" r="5" fill="#fffaf0"/></g>`;
}

function antIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-24" cy="4" r="14" fill="#5c4033"/>
    <circle cx="0" cy="4" r="11" fill="#5c4033"/>
    <circle cx="20" cy="0" r="12" fill="#5c4033"/>
    <circle cx="24" cy="-3" r="2.5" fill="#fff"/>
    <path d="M 26 -10 Q 34 -22 42 -20 M 22 -11 Q 26 -24 34 -26" fill="none" stroke="#5c4033" stroke-width="3" stroke-linecap="round"/>
    <path d="M -8 12 L -16 26 M 0 12 L 0 26 M 8 12 L 16 26" stroke="#5c4033" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function testIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-26" y="-32" width="52" height="64" rx="8" fill="#fffaf0" stroke="${C.blueUi}" stroke-width="4"/>
    <line x1="-14" y1="-12" x2="14" y2="-12" stroke="${C.line}" stroke-width="4" stroke-linecap="round"/>
    <line x1="-14" y1="2" x2="14" y2="2" stroke="${C.line}" stroke-width="4" stroke-linecap="round"/>
    <line x1="-14" y1="16" x2="4" y2="16" stroke="${C.line}" stroke-width="4" stroke-linecap="round"/>
    ${text(10, -20, '100', { size: 14, w: 900, fill: C.redUi })}
  </g>`;
}

function heartSparkle(x, y, s = 1, col = C.redUi) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 26 C -34 2 -40 -24 -20 -32 C -8 -36 0 -24 0 -16 C 0 -24 8 -36 20 -32 C 40 -24 34 2 0 26 Z" fill="${col}" stroke="#8c2b1c" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="-38" cy="-24" r="5" fill="${C.gold}"/><circle cx="40" cy="-18" r="4" fill="${C.gold}"/>
  </g>`;
}

function scrollBookIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-56" y="-26" width="112" height="52" rx="6" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3.5"/>
    <rect x="-66" y="-32" width="16" height="64" rx="6" fill="${C.ochre}"/>
    <rect x="50" y="-32" width="16" height="64" rx="6" fill="${C.ochre}"/>
    <line x1="-30" y1="-14" x2="-30" y2="14" stroke="#6b4423" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="-10" y1="-14" x2="-10" y2="14" stroke="#6b4423" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="10" y1="-14" x2="10" y2="14" stroke="#6b4423" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="30" y1="-14" x2="30" y2="14" stroke="#6b4423" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qCard = card(1260, 345, { stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 30, pad: 28 }), { x: 0, y: -130 }) +
      text(-65, -4, 'あ り が と う', { size: 78, w: 900, fill: C.accent }) +
      text(-65, 92, 'かんじで「有り難う」＝「ある のが むずかしい」！？', { size: 34, w: 700, fill: C.redUi });
    out += pop(qCard, t, 0.3, 960, 390);
    out += pop(heartSparkle(0, 0, 1.2, C.redUi), t, cue(1), 1465, 390);
    out += pop(g(bubble(130, 96, '？', { size: 58, fill: C.goldSoft, color: C.ochre })), t, cue(1) + 0.4, 1615, 275);
    out += kidShow('K', t, 1715, 845, { s: 0.60, start: cue(1) + 0.2, n: 0, bubble: false });
    out += talkBubble('K', 1275, 725, 1645, 720, 36);
    return out;
  },
});

// ---------- 2. 3たくクイズ（正解＝1番） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「ありがとう」は もともと どんな ときの ことば？', { fill: C.accent, size: 36, pad: 38 }), t, 0.2, 960, 145);
    const items = [
      { n: 1, title: 'すごい きせきの とき', sub: 'めったに おきない こと！', icon: cloverIcon(0, -56, 1.05, 4, C.gold, true), start: cue(1) },
      { n: 2, title: 'ありさんが 10ぴき', sub: '「あり」が とお（10）？', icon: antIcon(0, -56, 1.25), start: cue(2) },
      { n: 3, title: 'テストが とけた とき', sub: 'むずかしい もんだい！', icon: testIcon(0, -56, 1.15), start: cue(3) },
    ];
    items.forEach((it, i) => {
      const x = 390 + i * 570;
      const hi = t >= it.start && t < it.start + 3.2;
      const box = card(510, 355, { stroke: hi ? C.redUi : C.line, sw: hi ? 7 : 3 }) +
        `<circle cx="-195" cy="-120" r="34" fill="${hi ? C.redUi : C.accent}"/>` +
        text(-195, -118, String(it.n), { size: 38, w: 900, fill: '#fff' }) +
        it.icon +
        text(0, 64, it.title, { size: 34, w: 900, fill: C.ink }) +
        text(0, 120, it.sub, { size: 26, w: 700, fill: C.muted });
      out += pop(box, t, it.start, x, 445);
    });
    const thinkStart = SL()[3].end + 0.25;
    const thinkP = prog(t, thinkStart, 3.2);
    if (thinkP > 0 && thinkP < 1) {
      out += `<rect x="460" y="685" width="1000" height="22" rx="11" fill="${C.line}"/>` +
        `<rect x="460" y="685" width="${1000 * (1 - thinkP)}" height="22" rx="11" fill="${C.gold}"/>` +
        text(960, 740, 'どれかな？ おうちの ひとと かんがえてみよう！', { size: 30, w: 700, fill: C.ochre });
    }
    return out;
  },
});

// ---------- 3. 四つ葉のクローバーと「めったにない奇跡」 ----------
SCENES.push({
  id: 'rarity',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('「あるのが むずかしい」＝ めったに ない きせき！', { fill: C.accent, size: 36, pad: 36 }), t, 0.2, 960, 140);

    // 左カード：三つ葉の中に1つだけ光る四つ葉
    let meadow = card(730, 465, { fill: C.accentSoft, stroke: C.accent, sw: 5 }) +
      g(badge('よつば は めったに ない！', { fill: C.accent, size: 26, pad: 24 }), { x: 0, y: -182 });
    const pts = [
      [-230, -80], [-115, -90], [0, -75], [120, -85], [230, -70],
      [-210, 25], [-95, 20], [125, 25], [225, 35],
      [-225, 130], [-105, 135], [10, 130], [120, 140], [235, 130],
    ];
    pts.forEach(([px, py]) => { meadow += cloverIcon(px, py, 0.72, 3, '#6fb08c', false); });
    const pGlow = prog(t, cue(0) + 1.2, 0.6);
    if (pGlow > 0) {
      meadow += g(cloverIcon(15, 25, 1.15, 4, C.gold, true), { s: Math.max(back(pGlow), 0.001) });
    }
    out += pop(meadow, t, 0.35, 530, 455);

    // 中央矢印
    out += arrow(925, 455, 1015, 455, { color: C.redUi, width: 10, head: 24, progress: prog(t, cue(1), 0.5) });

    // 右カード：気持ちの変身ステップ
    const stepCard = card(730, 465, { stroke: C.gold, sw: 5 }) +
      g(badge('ことば の へんしん！', { fill: C.gold, color: C.ink, size: 26, pad: 24 }), { x: 0, y: -182 }) +
      `<rect x="-310" y="-128" width="620" height="78" rx="20" fill="${C.paperSoft}" stroke="${C.line}" stroke-width="3"/>` +
      text(0, -88, '① あるのが むずかしい（有り難い）', { size: 30, w: 900, fill: C.ink }) +
      arrow(0, -44, 0, -6, { color: C.ochre, width: 7, head: 16, progress: prog(t, cue(1) + 0.5, 0.4) }) +
      `<rect x="-310" y="6" width="620" height="78" rx="20" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="3"/>` +
      text(0, 46, '② こんな やさしさ、きせき みたい！', { size: 30, w: 900, fill: C.ochre }) +
      arrow(0, 90, 0, 126, { color: C.redUi, width: 7, head: 16, progress: prog(t, cue(2), 0.4) }) +
      `<rect x="-250" y="136" width="500" height="74" rx="37" fill="${C.redUi}"/>` +
      text(0, 174, '③ 「ありがとう！」', { size: 38, w: 900, fill: '#fff' });
    out += pop(stepCard, t, cue(1), 1400, 455);

    out += kidShow('S', t, 225, 845, { s: 0.52, start: cue(2) + 0.6, n: 0, bubble: false });
    out += talkBubble('S', 645, 735, 295, 730, 34);
    return out;
  },
});

// ---------- 4. 「ありがたい」の反対は「あたりまえ」 ----------
SCENES.push({
  id: 'opposite',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('「ありがたい」の はんたいの ことば は？', { fill: C.redUi, size: 36, pad: 36 }), t, 0.2, 960, 140);

    const leftBox = card(690, 435, { fill: C.paperSoft, stroke: C.line, sw: 5 }) +
      g(badge('はんたいの ことば', { fill: C.muted, size: 26, pad: 24 }), { x: 0, y: -158 }) +
      text(0, -40, 'あたりまえ', { size: 68, w: 900, fill: C.muted }) +
      text(0, 62, '「やってくれて ふつう」だと…', { size: 30, w: 700, fill: C.ink }) +
      text(0, 124, 'やさしさに きづきにくい ね', { size: 28, w: 700, fill: C.muted });
    out += pop(leftBox, t, 0.4, 520, 455);

    out += pop(
      `<circle cx="0" cy="0" r="56" fill="${C.paper}" stroke="${C.gold}" stroke-width="6"/>` +
      text(0, 4, '⇔', { size: 54, w: 900, fill: C.ochre }),
      t, cue(0) + 0.8, 960, 455
    );

    const rightBox = card(690, 435, { fill: C.goldSoft, stroke: C.gold, sw: 6 }) +
      g(badge('きせき を かんじる ことば', { fill: C.redUi, size: 26, pad: 24 }), { x: 0, y: -158 }) +
      heartSparkle(-235, -42, 0.78, C.redUi) + heartSparkle(235, -42, 0.78, C.redUi) +
      text(0, -40, 'ありがたい', { size: 68, w: 900, fill: C.redUi }) +
      text(0, 62, '「めったに ない うれしい こと！」', { size: 30, w: 900, fill: C.ochre }) +
      text(0, 124, 'こころが ぽかぽか あたたかく なるね', { size: 28, w: 700, fill: C.ink });
    out += pop(rightBox, t, cue(1), 1400, 455);

    out += kidShow('B', t, 1715, 855, { s: 0.50, start: cue(1) + 0.6, n: 0, bubble: false });
    out += talkBubble('B', 1315, 745, 1655, 735, 36);
    return out;
  },
});

// ---------- 5. はかせのまめちしき ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 34, pad: 34 }), t, 0.2, 960, 145);

    const leftCard = card(730, 445, { stroke: C.goldSoft, sw: 6 }) +
      g(badge('1000ねん まえ から ある ことば！', { fill: C.gold, color: C.ink, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      scrollBookIcon(0, -34, 1.45) +
      text(0, 90, 'へいあん じだい の『まくらのそうし』', { size: 31, w: 900, fill: C.ochre }) +
      text(0, 148, '「ありがたきもの（めったにないもの）」と でてくるよ', { size: 24, w: 700, fill: C.muted });
    out += pop(leftCard, t, 0.4, 540, 455);

    const rightCard = card(730, 445, { stroke: C.blueSoft, sw: 6 }) +
      g(badge('オブリガード とは べつ の ことば？', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      text(-155, -34, 'ありがとう', { size: 36, w: 900, fill: C.accent }) +
      text(0, -34, '≠', { size: 54, w: 900, fill: C.redUi }) +
      text(165, -34, 'オブリガード', { size: 34, w: 900, fill: C.blueUi }) +
      text(0, 90, 'おとが にている だけで ぐうぜん！', { size: 32, w: 900, fill: C.ink }) +
      text(0, 148, 'ポルトガルご が くる より ずっと まえから あったよ', { size: 24, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(1), 1370, 455);
    return out;
  },
});

// ---------- 6. 正解と「きょうのチャレンジ」 ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const aO = 1 - prog(t, cue(1) - 0.5, 0.45);
    if (aO > 0) {
      let a = pop(card(1340, 190) +
        `<circle cx="-570" cy="0" r="52" fill="${C.accent}"/>` +
        text(-570, 3, '1', { size: 58, w: 900, fill: '#fff' }) +
        cloverIcon(-430, 0, 1.0, 4, C.gold, true) +
        text(-325, 2, 'めったに おきない、すごい きせきの とき！', { size: 42, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 390, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['あるのが むずかしい', C.accent], ['はんたいは あたりまえ', C.blueUi], ['やさしさは きせき！', C.redUi]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, '「あたりまえ」の なかから、きせきを ひとつ みつけよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      b += pop(card(650, 355, { stroke: C.accentSoft, sw: 6 }) +
        cloverIcon(0, -56, 1.05, 4, C.gold, true) +
        text(0, 56, '① やさしさを ひとつ みつける', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, 'ごはん・おかたづけ・おむかえ…', { size: 26, w: 700, fill: C.muted }),
        t, cue(1) + 1.0, 580, 475);
      b += pop(card(650, 355, { stroke: C.redSoft, sw: 6 }) +
        heartSparkle(0, -54, 1.15, C.redUi) +
        text(0, 56, '② えがおで「ありがとう！」', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, 'きもちが ぽかぽか つたわるよ', { size: 26, w: 700, fill: C.muted }),
        t, cue(2), 1340, 475);
      b += kidShow('S', t, 150, 835, { s: 0.46, start: cue(1) + 0.7, n: 0, pose: 'wave', eyes: 'smile', bubble: false });
      b += kidShow('B', t, 1770, 835, { s: 0.46, start: cue(2) + 0.3, n: 1, pose: 'cheer', eyes: 'smile', bubble: false });
      out += g(b, { o: bO });
    }
    return out;
  },
});

// ---------- 7. おわり ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge(EPISODE_NO + ' ｜ ありがとうのひみつ', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
  },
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
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
