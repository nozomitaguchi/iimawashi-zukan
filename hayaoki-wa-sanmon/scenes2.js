// みぢかなことば図鑑 第31話：「早起きは三文の徳」の「三文」って、いまのいくらくらい？

function monCoin(x, y, r = 30, col = '#c88c42') {
  return `<g transform="translate(${x} ${y})">
    <circle cx="0" cy="0" r="${r}" fill="${col}" stroke="#6b4423" stroke-width="3.5"/>
    <circle cx="0" cy="0" r="${(r * 0.78).toFixed(1)}" fill="none" stroke="#fff3d1" stroke-width="2" opacity="0.6"/>
    <rect x="${(-r * 0.28).toFixed(1)}" y="${(-r * 0.28).toFixed(1)}" width="${(r * 0.56).toFixed(1)}" height="${(r * 0.56).toFixed(1)}" fill="${C.paper}" stroke="#6b4423" stroke-width="2.5"/>
  </g>`;
}

function threeMonCoins(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${monCoin(-46, 8, 28, '#c88c42')}
    ${monCoin(0, -8, 30, C.gold)}
    ${monCoin(46, 8, 28, '#c88c42')}
  </g>`;
}

function kobanGoldIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="28" ry="40" fill="${C.gold}" stroke="#9a6312" stroke-width="4"/>
    <line x1="-16" y1="-16" x2="16" y2="-16" stroke="#9a6312" stroke-width="2.5"/>
    <line x1="-18" y1="0" x2="18" y2="0" stroke="#9a6312" stroke-width="2.5"/>
    <line x1="-16" y1="16" x2="16" y2="16" stroke="#9a6312" stroke-width="2.5"/>
  </g>`;
}

function toyGiftIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-28" y="-22" width="56" height="48" rx="8" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <line x1="0" y1="-22" x2="0" y2="26" stroke="${C.redUi}" stroke-width="6"/>
    <line x1="-28" y1="0" x2="28" y2="0" stroke="${C.redUi}" stroke-width="6"/>
    <circle cx="-10" cy="-28" r="8" fill="none" stroke="${C.redUi}" stroke-width="4"/>
    <circle cx="10" cy="-28" r="8" fill="none" stroke="${C.redUi}" stroke-width="4"/>
  </g>`;
}

function sobaBowlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -38 -6 Q -34 34 0 34 Q 34 34 38 -6 Z" fill="#4a3529" stroke="#2c1e16" stroke-width="3.5"/>
    <ellipse cx="0" cy="-6" rx="38" ry="10" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -18 -8 Q -6 -16 4 -8 M -10 -4 Q 4 -12 18 -4" fill="none" stroke="#8b6b42" stroke-width="3" stroke-linecap="round"/>
    <path d="M -12 -22 Q -8 -32 -12 -38 M 4 -24 Q 8 -34 4 -40" fill="none" stroke="${C.redUi}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function morningSunIcon(x, y, r = 30) {
  let rays = '';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    rays += `<line x1="${(Math.cos(a) * (r + 7)).toFixed(1)}" y1="${(Math.sin(a) * (r + 7)).toFixed(1)}" x2="${(Math.cos(a) * (r + 16)).toFixed(1)}" y2="${(Math.sin(a) * (r + 16)).toFixed(1)}" stroke="${C.gold}" stroke-width="4.5" stroke-linecap="round"/>`;
  }
  return `<g transform="translate(${x} ${y})">${rays}<circle cx="0" cy="0" r="${r}" fill="${C.gold}" stroke="#b87616" stroke-width="3.5"/></g>`;
}

function earlyBirdIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="6" rx="30" ry="22" fill="${C.blueUi}" stroke="#234866" stroke-width="3.5"/>
    <circle cx="20" cy="-10" r="15" fill="${C.blueUi}" stroke="#234866" stroke-width="3.5"/>
    <polygon points="34,-12 48,-7 34,-3" fill="${C.gold}" stroke="#9a6312" stroke-width="2"/>
    <circle cx="24" cy="-13" r="3" fill="#fff"/><circle cx="25" cy="-13" r="1.5" fill="#1e1d19"/>
    <path d="M -26 4 L -44 -6 L -38 10 Z" fill="${C.blueUi}" stroke="#234866" stroke-width="3"/>
    <path d="M -8 4 Q 4 -4 10 8" fill="none" stroke="#fffaf0" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qCard = card(1280, 355, { stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 30, pad: 28 }), { x: 0, y: -135 }) +
      text(-302, -62, 'はやお', { size: 22, w: 700, fill: C.muted }) +
      text(-6, -62, 'さんもん', { size: 22, w: 700, fill: C.muted }) +
      text(179, -62, 'とく', { size: 22, w: 700, fill: C.muted }) +
      text(-80, -4, '早起きは三文の徳', { size: 74, w: 900, fill: C.accent }) +
      text(-80, 96, '「三文」って、いまの おかねで いくら くらい？', { size: 34, w: 700, fill: C.redUi });
    out += pop(qCard, t, 0.3, 960, 390);
    out += pop(threeMonCoins(0, 0, 1.05), t, cue(1), 1445, 405);
    out += pop(g(bubble(130, 96, '？', { size: 58, fill: C.goldSoft, color: C.ochre })), t, cue(1) + 0.4, 1615, 275);
    out += kidShow('B', t, 1715, 855, { s: 0.52, start: cue(1) + 0.1, n: 0, bubble: false });
    out += talkBubble('B', 1325, 735, 1655, 725, 36);
    return out;
  },
});

// ---------- 2. 3たくクイズ（正解＝3番） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：えど じだいの「三文」は いまの いくら くらい？', { fill: C.accent, size: 36, pad: 38 }), t, 0.2, 960, 145);
    const items = [
      { n: 1, title: '約 1まんえん！', sub: 'おおがねもち レベル？', icon: kobanGoldIcon(0, -56, 1.0), start: cue(1) },
      { n: 2, title: '約 1000えん！', sub: 'おもちゃが かえる くらい？', icon: toyGiftIcon(0, -56, 1.05), start: cue(2) },
      { n: 3, title: '約 70〜100えん！', sub: 'ちいさな おやつ 1こ くらい', icon: threeMonCoins(0, -56, 0.82), start: cue(3) },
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

// ---------- 3. 江戸のお金くらべ（1文・三文・おそば16文） ----------
SCENES.push({
  id: 'edo_money',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('えど じだい の おかね くらべ！', { fill: C.ochre, size: 36, pad: 36 }), t, 0.2, 960, 140);

    const cols = [
      {
        x: 390, st: 0.35, bg: C.paperSoft, stroke: C.line, tagCol: C.muted,
        tag: '1文（いちもん）', icon: monCoin(0, -64, 42, '#c88c42'),
        price: '約 25〜30えん', sub: 'あな の あいた どうせん 1まい',
      },
      {
        x: 960, st: cue(1), bg: C.goldSoft, stroke: C.redUi, tagCol: C.redUi,
        tag: '三文（さんもん）', icon: threeMonCoins(0, -64, 1.15),
        price: '約 75〜100えん！', sub: 'おやつ 1こ ぶん くらい！',
      },
      {
        x: 1530, st: cue(1) + 0.8, bg: C.blueSoft, stroke: C.blueUi, tagCol: C.blueUi,
        tag: 'おそば 1ぱい（16文）', icon: sobaBowlIcon(0, -64, 1.25),
        price: '約 400〜480えん', sub: 'えど で だいにんき「二八そば」',
      },
    ];

    cols.forEach(c => {
      const box = card(510, 445, { fill: c.bg, stroke: c.stroke, sw: 5 }) +
        g(badge(c.tag, { fill: c.tagCol, size: 26, pad: 24 }), { x: 0, y: -172 }) +
        c.icon +
        text(0, 66, c.price, { size: 42, w: 900, fill: c.tagCol === C.muted ? C.ink : c.tagCol }) +
        text(0, 134, c.sub, { size: 25, w: 700, fill: C.muted });
      out += pop(box, t, c.st, c.x, 450);
    });

    out += kidShow('S', t, 220, 905, { s: 0.46, start: cue(2) + 0.6, n: 0, bubble: false });
    out += talkBubble('S', 605, 755, 290, 755, 36);
    return out;
  },
});

// ---------- 4. 毎日つづけると大きなお宝＋朝の3つのいいこと ----------
SCENES.push({
  id: 'morning_power',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('たった「三文」でも、まいにち つづけると すごい！', { fill: C.accent, size: 36, pad: 36 }), t, 0.2, 960, 140);

    // 左カード：365日つみあげ棒グラフ
    const pBar = prog(t, cue(0) + 0.6, 1.2);
    const h1 = 44 * pBar, h2 = 128 * pBar, h3 = 230 * pBar;
    let leftCard = card(730, 465, { fill: C.goldSoft, stroke: C.gold, sw: 5 }) +
      g(badge('まいにち 三文 × 365にち', { fill: C.ochre, size: 26, pad: 24 }), { x: 0, y: -182 }) +
      `<line x1="-290" y1="145" x2="290" y2="145" stroke="${C.ochre}" stroke-width="4"/>` +
      // Bar 1
      `<rect x="-245" y="${(145 - h1).toFixed(1)}" width="110" height="${h1.toFixed(1)}" rx="10" fill="${C.blueUi}"/>` +
      text(-190, 178, '1にち (3文)', { size: 22, w: 700, fill: C.ink }) +
      // Bar 2
      `<rect x="-55" y="${(145 - h2).toFixed(1)}" width="110" height="${h2.toFixed(1)}" rx="10" fill="${C.accent}"/>` +
      text(0, 178, '100にち (300文)', { size: 22, w: 700, fill: C.ink }) +
      // Bar 3
      `<rect x="135" y="${(145 - h3).toFixed(1)}" width="110" height="${h3.toFixed(1)}" rx="10" fill="${C.redUi}"/>` +
      text(190, 178, '1ねん (1095文!)', { size: 22, w: 900, fill: C.redUi });
    if (pBar > 0.7) {
      leftCard += text(190, -108, 'おおきな おたから！', { size: 24, w: 900, fill: C.redUi });
    }
    out += pop(leftCard, t, 0.35, 535, 455);

    // 右カード：早起きのいいこと3つ
    const rightCard = card(730, 465, { stroke: C.accent, sw: 5 }) +
      g(badge('あさ はやく おきる いいこと！', { fill: C.accent, size: 26, pad: 24 }), { x: 0, y: -182 }) +
      morningSunIcon(-230, -68, 24) +
      text(-165, -68, '① あたまが シャキッと めざめる', { size: 30, w: 900, fill: C.ink, anchor: 'start' }) +
      `<rect x="-255" y="14" width="510" height="72" rx="18" fill="${C.goldSoft}"/>` +
      text(0, 50, '② ゆっくり あさごはんが たべられる', { size: 30, w: 900, fill: C.ochre }) +
      `<rect x="-255" y="110" width="510" height="72" rx="18" fill="${C.accentSoft}"/>` +
      text(0, 146, '③ あわてず ニコニコ しゅっぱつ！', { size: 30, w: 900, fill: C.accent });
    out += pop(rightCard, t, cue(1), 1385, 455);

    out += kidShow('K', t, 1730, 845, { s: 0.58, start: cue(1) + 0.8, n: 0, bubble: false });
    out += talkBubble('K', 1295, 745, 1665, 735, 34);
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
      g(badge('「得」と「徳」ふたつの かんじ', { fill: C.gold, color: C.ink, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      `<circle cx="-135" cy="-34" r="52" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="4"/>` +
      text(-135, -30, '得', { size: 56, w: 900, fill: C.accent }) +
      `<circle cx="135" cy="-34" r="52" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="4"/>` +
      text(135, -30, '徳', { size: 56, w: 900, fill: C.redUi }) +
      text(-135, 58, 'もうかる・うれしい', { size: 26, w: 900, fill: C.accent }) +
      text(135, 58, 'よい おこない', { size: 26, w: 900, fill: C.redUi }) +
      text(0, 136, 'こころが ゆたかに なる「徳」も すてきだね！', { size: 25, w: 700, fill: C.muted });
    out += pop(leftCard, t, 0.4, 540, 455);

    const rightCard = card(730, 445, { stroke: C.blueSoft, sw: 6 }) +
      g(badge('えいご にも にた ことわざ！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      earlyBirdIcon(0, -40, 1.35) +
      text(0, 56, 'The early bird catches the worm.', { size: 28, w: 900, fill: C.blueUi }) +
      text(0, 114, 'はやおきの とりは ごちそうを みつける！', { size: 28, w: 900, fill: C.ink }) +
      text(0, 162, 'せかいじゅうで あさの じかんが たいせつに されてるよ', { size: 23, w: 700, fill: C.muted });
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
        text(-580, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        threeMonCoins(-430, 0, 0.72) +
        text(-325, 2, 'おやつ 1こ くらい！ 約 70〜100えん', { size: 44, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 380, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['1文＝約25〜30えん', C.ochre], ['まいにちで おたから！', C.redUi], ['あさは いいこといっぱい', C.accent]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'あしたは 5ふん だけ はやく おきて みよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      b += pop(card(650, 355, { stroke: C.goldSoft, sw: 6 }) +
        morningSunIcon(0, -56, 26) +
        text(0, 56, '① あさの そらを みあげる', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, 'きもちのいい かぜを かんじよう！', { size: 26, w: 700, fill: C.muted }),
        t, cue(1) + 1.0, 580, 475);
      b += pop(card(650, 355, { stroke: C.accentSoft, sw: 6 }) +
        threeMonCoins(0, -56, 0.9) +
        text(0, 56, '② ちいさな「三文」みつける', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, 'あさごはん や ニコニコの じかん！', { size: 26, w: 700, fill: C.muted }),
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
    out += g(badge(EPISODE_NO + ' ｜ 早起きは三文の徳', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
