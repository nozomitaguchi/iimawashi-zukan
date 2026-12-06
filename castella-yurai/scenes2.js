// ------------------------------------------------------------
// カステラ の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function castellaSliceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-46" y="-22" width="92" height="54" rx="8" fill="${C.yellow}" stroke="#4a3529" stroke-width="5"/>
    <rect x="-46" y="-26" width="92" height="14" rx="6" fill="#8c4e24" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-46" y="24" width="92" height="10" rx="4" fill="#8c4e24" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-24" cy="30" r="3" fill="#fff"/><circle cx="0" cy="30" r="3" fill="#fff"/><circle cx="24" cy="30" r="3" fill="#fff"/>
  </g>`;
}

function shinySunIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="26" fill="${C.yellow}" stroke="${C.ochre}" stroke-width="5"/>
    <path d="M 0 -42 V -32 M 0 32 V 42 M -42 0 H -32 M 32 0 H 42 M -30 -30 L -22 -22 M 22 22 L 30 30 M 30 -30 L 22 -22 M -22 22 L -30 30" stroke="${C.ochre}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function castleCrownIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-38" y="-12" width="76" height="48" rx="6" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="5"/>
    <path d="M -38 -12 V -30 H -22 V -18 H -8 V -30 H 8 V -18 H 22 V -30 H 38 V -12 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M -12 36 V 12 A 12 12 0 0 1 12 12 V 36 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function eggBowlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -44 0 H 44 C 42 28 24 38 0 38 C -24 38 -42 28 -44 0 Z" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="5"/>
    <ellipse cx="-14" cy="-12" rx="14" ry="18" fill="#fff" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="14" cy="-10" rx="14" ry="18" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function sailShipIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -46 16 H 46 L 32 36 H -32 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="0" y1="-38" x2="0" y2="16" stroke="#4a3529" stroke-width="5"/>
    <path d="M 0 -36 L 34 6 H 0 Z" fill="#fff" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -2 -28 L -32 8 H -2 Z" fill="${C.redSoft}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
  </g>`;
}

function sugarCrystalsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-24,-10 -8,-26 8,-10 -8,6" fill="#fff" stroke="${C.ochre}" stroke-width="4.5"/>
    <polygon points="8,4 24,-12 40,4 24,20" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="4.5"/>
    <polygon points="-38,14 -24,0 -10,14 -24,28" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="4"/>
    <polygon points="-4,20 10,8 22,22 8,34" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>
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
      g(badge('きょうの ことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-40, 14, 'カステラ の ひみつ', { size: 74, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'じつは とおい がいこくの ばしょの なまえ！？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(castellaSliceIcon(0, 0, 1.02), { x: 1475, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1615, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 32 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「カステラ」の なまえは なにから きた？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'てらてら ひかる', sub: 'おひさま みたいに ひかる？', icon: shinySunIcon(0, -52, 1.02) },
      { n: '2', title: 'ヨーロッパの おうこく', sub: 'カスティーリャ おうこく！', icon: castleCrownIcon(0, -52, 1.02) },
      { n: '3', title: 'たまごを かすかに', sub: 'すこしだけ まぜて やく？', icon: eggBowlIcon(0, -52, 1.02) },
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
        text(0, 62, c.title, { size: 33, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：カスティーリャ王国→長崎（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('スペインの「カスティーリャ王国」から 長崎へ！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('うみ を わたって とどいた！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        sailShipIcon(0, -22, 1.35) +
        text(0, 88, 'ポルトガル の ふね が 長崎へ！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, '16せいき に「カスティーリャのパン」が つたわった', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('なまえ の へんしん！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('カスティーリャ', { fill: C.ochre, color: '#fff', size: 30, pad: 22 }), { x: -165, y: -22 }) +
        arrow(-38, -22, 34, -22, { color: C.accent, width: 9, head: 20 }) +
        g(badge('カステラ', { fill: C.redUi, size: 34, pad: 24 }), { x: 155, y: -22 }) +
        text(0, 88, 'おうこく の なまえ が おかし に！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, 'ききまちがい や なまり で いまの なまえに なったよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 40 });
    return o;
  }
});

// ---------- 5. 長崎での進化（nagasaki） ----------
SCENES.push({
  id: 'nagasaki',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ながさき の しょくにん が にほん流 に しんか！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('しっとり ふわふわ の ひみつ', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -136 }) +
        castellaSliceIcon(0, -20, 1.38) +
        text(0, 88, 'たまご と みずあめ で しっとり！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, 'にほん の しょくにん が くふう を かさねたよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('そこ に キラキラ ザラメ！', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        sugarCrystalsIcon(0, -20, 1.35) +
        text(0, 88, 'シャリッと あまい アクセント！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'ながさき うまれ の にほん だけの おいしさ！', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 40 });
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
        g(badge('にほん オリジナル の おかし！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -145 }) +
        castellaSliceIcon(0, -22, 1.38) +
        text(0, 92, 'ポルトガル では そのまま つうじない！？', { size: 30, w: 900, fill: C.ink }) +
        text(0, 142, 'ながさき で どくじ に しんか した にほん の おかし', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('400ねん いじょう の れきし！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -145 }) +
        castleCrownIcon(0, -22, 1.38) +
        text(0, 92, 'ながさき には しにせ の おみせ も！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 142, 'えどじだい から ずっと 愛され つづけて いるんだよ', { size: 23, w: 700, fill: C.muted });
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
        text(-565, 4, '2', { size: 58, w: 900, fill: '#fff' }) +
        castleCrownIcon(-425, 0, 0.85) +
        text(70, 4, '「ヨーロッパに あった おうこくの なまえ」でした！', { size: 36, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['カスティーリャ王国', C.accent],
        ['ポルトガル船で長崎へ', C.blueUi],
        ['日本独自のザラメ進化', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'つぎ に カステラ を たべる とき、そこ の ザラメ も さがしてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          sugarCrystalsIcon(0, -64, 1.25) +
          text(0, 62, '① シャリッと ザラメ を はっけん', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'かみ を はがす とき の おたのしみ だよ！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          sailShipIcon(0, -64, 1.22) +
          text(0, 62, '② ちず で 長崎 と ヨーロッパ', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'とおい たび を おもいうかべて たべよう！', { size: 25, w: 700, fill: C.muted });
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
