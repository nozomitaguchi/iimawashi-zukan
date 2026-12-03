// みぢかなことば図鑑 第27話：「いただきます」「ごちそうさま」って、もともとなにをする言葉？

function riceBowlSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -42 -6 Q 0 -46 42 -6 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -48 -6 L 48 -6 Q 44 36 0 38 Q -44 36 -48 -6 Z" fill="${C.blueUi}" stroke="#2d4a5e" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-20" y="34" width="40" height="10" rx="4" fill="#2d4a5e"/>
    <path d="M -36 10 Q 0 18 36 10" fill="none" stroke="#fffaf0" stroke-width="3.5" opacity="0.7"/>
  </g>`;
}

function handsTogetherSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -6 -42 C -20 -18 -24 14 -12 36 L -2 36 L -2 -36 Z" fill="#ffe0cc" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 6 -42 C 20 -18 24 14 12 36 L 2 36 L 2 -36 Z" fill="#ffe0cc" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -34 -20 L -46 -26 M -36 0 L -50 0 M 34 -20 L 46 -26 M 36 0 L 50 0" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function runnerSvg(x, y, s = 1, t = 0) {
  const leg = Math.sin(t * 14) * 18;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-32" r="16" fill="#ffe0cc" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-12" y="-14" width="24" height="28" rx="10" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -6 14 L ${-14 + leg} 34 M 6 14 L ${14 - leg} 34" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <path d="M -12 -4 L ${-26 - leg * 0.6} 6 M 12 -4 L ${26 + leg * 0.6} 6" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function veggieIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -12 -18 L 12 -18 L 4 28 Q 0 34 -4 28 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 0 -18 L -10 -34 M 0 -18 L 0 -36 M 0 -18 L 10 -34" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function fishIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-6" cy="0" rx="30" ry="18" fill="${C.blueUi}" stroke="#2d4a5e" stroke-width="3.5"/>
    <polygon points="20,0 40,-16 40,16" fill="${C.blueUi}" stroke="#2d4a5e" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="-18" cy="-4" r="3.5" fill="#fff"/><circle cx="-18" cy="-4" r="1.8" fill="#2d4a5e"/>
  </g>`;
}

function napIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="14" rx="44" ry="20" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <circle cx="-22" cy="4" r="16" fill="#ffe0cc" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -28 4 Q -22 10 -16 4" fill="none" stroke="#4a3529" stroke-width="3"/>
    ${text(20, -14, 'Zzz', { size: 24, w: 900, fill: C.blueUi })}
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qCard = card(1280, 330, { stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 30, pad: 28 }), { x: 0, y: -124 }) +
      text(-45, 0, '「いただきます」「ごちそうさま」', { size: 58, w: 900, fill: C.accent }) +
      text(-45, 96, '「ごちそう」の「ちそう」って、もともとなにをする こと？', { size: 32, w: 700, fill: C.redUi });
    out += pop(qCard, t, 0.3, 960, 390);
    out += pop(riceBowlSvg(0, 0, 1.1), t, cue(1), 1495, 430);
    out += pop(g(bubble(130, 96, '？', { size: 58, fill: C.goldSoft, color: C.ochre })), t, cue(1) + 0.4, 1560, 290);
    out += kidShow('B', t, 285, 835, { s: 0.56, start: cue(1) + 0.1, n: 0, bubble: false });
    out += talkBubble('B', 680, 705, 360, 705, 35);
    return out;
  },
});

// ---------- 2. 3たくクイズ（正解＝2番） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「ごちそう」の「ちそう」は もともと なに？', { fill: C.accent, size: 36, pad: 38 }), t, 0.2, 960, 145);
    const items = [
      { n: 1, title: 'おさらを かざる', sub: 'ごうかに ならべること', icon: riceBowlSvg(0, -56, 0.95), start: cue(1) },
      { n: 2, title: 'あちこち はしりまわる', sub: 'たべものを あつめる！', icon: runnerSvg(0, -56, 1.15, t), start: cue(2) },
      { n: 3, title: 'ごろーんとおひるね', sub: 'おなか いっぱい ねる', icon: napIcon(0, -56, 1.05), start: cue(3) },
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

// ---------- 3. 「いただきます」のひみつ ----------
SCENES.push({
  id: 'itadaku',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('「いただきます」＝ あたまの うえに ささげもつ！', { fill: C.accent, size: 36, pad: 36 }), t, 0.2, 960, 140);

    // 左：頭の上（頂）にそっとささげる図解
    const liftY = lerp(30, -35, eo(prog(t, cue(1), 1.4)));
    let leftCard = card(760, 475, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('あたまの てっぺん「いただき（頂）」', { fill: C.gold, color: C.ink, size: 26, pad: 22 }), { x: 0, y: -175 }) +
      `<circle cx="0" cy="85" r="56" fill="#ffe0cc" stroke="#4a3529" stroke-width="4.5"/>` +
      `<path d="M -20 78 Q -12 70 -4 78 M 4 78 Q 12 70 20 78" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M -12 102 Q 0 114 12 102" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>` +
      riceBowlSvg(0, liftY - 25, 1.15) +
      arrow(0, 20, 0, -52, { color: C.accent, width: 9, head: 22, progress: prog(t, cue(1), 0.8) }) +
      text(0, 186, 'だいじな ものを そっと かかげる うごき！', { size: 28, w: 900, fill: C.accent });
    out += pop(leftCard, t, 0.35, 560, 455);

    // 右：命と作ってくれた人への感謝
    let rightCard = card(760, 475, { stroke: C.line, sw: 4 }) +
      g(badge('2つの「ありがとう」が こもってるよ', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -175 }) +
      g(
        `<rect x="-335" y="-105" width="670" height="125" rx="22" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="3.5"/>` +
        veggieIcon(-280, -44, 0.92) + fishIcon(-205, -44, 0.72) +
        text(-138, -58, '① たべものの「いのち」に ありがとう', { size: 24, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-138, -14, 'おやさい・おさかな・おこめの いのち', { size: 21, w: 700, fill: C.muted, anchor: 'start' }),
        { o: prog(t, cue(2), 0.5) }
      ) +
      g(
        `<rect x="-335" y="52" width="670" height="125" rx="22" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="3.5"/>` +
        handsTogetherSvg(-255, 114, 0.78) +
        text(-185, 98, '② つくってくれた ひとに ありがとう', { size: 24, w: 900, fill: C.redUi, anchor: 'start' }) +
        text(-185, 142, 'てを あわせて「いただきます！」', { size: 22, w: 700, fill: C.ink, anchor: 'start' }),
        { o: prog(t, cue(2) + 1.0, 0.5) }
      );
    out += pop(rightCard, t, 0.5, 1360, 455);
    return out;
  },
});

// ---------- 4. 「ごちそうさま」＝あちこち駆けまわるルート図解 ----------
SCENES.push({
  id: 'chisou',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('「馳走（ちそう）」＝ あちこち かけまわる こと！', { fill: C.redUi, size: 36, pad: 36 }), t, 0.2, 960, 140);

    const pRun = prog(t, cue(1), cue(2) - cue(1) + 2.5);
    let panel = card(1560, 480, { stroke: C.redSoft, sw: 6 });

    // 3スポット：畑 → 海 → おうち（キッチン）
    const pts = [[-510, -45], [0, -110], [510, -45]];
    panel += routeLine(pts, clamp(pRun * 1.4), { color: C.redUi, width: 11, dashed: '16 12', dot: false });

    // スポット1：はたけ
    panel += `<g transform="translate(-510 -45)">
      <rect x="-155" y="-110" width="310" height="220" rx="26" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="4"/>
      ${veggieIcon(0, -25, 1.4)}
      ${text(0, 60, '① はたけ で やさい', { size: 28, w: 900, fill: C.accent })}
    </g>`;
    // スポット2：うみ
    panel += `<g transform="translate(0 -110)">
      <rect x="-155" y="-92" width="310" height="184" rx="26" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
      ${fishIcon(0, -18, 1.3)}
      ${text(0, 54, '② うみ で さかな', { size: 28, w: 900, fill: C.blueUi })}
    </g>`;
    // スポット3：おうちのキッチン
    panel += `<g transform="translate(510 -45)">
      <rect x="-155" y="-110" width="310" height="220" rx="26" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4"/>
      ${riceBowlSvg(0, -22, 1.2)}
      ${text(0, 60, '③ みんなで りょうり！', { size: 28, w: 900, fill: C.ochre })}
    </g>`;

    // ルートを走るランナー
    const u = clamp(pRun * 1.25);
    const rx = u < 0.5 ? lerp(-420, 0, u * 2) : lerp(0, 420, (u - 0.5) * 2);
    const ry = u < 0.5 ? lerp(88, 22, u * 2) : lerp(22, 88, (u - 0.5) * 2);
    panel += runnerSvg(rx, ry + 10, 1.05, t);

    // 下のまとめバナー
    const sumO = prog(t, cue(2), 0.5);
    if (sumO > 0) {
      panel += g(
        `<rect x="-540" y="152" width="1080" height="62" rx="31" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="4"/>` +
        text(0, 184, 'いっしょうけんめい かけまわって くれて「ありがとう！」＝ ごちそうさま', { size: 27, w: 900, fill: C.redUi }),
        { o: sumO }
      );
    }
    out += pop(panel, t, 0.35, 960, 460);
    return out;
  },
});

// ---------- 5. はかせのまめちしき ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 34, pad: 34 }), t, 0.2, 960, 145);

    const leftCard = card(730, 445, { stroke: C.redSoft, sw: 6 }) +
      g(badge('「馳走」に はしる字が 2つ！', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      `<rect x="-295" y="-85" width="265" height="175" rx="22" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="3.5"/>` +
      rubyText(-162, -16, '馳', 'ち', { size: 84, rubySize: 26, fill: C.redUi }) +
      text(-162, 56, 'うま で かけぬける', { size: 24, w: 900, fill: C.ink }) +
      `<rect x="30" y="-85" width="265" height="175" rx="22" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>` +
      rubyText(162, -16, '走', 'そう', { size: 84, rubySize: 26, fill: C.blueUi }) +
      text(162, 56, 'ひと が はしる！', { size: 24, w: 900, fill: C.ink }) +
      text(0, 148, '2つ あわせて「あちこち はしりまわる」', { size: 27, w: 900, fill: C.ochre });
    out += pop(leftCard, t, 0.4, 540, 455);

    const rightCard = card(730, 445, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('いまの わたしたちの ごはんも…', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      veggieIcon(-165, -20, 1.3) + fishIcon(0, -20, 1.2) + riceBowlSvg(165, -16, 1.05) +
      text(0, 88, 'のうか・りょうし・おうちの ひと', { size: 32, w: 900, fill: C.accent }) +
      text(0, 148, 'たくさんの ひとが とどけて くれて いるんだね！', { size: 25, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(3) - 0.5, 1370, 455);

    out += kidShow('K', t, 1730, 845, { s: 0.60, start: cue(1) + 0.6, n: 0, bubble: false });
    out += talkBubble('K', 1295, 735, 1660, 725, 36);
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
        text(-590, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        runnerSvg(-450, 4, 1.05, t) +
        text(-348, 2, 'たべものを あつめて あちこち はしりまわる', { size: 44, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 370, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['いただく＝ささげもつ', C.accent], ['馳走＝かけまわる', C.redUi], ['ぜんぶ ありがとう！', C.gold]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'きょうの ごはんから、ありがとうの きもちを こめて いってみよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      b += pop(card(640, 355, { stroke: C.accentSoft, sw: 6 }) +
        handsTogetherSvg(0, -54, 1.0) +
        text(0, 56, '① まえに「いただきます！」', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, 'てを あわせて いのちに ありがとう', { size: 26, w: 700, fill: C.muted }),
        t, cue(2), 590, 475);
      b += pop(card(640, 355, { stroke: C.redSoft, sw: 6 }) +
        riceBowlSvg(0, -56, 1.1) +
        text(0, 56, '② あとで「ごちそうさま！」', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, 'つくって くれた ひとに にっこり！', { size: 26, w: 700, fill: C.muted }),
        t, cue(2) + 1.2, 1310, 475);
      b += kidShow('S', t, 1715, 845, { s: 0.54, start: cue(1) + 0.8, n: 0, bubble: false });
      b += talkBubble('S', 1325, 735, 1660, 725, 36);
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
    out += g(badge(EPISODE_NO + ' ｜ いただきます・ごちそうさま', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
