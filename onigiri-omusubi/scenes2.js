// みぢかなことば図鑑 第38話：「おにぎり」と「おむすび」って、ちがうの？おなじなの？

function onigiriTri(x, y, s = 1, nori = true, ume = false) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -38 Q 36 16 32 28 Q 0 36 -32 28 Q -36 16 0 -38 Z" fill="#ffffff" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    ${nori ? `<rect x="-18" y="4" width="36" height="28" rx="4" fill="#2e2a27"/>` : ''}
    ${ume ? `<circle cx="0" cy="-6" r="10" fill="${C.redUi}" stroke="#8c2b1c" stroke-width="2.5"/>` : ''}
  </g>`;
}

function onigiriRound(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="32" fill="#ffffff" stroke="#4a3529" stroke-width="4"/>
    <path d="M -22 10 Q 0 18 22 10 L 18 26 Q 0 34 -18 26 Z" fill="#2e2a27"/>
    <circle cx="-10" cy="-10" r="3" fill="#4a3529"/><circle cx="8" cy="-14" r="3" fill="#4a3529"/><circle cx="14" cy="-2" r="3" fill="#4a3529"/>
  </g>`;
}

function onigiriTawara(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-36" y="-22" width="72" height="44" rx="22" fill="#ffffff" stroke="#4a3529" stroke-width="4"/>
    <rect x="-16" y="-22" width="32" height="44" fill="#2e2a27"/>
  </g>`;
}

function mountainIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-38 -52,32 52,32" fill="${C.accent}" stroke="#2f5d47" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="0,-38 -16,-14 0,-8 16,-14" fill="#fffaf0"/>
  </g>`;
}

function ribbonKnotIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 0 C -36 -28 -44 16 -8 8 M 0 0 C 36 -28 44 16 8 8" fill="none" stroke="${C.redUi}" stroke-width="8" stroke-linecap="round"/>
    <path d="M -4 8 L -22 34 M 4 8 L 22 34" stroke="${C.redUi}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="0" cy="4" r="10" fill="${C.gold}" stroke="${C.redUi}" stroke-width="4"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qCard = card(1280, 345, { stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 30, pad: 28 }), { x: 0, y: -130 }) +
      text(-75, -4, 'おにぎり ・ おむすび', { size: 70, w: 900, fill: C.accent }) +
      text(-75, 92, 'この 2つ、ほんとうは なにか ちがいが あるの？', { size: 34, w: 700, fill: C.redUi });
    out += pop(qCard, t, 0.3, 960, 390);
    out += pop(onigiriTri(0, 0, 1.35, true, false), t, cue(1), 1465, 395);
    out += pop(g(bubble(130, 96, '？', { size: 58, fill: C.goldSoft, color: C.ochre })), t, cue(1) + 0.4, 1615, 275);
    out += kidShow('S', t, 285, 835, { s: 0.56, start: cue(1) + 0.1, n: 0, bubble: false });
    out += talkBubble('S', 665, 705, 360, 705, 36);
    return out;
  },
});

// ---------- 2. 3たくクイズ（正解＝2番） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「おにぎり」と「おむすび」の ちがいは？', { fill: C.accent, size: 36, pad: 38 }), t, 0.2, 960, 145);
    const items = [
      { n: 1, title: 'のり が あるかないか', sub: 'のりなし が おむすび？', icon: onigiriTri(-36, -56, 0.78, true, false) + onigiriTri(36, -56, 0.78, false, false), start: cue(1) },
      { n: 2, title: 'どちらも おなじ もの！', sub: 'ことばの ゆらいが ちがう', icon: onigiriTri(0, -56, 0.95, true, false), start: cue(2) },
      { n: 3, title: 'うめぼし の ちがい', sub: 'うめぼし入り が おむすび？', icon: onigiriTri(0, -56, 0.95, true, true), start: cue(3) },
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

// ---------- 3. 「にぎる」vs「むすぶ」由来くらべ ----------
SCENES.push({
  id: 'compare',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('どちらも おなじ もの！ ことばの うまれかた が ちがうよ', { fill: C.accent, size: 36, pad: 36 }), t, 0.2, 960, 140);

    const leftCard = card(690, 440, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
      g(badge('おにぎり（お握り）', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -165 }) +
      onigiriTri(0, -42, 1.45, true, false) +
      text(0, 76, 'てで ギュッと「にぎる」', { size: 36, w: 900, fill: C.blueUi }) +
      text(0, 134, '「にぎりめし」から うまれた ことば！', { size: 26, w: 700, fill: C.ink });
    out += pop(leftCard, t, cue(1), 520, 455);

    out += pop(
      `<circle cx="0" cy="0" r="54" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="6"/>` +
      text(0, 4, '＝', { size: 58, w: 900, fill: C.ochre }),
      t, 0.4, 960, 455
    );

    const rightCard = card(690, 440, { fill: C.goldSoft, stroke: C.gold, sw: 5 }) +
      g(badge('おむすび（お結び）', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -165 }) +
      ribbonKnotIcon(0, -42, 1.35) +
      text(0, 76, 'いのちや ひとを「むすぶ」', { size: 36, w: 900, fill: C.redUi }) +
      text(0, 134, 'むかしの やさしい ねがいが こもってる！', { size: 26, w: 700, fill: C.ink });
    out += pop(rightCard, t, cue(2), 1400, 455);

    out += kidShow('B', t, 1715, 855, { s: 0.50, start: cue(2) + 0.8, n: 0, bubble: false });
    out += talkBubble('B', 1300, 745, 1655, 735, 34);
    return out;
  },
});

// ---------- 4. 3つの形と「山の神さま」 ----------
SCENES.push({
  id: 'shapes',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('かたち も いろいろ！ さんかく の ひみつ', { fill: C.ochre, size: 36, pad: 36 }), t, 0.2, 960, 140);

    const cols = [
      { x: 390, st: 0.35, bg: C.accentSoft, stroke: C.accent, tag: 'さんかく △', col: C.accent, icon: onigiriTri(-65, -45, 1.15, true, false) + mountainIcon(70, -45, 0.95), sub1: 'やまの かみさま の かたち！', sub2: 'もちやすくて たべやすい' },
      { x: 960, st: 0.7, bg: C.goldSoft, stroke: C.gold, tag: 'まる ○', col: C.ochre, icon: onigiriRound(0, -45, 1.25), sub1: 'ころころ かわいい まる！', sub2: 'ちいさな てでも にぎりやすい' },
      { x: 1530, st: 1.05, bg: C.blueSoft, stroke: C.blueUi, tag: 'たわら ▭', col: C.blueUi, icon: onigiriTawara(0, -45, 1.25), sub1: 'おべんとう に ぴったり！', sub2: 'ならべて つめやすい かたち' },
    ];
    cols.forEach(c => {
      const box = card(510, 435, { fill: c.bg, stroke: c.stroke, sw: 5 }) +
        g(badge(c.tag, { fill: c.col, size: 28, pad: 24 }), { x: 0, y: -165 }) +
        c.icon +
        text(0, 74, c.sub1, { size: 30, w: 900, fill: C.ink }) +
        text(0, 128, c.sub2, { size: 25, w: 700, fill: C.muted });
      out += pop(box, t, c.st, c.x, 450);
    });

    out += kidShow('K', t, 1730, 845, { s: 0.58, start: cue(1) + 0.8, n: 0, bubble: false });
    out += talkBubble('K', 1275, 745, 1665, 735, 34);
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
      g(badge('2000ねん まえ から あった！？', { fill: C.gold, color: C.ink, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      onigiriTri(0, -34, 1.45, false, false) +
      text(0, 90, 'やよい じだい の さんかく おにぎり！', { size: 32, w: 900, fill: C.ochre }) +
      text(0, 148, 'いしかわけん の いせきから かたまりが みつかったよ', { size: 24, w: 700, fill: C.muted });
    out += pop(leftCard, t, 0.4, 540, 455);

    const rightCard = card(730, 445, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('2000ねん たった いまも！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      onigiriTri(-100, -34, 1.15, true, false) + onigiriRound(0, -34, 1.05) + onigiriTawara(105, -34, 1.05) +
      text(0, 90, 'にほんの みんなの だいすきな ごはん', { size: 32, w: 900, fill: C.accent }) +
      text(0, 148, 'いまは せかいじゅう でも「ONIGIRI」が だいにんき！', { size: 24, w: 700, fill: C.muted });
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
        text(-580, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        onigiriTri(-430, 0, 1.0, true, false) +
        text(-325, 2, 'どちらも おなじ もの！ ことばの ゆらいが ちがう', { size: 40, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 380, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['おにぎり＝にぎる', C.blueUi], ['おむすび＝むすぶ', C.redUi], ['2000ねんの れきし！', C.ochre]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'おうちの ひとと いっしょに、おにぎりを むすんで みよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      b += pop(card(650, 355, { stroke: C.accentSoft, sw: 6 }) +
        onigiriTri(-55, -56, 0.95, true, false) + onigiriRound(55, -56, 0.9) +
        text(0, 56, '① すきな かたちで にぎろう', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, 'さんかく・まる・たわら どれにする？', { size: 26, w: 700, fill: C.muted }),
        t, cue(1) + 1.0, 580, 475);
      b += pop(card(650, 355, { stroke: C.redSoft, sw: 6 }) +
        ribbonKnotIcon(0, -56, 1.1) +
        text(0, 56, '②「むすぶ」ひみつを おはなし', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, '2000ねんまえの クイズも だそう！', { size: 26, w: 700, fill: C.muted }),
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
    out += g(badge(EPISODE_NO + ' ｜ おにぎり・おむすび', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
