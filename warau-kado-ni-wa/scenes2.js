// みぢかなことば図鑑 第24話：「笑う門には福来る」って、ニコニコするとどうしていいことがあるの？

function gateSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -110 -56 L 0 -106 L 110 -56 L 96 -42 L -96 -42 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <rect x="-86" y="-42" width="22" height="118" rx="6" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <rect x="64" y="-42" width="22" height="118" rx="6" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <rect x="-64" y="-22" width="128" height="18" rx="5" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -64 12 L -20 12 L -20 76 L -64 76 Z M 20 12 L 64 12 L 64 76 L 20 76 Z" fill="#f7e6c4" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-28" cy="46" r="4" fill="#4a3529"/><circle cx="28" cy="46" r="4" fill="#4a3529"/>
  </g>`;
}

function smileFace(x, y, { r = 42, happy = true, fill = '#fff3d6', stroke = C.gold, label = '' } = {}) {
  return `<g transform="translate(${x} ${y})">
    <circle cx="0" cy="0" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="5"/>
    ${happy
      ? `<path d="M ${-r * 0.42} ${-r * 0.14} Q ${-r * 0.28} ${-r * 0.34} ${-r * 0.14} ${-r * 0.14}" fill="none" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
         <path d="M ${r * 0.14} ${-r * 0.14} Q ${r * 0.28} ${-r * 0.34} ${r * 0.42} ${-r * 0.14}" fill="none" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
         <path d="M ${-r * 0.36} ${r * 0.14} Q 0 ${r * 0.52} ${r * 0.36} ${r * 0.14}" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
         <circle cx="${-r * 0.46}" cy="${r * 0.12}" r="${r * 0.12}" fill="#f4a499" opacity="0.7"/>
         <circle cx="${r * 0.46}" cy="${r * 0.12}" r="${r * 0.12}" fill="#f4a499" opacity="0.7"/>`
      : `<circle cx="${-r * 0.26}" cy="${-r * 0.14}" r="4.5" fill="#4a3529"/>
         <circle cx="${r * 0.26}" cy="${-r * 0.14}" r="4.5" fill="#4a3529"/>
         <line x1="${-r * 0.22}" y1="${r * 0.22}" x2="${r * 0.22}" y2="${r * 0.22}" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>`}
    ${label ? text(0, r + 26, label, { size: 22, w: 700, fill: C.ink }) : ''}
  </g>`;
}

function fukuStar(x, y, s = 1, col = C.gold) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -30 L 9 -9 L 30 -7 L 14 7 L 19 28 L 0 16 L -19 28 L -14 7 L -30 -7 L -9 -9 Z" fill="${col}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}

function iconRoomCorner(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -46 -32 L 0 -10 L 46 -32 L 46 34 L 0 54 L -46 34 Z" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4" stroke-linejoin="round"/>
    <line x1="0" y1="-10" x2="0" y2="54" stroke="${C.blueUi}" stroke-width="4"/>
    <circle cx="0" cy="22" r="10" fill="${C.redUi}"/>
  </g>`;
}

function iconHorns(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="14" r="30" fill="#f5e6d3" stroke="#4a3529" stroke-width="4"/>
    <path d="M -22 -8 C -42 -26 -38 -52 -18 -46 C -26 -34 -18 -20 -10 -12" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 22 -8 C 42 -26 38 -52 18 -46 C 26 -34 18 -20 10 -12" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-10" cy="10" r="4" fill="#4a3529"/><circle cx="10" cy="10" r="4" fill="#4a3529"/>
  </g>`;
}

function kadomatsuSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-26" y="-44" width="14" height="62" rx="5" fill="#4f9d5a" stroke="#2d5a34" stroke-width="3"/>
    <rect x="-7" y="-62" width="14" height="80" rx="5" fill="#63b56e" stroke="#2d5a34" stroke-width="3"/>
    <rect x="12" y="-48" width="14" height="66" rx="5" fill="#4f9d5a" stroke="#2d5a34" stroke-width="3"/>
    <rect x="-36" y="10" width="72" height="44" rx="12" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="4"/>
    <line x1="-36" y1="26" x2="36" y2="26" stroke="${C.redUi}" stroke-width="5"/>
    <line x1="-36" y1="38" x2="36" y2="38" stroke="${C.redUi}" stroke-width="5"/>
  </g>`;
}

function mirrorIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="-8" rx="44" ry="54" fill="${C.blueSoft}" stroke="${C.gold}" stroke-width="8"/>
    ${smileFace(0, -8, { r: 28, happy: true, fill: '#fff3d6', stroke: C.ochre })}
    <rect x="-12" y="44" width="24" height="22" rx="6" fill="${C.ochre}"/>
    <rect x="-32" y="62" width="64" height="10" rx="5" fill="${C.ochre}"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qCard = card(1280, 330, { stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 30, pad: 28 }), { x: 0, y: -124 }) +
      rubyText(0, 4, '「笑う門には福来る」', 'わらう かど には ふく きたる', { size: 78, rubySize: 26, fill: C.accent, rubyFill: C.muted }) +
      text(0, 100, 'でてくる「かど」って、おへやの すみっこ の こと？', { size: 36, w: 700, fill: C.redUi });
    out += pop(qCard, t, 0.3, 960, 390);
    out += pop(smileFace(0, 0, { r: 44, happy: true }), t, cue(1), 1500, 415);
    out += pop(g(bubble(130, 96, '？', { size: 58, fill: C.goldSoft, color: C.ochre })), t, cue(1) + 0.4, 1570, 290);
    out += kidShow('B', t, 285, 835, { s: 0.56, start: cue(1) + 0.1, n: 0, bubble: false });
    out += talkBubble('B', 635, 705, 360, 705, 38);
    return out;
  },
});

// ---------- 2. 3たくクイズ（正解＝1番） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「笑う門には福来る」の「かど」は どれ？', { fill: C.accent, size: 36, pad: 38 }), t, 0.2, 960, 145);
    const items = [
      { n: 1, title: 'おうちの いりぐち', sub: 'げんかん・もん（門）', icon: gateSvg(0, -56, 0.54), start: cue(1) },
      { n: 2, title: 'へやの すみっこ', sub: 'かどっこ の こと', icon: iconRoomCorner(0, -56, 1.05), start: cue(2) },
      { n: 3, title: 'どうぶつの つの', sub: 'うし・しか の つの', icon: iconHorns(0, -56, 1.05), start: cue(3) },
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

// ---------- 3. おうちの「門（かど）」へ福があつまる！ ----------
SCENES.push({
  id: 'gate',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('「門（かど）」＝ おうちの いりぐち！', { fill: C.accent, size: 36, pad: 36 }), t, 0.2, 960, 140);

    // 左：おうちの門＋笑い声＋集まってくる福の星
    const pLaugh = prog(t, cue(1), 0.7);
    const pFuku = prog(t, cue(2), 2.4);
    let stage = card(840, 480, { stroke: C.accentSoft, sw: 6 });
    // 背景のあたたかい太陽と庭
    stage += `<rect x="-390" y="130" width="780" height="80" rx="18" fill="${C.accentSoft}" opacity="0.7"/>`;
    stage += gateSvg(0, 40, 1.55);
    if (pLaugh > 0) {
      stage += g(bubble(240, 82, 'あはは！', { size: 36, fill: C.goldSoft, color: C.redUi, tail: 'left' }), { x: 185, y: -125 + Math.sin(t * 4) * 5, o: pLaugh });
      stage += g(bubble(230, 80, 'にこにこ♪', { size: 34, fill: C.redSoft, color: C.redUi, tail: 'right' }), { x: -195, y: -115 - Math.sin(t * 4) * 5, o: pLaugh });
    }
    if (pFuku > 0) {
      // 外側から門へ飛んでくる「福（星）」たち
      const starsPos = [
        [-340, -170, -70, 20, C.gold],
        [340, -165, 75, 18, C.redUi],
        [-320, 110, -55, 65, C.blueUi],
        [330, 105, 60, 62, C.gold],
        [0, -210, 0, -45, C.gold],
      ];
      starsPos.forEach(([x0, y0, x1, y1, col], i) => {
        const u = eo(clamp((pFuku * 1.35) - i * 0.1));
        const sx = lerp(x0, x1, u);
        const sy = lerp(y0, y1, u) + Math.sin(t * 5 + i) * 6;
        stage += g(fukuStar(0, 0, 0.92, col) + text(0, 2, '福', { size: 22, w: 900, fill: '#fff' }), { x: sx, y: sy, o: u });
      });
    }
    out += pop(stage, t, 0.35, 580, 455);

    // 右：漢字と意味の解説カード
    let info = card(700, 480, { stroke: C.line, sw: 4 }) +
      rubyText(0, -120, '門', 'かど', { size: 112, rubySize: 34, fill: C.accent }) +
      text(0, -25, 'おうちの げんかん・いりぐち', { size: 34, w: 900, fill: C.ink }) +
      g(
        `<rect x="-290" y="28" width="580" height="76" rx="20" fill="${C.goldSoft}"/>` +
        text(0, 67, 'あかるい わらいごえが きこえると…', { size: 28, w: 700, fill: C.ochre }),
        { o: prog(t, cue(1), 0.45) }
      ) +
      g(
        `<rect x="-290" y="124" width="580" height="76" rx="20" fill="${C.redSoft}"/>` +
        text(0, 163, 'しあわせ「ふく」が あつまって くる！', { size: 28, w: 900, fill: C.redUi }),
        { o: prog(t, cue(2), 0.45) }
      );
    out += pop(info, t, 0.5, 1390, 455);
    return out;
  },
});

// ---------- 4. 笑顔の波紋がひろがるしくみ ----------
SCENES.push({
  id: 'ripple',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('えがおの なみが ぽわ〜んと ひろがるよ！', { fill: C.gold, color: C.ink, size: 36, pad: 36 }), t, 0.2, 960, 140);

    const pWave1 = prog(t, cue(1), 1.8);
    const pWave2 = prog(t, cue(2), 1.6);

    let panel = card(1560, 495, { stroke: C.goldSoft, sw: 6 });
    // 中心から広がるあたたかい波紋（3重）
    if (pWave1 > 0) {
      for (let k = 0; k < 3; k++) {
        const rp = clamp((t * 0.45 + k * 0.33) % 1);
        panel += `<circle cx="-360" cy="0" r="${80 + rp * 420}" fill="none" stroke="${C.gold}" stroke-width="5" opacity="${(1 - rp) * 0.55}"/>`;
      }
    }
    // 中心：じぶん（いつもニコニコ）
    panel += smileFace(-360, 0, { r: 62, happy: true, fill: '#fff3d6', stroke: C.redUi, label: 'じぶん（にこっ！）' });

    // 第1段階：となりの2人（wave1で笑顔に！）
    const ring1 = [[-40, -125, 'おともだち'], [-40, 115, 'かぞく']];
    ring1.forEach(([x, y, lb], i) => {
      const h = pWave1 > 0.35 + i * 0.2;
      panel += arrow(-288, y * 0.2, x - 62, y, { color: C.gold, width: 8, head: 20, progress: clamp((pWave1 - i * 0.15) * 1.8) });
      panel += smileFace(x, y, { r: 50, happy: h, fill: h ? '#fff3d6' : C.paperSoft, stroke: h ? C.gold : C.line, label: lb });
    });

    // 第2段階：さらに周りの3人（wave2で笑顔に！）
    const ring2 = [[310, -155, 'せんせい'], [355, 0, 'おみせのひと'], [310, 150, 'きんじょのひと']];
    ring2.forEach(([x, y, lb], i) => {
      const h = pWave2 > 0.25 + i * 0.2;
      const sx = -40 + 54, sy = i === 0 ? -125 : (i === 2 ? 115 : 0);
      panel += arrow(sx, sy, x - 58, y, { color: C.accent, width: 7, head: 18, progress: clamp((pWave2 - i * 0.15) * 1.8) });
      panel += smileFace(x, y, { r: 44, happy: h, fill: h ? C.accentSoft : C.paperSoft, stroke: h ? C.accent : C.line, label: lb });
    });

    // 右端まとめバッジ
    const endO = prog(t, cue(2) + 1.0, 0.5);
    if (endO > 0) {
      panel += g(
        `<rect x="460" y="-95" width="280" height="190" rx="26" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="4"/>` +
        fukuStar(600, -40, 0.9, C.gold) +
        text(600, 18, 'みんな にっこり', { size: 28, w: 900, fill: C.redUi }) +
        text(600, 58, 'いいことが ふえる！', { size: 24, w: 700, fill: C.ink }),
        { o: endO }
      );
    }

    out += pop(panel, t, 0.35, 960, 465);
    return out;
  },
});

// ---------- 5. はかせのまめちしき ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 34, pad: 34 }), t, 0.2, 960, 145);

    const leftCard = card(730, 445, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('おしょうがつ の「かどまつ」', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      kadomatsuSvg(-145, -18, 1.15) +
      kadomatsuSvg(145, -18, 1.15) +
      rubyText(0, -10, '門松', 'かどまつ', { size: 58, rubySize: 24, fill: C.ink }) +
      text(0, 108, '「門（かど）」＝ おうちの いりぐち', { size: 32, w: 900, fill: C.accent }) +
      text(0, 166, 'えがおで 1ねんの しあわせを むかえる かざりだよ', { size: 24, w: 700, fill: C.muted });
    out += pop(leftCard, t, 0.4, 540, 455);

    const rightCard = card(730, 445, { stroke: C.goldSoft, sw: 6 }) +
      g(badge('えがお と からだの げんき', { fill: C.gold, color: C.ink, size: 28, pad: 24 }), { x: 0, y: -155 }) +
      smileFace(0, -34, { r: 64, happy: true }) +
      text(0, 92, 'わらうと からだも げんきに！', { size: 34, w: 900, fill: C.redUi }) +
      text(0, 152, 'きもちが ほぐれて、げんきを まもる パワーUP', { size: 25, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(3) - 0.5, 1370, 455);

    out += kidShow('K', t, 1730, 845, { s: 0.60, start: cue(1) + 0.6, n: 0, bubble: false });
    out += talkBubble('K', 1315, 735, 1660, 725, 36);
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
        gateSvg(-450, 8, 0.52) +
        text(-348, 2, 'おうちの げんかん・いりぐち の こと', { size: 48, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 370, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['門＝おうちの いりぐち', C.accent], ['えがおは ひろがる', C.gold], ['うれしい 福が くる！', C.redUi]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'まいにちの なかで、えがおの なみを ひろげて みよう！', { size: 36, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      b += pop(card(640, 355, { stroke: C.blueSoft, sw: 6 }) +
        mirrorIcon(0, -56, 0.92) +
        text(0, 56, '① あさ かがみに「にこっ！」', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, '1にちが たのしく はじまるよ！', { size: 26, w: 700, fill: C.muted }),
        t, cue(2), 590, 475);
      b += pop(card(640, 355, { stroke: C.goldSoft, sw: 6 }) +
        smileFace(-52, -52, { r: 38, happy: true }) +
        smileFace(52, -52, { r: 38, happy: true, fill: C.accentSoft, stroke: C.accent }) +
        text(0, 56, '② わらって「おはよう！」', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, 'おうちじゅうに 福が ひろがるよ！', { size: 26, w: 700, fill: C.muted }),
        t, cue(2) + 1.2, 1310, 475);
      b += kidShow('S', t, 1715, 845, { s: 0.54, start: cue(1) + 0.8, n: 0, bubble: false });
      b += talkBubble('S', 1320, 735, 1660, 725, 36);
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
    out += g(badge(EPISODE_NO + ' ｜ わらうかどにはふくきたる', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
