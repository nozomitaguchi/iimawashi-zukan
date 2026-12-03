// みぢかなことば図鑑 第25話：どうして「おやつ」は3じなの？

function cookieCakeSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- ケーキ -->
    <g transform="translate(-26 4)">
      <path d="M -38 22 L 38 22 L 32 -14 L -32 -14 Z" fill="#fff3d6" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <rect x="-35" y="0" width="70" height="8" fill="#f4a499"/>
      <path d="M -34 -14 Q -17 -26 0 -14 Q 17 -26 34 -14" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5"/>
      <circle cx="0" cy="-24" r="11" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    </g>
    <!-- クッキー -->
    <g transform="translate(36 14)">
      <circle cx="0" cy="0" r="26" fill="${C.gold}" stroke="#4a3529" stroke-width="4"/>
      <circle cx="-8" cy="-7" r="3.5" fill="#6b4423"/>
      <circle cx="9" cy="-4" r="3.5" fill="#6b4423"/>
      <circle cx="-3" cy="9" r="3.5" fill="#6b4423"/>
      <circle cx="10" cy="10" r="3" fill="#6b4423"/>
    </g>
  </g>`;
}

function clockSvg(x, y, { r = 135, hour = 3, showEdo = false, highlight3 = false } = {}) {
  const angH = (hour / 12) * 360;
  let out = `<g transform="translate(${x} ${y})">
    <circle cx="0" cy="0" r="${r}" fill="#fffaf0" stroke="${C.ochre}" stroke-width="${r < 80 ? 6 : 9}"/>
    <circle cx="0" cy="0" r="${r - (r < 80 ? 7 : 12)}" fill="none" stroke="${C.line}" stroke-width="2"/>`;
  if (highlight3) {
    const a1 = (2 / 12) * 2 * Math.PI - Math.PI / 2;
    const a2 = (4 / 12) * 2 * Math.PI - Math.PI / 2;
    const rr = r - (r < 80 ? 8 : 16);
    out += `<path d="M 0 0 L ${(Math.cos(a1) * rr).toFixed(1)} ${(Math.sin(a1) * rr).toFixed(1)} A ${rr} ${rr} 0 0 1 ${(Math.cos(a2) * rr).toFixed(1)} ${(Math.sin(a2) * rr).toFixed(1)} Z" fill="${C.goldSoft}" opacity="0.9"/>`;
  }
  const small = r < 85;
  const hrs = small ? [12, 3, 6, 9] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  for (const h of hrs) {
    const a = (h / 12) * 2 * Math.PI - Math.PI / 2;
    const pad = small ? r * 0.28 : 34;
    const tx = Math.cos(a) * (r - pad), ty = Math.sin(a) * (r - pad);
    const is3 = h === 3;
    const sz = small ? Math.round(r * 0.28) : (is3 && highlight3 ? 28 : 22);
    out += text(tx, ty + 1, String(h), { size: sz, w: 900, fill: is3 && highlight3 ? C.redUi : C.ink });
  }
  if (showEdo) {
    const edo = [
      [12, '九つ（9）', C.muted, 0, -(r + 36)],
      [3, '八つ（8）！', C.redUi, r + 84, 0],
      [6, '六つ（6）', C.muted, 0, r + 36],
      [9, '五つ（5）', C.muted, -(r + 84), 0],
    ];
    edo.forEach(([h, lb, col, ex, ey]) => {
      out += `<rect x="${ex - 68}" y="${ey - 22}" width="136" height="44" rx="22" fill="${h === 3 ? C.redSoft : C.paperSoft}" stroke="${col}" stroke-width="${h === 3 ? 3.5 : 2}"/>` +
        text(ex, ey + 1, lb, { size: 22, w: 900, fill: col });
    });
  }
  out += `<line x1="0" y1="0" x2="0" y2="${-(r * 0.58)}" stroke="${C.ink}" stroke-width="${small ? 4 : 6}" stroke-linecap="round"/>`;
  out += `<g transform="rotate(${angH})"><line x1="0" y1="0" x2="0" y2="${-(r * 0.42)}" stroke="${C.redUi}" stroke-width="${small ? 5.5 : 9}" stroke-linecap="round"/></g>`;
  out += `<circle cx="0" cy="0" r="${small ? 5 : 8}" fill="${C.ink}"/></g>`;
  return out;
}

function bellTempleSvg(x, y, s = 1, ring = 0) {
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${ring})">
    <path d="M -28 -36 Q 0 -52 28 -36 L 38 30 L -38 30 Z" fill="${C.accent}" stroke="#2d4a3e" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="-12" y="-50" width="24" height="14" rx="6" fill="${C.ochre}" stroke="#2d4a3e" stroke-width="3.5"/>
    <line x1="-30" y1="0" x2="30" y2="0" stroke="${C.gold}" stroke-width="4"/>
    <line x1="-34" y1="16" x2="34" y2="16" stroke="${C.gold}" stroke-width="4"/>
  </g>`;
}

function manjuOnigiriSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- おにぎり -->
    <g transform="translate(-32 2)">
      <path d="M 0 -32 L 32 24 Q 32 32 22 32 L -22 32 Q -32 32 -32 24 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <rect x="-14" y="6" width="28" height="26" rx="4" fill="#2b2f33"/>
    </g>
    <!-- おまんじゅう -->
    <g transform="translate(34 10)">
      <ellipse cx="0" cy="6" rx="30" ry="22" fill="#f4e0c2" stroke="#4a3529" stroke-width="4"/>
      <ellipse cx="0" cy="0" rx="22" ry="12" fill="#fffaf0" opacity="0.5"/>
      <circle cx="-6" cy="-4" r="3" fill="${C.redUi}"/><circle cx="6" cy="-4" r="3" fill="${C.redUi}"/>
    </g>
  </g>`;
}

function iconEightCookies(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-26" cy="-14" r="14" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="-14" r="14" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="26" cy="-14" r="14" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-26" cy="18" r="14" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="18" r="14" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="26" cy="18" r="14" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="48" cy="2" r="16" fill="${C.redUi}"/>
    ${text(48, 4, '×8', { size: 18, w: 900, fill: '#fff' })}
  </g>`;
}

function iconEightSweets(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-46" y="-26" width="92" height="54" rx="14" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    ${text(0, 2, '8しゅるい', { size: 20, w: 900, fill: C.blueUi })}
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qCard = card(1280, 330, { stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 30, pad: 28 }), { x: 0, y: -124 }) +
      text(-45, 0, 'どうして「おやつ」は 3じなの？', { size: 62, w: 900, fill: C.accent }) +
      text(-45, 96, '3じ なのに、どうして 8の「やつ」が つくんだろう？', { size: 34, w: 700, fill: C.redUi });
    out += pop(qCard, t, 0.3, 960, 390);
    out += pop(cookieCakeSvg(0, 0, 1.0), t, cue(1), 1495, 440);
    out += pop(g(bubble(130, 96, '？', { size: 58, fill: C.goldSoft, color: C.ochre })), t, cue(1) + 0.4, 1555, 290);
    out += kidShow('S', t, 285, 835, { s: 0.56, start: cue(1) + 0.1, n: 0, bubble: false });
    out += talkBubble('S', 635, 705, 360, 705, 38);
    return out;
  },
});

// ---------- 2. 3たくクイズ（正解＝3番） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：3じの おかしを「おやつ」と よぶ わけは？', { fill: C.accent, size: 36, pad: 38 }), t, 0.2, 960, 145);
    const items = [
      { n: 1, title: '8こ たべるから', sub: 'おかしを 8こ ずつ！', icon: iconEightCookies(0, -56, 1.05), start: cue(1) },
      { n: 2, title: '8しゅるい あるから', sub: 'いろんな おかし！', icon: iconEightSweets(0, -56, 1.05), start: cue(2) },
      { n: 3, title: '3じが「やつどき」', sub: 'むかしの じかんの なまえ', icon: clockSvg(0, -56, { r: 52, hour: 3, highlight3: true }), start: cue(3) },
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

// ---------- 3. 江戸時代の時計と「八つ刻（やつどき）」 ----------
SCENES.push({
  id: 'clock',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('いまの とけい と えどじだいの とけい！', { fill: C.blueUi, size: 36, pad: 36 }), t, 0.2, 960, 138);

    // 針が12時から3時へぐるっと動く
    const pMove = eo(prog(t, cue(2), 2.4));
    const curHour = lerp(12, 15, pMove);
    const showEdo = prog(t, cue(2) - 0.2, 0.5) > 0.2;
    const hi3 = pMove > 0.7;

    let leftCard = card(830, 500, { stroke: C.blueSoft, sw: 6 }) +
      clockSvg(0, 8, { r: 148, hour: curHour, showEdo, highlight3: hi3 });
    out += pop(leftCard, t, 0.35, 565, 455);

    // 右：おてらの鐘＆「八つ刻（やつどき）」カード
    const bellSwing = prog(t, cue(1), 0.5) > 0 ? Math.sin(t * 9) * 10 * (hi3 ? 1.4 : 0.6) : 0;
    let rightCard = card(730, 500, { stroke: C.line, sw: 4 }) +
      g(badge('おてらの かね の かず！', { fill: C.gold, color: C.ink, size: 30, pad: 26 }), { x: 0, y: -178 }) +
      bellTempleSvg(-210, -45, 1.25, bellSwing) +
      text(65, -75, 'おひる 12じ ＝ かね 9かい', { size: 28, w: 700, fill: C.muted }) +
      text(65, -28, '「ここのつ（九つ）」', { size: 30, w: 900, fill: C.ink }) +
      g(
        `<rect x="-315" y="34" width="630" height="175" rx="24" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="4"/>` +
        text(0, 74, 'ごご 2じ〜4じ（まんなか 3じ）', { size: 28, w: 700, fill: C.ink }) +
        rubyText(0, 136, 'かね 8かい →「八つ刻」', 'やつどき', { size: 40, rubySize: 22, fill: C.redUi }) +
        text(0, 184, 'ごーん × 8かい ＝ やつ！', { size: 24, w: 900, fill: C.ochre }),
        { o: prog(t, cue(2) + 0.6, 0.5) }
      );
    out += pop(rightCard, t, cue(1) - 0.1, 1380, 455);
    return out;
  },
});

// ---------- 4. 江戸時代の1日2食タイムライン ----------
SCENES.push({
  id: 'meal',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('えどじだいの 1にち の ごはん タイムライン', { fill: C.ochre, size: 36, pad: 36 }), t, 0.2, 960, 140);

    let panel = card(1580, 475, { stroke: C.goldSoft, sw: 6 });
    // 横タイムライン軸
    panel += `<line x1="-660" y1="-25" x2="660" y2="-25" stroke="${C.line}" stroke-width="12" stroke-linecap="round"/>`;
    // 朝ごはん
    panel += `<g transform="translate(-520 -25)">
      <circle cx="0" cy="0" r="24" fill="${C.accent}"/>
      <rect x="-150" y="-165" width="300" height="115" rx="22" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="3.5"/>
      ${text(0, -125, 'あさごはん', { size: 32, w: 900, fill: C.accent })}
      ${text(0, -80, 'あさ 8じ ごろ', { size: 24, w: 700, fill: C.ink })}
    </g>`;
    // 夕ごはん
    panel += `<g transform="translate(520 -25)">
      <circle cx="0" cy="0" r="24" fill="${C.blueUi}"/>
      <rect x="-150" y="-165" width="300" height="115" rx="22" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
      ${text(0, -125, 'ゆうごはん', { size: 32, w: 900, fill: C.blueUi })}
      ${text(0, -80, 'ゆうがた 5じ ごろ', { size: 24, w: 700, fill: C.ink })}
    </g>`;

    // まんなか：おなかがぐぅ〜！→ お八つ（おやつ）
    const pMid = prog(t, cue(1), 0.6);
    if (pMid > 0) {
      panel += g(
        `<circle cx="0" cy="-25" r="30" fill="${C.redUi}"/>` +
        `<rect x="-250" y="-190" width="500" height="135" rx="26" fill="${C.goldSoft}" stroke="${C.redUi}" stroke-width="5"/>` +
        text(0, -148, 'ごご 3じ ごろ「八つ刻（やつどき）」', { size: 28, w: 900, fill: C.redUi }) +
        text(0, -94, 'おなかが ぐぅ〜っと すく じかん！', { size: 28, w: 700, fill: C.ink }),
        { o: pMid }
      );
    }

    const pSnack = prog(t, cue(3), 0.5);
    if (pSnack > 0) {
      panel += g(
        `<rect x="-420" y="32" width="840" height="160" rx="26" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="4"/>` +
        manjuOnigiriSvg(-260, 112, 1.2) +
        text(75, 86, 'やつどきに たべる かるい ごはん', { size: 32, w: 900, fill: C.ink }) +
        text(75, 140, '→ 「お八つ（おやつ）」に なった！', { size: 36, w: 900, fill: C.redUi }),
        { o: pSnack }
      );
    }

    out += pop(panel, t, 0.35, 960, 455);
    out += kidShow('B', t, 1715, 845, { s: 0.52, start: cue(1) + 0.6, n: 0, bubble: false });
    out += talkBubble('B', 1315, 735, 1655, 725, 36);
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
      g(badge('「お」＋「やつ」の しくみ', { fill: C.gold, color: C.ink, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      `<rect x="-295" y="-85" width="230" height="100" rx="22" fill="${C.blueSoft}"/>` +
      text(-180, -48, 'お', { size: 46, w: 900, fill: C.blueUi }) +
      text(-180, -6, 'ていねいな「お」', { size: 22, w: 700, fill: C.muted }) +
      text(-20, -35, '＋', { size: 46, w: 900, fill: C.ink }) +
      `<rect x="35" y="-85" width="260" height="100" rx="22" fill="${C.redSoft}"/>` +
      text(165, -48, 'やつ（八つ）', { size: 38, w: 900, fill: C.redUi }) +
      text(165, -6, 'ごご3じ ごろの じかん', { size: 22, w: 700, fill: C.muted }) +
      text(0, 74, 'おちゃ・おにぎり と おなじ！', { size: 32, w: 900, fill: C.accent }) +
      text(0, 134, 'むかしの じかんの なまえ から うまれたよ', { size: 25, w: 700, fill: C.muted });
    out += pop(leftCard, t, 0.4, 540, 455);

    const rightCard = card(730, 445, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('いまの「おやつ」', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      cookieCakeSvg(0, -32, 1.35) +
      text(0, 88, 'いまは じかんに かかわらず…', { size: 32, w: 900, fill: C.ink }) +
      text(0, 148, 'ごはんの あいだの おかし ぜんぶを「おやつ」と よぶよ！', { size: 24, w: 700, fill: C.muted });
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
        clockSvg(-450, 0, { r: 46, hour: 3, highlight3: true }) +
        text(-348, 2, 'むかし 3じごろを「やつどき」と よんだから', { size: 46, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 370, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['3じ＝八つ刻（やつどき）', C.redUi], ['かねを 8かい ならした', C.gold], ['お八つ → おやつ！', C.accent]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, '3じに とけいを みて、おうちの ひとに クイズを だしてみよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      b += pop(card(650, 355, { stroke: C.blueSoft, sw: 6 }) +
        clockSvg(0, -56, { r: 58, hour: 3, highlight3: true }) +
        text(0, 56, '① 3じの とけいを みて みよう', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, '「いま むかしの『やつどき』だよ！」', { size: 26, w: 700, fill: C.muted }),
        t, cue(1) + 1.0, 580, 475);
      b += pop(card(650, 355, { stroke: C.redSoft, sw: 6 }) +
        cookieCakeSvg(0, -56, 1.1) +
        text(0, 56, '② おやつを たべながら おはなし', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, 'おうちの ひとも きっと びっくり！', { size: 26, w: 700, fill: C.muted }),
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
    out += g(badge(EPISODE_NO + ' ｜ おやつ', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
