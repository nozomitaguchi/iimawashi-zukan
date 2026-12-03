// みぢかなことば図鑑 第28話：「おはよう・こんにちは・こんばんは」って、ほんとは長い文だったの？

function sunIcon(x, y, r = 34, col = C.gold) {
  let rays = '';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    rays += `<line x1="${(Math.cos(a) * (r + 8)).toFixed(1)}" y1="${(Math.sin(a) * (r + 8)).toFixed(1)}" x2="${(Math.cos(a) * (r + 18)).toFixed(1)}" y2="${(Math.sin(a) * (r + 18)).toFixed(1)}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
  }
  return `<g transform="translate(${x} ${y})">${rays}<circle cx="0" cy="0" r="${r}" fill="${col}" stroke="#b87616" stroke-width="3.5"/></g>`;
}

function moonStarsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 10 -34 A 34 34 0 1 0 34 12 A 26 26 0 1 1 10 -34 Z" fill="${C.gold}" stroke="#b87616" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="-26" cy="-22" r="4" fill="#fffaf0"/><circle cx="28" cy="-16" r="5" fill="${C.goldSoft}"/><circle cx="16" cy="28" r="3.5" fill="#fffaf0"/>
  </g>`;
}

function iconSnackQ(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-18" cy="4" r="24" fill="${C.gold}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-24" cy="-2" r="3" fill="#6b4423"/><circle cx="-12" cy="8" r="3" fill="#6b4423"/>
    <circle cx="22" cy="-6" r="20" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="4"/>
    ${text(22, -4, '？', { size: 24, w: 900, fill: C.redUi })}
  </g>`;
}

function iconPlayBall(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="36" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4.5"/>
    <path d="M -28 -22 Q 0 0 -28 22 M 28 -22 Q 0 0 28 22" fill="none" stroke="${C.redUi}" stroke-width="4"/>
  </g>`;
}

function iconSkyGreeting(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-22" cy="-14" r="22" fill="${C.gold}" stroke="#b87616" stroke-width="3.5"/>
    <ellipse cx="16" cy="14" rx="34" ry="16" fill="#fffaf0" stroke="${C.blueUi}" stroke-width="3.5"/>
    <circle cx="6" cy="4" r="14" fill="#fffaf0"/>
    <circle cx="24" cy="6" r="12" fill="#fffaf0"/>
  </g>`;
}

function stageStudioIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-86" y="-38" width="172" height="76" rx="14" fill="${C.night}" stroke="${C.gold}" stroke-width="4"/>
    <circle cx="-46" cy="-12" r="11" fill="${C.gold}" opacity="0.85"/>
    <circle cx="46" cy="-12" r="11" fill="${C.gold}" opacity="0.85"/>
    ${text(0, 16, 'よるでも おはよう！', { size: 15, w: 900, fill: '#fffaf0' })}
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qCard = card(1280, 330, { stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.ochre, color: '#fff', size: 30, pad: 28 }), { x: 0, y: -124 }) +
      text(-45, 0, 'おはよう・こんにちは・こんばんは', { size: 54, w: 900, fill: C.accent }) +
      text(-45, 96, '「こんにちは」って、とちゅうで とまって いるみたい？', { size: 34, w: 700, fill: C.redUi });
    out += pop(qCard, t, 0.3, 960, 390);
    out += pop(sunIcon(0, 0, 32, C.gold), t, cue(1), 1500, 420);
    out += pop(g(bubble(130, 96, '？', { size: 58, fill: C.goldSoft, color: C.ochre })), t, cue(1) + 0.4, 1620, 275);
    out += kidShow('S', t, 285, 835, { s: 0.56, start: cue(1) + 0.1, n: 0, bubble: false });
    out += talkBubble('S', 665, 705, 360, 705, 36);
    return out;
  },
});

// ---------- 2. 3たくクイズ（正解＝3番） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「こんにちは」の うしろに つづいていたのは？', { fill: C.accent, size: 36, pad: 38 }), t, 0.2, 960, 145);
    const items = [
      { n: 1, title: 'おやつ なにかな？', sub: 'きょうの おかし の はなし', icon: iconSnackQ(0, -56, 1.05), start: cue(1) },
      { n: 2, title: 'はやく あそぼうね！', sub: 'おそとで あそぶ さそい', icon: iconPlayBall(0, -56, 1.05), start: cue(2) },
      { n: 3, title: 'おげんきですか？', sub: 'いい おてんきですね！', icon: iconSkyGreeting(0, -56, 1.15), start: cue(3) },
    ];
    items.forEach((it, i) => {
      const x = 390 + i * 570;
      const hi = t >= it.start && t < it.start + 3.2;
      const box = card(510, 355, { stroke: hi ? C.redUi : C.line, sw: hi ? 7 : 3 }) +
        `<circle cx="-195" cy="-120" r="34" fill="${hi ? C.redUi : C.accent}"/>` +
        text(-195, -118, String(it.n), { size: 38, w: 900, fill: '#fff' }) +
        it.icon +
        text(0, 62, it.title, { size: 34, w: 900, fill: C.ink }) +
        text(0, 118, it.sub, { size: 26, w: 700, fill: C.muted });
      out += pop(box, t, it.start, x, 445);
    });
    const thinkStart = SL()[3].end + 0.25;
    const thinkP = prog(t, thinkStart, 3.2);
    if (thinkP > 0 && thinkP < 1) {
      out += `<rect x="460" y="685" width="1000" height="22" rx="11" fill="${C.line}"/>` +
        `<rect x="460" y="685" width="${1000 * (1 - thinkP)}" height="22" rx="11" fill="${C.gold}"/>` +
        text(960, 740, 'どれかな？ いっしょに かんがえてみよう！', { size: 30, w: 700, fill: C.ochre });
    }
    return out;
  },
});

// ---------- 3. 朝・昼・夜の空と3つの元の長い文 ----------
SCENES.push({
  id: 'sun_arc',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('あさ・ひる・よる の ながい あいさつ！', { fill: C.blueUi, size: 36, pad: 36 }), t, 0.2, 960, 140);

    const cols = [
      {
        x: 390, st: cue(1), bg: C.goldSoft, stroke: C.gold, col: C.ochre,
        tag: 'あさ（朝）', icon: sunIcon(0, -108, 28, C.gold),
        full1: 'おはやくから', full2: 'ありがとう', short: 'おはよう！',
      },
      {
        x: 960, st: cue(2), bg: C.blueSoft, stroke: C.blueUi, col: C.blueUi,
        tag: 'ひる（昼）', icon: sunIcon(0, -108, 32, C.redUi),
        full1: '今日（こんにち）は', full2: 'ごきげんいかが？', short: 'こんにちは！',
      },
      {
        x: 1530, st: cue(3), bg: C.night2, stroke: C.gold, col: C.gold, dark: true,
        tag: 'よる（夜）', icon: moonStarsIcon(0, -108, 1.0),
        full1: '今晩（こんばん）は', full2: 'いい よるですね', short: 'こんばんは！',
      },
    ];

    cols.forEach(c => {
      const inkC = c.dark ? '#fffaf0' : C.ink;
      const box = card(510, 470, { fill: c.bg, stroke: c.stroke, sw: 5 }) +
        g(badge(c.tag, { fill: c.dark ? '#fffaf0' : c.col, color: c.dark ? C.ink : '#fff', size: 26, pad: 24 }), { x: 0, y: -182 }) +
        c.icon +
        text(0, -18, c.full1, { size: 32, w: 900, fill: inkC }) +
        text(0, 28, c.full2, { size: 28, w: 700, fill: c.dark ? '#dceef7' : C.muted }) +
        arrow(0, 58, 0, 114, { color: c.col, width: 8, head: 20, progress: prog(t, c.st + 0.5, 0.5) }) +
        `<rect x="-175" y="130" width="350" height="72" rx="36" fill="${c.dark ? '#fffaf0' : C.accent}"/>` +
        text(0, 167, c.short, { size: 38, w: 900, fill: c.dark ? C.ink : '#fff' });
      out += pop(box, t, c.st, c.x, 458);
    });
    return out;
  },
});

// ---------- 4. なぜ「わ」ではなく「は」と書くの？ ----------
SCENES.push({
  id: 'shorten',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('なぜ「わ」じゃなくて「は」って かくの？', { fill: C.redUi, size: 36, pad: 36 }), t, 0.2, 960, 140);

    const pFade = prog(t, cue(0) + 1.2, 1.2);
    const pHa = prog(t, cue(1), 0.6);

    let panel = card(1560, 465, { stroke: C.redSoft, sw: 6 });
    // 上段：長い文がギュッと縮む
    panel += `<rect x="-680" y="-165" width="470" height="120" rx="26" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="5"/>` +
      text(-445, -103, 'こんにち は', { size: 54, w: 900, fill: C.accent });
    panel += `<rect x="-185" y="-165" width="865" height="120" rx="26" fill="${C.paperSoft}" stroke="${C.line}" stroke-width="3" stroke-dasharray="10 8" opacity="${1 - pFade * 0.65}"/>` +
      text(248, -103, 'いい おてんきですね！（しょうりゃく）', { size: 38, w: 700, fill: C.muted, extra: `opacity="${(1 - pFade * 0.65).toFixed(2)}"` });

    // 下段：「は」が「きょう は」の「は」であることを強調！
    if (pHa > 0) {
      panel += g(
        arrow(-445, -35, -445, 22, { color: C.redUi, width: 10, head: 24, progress: pHa }) +
        `<rect x="-660" y="38" width="1320" height="150" rx="28" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="5"/>` +
        text(-305, 114, 'きょう「は」 ＝ こんにち「は」', { size: 38, w: 900, fill: C.ink }) +
        `<circle cx="215" cy="114" r="50" fill="${C.redUi}"/>` +
        text(215, 116, 'は', { size: 56, w: 900, fill: '#fff' }) +
        text(450, 96, '「わ」じゃなくて', { size: 30, w: 700, fill: C.muted }) +
        text(450, 138, '「は」が せいかい！', { size: 34, w: 900, fill: C.redUi }),
        { o: pHa }
      );
    }

    out += pop(panel, t, 0.35, 960, 445);
    out += kidShow('B', t, 1715, 855, { s: 0.50, start: cue(1) + 0.6, n: 0, bubble: false });
    out += talkBubble('B', 1300, 745, 1655, 735, 36);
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
      g(badge('よるでも「おはようございます」？', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -155 }) +
      stageStudioIcon(0, -34, 1.38) +
      text(0, 92, 'テレビきょく・げきじょう の ふしぎ！', { size: 32, w: 900, fill: C.ochre }) +
      text(0, 152, '「はやくから じゅんび おつかれさま」が もとの いみ', { size: 24, w: 700, fill: C.muted });
    out += pop(leftCard, t, 0.4, 540, 455);

    const rightCard = card(730, 445, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('あいさつ の たいせつな きもち', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      sunIcon(-220, -34, 24, C.gold) + moonStarsIcon(220, -34, 0.85) +
      text(0, -30, 'あさ・ひる・よる', { size: 32, w: 900, fill: C.accent }) +
      text(0, 88, 'あいてを おもいやる あたたかい ことば', { size: 32, w: 900, fill: C.ink }) +
      text(0, 148, 'げんきに いいあうと みんな うれしいね！', { size: 25, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(3) - 0.5, 1370, 455);

    out += kidShow('K', t, 1730, 845, { s: 0.60, start: cue(1) + 0.6, n: 0, bubble: false });
    out += talkBubble('K', 1300, 735, 1660, 725, 36);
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
      let a = pop(card(1380, 190) +
        `<circle cx="-590" cy="0" r="52" fill="${C.accent}"/>` +
        text(-590, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        iconSkyGreeting(-450, 0, 1.0) +
        text(-348, 2, 'きょうは おげんきですか？ いい おてんきですね', { size: 42, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 370, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['ながい ぶんが ぎゅっと！', C.blueUi], ['さいごは「は」と かく', C.redUi], ['おもいやりの ことば', C.accent]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'あさ・ひる・よる、そらを みあげて げんきに あいさつ しよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      b += pop(card(650, 355, { stroke: C.blueSoft, sw: 6 }) +
        sunIcon(-60, -54, 24, C.gold) + moonStarsIcon(60, -54, 0.85) +
        text(0, 56, '① そらを みて げんきに あいさつ', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, 'おはよう・こんにちは・こんばんは！', { size: 26, w: 700, fill: C.muted }),
        t, cue(1) + 1.0, 580, 475);
      b += pop(card(650, 355, { stroke: C.redSoft, sw: 6 }) +
        `<circle cx="0" cy="-54" r="44" fill="${C.redUi}"/>` +
        text(0, -52, 'は', { size: 50, w: 900, fill: '#fff' }) +
        text(0, 56, '② 「は」の わけを クイズに だそう', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, 'おうちの ひとも「へえ！」って なるよ', { size: 26, w: 700, fill: C.muted }),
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
    out += g(badge('あいさつのひみつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
