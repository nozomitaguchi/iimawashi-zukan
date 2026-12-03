// みぢかなことば図鑑 第35話：どうして「おべんとう」っていうの？

function bentoBoxIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-54" y="-36" width="108" height="72" rx="14" fill="#c8533b" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-46" y="-28" width="92" height="56" rx="8" fill="#fffaf0" stroke="#4a3529" stroke-width="2.5"/>
    <line x1="2" y1="-28" x2="2" y2="28" stroke="#4a3529" stroke-width="3"/>
    <!-- おにぎり2つ -->
    <polygon points="-24,-18 -40,8 -8,8" fill="#ffffff" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <rect x="-31" y="-2" width="14" height="10" rx="2" fill="#2e2a27"/>
    <circle cx="-22" cy="18" r="7" fill="${C.redUi}"/>
    <!-- たまごやき＆ブロッコリー＆ミニトマト -->
    <rect x="12" y="-20" width="26" height="16" rx="5" fill="${C.gold}" stroke="#9a6312" stroke-width="2.5"/>
    <circle cx="20" cy="12" r="9" fill="${C.accent}" stroke="#2f5d47" stroke-width="2.5"/>
    <circle cx="34" cy="14" r="7" fill="${C.redUi}" stroke="#8c2b1c" stroke-width="2.5"/>
  </g>`;
}

function potBangIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-30" y="-12" width="60" height="40" rx="10" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <line x1="-38" y1="-12" x2="38" y2="-12" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -22 -24 L -16 -34 M 0 -26 L 0 -38 M 22 -24 L 16 -34" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function redBoxIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-36" y="-24" width="72" height="52" rx="10" fill="#fffaf0" stroke="${C.redUi}" stroke-width="4"/>
    <rect x="-40" y="-32" width="80" height="18" rx="6" fill="${C.redUi}" stroke="#8c2b1c" stroke-width="3.5"/>
  </g>`;
}

function trainIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-52" y="-24" width="104" height="44" rx="12" fill="${C.blueUi}" stroke="#234866" stroke-width="4"/>
    <rect x="-40" y="-14" width="24" height="16" rx="4" fill="#fffaf0"/>
    <rect x="-8" y="-14" width="24" height="16" rx="4" fill="#fffaf0"/>
    <rect x="24" y="-14" width="18" height="16" rx="4" fill="${C.goldSoft}"/>
    <circle cx="-28" cy="24" r="9" fill="#4a3529"/><circle cx="28" cy="24" r="9" fill="#4a3529"/>
  </g>`;
}

function globeBentoIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="36" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <ellipse cx="0" cy="0" rx="16" ry="36" fill="none" stroke="${C.blueUi}" stroke-width="3"/>
    <line x1="-36" y1="0" x2="36" y2="0" stroke="${C.blueUi}" stroke-width="3"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qCard = card(1280, 345, { stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 30, pad: 28 }), { x: 0, y: -130 }) +
      text(-75, -4, 'お べ ん と う', { size: 78, w: 900, fill: C.accent }) +
      text(-75, 92, 'どうして「おべんとう」って よぶんだろう？', { size: 35, w: 700, fill: C.redUi });
    out += pop(qCard, t, 0.3, 960, 390);
    out += pop(bentoBoxIcon(0, 0, 1.25), t, cue(1), 1455, 400);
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
    out += pop(badge('3たくクイズ：「べんとう」は もともと どんな いみ？', { fill: C.accent, size: 36, pad: 38 }), t, 0.2, 960, 145);
    const items = [
      { n: 1, title: 'おなべの おと！', sub: 'かんかん たたく おと？', icon: potBangIcon(0, -56, 1.1), start: cue(1) },
      { n: 2, title: 'つごうがよくて べんり！', sub: 'もちはこべて べんりな こと', icon: bentoBoxIcon(0, -56, 0.92), start: cue(2) },
      { n: 3, title: 'べにいろの ふた！', sub: 'あかい ふたが ついた はこ？', icon: redBoxIcon(0, -56, 1.05), start: cue(3) },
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

// ---------- 3. 「便（べんり）」＋「当（ちょうどよい）」合体図解 ----------
SCENES.push({
  id: 'bento_box',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('「べんとう」の「べん」は「べんり」の「便」！', { fill: C.redUi, size: 36, pad: 36 }), t, 0.2, 960, 140);

    // 左カード：漢字の分解
    const leftCard = card(730, 460, { fill: C.goldSoft, stroke: C.gold, sw: 5 }) +
      g(badge('ことば の ひみつ', { fill: C.ochre, size: 26, pad: 24 }), { x: 0, y: -180 }) +
      `<circle cx="-155" cy="-42" r="60" fill="${C.redUi}"/>` +
      text(-155, -38, '便', { size: 62, w: 900, fill: '#fff' }) +
      text(-155, 48, 'べんり！', { size: 30, w: 900, fill: C.redUi }) +
      text(0, -40, '＋', { size: 54, w: 900, fill: C.ochre }) +
      `<circle cx="155" cy="-42" r="60" fill="${C.accent}"/>` +
      text(155, -38, '当', { size: 62, w: 900, fill: '#fff' }) +
      text(155, 48, 'ちょうどよい！', { size: 28, w: 900, fill: C.accent }) +
      `<rect x="-260" y="102" width="520" height="72" rx="36" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4"/>` +
      text(0, 140, 'つごうが よくて べんり＝弁当', { size: 32, w: 900, fill: C.ink });
    out += pop(leftCard, t, 0.35, 535, 455);

    out += arrow(925, 455, 1015, 455, { color: C.redUi, width: 10, head: 24, progress: prog(t, cue(2), 0.5) });

    // 右カード：どこへでも持ち運べるお弁当箱
    const rightCard = card(730, 460, { fill: C.accentSoft, stroke: C.accent, sw: 5 }) +
      g(badge('おそとへ もっていける ごはん！', { fill: C.accent, size: 26, pad: 24 }), { x: 0, y: -180 }) +
      bentoBoxIcon(0, -28, 1.9) +
      text(0, 102, 'おにぎり も おかず も ひとつに！', { size: 32, w: 900, fill: C.accent }) +
      text(0, 154, 'えんそく・りょこう でも パッと たべられるよ', { size: 25, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(2), 1400, 455);

    out += kidShow('B', t, 1715, 855, { s: 0.50, start: cue(2) + 0.8, n: 0, bubble: false });
    out += talkBubble('B', 1295, 745, 1655, 735, 34);
    return out;
  },
});

// ---------- 4. 江戸のお芝居「幕の内弁当」 ----------
SCENES.push({
  id: 'makunouchi',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('えど じだい で だいにんき！「まくのうち べんとう」', { fill: C.ochre, size: 36, pad: 36 }), t, 0.2, 960, 140);

    // 左：お芝居の三色幕（定式幕）
    const theaterCard = card(730, 445, { stroke: C.ochre, sw: 5 }) +
      g(badge('おしばい の きゅうけい（まくのうち）', { fill: C.ochre, size: 26, pad: 22 }), { x: 0, y: -168 }) +
      // 定式幕（黒・柿・萌葱のストライプ）
      `<rect x="-260" y="-110" width="520" height="150" rx="12" fill="#2e2a27"/>` +
      `<rect x="-260" y="-110" width="88" height="150" rx="8" fill="#2e2a27"/>` +
      `<rect x="-172" y="-110" width="88" height="150" fill="${C.redUi}"/>` +
      `<rect x="-84" y="-110" width="88" height="150" fill="${C.accent}"/>` +
      `<rect x="4" y="-110" width="88" height="150" fill="#2e2a27"/>` +
      `<rect x="92" y="-110" width="88" height="150" fill="${C.redUi}"/>` +
      `<rect x="180" y="-110" width="80" height="150" rx="8" fill="${C.accent}"/>` +
      `<rect x="-150" y="-58" width="300" height="52" rx="26" fill="#fffaf0" opacity="0.94"/>` +
      text(0, -31, 'きゅうけい じかん！', { size: 30, w: 900, fill: C.ink }) +
      text(0, 96, 'つぎの おはなし が はじまる まえに…', { size: 30, w: 900, fill: C.ink }) +
      text(0, 150, 'みじかい じかんで さっと たべたい！', { size: 26, w: 700, fill: C.muted });
    out += pop(theaterCard, t, 0.35, 535, 455);

    // 右：食べやすい幕の内弁当
    const boxCard = card(730, 445, { fill: C.goldSoft, stroke: C.gold, sw: 5 }) +
      g(badge('パッと たべやすい くふう！', { fill: C.redUi, size: 26, pad: 22 }), { x: 0, y: -168 }) +
      bentoBoxIcon(0, -32, 1.85) +
      text(0, 96, 'ちいさな おにぎり ＋ いろいろ おかず', { size: 30, w: 900, fill: C.redUi }) +
      text(0, 150, '「まくの うち」に たべるから まくのうちべんとう！', { size: 24, w: 700, fill: C.ink });
    out += pop(boxCard, t, cue(1), 1385, 455);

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

    const leftCard = card(730, 445, { stroke: C.blueSoft, sw: 6 }) +
      g(badge('せかいじゅう で「Bento」！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      globeBentoIcon(-155, -34, 1.15) +
      text(85, -46, 'Bento Box', { size: 46, w: 900, fill: C.blueUi }) +
      text(85, 4, '（えいごの じしょにも！）', { size: 24, w: 700, fill: C.muted }) +
      text(0, 96, 'がいこく でも だいにんき の ことば', { size: 32, w: 900, fill: C.ink }) +
      text(0, 152, 'いろどり ゆたかな にほんの おべんとう だよ', { size: 24, w: 700, fill: C.muted });
    out += pop(leftCard, t, 0.4, 540, 455);

    const rightCard = card(730, 445, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('「えきべん」も にほん うまれ！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      trainIcon(0, -34, 1.45) +
      text(0, 96, 'えきで うられる たびの おべんとう', { size: 32, w: 900, fill: C.accent }) +
      text(0, 152, 'めいじ じだいの おにぎり から ひろまったよ！', { size: 24, w: 700, fill: C.muted });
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
        bentoBoxIcon(-430, 0, 0.85) +
        text(-325, 2, 'もちはこべて、つごうがよくて べんりな こと！', { size: 40, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 380, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['べん＝べんりの便', C.redUi], ['まくのうち弁当', C.ochre], ['せかいの Bento！', C.blueUi]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'つぎに おべんとうを たべるとき、ひみつを さがしてみよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      b += pop(card(650, 355, { stroke: C.goldSoft, sw: 6 }) +
        bentoBoxIcon(0, -56, 1.1) +
        text(0, 56, '① たべやすい くふうを みつける', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, 'いろどり や しきり を みてみよう！', { size: 26, w: 700, fill: C.muted }),
        t, cue(1) + 1.0, 580, 475);
      b += pop(card(650, 355, { stroke: C.redSoft, sw: 6 }) +
        text(0, -56, 'ありがとう！', { size: 46, w: 900, fill: C.redUi }) +
        text(0, 56, '② つくってくれた ひとへ つたえる', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, '「おいしいね、ありがとう！」', { size: 26, w: 700, fill: C.muted }),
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
    out += g(badge(EPISODE_NO + ' ｜ おべんとうのひみつ', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
