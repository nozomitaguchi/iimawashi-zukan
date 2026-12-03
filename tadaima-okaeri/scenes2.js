// みぢかなことば図鑑 第30話：「ただいま」「おかえり」って、もともとなにが「いま」なの？

function homeIcon(x, y, s = 1, roofCol = C.redUi) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-46 -52,-4 52,-4" fill="${roofCol}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-38" y="-4" width="76" height="50" rx="6" fill="#fffaf0" stroke="#4a3529" stroke-width="4"/>
    <rect x="-12" y="14" width="24" height="32" rx="4" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="6" cy="30" r="2.5" fill="#4a3529"/>
    <rect x="-30" y="6" width="14" height="14" rx="3" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="2.5"/>
    <rect x="16" y="6" width="14" height="14" rx="3" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function hungryBowlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -32 -4 Q -32 32 0 32 Q 32 32 32 -4 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
    <line x1="-36" y1="-4" x2="36" y2="-4" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <path d="M -14 -14 Q -10 -26 -14 -34 M 0 -16 Q 4 -28 0 -36 M 14 -14 Q 18 -26 14 -34" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function clockThreeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="34" fill="#fffaf0" stroke="${C.blueUi}" stroke-width="4.5"/>
    <line x1="0" y1="0" x2="0" y2="-22" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="18" y2="0" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="4" fill="${C.ink}"/>
  </g>`;
}

function globeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="36" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <ellipse cx="0" cy="0" rx="16" ry="36" fill="none" stroke="${C.blueUi}" stroke-width="3"/>
    <line x1="-36" y1="0" x2="36" y2="0" stroke="${C.blueUi}" stroke-width="3"/>
    <path d="M -28 -18 Q 0 -10 28 -18 M -28 18 Q 0 10 28 18" fill="none" stroke="${C.blueUi}" stroke-width="2.5"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qCard = card(1280, 345, { stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 30, pad: 28 }), { x: 0, y: -130 }) +
      text(-70, -4, 'ただいま！ ・ おかえり！', { size: 70, w: 900, fill: C.accent }) +
      text(-70, 92, '「ただいま」って、なにが「いま」なんだろう？', { size: 35, w: 700, fill: C.redUi });
    out += pop(qCard, t, 0.3, 960, 390);
    out += pop(homeIcon(0, 0, 1.15, C.redUi), t, cue(1), 1470, 405);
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
    out += pop(badge('3たくクイズ：「ただいま」の うしろに かくれている ことばは？', { fill: C.accent, size: 36, pad: 38 }), t, 0.2, 960, 145);
    const items = [
      { n: 1, title: 'おなか ぺこぺこ！', sub: 'はやく ごはん たべたいな', icon: hungryBowlIcon(0, -56, 1.1), start: cue(1) },
      { n: 2, title: 'ぶじに かえりました！', sub: 'げんきに おうちに ついたよ', icon: homeIcon(0, -56, 0.92, C.accent), start: cue(2) },
      { n: 3, title: '3じ ぴったりです！', sub: 'いまの じこく の おしらせ', icon: clockThreeIcon(0, -56, 1.1), start: cue(3) },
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

// ---------- 3. 玄関で変身！「ただいま」「おかえり」の元の長い文 ----------
SCENES.push({
  id: 'home_door',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('もとの ながい あいさつ が ギュッと みじかく！', { fill: C.blueUi, size: 36, pad: 36 }), t, 0.2, 960, 140);

    const pFade1 = prog(t, cue(1) + 1.0, 1.0);
    const pFade2 = prog(t, cue(2) + 1.0, 1.0);

    // 上段：ただいま
    let topRow = card(1560, 200, { fill: C.goldSoft, stroke: C.gold, sw: 5 }) +
      homeIcon(-670, 0, 0.95, C.redUi) +
      `<rect x="-565" y="-54" width="320" height="108" rx="22" fill="${C.redUi}"/>` +
      text(-405, -14, 'ただいま', { size: 44, w: 900, fill: '#fff' }) +
      text(-405, 30, '（ちょうど いま）', { size: 22, w: 700, fill: '#fffaf0' }) +
      `<rect x="-220" y="-54" width="600" height="108" rx="22" fill="#fffaf0" stroke="${C.line}" stroke-width="3" stroke-dasharray="10 8" opacity="${(1 - pFade1 * 0.6).toFixed(2)}"/>` +
      text(80, 0, 'ぶじに かえりました！（しょうりゃく）', { size: 31, w: 700, fill: C.muted, extra: `opacity="${(1 - pFade1 * 0.6).toFixed(2)}"` }) +
      arrow(405, 0, 480, 0, { color: C.redUi, width: 9, head: 22, progress: prog(t, cue(1) + 0.6, 0.5) }) +
      `<rect x="500" y="-48" width="245" height="96" rx="48" fill="${C.accent}"/>` +
      text(622, 2, 'ただいま！', { size: 36, w: 900, fill: '#fff' });
    out += pop(topRow, t, 0.35, 960, 335);

    // 下段：おかえり
    let botRow = card(1560, 200, { fill: C.accentSoft, stroke: C.accent, sw: 5 }) +
      homeIcon(-670, 0, 0.95, C.accent) +
      `<rect x="-565" y="-54" width="320" height="108" rx="22" fill="${C.accent}"/>` +
      text(-405, -14, 'おかえり', { size: 44, w: 900, fill: '#fff' }) +
      text(-405, 30, '（かえってきて）', { size: 22, w: 700, fill: '#e8f5ef' }) +
      `<rect x="-220" y="-54" width="600" height="108" rx="22" fill="#fffaf0" stroke="${C.line}" stroke-width="3" stroke-dasharray="10 8" opacity="${(1 - pFade2 * 0.6).toFixed(2)}"/>` +
      text(80, 0, 'よかったね・なさいませ（しょうりゃく）', { size: 30, w: 700, fill: C.muted, extra: `opacity="${(1 - pFade2 * 0.6).toFixed(2)}"` }) +
      arrow(405, 0, 480, 0, { color: C.accent, width: 9, head: 22, progress: prog(t, cue(2) + 0.6, 0.5) }) +
      `<rect x="500" y="-48" width="245" height="96" rx="48" fill="${C.redUi}"/>` +
      text(622, 2, 'おかえり！', { size: 36, w: 900, fill: '#fff' });
    out += pop(botRow, t, cue(2), 960, 575);

    out += kidShow('K', t, 1735, 845, { s: 0.58, start: cue(2) + 0.8, n: 0, bubble: false });
    out += talkBubble('K', 1295, 745, 1665, 735, 34);
    return out;
  },
});

// ---------- 4. 「いってきます」→「ただいま」おうちへ帰る約束ループ ----------
SCENES.push({
  id: 'round_trip',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('おうちの 4つの あいさつ は ぜんぶ つながっている！', { fill: C.accent, size: 36, pad: 36 }), t, 0.2, 960, 140);

    // 中央におうち
    out += pop(
      `<circle cx="0" cy="0" r="105" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="6"/>` +
      homeIcon(0, -4, 1.35, C.redUi),
      t, 0.3, 960, 460
    );

    // 左カード：あさ（おでかけ）
    const morningCard = card(560, 355, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
      g(badge('あさ：おでかけ の やくそく', { fill: C.blueUi, size: 26, pad: 24 }), { x: 0, y: -125 }) +
      text(0, -42, 'いってきます！', { size: 42, w: 900, fill: C.blueUi }) +
      text(0, 8, '「いって、また かえってきます」', { size: 26, w: 700, fill: C.ink }) +
      `<line x1="-210" y1="42" x2="210" y2="42" stroke="${C.line}" stroke-width="3"/>` +
      text(0, 88, 'いってらっしゃい！', { size: 38, w: 900, fill: C.accent }) +
      text(0, 134, '「げんきに いって かえってきてね」', { size: 25, w: 700, fill: C.ink });
    out += pop(morningCard, t, 0.4, 420, 460);

    // 右カード：ゆうがた（おかえり）
    const eveningCard = card(560, 355, { fill: C.goldSoft, stroke: C.gold, sw: 5 }) +
      g(badge('ゆうがた：ぶじに かえった！', { fill: C.redUi, size: 26, pad: 24 }), { x: 0, y: -125 }) +
      text(0, -42, 'ただいま！', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 8, '「ちょうど いま かえりました」', { size: 26, w: 700, fill: C.ink }) +
      `<line x1="-210" y1="42" x2="210" y2="42" stroke="${C.line}" stroke-width="3"/>` +
      text(0, 88, 'おかえり！', { size: 38, w: 900, fill: C.ochre }) +
      text(0, 134, '「かえってきて よかったね！」', { size: 25, w: 700, fill: C.ink });
    out += pop(eveningCard, t, cue(1), 1500, 460);

    // 上下のカーブ矢印（おうちを中心に一周！）
    const pTop = prog(t, cue(0) + 0.6, 0.8);
    const pBot = prog(t, cue(1) + 0.5, 0.8);
    out += arrow(735, 360, 1185, 360, { color: C.blueUi, width: 8, head: 20, progress: pTop });
    out += arrow(1185, 565, 735, 565, { color: C.redUi, width: 8, head: 20, progress: pBot });

    out += kidShow('B', t, 1715, 855, { s: 0.50, start: cue(1) + 0.8, n: 0, bubble: false });
    out += talkBubble('B', 1275, 745, 1655, 735, 34);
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
      g(badge('えいご の「ただいま」は？', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      globeIcon(-175, -34, 1.1) +
      text(65, -48, 'I\'m home!', { size: 46, w: 900, fill: C.blueUi }) +
      text(65, 2, '（おうちに ついたよ！）', { size: 26, w: 700, fill: C.muted }) +
      text(0, 96, 'かえったら Welcome home!', { size: 32, w: 900, fill: C.ink }) +
      text(0, 152, 'どこの くにでも「おうち」は あんしんの ばしょ', { size: 24, w: 700, fill: C.muted });
    out += pop(leftCard, t, 0.4, 540, 455);

    const rightCard = card(730, 445, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('にほんご ならでは の やさしさ', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      homeIcon(0, -40, 1.15, C.accent) +
      text(0, 88, '「いって、かえってくる」やくそく！', { size: 32, w: 900, fill: C.accent }) +
      text(0, 148, 'まいあさ かぞくで かける あたたかい ぶんか だよ', { size: 24, w: 700, fill: C.muted });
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
        text(-570, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        homeIcon(-430, 0, 0.85, C.accent) +
        text(-325, 2, 'ただいま ぶじに かえりました！', { size: 46, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 390, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['ちょうど いま かえった！', C.redUi], ['おかえり＝よかったね', C.accent], ['かえる やくそく', C.blueUi]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'おうちの げんかんで、げんきに あいさつ してみよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      b += pop(card(650, 355, { stroke: C.redSoft, sw: 6 }) +
        homeIcon(0, -56, 1.0, C.redUi) +
        text(0, 56, '① げんきに「ただいま！」', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, 'ぶじに かえったよ の しるし！', { size: 26, w: 700, fill: C.muted }),
        t, cue(1) + 1.0, 580, 475);
      b += pop(card(650, 355, { stroke: C.accentSoft, sw: 6 }) +
        homeIcon(0, -56, 1.0, C.accent) +
        text(0, 56, '② えがおで「おかえり！」', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, 'かぞくが ほっと うれしく なるよ', { size: 26, w: 700, fill: C.muted }),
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
    out += g(badge(EPISODE_NO + ' ｜ ただいま・おかえり', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
