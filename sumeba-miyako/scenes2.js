// ------------------------------------------------------------
// 住めば都（みやこ）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function cozyHomeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-26 28,-2 -28,-2" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="-20" y="-2" width="40" height="26" rx="4" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 0 18 C -10 11 -11 3 -5 1 C -2 0 0 3 0 5 C 0 3 2 0 5 1 C 11 3 10 11 0 18 Z" fill="${C.redUi}"/>
  </g>`;
}

function bigCityIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-26" y="-8" width="16" height="32" rx="2" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-8" y="-24" width="18" height="48" rx="2" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
    <rect x="12" y="-14" width="16" height="38" rx="2" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function movingTruckIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-28" y="-12" width="36" height="24" rx="4" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 8 -4 H 22 L 28 4 V 12 H 8 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="-16" cy="15" r="6" fill="#4a3529"/>
    <circle cx="18" cy="15" r="6" fill="#4a3529"/>
  </g>`;
}

function miyakoCastleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 24 L -22 6 H 22 L 28 24 Z" fill="#b8b2a6" stroke="#4a3529" stroke-width="3"/>
    <rect x="-18" y="-8" width="36" height="14" fill="#fffaf0" stroke="#4a3529" stroke-width="3"/>
    <path d="M -26 -8 Q 0 -20 26 -8 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <path d="M -16 -16 Q 0 -28 16 -16 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}

function parkTreeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-5" y="4" width="10" height="20" rx="2" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="-6" r="19" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.5"/>
    <circle cx="-8" cy="-8" r="4" fill="${C.gold}"/>
    <circle cx="8" cy="-4" r="4" fill="${C.redUi}"/>
  </g>`;
}

function bakeryBreadIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="26" ry="15" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -12 -4 L -6 8 M 0 -6 L 6 8 M 12 -4 L 16 6" stroke="${C.ochre}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

// ---------- 2. 導入（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    const kCard = back(clamp((t - 0.4) / 0.6));
    o += g(
      card(1180, 320, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことわざ', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '住めば都（みやこ）', { size: 60, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どんな場所でも大好きになっちゃうの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(cozyHomeIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「すめば みやこ」は どんな いみ？', { fill: C.accent, size: 33, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '慣れて暮らすと大好きな場所に', sub: 'じぶんだけの「みやこ」！', icon: cozyHomeIcon(0, -48, 0.98) },
      { n: '2', title: '大きな町にしか住めない', sub: 'ビル が いっぱい？', icon: bigCityIcon(0, -48, 0.98) },
      { n: '3', title: 'お引越しを毎日すること', sub: 'まいにち おひっこし？', icon: movingTruckIcon(0, -48, 0.98) },
    ];
    choices.forEach((c, i) => {
      const cx = 420 + i * 540, cy = 475;
      const st = cue(i + 1) - 0.15;
      const k = back(clamp((t - st) / 0.48));
      if (k <= 0.01) return;
      const active = curLine() === i + 1;
      const body = card(480, 345, { fill: '#fff', stroke: active ? C.ochre : C.line, sw: active ? 7 : 3 }) +
        `<circle cx="-185" cy="-120" r="34" fill="${active ? C.ochre : C.accent}"/>` +
        text(-185, -118, c.n, { size: 38, w: 900, fill: '#fff' }) +
        c.icon +
        text(0, 62, c.title, { size: 24, w: 900, fill: C.ink }) +
        text(0, 118, c.sub, { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: cx, y: cy, s: k });
    });
    const tEnd = cueE(3), tWait = cue(4) - tEnd;
    if (t >= tEnd && t < cue(4) && tWait > 0.2) {
      const remain = clamp(1 - (t - tEnd) / 3.2);
      o += countdownBar(960, 720, 720, 26, remain, { color: C.ochre });
    }
    return o;
  }
});

// ---------- 4. 由来：あこがれの「都」のように愛着がわく（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('昔のあこがれの町「都」のように、住めば大好きな場所に！', { fill: C.blueUi, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('あこがれの町「都（みやこ）」', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        miyakoCastleIcon(0, -14, 1.42) +
        text(0, 92, '京都など にぎやかな立派な町！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'むかし みんな が あこがれた すてきな まち を よんだよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('慣れて暮らすと愛着がわく！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        cozyHomeIcon(0, -14, 1.42) +
        text(0, 92, '自分にとって一番の「都」に！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'なれた ばしょ ほど いい ところ が いっぱい みつかるよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 5. 深掘り：新しい場所でも楽しくなる（newplace） ----------
SCENES.push({
  id: 'newplace',
  draw(t) {
    let o = paperBg();
    o += pop(badge('新しい学校や町も、いいところを探すと楽しくなる！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① はじめはドキドキしても…', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        movingTruckIcon(0, -14, 1.42) +
        text(0, 92, '知らないことが多いと緊張するね', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'おひっこし や あたらしい クラス は だれでも ドキドキ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 友だち・遊び場が増えると！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        parkTreeIcon(0, -14, 1.42) +
        text(0, 92, '毎日がワクワク楽しくなるよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'いい ところ を さがす と はやく すき に なれるんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 32 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, color: '#fff', size: 36, pad: 34 }), t, 0.2, 960, 162);

    const k1 = back(clamp((t - 0.5) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('英語では「Home Sweet Home」！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -145 }) +
        cozyHomeIcon(0, -16, 1.42) +
        text(0, 92, '世界中で愛される前向きな言葉！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'わがや が いちばん という にた ことば が せかい にも あるよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('楽しみを見つける心が大切！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        parkTreeIcon(0, -16, 1.42) +
        text(0, 92, 'どこにいても楽しく暮らせるよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'なれれば こっち の もの という まえむきな きもち が だいじ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 470, s: k2 });
    }
    return o;
  }
});

// ---------- 7. 正解とチャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    const t2 = cue(1) - 0.2;
    const o1 = clamp((t2 - t) / 0.45);
    if (o1 > 0.01) {
      let p1 = '';
      p1 += text(380, 215, 'せいかい！', { size: 54, w: 900, fill: C.redUi });
      p1 += g(
        card(1360, 185, { fill: '#fff', stroke: C.green, sw: 6 }) +
        `<circle cx="-565" cy="0" r="56" fill="${C.green}"/>` +
        text(-565, 4, '1', { size: 58, w: 900, fill: '#fff' }) +
        cozyHomeIcon(-425, 0, 0.88) +
        text(70, 4, '「なれて くらすと いちばん すきな ばしょに なる」でした！', { size: 29, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['「都」＝あこがれの町', C.accent],
        ['愛着で大好きな場所に', C.blueUi],
        ['楽しみを見つける心', C.ochre],
      ], t, 960, 565, { size: 29, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'じぶんの まちの すきな ばしょを 1つ はなそう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          parkTreeIcon(0, -56, 1.32) +
          text(0, 62, '① お気に入りの公園やお店は？', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'じぶん の まち の いい ところ を みつけて みよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          bakeryBreadIcon(0, -56, 1.32) +
          text(0, 62, '② すてきな「都」はすぐそば！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'こうえん や パンやさん、すてきな ばしょ を はなそうね', { size: 22, w: 700, fill: C.muted });
        p2 += g(c2, { x: 1340, y: 500, s: k2 });
      }
      p2 += kidShow('S', t, 145, 800, { s: 0.40, start: cue(1), bubble: false, pose: 'cheer' });
      p2 += kidShow('B', t, 1775, 805, { s: 0.42, start: cue(2), bubble: false, pose: 'wave' });
      o += `<g opacity="${o2}">${p2}</g>`;
    }
    return o;
  }
});

// ---------- 8. おわり（end） ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge(TOPIC, { fill: '#fffaf0', color: C.accent, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
