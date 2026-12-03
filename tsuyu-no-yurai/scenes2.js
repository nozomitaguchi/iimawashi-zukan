// みぢかなことば図鑑 第39話：どうして6月の雨を「つゆ（梅雨）」っていうの？

function plumFruitIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -26 Q 16 -40 30 -28 Q 16 -14 0 -22 Z" fill="${C.accent}" stroke="#2f5d47" stroke-width="3"/>
    <circle cx="0" cy="4" r="28" fill="#8dc46a" stroke="#3c6e34" stroke-width="4"/>
    <path d="M -8 -16 Q -18 -2 -10 14" fill="none" stroke="#c8ebae" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

function raindropIcon(x, y, s = 1, col = C.blueUi) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -30 C 18 -4 24 12 20 22 C 15 32 -15 32 -20 22 C -24 12 -18 -4 0 -30 Z" fill="${col}" stroke="#234866" stroke-width="3.5"/>
    <path d="M -7 6 Q -9 14 -3 18" fill="none" stroke="#fffaf0" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function umbrellaPlumIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -36 4 A 36 30 0 0 1 36 4 Z" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="4"/>
    <line x1="0" y1="-28" x2="0" y2="28" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <path d="M 0 28 Q 0 38 10 36" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function hydrangeaIcon(x, y, s = 1) {
  const pts = [[0, -18], [-18, -8], [18, -8], [-12, 12], [12, 12], [0, 0]];
  const cols = ['#7ba7e8', '#99b9f0', '#b49ee8', '#7ba7e8', '#99b9f0', '#c7b4f5'];
  let fl = `<path d="M -36 18 Q -24 38 -6 22 M 36 18 Q 24 38 6 22" fill="${C.accent}" stroke="#2f5d47" stroke-width="3"/>`;
  pts.forEach(([px, py], i) => {
    fl += `<circle cx="${px}" cy="${py}" r="13" fill="${cols[i]}" stroke="#486399" stroke-width="2.5"/>`;
  });
  return `<g transform="translate(${x} ${y}) scale(${s})">${fl}</g>`;
}

function riceFieldIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-42" y="8" width="84" height="24" rx="8" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
    <path d="M -22 14 L -26 -20 M -22 14 L -14 -16 M 0 14 L 0 -24 M 0 14 L 10 -18 M 22 14 L 18 -18 M 22 14 L 30 -14" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function snailIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -32 22 L 26 22 Q 36 22 36 12 Q 36 4 24 6 L -22 12 Q -36 14 -32 22 Z" fill="${C.goldSoft}" stroke="#6b4423" stroke-width="3.5"/>
    <circle cx="-4" cy="-2" r="22" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -4 -2 A 10 10 0 1 1 6 4 A 5 5 0 1 1 -2 0" fill="none" stroke="#fffaf0" stroke-width="3" stroke-linecap="round"/>
    <line x1="26" y1="6" x2="32" y2="-8" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>
    <line x1="32" y1="8" x2="40" y2="-4" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qCard = card(1280, 355, { stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 30, pad: 28 }), { x: 0, y: -135 }) +
      text(-75, -62, 'つ　　　ゆ', { size: 22, w: 700, fill: C.muted }) +
      text(-75, -4, '梅　雨', { size: 80, w: 900, fill: C.accent }) +
      text(-75, 96, '6がつの あめ を どうして「うめの あめ」って かくの？', { size: 34, w: 700, fill: C.redUi });
    out += pop(qCard, t, 0.3, 960, 390);
    out += pop(plumFruitIcon(0, 0, 1.0) + raindropIcon(48, 8, 0.72), t, cue(1), 1445, 395);
    out += pop(g(bubble(130, 96, '？', { size: 58, fill: C.goldSoft, color: C.ochre })), t, cue(1) + 0.4, 1615, 275);
    out += kidShow('B', t, 1715, 855, { s: 0.52, start: cue(1) + 0.1, n: 0, bubble: false });
    out += talkBubble('B', 1295, 735, 1655, 725, 34);
    return out;
  },
});

// ---------- 2. 3たくクイズ（正解＝1番） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：どうして 6がつの あめを「梅雨」って かくの？', { fill: C.accent, size: 36, pad: 38 }), t, 0.2, 960, 145);
    const items = [
      { n: 1, title: 'うめの みが そだつ！', sub: '6がつ に ぷっくり おおきく', icon: plumFruitIcon(0, -56, 0.95), start: cue(1) },
      { n: 2, title: 'すっぱい あめつぶ？', sub: 'あめが すっぱい あじ？', icon: raindropIcon(0, -56, 1.0, C.redUi), start: cue(2) },
      { n: 3, title: 'はなびら の かさ？', sub: 'うめの はなが かさに なる？', icon: umbrellaPlumIcon(0, -56, 1.0), start: cue(3) },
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

// ---------- 3. 6月の梅の実と「露（つゆ）」 ----------
SCENES.push({
  id: 'plum_rain',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('「梅（うめ）」＋「雨（あめ）」＝ 6がつの しぜん！', { fill: C.blueUi, size: 36, pad: 36 }), t, 0.2, 960, 140);

    const leftCard = card(730, 460, { fill: C.accentSoft, stroke: C.accent, sw: 5 }) +
      g(badge('かんじ「梅雨」の ひみつ', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -180 }) +
      plumFruitIcon(-130, -40, 1.35) +
      text(0, -40, '＋', { size: 54, w: 900, fill: C.accent }) +
      raindropIcon(130, -40, 1.25, C.blueUi) +
      text(0, 88, '6がつ＝うめの みが ぷっくり そだつ！', { size: 30, w: 900, fill: C.ink }) +
      text(0, 144, 'その ころに ふる あめ だから「梅雨」', { size: 26, w: 700, fill: C.muted });
    out += pop(leftCard, t, 0.35, 535, 455);

    const rightCard = card(730, 460, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
      g(badge('よみかた「つゆ」の ひみつ', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -180 }) +
      raindropIcon(-85, -44, 1.1, C.blueUi) + raindropIcon(0, -28, 1.35, C.blueUi) + raindropIcon(85, -44, 1.1, C.blueUi) +
      text(0, 88, 'はっぱ に キラキラ「露（つゆ）」', { size: 32, w: 900, fill: C.blueUi }) +
      text(0, 144, 'しずく が いっぱいの きせつ から「つゆ」！', { size: 26, w: 700, fill: C.ink });
    out += pop(rightCard, t, cue(2), 1385, 455);

    out += kidShow('K', t, 1730, 845, { s: 0.58, start: cue(2) + 0.8, n: 0, bubble: false });
    out += talkBubble('K', 1275, 745, 1665, 735, 34);
    return out;
  },
});

// ---------- 4. あじさい・お米を育てる恵みの雨 ----------
SCENES.push({
  id: 'blessing',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('つゆの あめは、たいせつな めぐみの あめ！', { fill: C.accent, size: 36, pad: 36 }), t, 0.2, 960, 140);

    const leftCard = card(720, 440, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
      g(badge('あじさい が きれいに さく！', { fill: C.blueUi, size: 26, pad: 24 }), { x: 0, y: -165 }) +
      hydrangeaIcon(0, -34, 1.8) +
      text(0, 92, 'あめに ぬれると いろあざやか！', { size: 32, w: 900, fill: C.blueUi }) +
      text(0, 146, 'みずいろ・むらさき・ピンク に さくよ', { size: 25, w: 700, fill: C.ink });
    out += pop(leftCard, t, 0.35, 535, 455);

    const rightCard = card(720, 440, { fill: C.accentSoft, stroke: C.accent, sw: 5 }) +
      g(badge('たんぼ の おこめ も ぐんぐん！', { fill: C.accent, size: 26, pad: 24 }), { x: 0, y: -165 }) +
      riceFieldIcon(0, -34, 1.85) +
      text(0, 92, 'たっぷりの みずで いねが そだつ！', { size: 32, w: 900, fill: C.accent }) +
      text(0, 146, 'あきの おいしい おこめに つながるよ', { size: 25, w: 700, fill: C.ink });
    out += pop(rightCard, t, cue(1), 1385, 455);

    out += kidShow('S', t, 220, 895, { s: 0.48, start: cue(1) + 0.8, n: 0, bubble: false });
    out += talkBubble('S', 630, 745, 290, 745, 34);
    return out;
  },
});

// ---------- 5. はかせのまめちしき（北海道には梅雨がない！） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 34, pad: 34 }), t, 0.2, 960, 145);

    const leftCard = card(730, 445, { stroke: C.blueSoft, sw: 6 }) +
      g(badge('ほっかいどう には つゆが ない！？', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      // 簡易日本列島イメージ（北海道＝晴れ、本州・九州＝雨帯）
      `<polygon points="85,-105 160,-85 140,-35 80,-45" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4"/>` +
      text(120, -68, '☀', { size: 32, w: 900, fill: C.redUi }) +
      `<path d="M -135 55 Q -30 35 65 -15" fill="none" stroke="${C.accent}" stroke-width="26" stroke-linecap="round"/>` +
      `<path d="M -165 40 Q -30 20 85 -22" fill="none" stroke="${C.blueUi}" stroke-width="10" stroke-dasharray="14 10" stroke-linecap="round"/>` +
      text(0, 102, 'ほっかいどう は つゆいり が ないよ！', { size: 31, w: 900, fill: C.blueUi }) +
      text(0, 152, 'あめの くもの おびが とどく まえに よわくなるんだ', { size: 23, w: 700, fill: C.muted });
    out += pop(leftCard, t, 0.4, 540, 455);

    const rightCard = card(730, 445, { stroke: C.goldSoft, sw: 6 }) +
      g(badge('にほん は たてに ながい！', { fill: C.gold, color: C.ink, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      raindropIcon(-120, -34, 1.05, C.blueUi) +
      text(0, -34, '→', { size: 54, w: 900, fill: C.ochre }) +
      `<circle cx="120" cy="-34" r="34" fill="${C.gold}" stroke="#b87616" stroke-width="4"/>` +
      text(0, 92, 'おきなわ から ゆっくり きたへ のぼるよ', { size: 31, w: 900, fill: C.ink }) +
      text(0, 150, 'ばしょに よって きせつの おてんきが ちがうんだね', { size: 24, w: 700, fill: C.muted });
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
      let a = pop(card(1360, 190) +
        `<circle cx="-580" cy="0" r="52" fill="${C.accent}"/>` +
        text(-580, 3, '1', { size: 58, w: 900, fill: '#fff' }) +
        plumFruitIcon(-430, 0, 0.92) +
        text(-325, 2, 'うめの みが ぷっくり そだつ きせつの あめ だから！', { size: 39, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 380, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['6がつ＝うめの実', C.accent], ['つゆ＝しずくの露', C.blueUi], ['ほっかいどうは なし！', C.ochre]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'あめの ひに、しぜんの たからものを さがしてみよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      b += pop(card(650, 355, { stroke: C.blueSoft, sw: 6 }) +
        raindropIcon(0, -56, 1.1, C.blueUi) +
        text(0, 56, '① はっぱの キラキラ「つゆ」', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, 'まるい しずく を よく みてみよう！', { size: 26, w: 700, fill: C.muted }),
        t, cue(1) + 1.0, 580, 475);
      b += pop(card(650, 355, { stroke: C.accentSoft, sw: 6 }) +
        hydrangeaIcon(-62, -56, 0.95) + snailIcon(68, -52, 0.95) +
        text(0, 56, '② あじさい・かたつむり さがし', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, 'あめの ひ だけの たのしい はっけん！', { size: 26, w: 700, fill: C.muted }),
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
    out += g(badge(EPISODE_NO + ' ｜ つゆのひみつ', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
