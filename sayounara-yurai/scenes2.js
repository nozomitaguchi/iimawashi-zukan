// みぢかなことば図鑑 第37話：「さようなら」って、ほんとは「それならば」だったの？

function waveHandIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="4" r="34" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4"/>
    <path d="M -14 14 L -14 -8 Q -14 -14 -9 -14 Q -4 -14 -4 -8 L -4 -16 Q -4 -22 1 -22 Q 6 -22 6 -16 L 6 -12 Q 6 -18 11 -18 Q 16 -18 16 -12 L 16 8 Q 16 22 0 22 Q -14 22 -14 14 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -30 -18 Q -38 -6 -32 6 M 30 -18 Q 38 -6 32 6" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function fishRowIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-14" cy="-12" rx="18" ry="10" fill="${C.blueUi}"/><polygon points="4,-12 16,-20 16,-4" fill="${C.blueUi}"/>
    <ellipse cx="8" cy="14" rx="18" ry="10" fill="${C.accent}"/><polygon points="26,14 38,6 38,22" fill="${C.accent}"/>
    <circle cx="-22" cy="-14" r="2.5" fill="#fff"/><circle cx="0" cy="12" r="2.5" fill="#fff"/>
  </g>`;
}

function parkTreeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-8" y="8" width="16" height="24" rx="4" fill="#8b5a2b"/>
    <circle cx="0" cy="-10" r="26" fill="${C.accent}" stroke="#2f5d47" stroke-width="3.5"/>
    <circle cx="-18" cy="0" r="16" fill="${C.accent}" stroke="#2f5d47" stroke-width="3"/>
    <circle cx="18" cy="0" r="16" fill="${C.accent}" stroke="#2f5d47" stroke-width="3"/>
  </g>`;
}

function sunsetIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-46" y="-28" width="92" height="56" rx="14" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3.5"/>
    <path d="M -24 14 A 24 24 0 0 1 24 14 Z" fill="${C.redUi}"/>
    <line x1="-38" y1="14" x2="38" y2="14" stroke="${C.ochre}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qCard = card(1280, 345, { stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 30, pad: 28 }), { x: 0, y: -130 }) +
      text(-75, -4, 'さ よ う な ら', { size: 78, w: 900, fill: C.accent }) +
      text(-75, 92, '「なら……」って とちゅうで とまっている みたい？', { size: 34, w: 700, fill: C.redUi });
    out += pop(qCard, t, 0.3, 960, 390);
    out += pop(waveHandIcon(0, 0, 1.25), t, cue(1), 1460, 395);
    out += pop(g(bubble(130, 96, '？', { size: 58, fill: C.goldSoft, color: C.ochre })), t, cue(1) + 0.4, 1615, 275);
    out += kidShow('K', t, 1715, 845, { s: 0.60, start: cue(1) + 0.2, n: 0, bubble: false });
    out += talkBubble('K', 1245, 725, 1645, 720, 34);
    return out;
  },
});

// ---------- 2. 3たくクイズ（正解＝3番） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「さようなら」は もともと どんな ことば？', { fill: C.accent, size: 36, pad: 38 }), t, 0.2, 960, 145);
    const items = [
      { n: 1, title: 'さかなが ならぶ！', sub: 'うみで ならんで およぐ？', icon: fishRowIcon(0, -56, 1.15), start: cue(1) },
      { n: 2, title: 'さるが なら へ！', sub: 'ならの こうえんへ いく？', icon: parkTreeIcon(0, -56, 1.05), start: cue(2) },
      { n: 3, title: '「それならば…」', sub: 'また おあい しましょう！', icon: waveHandIcon(0, -56, 1.05), start: cue(3) },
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

// ---------- 3. 「左様ならば、またお会いしましょう」→「さようなら」 ----------
SCENES.push({
  id: 'shorten',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('むかしの ながい あいさつ が ギュッと みじかく！', { fill: C.redUi, size: 36, pad: 36 }), t, 0.2, 960, 140);

    const pFade = prog(t, cue(2), 1.0);
    const pShort = prog(t, cue(2) + 0.4, 0.6);

    let panel = card(1560, 465, { stroke: C.gold, sw: 5 });
    // 上段：元の長い文
    panel += `<rect x="-685" y="-165" width="470" height="122" rx="26" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="5"/>` +
      text(-450, -118, 'さようならば', { size: 48, w: 900, fill: C.accent }) +
      text(-450, -70, '（それならば・そういうわけなら）', { size: 22, w: 700, fill: C.muted });
    panel += `<rect x="-190" y="-165" width="875" height="122" rx="26" fill="${C.paperSoft}" stroke="${C.line}" stroke-width="3" stroke-dasharray="10 8" opacity="${(1 - pFade * 0.6).toFixed(2)}"/>` +
      text(248, -104, 'また おあい しましょう！おげんきで（しょうりゃく）', { size: 32, w: 700, fill: C.muted, extra: `opacity="${(1 - pFade * 0.6).toFixed(2)}"` });

    // 下段：ギュッと変身！
    if (pShort > 0) {
      panel += g(
        arrow(-450, -35, -450, 22, { color: C.redUi, width: 10, head: 24, progress: pShort }) +
        `<rect x="-660" y="38" width="1320" height="148" rx="28" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="5"/>` +
        sunsetIcon(-520, 112, 0.95) +
        text(-165, 114, 'さようなら！', { size: 60, w: 900, fill: C.redUi }) +
        text(310, 94, 'うしろに「また あおうね」の', { size: 30, w: 900, fill: C.ink }) +
        text(310, 136, 'あたたかい きもちが かくれてる！', { size: 28, w: 700, fill: C.ochre }),
        { o: pShort }
      );
    }

    out += pop(panel, t, 0.35, 960, 445);
    out += kidShow('S', t, 220, 895, { s: 0.48, start: cue(2) + 0.8, n: 0, bubble: false });
    out += talkBubble('S', 640, 745, 290, 745, 34);
    return out;
  },
});

// ---------- 4. 関西の「さいなら！」＆省略あいさつの仲間たち ----------
SCENES.push({
  id: 'friends',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('にほん の「みじかく なった あいさつ」の なかまたち！', { fill: C.accent, size: 36, pad: 36 }), t, 0.2, 960, 140);

    const cols = [
      { x: 390, st: 0.35, bg: C.goldSoft, stroke: C.gold, tag: 'かんさい では…', col: C.ochre, big: 'さいなら！', sub1: 'さようなら が さらに', sub2: 'ギュッと みじかく！' },
      { x: 960, st: cue(1), bg: C.blueSoft, stroke: C.blueUi, tag: 'ひる の あいさつ', col: C.blueUi, big: 'こんにちは', sub1: 'きょうは ごきげん いかが', sub2: 'の まえはん だけ！' },
      { x: 1530, st: cue(1) + 0.7, bg: C.accentSoft, stroke: C.accent, tag: 'おうち の あいさつ', col: C.accent, big: 'ただいま', sub1: 'ちょうどいま かえりました', sub2: 'の まえはん だけ！' },
    ];
    cols.forEach(c => {
      const box = card(510, 420, { fill: c.bg, stroke: c.stroke, sw: 5 }) +
        g(badge(c.tag, { fill: c.col, size: 26, pad: 22 }), { x: 0, y: -158 }) +
        text(0, -32, c.big, { size: 58, w: 900, fill: c.col }) +
        text(0, 66, c.sub1, { size: 28, w: 900, fill: C.ink }) +
        text(0, 118, c.sub2, { size: 26, w: 700, fill: C.muted });
      out += pop(box, t, c.st, c.x, 450);
    });

    out += kidShow('B', t, 1715, 855, { s: 0.50, start: cue(1) + 1.0, n: 0, bubble: false });
    out += talkBubble('B', 1300, 745, 1655, 735, 34);
    return out;
  },
});

// ---------- 5. はかせのまめちしき ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 34, pad: 34 }), t, 0.2, 960, 145);

    const leftCard = card(730, 445, { stroke: C.blueSoft, sw: 6 }) +
      g(badge('えいご の「Good-bye」も！？', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      text(0, -68, 'God be with ye', { size: 42, w: 900, fill: C.blueUi }) +
      text(0, -18, '（かみさまが いつも そばに いますように）', { size: 24, w: 700, fill: C.muted }) +
      arrow(0, 16, 0, 62, { color: C.redUi, width: 8, head: 18, progress: prog(t, cue(1), 0.5) }) +
      `<rect x="-175" y="76" width="350" height="72" rx="36" fill="${C.blueUi}"/>` +
      text(0, 114, 'Good-bye！', { size: 40, w: 900, fill: '#fff' });
    out += pop(leftCard, t, 0.4, 540, 455);

    const rightCard = card(730, 445, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('せかい きょうつう の きもち', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      waveHandIcon(0, -40, 1.35) +
      text(0, 88, '「また げんきで あおうね！」', { size: 34, w: 900, fill: C.accent }) +
      text(0, 148, 'にほん も せかい も あいての しあわせを ねがうよ', { size: 24, w: 700, fill: C.muted });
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
        waveHandIcon(-430, 0, 0.9) +
        text(-325, 2, '「それならば、また おあい しましょう」の まえはん！', { size: 38, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 380, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['左様ならば＝それなら', C.ochre], ['かんさい＝さいなら', C.redUi], ['Good-byeも ながい文！', C.blueUi]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'わかれる とき、えがおで てを ふってみよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      b += pop(card(650, 355, { stroke: C.goldSoft, sw: 6 }) +
        waveHandIcon(0, -56, 1.1) +
        text(0, 56, '① えがおで「さようなら！」', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, '「またね！」も いっしょに いおう', { size: 26, w: 700, fill: C.muted }),
        t, cue(1) + 1.0, 580, 475);
      b += pop(card(650, 355, { stroke: C.blueSoft, sw: 6 }) +
        text(0, -56, 'Good-bye!', { size: 46, w: 900, fill: C.blueUi }) +
        text(0, 56, '② ひみつを おしえて あげよう', { size: 34, w: 900, fill: C.ink }) +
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
    out += g(badge(EPISODE_NO + ' ｜ さようならのひみつ', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
