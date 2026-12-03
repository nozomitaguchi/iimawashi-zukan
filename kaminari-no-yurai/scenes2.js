// みぢかなことば図鑑 第36話：「かみなり」って、ほんとに「かみの なり（音）」なの？

function thunderCloudIcon(x, y, s = 1, bolt = true) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${bolt ? `<polygon points="4,8 -14,42 2,42 -10,68 20,28 4,28 16,8" fill="${C.gold}" stroke="#b87616" stroke-width="3" stroke-linejoin="round"/>` : ''}
    <ellipse cx="0" cy="4" rx="48" ry="24" fill="#6f8096" stroke="#364659" stroke-width="3.5"/>
    <circle cx="-22" cy="-10" r="22" fill="#7f91a8" stroke="#364659" stroke-width="3.5"/>
    <circle cx="8" cy="-16" r="26" fill="#899bb3" stroke="#364659" stroke-width="3.5"/>
    <circle cx="30" cy="-4" r="18" fill="#7f91a8" stroke="#364659" stroke-width="3.5"/>
    <rect x="-34" y="-6" width="68" height="22" fill="#7f91a8"/>
  </g>`;
}

function taikoDrumIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="38" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="0" cy="0" r="28" fill="#fffaf0" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="-10" r="6" fill="#2e2a27"/>
    <circle cx="-9" cy="6" r="6" fill="#2e2a27"/>
    <circle cx="9" cy="6" r="6" fill="#2e2a27"/>
    <line x1="-46" y1="-34" x2="-16" y2="-8" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
    <line x1="46" y1="-34" x2="16" y2="-8" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
  </g>`;
}

function staticHairIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="10" r="24" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -22 -4 L -34 -24 M -10 -12 L -14 -34 M 0 -14 L 0 -36 M 10 -12 L 14 -34 M 22 -4 L 34 -24" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-8" cy="8" r="3" fill="#4a3529"/><circle cx="8" cy="8" r="3" fill="#4a3529"/>
    <circle cx="0" cy="18" r="4" fill="${C.redUi}"/>
  </g>`;
}

function origamiPaperIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-32,-26 0,-26 -6,0 4,26 -32,26" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="8,-26 36,-26 36,26 12,26 2,0" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="3.5" stroke-linejoin="round"/>
  </g>`;
}

function riceStalkIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -12 36 Q -10 -10 18 -26" fill="none" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="4" cy="-16" rx="6" ry="10" fill="${C.gold}" stroke="#9a6312" stroke-width="2" transform="rotate(-25 4 -16)"/>
    <ellipse cx="14" cy="-10" rx="6" ry="10" fill="${C.gold}" stroke="#9a6312" stroke-width="2" transform="rotate(20 14 -10)"/>
    <ellipse cx="22" cy="-24" rx="6" ry="10" fill="${C.gold}" stroke="#9a6312" stroke-width="2" transform="rotate(35 22 -24)"/>
    <ellipse cx="-2" cy="-2" rx="6" ry="10" fill="${C.gold}" stroke="#9a6312" stroke-width="2" transform="rotate(-35 -2 -2)"/>
  </g>`;
}

function safeHouseIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-42 -48,-4 48,-4" fill="${C.accent}" stroke="#2f5d47" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-34" y="-4" width="68" height="44" rx="6" fill="#fffaf0" stroke="#2f5d47" stroke-width="4"/>
    <rect x="-10" y="14" width="20" height="26" rx="3" fill="${C.gold}" stroke="#2f5d47" stroke-width="3"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qCard = card(1280, 345, { stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 30, pad: 28 }), { x: 0, y: -130 }) +
      text(-75, -4, 'か み な り', { size: 80, w: 900, fill: C.accent }) +
      text(-75, 92, 'ほんとうに「かみさま の おと」っていう いみ！？', { size: 34, w: 700, fill: C.redUi });
    out += pop(qCard, t, 0.3, 960, 390);
    out += pop(thunderCloudIcon(0, 0, 1.15, true), t, cue(1), 1455, 385);
    out += pop(g(bubble(130, 96, '？', { size: 58, fill: C.goldSoft, color: C.ochre })), t, cue(1) + 0.4, 1615, 275);
    out += kidShow('B', t, 1715, 855, { s: 0.52, start: cue(1) + 0.1, n: 0, bubble: false });
    out += talkBubble('B', 1300, 735, 1655, 725, 34);
    return out;
  },
});

// ---------- 2. 3たくクイズ（正解＝1番） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「かみなり」の「かみ」って なんのこと？', { fill: C.accent, size: 36, pad: 38 }), t, 0.2, 960, 145);
    const items = [
      { n: 1, title: 'おそらの かみさま！', sub: 'かみさまが おとを ならす', icon: taikoDrumIcon(0, -56, 0.95), start: cue(1) },
      { n: 2, title: 'かみのけ ビリビリ！', sub: 'かみのけ が さかだつ？', icon: staticHairIcon(0, -56, 1.05), start: cue(2) },
      { n: 3, title: 'おりがみを ビリッ！', sub: 'かみ（紙）が やぶれる おと？', icon: origamiPaperIcon(0, -56, 1.1), start: cue(3) },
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

// ---------- 3. 昔の人の想像「神（かみ）＋鳴り（なり）」 ----------
SCENES.push({
  id: 'sky_god',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('むかしの ひとの そうぞう：「神（かみ）＋鳴り（なり）」', { fill: C.ochre, size: 36, pad: 36 }), t, 0.2, 960, 140);

    // 左カード：お空のたいこ
    const leftCard = card(730, 460, { fill: C.night2, stroke: C.gold, sw: 5 }) +
      g(badge('むかしは でんきを しらなかった！', { fill: C.gold, color: C.ink, size: 26, pad: 22 }), { x: 0, y: -180 }) +
      thunderCloudIcon(-125, -45, 1.25, true) +
      taikoDrumIcon(135, -35, 1.35) +
      text(0, 96, '「おそらで かみさまが たいこを ならしてる！」', { size: 28, w: 900, fill: '#fffaf0' }) +
      text(0, 150, 'すごい おとと ひかり に びっくり！', { size: 25, w: 700, fill: '#dceef7' });
    out += pop(leftCard, t, 0.35, 535, 455);

    out += arrow(925, 455, 1015, 455, { color: C.redUi, width: 10, head: 24, progress: prog(t, cue(2), 0.5) });

    // 右カード：言葉の合体
    const rightCard = card(730, 460, { fill: C.goldSoft, stroke: C.gold, sw: 5 }) +
      g(badge('ことば の なりたち', { fill: C.redUi, size: 26, pad: 24 }), { x: 0, y: -180 }) +
      `<circle cx="-155" cy="-42" r="58" fill="${C.redUi}"/>` +
      text(-155, -38, '神', { size: 58, w: 900, fill: '#fff' }) +
      text(-155, 46, 'かみ（さま）', { size: 26, w: 900, fill: C.redUi }) +
      text(0, -40, '＋', { size: 54, w: 900, fill: C.ochre }) +
      `<circle cx="155" cy="-42" r="58" fill="${C.blueUi}"/>` +
      text(155, -38, '鳴', { size: 58, w: 900, fill: '#fff' }) +
      text(155, 46, 'なり（おと）', { size: 26, w: 900, fill: C.blueUi }) +
      `<rect x="-250" y="102" width="500" height="72" rx="36" fill="${C.accent}"/>` +
      text(0, 140, 'か み な り ！', { size: 42, w: 900, fill: '#fff' });
    out += pop(rightCard, t, cue(2), 1400, 455);

    out += kidShow('S', t, 220, 895, { s: 0.48, start: cue(2) + 0.8, n: 0, bubble: false });
    out += talkBubble('S', 630, 745, 290, 745, 34);
    return out;
  },
});

// ---------- 4. ほんとうの正体！雲の中の静電気図解 ----------
SCENES.push({
  id: 'science',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ほんとうの しょうたい：くもの なかの でんき！', { fill: C.blueUi, size: 36, pad: 36 }), t, 0.2, 960, 140);

    const pFlash = prog(t, cue(1) + 0.8, 0.6);
    let panel = card(1540, 465, { fill: C.night2, stroke: C.blueUi, sw: 6 });

    // 左半分：もくもく積乱雲の断面（＋と−の氷の粒）
    panel += `<rect x="-690" y="-175" width="760" height="350" rx="28" fill="#2c3e52" stroke="#6f8096" stroke-width="3"/>` +
      `<ellipse cx="-310" cy="-25" rx="270" ry="125" fill="#7f91a8" opacity="0.92"/>` +
      `<circle cx="-440" cy="-70" r="80" fill="#8fa2ba"/><circle cx="-290" cy="-95" r="95" fill="#99adc6"/><circle cx="-160" cy="-60" r="75" fill="#8fa2ba"/>`;
    // 上に＋、下に−の粒
    for (let i = 0; i < 4; i++) {
      const px = -460 + i * 95;
      panel += `<circle cx="${px}" cy="-82" r="22" fill="${C.redUi}"/>` + text(px, -80, '＋', { size: 28, w: 900, fill: '#fff' });
      panel += `<circle cx="${px + 20}" cy="24" r="22" fill="${C.blueUi}"/>` + text(px + 20, 26, '−', { size: 28, w: 900, fill: '#fff' });
    }
    if (pFlash > 0) {
      panel += g(`<polygon points="-310,44 -336,96 -310,96 -328,132 -272,78 -300,78 -282,44" fill="${C.gold}" stroke="#fffaf0" stroke-width="3"/>`, { o: pFlash });
    }
    panel += text(-310, 154, 'こおりの つぶが こすれて でんきが たまる！', { size: 24, w: 900, fill: C.goldSoft });

    // 右半分：3ステップ説明
    panel += `<rect x="120" y="-155" width="570" height="90" rx="20" fill="#fffaf0"/>` +
      text(405, -110, '① くもで こおりの つぶが こすれあう', { size: 28, w: 900, fill: C.ink }) +
      `<rect x="120" y="-42" width="570" height="90" rx="20" fill="${C.goldSoft}"/>` +
      text(405, 3, '② パチパチ でんきが たまって ピカッ！', { size: 28, w: 900, fill: C.ochre }) +
      `<rect x="120" y="72" width="570" height="90" rx="20" fill="${C.blueSoft}"/>` +
      text(405, 117, '③ くうきが ふるえて ゴロゴロ！', { size: 28, w: 900, fill: C.blueUi });

    out += pop(panel, t, 0.35, 960, 455);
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
      g(badge('かみなりの ひかり＝「いなずま」', { fill: C.gold, color: C.ink, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      thunderCloudIcon(-125, -44, 0.95, true) + riceStalkIcon(125, -34, 1.35) +
      text(0, 92, 'かんじで「稲妻（いねの つま）」！', { size: 34, w: 900, fill: C.ochre }) +
      text(0, 150, 'かみなりが 多いとしは おこめが よく そだつと いわれたよ', { size: 23, w: 700, fill: C.muted });
    out += pop(leftCard, t, 0.4, 540, 455);

    const rightCard = card(730, 445, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('かがく でも ほんとう だった！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      riceStalkIcon(-205, -34, 1.25) +
      text(68, -40, 'でんき → つちの えいよう', { size: 30, w: 900, fill: C.accent }) +
      text(68, 8, '（ちっそ が とけこむ！）', { size: 24, w: 700, fill: C.muted }) +
      text(0, 92, 'むかしの ひとの かんさつりょく は すごい！', { size: 31, w: 900, fill: C.ink }) +
      text(0, 150, 'しぜんの つながりを ことばに のこして いたんだね', { size: 24, w: 700, fill: C.muted });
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
        taikoDrumIcon(-430, 0, 0.85) +
        text(-325, 2, 'おそらの かみさまが おとを ならす「神鳴り」！', { size: 40, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 380, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['神＋鳴り＝かみなり', C.ochre], ['しょうたいは 静電気', C.blueUi], ['いなずま＝稲の妻', C.accent]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'ゴロゴロ きこえたら、あんぜんな たてものの なかへ！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      b += pop(card(650, 355, { stroke: C.accentSoft, sw: 6 }) +
        safeHouseIcon(0, -56, 1.05) +
        text(0, 56, '① すぐ おうちの なかへ はいる', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, 'きの した ではなく たてもの へ！', { size: 26, w: 700, fill: C.muted }),
        t, cue(1) + 1.0, 580, 475);
      b += pop(card(650, 355, { stroke: C.blueSoft, sw: 6 }) +
        thunderCloudIcon(0, -64, 0.85, true) +
        text(0, 56, '② ひみつを おはなし してみよう', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, '「かみの なり」＆「いなずま」クイズ！', { size: 26, w: 700, fill: C.muted }),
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
    out += g(badge(EPISODE_NO + ' ｜ かみなりのひみつ', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
