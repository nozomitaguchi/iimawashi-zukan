// みぢかなことば図鑑 第26話：うさぎはなぜ「1わ・2わ」ってかぞえるの？

function bunnyMorphSvg(x, y, { s = 1, wingP = 0 } = {}) {
  // wingP: 0 = ぴんとしたうさぎの耳、1 = ぱたぱた広がった鳥の羽！
  const earAng = lerp(8, 72, eo(clamp(wingP)));
  const earFill = mix('#fffaf0', C.blueSoft, clamp(wingP));
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左耳（羽） -->
    <g transform="translate(-20 -36) rotate(${-earAng})">
      <ellipse cx="0" cy="-42" rx="16" ry="44" fill="${earFill}" stroke="#4a3529" stroke-width="4.5"/>
      <ellipse cx="0" cy="-40" rx="8" ry="28" fill="#f7c8c8" opacity="${1 - clamp(wingP) * 0.7}"/>
    </g>
    <!-- 右耳（羽） -->
    <g transform="translate(20 -36) rotate(${earAng})">
      <ellipse cx="0" cy="-42" rx="16" ry="44" fill="${earFill}" stroke="#4a3529" stroke-width="4.5"/>
      <ellipse cx="0" cy="-40" rx="8" ry="28" fill="#f7c8c8" opacity="${1 - clamp(wingP) * 0.7}"/>
    </g>
    <!-- まるい体と顔 -->
    <ellipse cx="0" cy="18" rx="44" ry="38" fill="#fffaf0" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="-22" r="34" fill="#fffaf0" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-13" cy="-26" r="4.5" fill="#4a3529"/><circle cx="13" cy="-26" r="4.5" fill="#4a3529"/>
    <circle cx="-22" cy="-16" r="5" fill="#f4a499" opacity="0.65"/><circle cx="22" cy="-16" r="5" fill="#f4a499" opacity="0.65"/>
    <path d="M -5 -16 L 0 -11 L 5 -16" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
    <!-- 後ろ足 -->
    <ellipse cx="-20" cy="54" rx="16" ry="10" fill="#fffaf0" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="20" cy="54" rx="16" ry="10" fill="#fffaf0" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function birdSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-48" cy="-12" rx="34" ry="14" transform="rotate(-22 -48 -12)" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <ellipse cx="48" cy="-12" rx="34" ry="14" transform="rotate(22 48 -12)" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <ellipse cx="0" cy="8" rx="34" ry="32" fill="${C.blueUi}" stroke="#2d4a5e" stroke-width="4"/>
    <circle cx="0" cy="-22" r="24" fill="${C.blueUi}" stroke="#2d4a5e" stroke-width="4"/>
    <circle cx="-8" cy="-26" r="4" fill="#fff"/><circle cx="8" cy="-26" r="4" fill="#fff"/>
    <circle cx="-8" cy="-26" r="2" fill="#2d4a5e"/><circle cx="8" cy="-26" r="2" fill="#2d4a5e"/>
    <polygon points="0,-20 -8,-10 8,-10" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
    <path d="M -12 38 L -14 54 M 12 38 L 14 54" stroke="${C.ochre}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function iconCloudSky(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="14" rx="44" ry="18" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    <circle cx="-16" cy="2" r="18" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    <circle cx="14" cy="0" r="20" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    <ellipse cx="0" cy="12" rx="40" ry="14" fill="${C.blueSoft}"/>
    ${text(0, 12, 'そら', { size: 22, w: 900, fill: C.blueUi })}
  </g>`;
}

function iconRingDance(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="38" fill="none" stroke="${C.gold}" stroke-width="6" stroke-dasharray="10 8"/>
    <circle cx="0" cy="-38" r="10" fill="${C.redUi}"/>
    <circle cx="33" cy="19" r="10" fill="${C.accent}"/>
    <circle cx="-33" cy="19" r="10" fill="${C.blueUi}"/>
    ${text(0, 4, 'わっか', { size: 20, w: 900, fill: C.ochre })}
  </g>`;
}

function miniElephantSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="4" cy="6" rx="34" ry="26" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <circle cx="-22" cy="-6" r="20" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <ellipse cx="-10" cy="-6" rx="12" ry="16" fill="#fffaf0" stroke="${C.blueUi}" stroke-width="3"/>
    <path d="M -38 -2 Q -50 18 -38 26" fill="none" stroke="${C.blueUi}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="-28" cy="-10" r="3" fill="#4a3529"/>
    <rect x="-14" y="26" width="10" height="16" rx="4" fill="${C.blueUi}"/>
    <rect x="14" y="26" width="10" height="16" rx="4" fill="${C.blueUi}"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qCard = card(1280, 330, { stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 30, pad: 28 }), { x: 0, y: -124 }) +
      text(-45, 0, 'うさぎは なぜ「1わ・2わ」？', { size: 66, w: 900, fill: C.accent }) +
      text(-45, 96, 'とり じゃないのに、どうして とりと おなじ かぞえかたなの？', { size: 32, w: 700, fill: C.redUi });
    out += pop(qCard, t, 0.3, 960, 390);
    out += pop(bunnyMorphSvg(0, 0, { s: 0.95, wingP: 0 }), t, cue(1), 1495, 425);
    out += pop(g(bubble(130, 96, '？', { size: 58, fill: C.goldSoft, color: C.ochre })), t, cue(1) + 0.4, 1565, 290);
    out += kidShow('B', t, 285, 835, { s: 0.56, start: cue(1) + 0.1, n: 0, bubble: false });
    out += talkBubble('B', 675, 705, 360, 705, 36);
    return out;
  },
});

// ---------- 2. 3たくクイズ（正解＝1番） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：うさぎを「1わ・2わ」と かぞえる わけは？', { fill: C.accent, size: 36, pad: 38 }), t, 0.2, 960, 145);
    const items = [
      { n: 1, title: 'みみが はね みたい', sub: 'とりの なかまと かんがえた', icon: bunnyMorphSvg(0, -52, { s: 0.72, wingP: 0.9 }), start: cue(1) },
      { n: 2, title: 'そらを とんでいた', sub: 'むかしの うさぎは 飛べた？', icon: iconCloudSky(0, -56, 1.1), start: cue(2) },
      { n: 3, title: 'わっかで おどる', sub: 'まるい わに なるから', icon: iconRingDance(0, -56, 1.1), start: cue(3) },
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

// ---------- 3. 長い耳が鳥の羽に変身！ ----------
SCENES.push({
  id: 'morph',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('うさぎの おみみ を ひろげて みると…？', { fill: C.blueUi, size: 36, pad: 36 }), t, 0.2, 960, 138);

    const pWing = eo(prog(t, cue(1), 1.6));
    const flap = pWing > 0.8 ? Math.sin(t * 7) * 0.12 : 0;

    let leftCard = card(760, 470, { stroke: C.redSoft, sw: 6 }) +
      g(badge('うさぎ（みみを ひろげる！）', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -175 }) +
      bunnyMorphSvg(0, 20, { s: 1.85, wingP: clamp(pWing + flap) }) +
      g(text(0, 185, 'ながい 2ほんの おみみ → はね みたい！', { size: 28, w: 900, fill: C.redUi }), { o: prog(t, cue(1) + 0.6, 0.4) });
    out += pop(leftCard, t, 0.35, 560, 438);

    let rightCard = card(760, 470, { stroke: C.blueSoft, sw: 6 }) +
      g(badge('とり（はね ＋ 2ほんあし）', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -175 }) +
      birdSvg(0, 15, 1.85) +
      g(text(0, 185, 'うしろあしで 立つと、2ほんあし にも みえる！', { size: 28, w: 900, fill: C.blueUi }), { o: prog(t, cue(3), 0.4) });
    out += pop(rightCard, t, cue(1) - 0.1, 1360, 438);

    out += g(badge('そっくり！', { fill: C.gold, color: C.ink, size: 30, pad: 24 }), { x: 960, y: 438, o: prog(t, cue(1) + 0.8, 0.4) });
    out += kidShow('S', t, 195, 865, { s: 0.48, start: cue(1) + 0.8, n: 0, bubble: false });
    out += talkBubble('S', 535, 760, 270, 755, 36);
    return out;
  },
});

// ---------- 4. 昔のルールと知恵 ----------
SCENES.push({
  id: 'history',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('むかしの ルール と おもしろい ちえ！', { fill: C.ochre, size: 36, pad: 36 }), t, 0.2, 960, 140);

    let panel = card(1560, 480, { stroke: C.goldSoft, sw: 6 });
    // 左：4本足は×
    panel += `<rect x="-710" y="-175" width="440" height="350" rx="26" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="4"/>` +
      g(badge('4ほんあし ＝ ×', { fill: C.redUi, size: 28, pad: 24 }), { x: -490, y: -118 }) +
      miniElephantSvg(-490, 0, 1.4) +
      text(-490, 118, 'むかしは たべない ルール', { size: 26, w: 700, fill: C.ink });

    // 中央：鳥は○
    panel += g(
      `<rect x="-220" y="-175" width="440" height="350" rx="26" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>` +
      g(badge('とり（1わ・2わ）＝ ○', { fill: C.blueUi, size: 28, pad: 22 }), { x: 0, y: -118 }) +
      birdSvg(0, 4, 1.35) +
      text(0, 118, 'とりなら だいじょうぶ！', { size: 26, w: 900, fill: C.blueUi }),
      { o: prog(t, cue(1), 0.45) }
    );

    // 右：うさぎ→鳥の仲間として1羽・2羽！
    panel += g(
      `<rect x="270" y="-175" width="440" height="350" rx="26" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="5"/>` +
      g(badge('うさぎ ＝ 1わ・2わ！', { fill: C.accent, size: 28, pad: 22 }), { x: 490, y: -118 }) +
      bunnyMorphSvg(490, 8, { s: 1.25, wingP: 0.85 }) +
      text(490, 118, 'はね みたいだから「1わ」！', { size: 26, w: 900, fill: C.accent }),
      { o: prog(t, cue(2), 0.5) }
    );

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

    const leftCard = card(730, 445, { stroke: C.goldSoft, sw: 6 }) +
      g(badge('ほかにも いろんな せつが！', { fill: C.gold, color: C.ink, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      text(0, -68, '「1わ・2わ」の ゆらいは しょせつ あり！', { size: 32, w: 900, fill: C.ochre }) +
      `<rect x="-305" y="-12" width="610" height="78" rx="18" fill="${C.blueSoft}"/>` +
      text(0, 28, '① 長い耳が 鳥の羽に にている説', { size: 27, w: 700, fill: C.ink }) +
      `<rect x="-305" y="84" width="610" height="78" rx="18" fill="${C.accentSoft}"/>` +
      text(0, 124, '② 耳をたばねて「一把（いちわ）」と数えた説', { size: 26, w: 700, fill: C.ink });
    out += pop(leftCard, t, 0.4, 540, 455);

    const rightCard = card(730, 445, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('いまは どっちでも OK！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      bunnyMorphSvg(0, 12, { s: 0.92, wingP: 0 }) +
      text(0, 102, '「1わ・2わ」も「1ぴき・2ひき」も○', { size: 32, w: 900, fill: C.accent }) +
      text(0, 158, 'むかしの 人の ユーモアが のこる ことば なんだね', { size: 25, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(1) - 0.1, 1370, 455);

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
        text(-590, 3, '1', { size: 58, w: 900, fill: '#fff' }) +
        bunnyMorphSvg(-450, 4, { s: 0.65, wingP: 0.9 }) +
        text(-348, 2, 'ながい 耳が 鳥の羽に にていたから', { size: 48, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 370, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['おみみ → はね！', C.blueUi], ['とりの なかま で 1わ', C.accent], ['1ぴき でも OK！', C.gold]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'おうちの ぬいぐるみや どうぶつずかんを かぞえて みよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      b += pop(card(650, 355, { stroke: C.blueSoft, sw: 6 }) +
        miniElephantSvg(-75, -52, 0.95) +
        bunnyMorphSvg(75, -48, { s: 0.72, wingP: 0.4 }) +
        text(0, 56, '① 1ぴき・1とう・1わ を さがそう', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, 'おおきな どうぶつは「1とう」だよ！', { size: 26, w: 700, fill: C.muted }),
        t, cue(1) + 1.0, 580, 475);
      b += pop(card(650, 355, { stroke: C.accentSoft, sw: 6 }) +
        birdSvg(0, -56, 1.05) +
        text(0, 56, '② おうちの ひとに クイズを だそう', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, '「うさぎは 1わ って かぞえるんだよ！」', { size: 26, w: 700, fill: C.muted }),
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
    out += g(badge(EPISODE_NO + ' ｜ うさぎのかぞえかた', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
