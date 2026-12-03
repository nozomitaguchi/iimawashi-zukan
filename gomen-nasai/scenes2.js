// ------------------------------------------------------------
// ごめんなさいのひみつ（No.040）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function heartIcon(x, y, s = 1, col = C.redUi) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 32 C -46 4 -54 -36 -24 -44 C -8 -48 0 -32 0 -24 C 0 -32 8 -48 24 -44 C 54 -36 46 4 0 32 Z"
      fill="${col}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="-16" cy="-22" rx="7" ry="11" transform="rotate(-24 -16 -22)" fill="#fff" opacity="0.45"/>
  </g>`;
}

function maskIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -38 -16 L -28 -52 L -6 -24 L 6 -24 L 28 -52 L 38 -16 C 46 14 26 42 0 46 C -26 42 -46 14 -38 -16 Z"
      fill="#fffaf0" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -24 -42 L -12 -26 M 24 -42 L 12 -26" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
    <path d="M -24 -2 Q -14 -12 -4 -2 M 4 -2 Q 14 -12 24 -2" fill="none" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-22" cy="14" r="6" fill="${C.redUi}" opacity="0.7"/>
    <circle cx="22" cy="14" r="6" fill="${C.redUi}" opacity="0.7"/>
    <circle cx="0" cy="20" r="4" fill="#4a3529"/>
  </g>`;
}

function noodleBowlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -48 -4 Q -44 42 0 42 Q 44 42 48 -4 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="5"/>
    <rect x="-20" y="38" width="40" height="10" rx="4" fill="#3a6a8a" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="0" cy="-4" rx="48" ry="14" fill="#fff5d6" stroke="#4a3529" stroke-width="5"/>
    <path d="M -26 -6 Q -12 -14 0 -6 Q 14 2 26 -6" fill="none" stroke="#e8c06b" stroke-width="6" stroke-linecap="round"/>
    <path d="M -18 -24 Q -24 -36 -14 -46 M 0 -26 Q -6 -38 4 -48 M 18 -24 Q 12 -36 22 -46"
      fill="none" stroke="${C.muted}" stroke-width="4.5" stroke-linecap="round" opacity="0.75"/>
  </g>`;
}

function forgiveHeartIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="54" fill="${C.redSoft}" opacity="0.85"/>
    ${heartIcon(0, 6, 0.85, C.redUi)}
    <circle cx="-40" cy="-34" r="6" fill="${C.gold}"/>
    <circle cx="42" cy="-26" r="5" fill="${C.gold}"/>
    <path d="M 34 -44 L 34 -32 M 28 -38 L 40 -38" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function slidingDoorIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-64" y="-52" width="128" height="104" rx="8" fill="#d9b382" stroke="#4a3529" stroke-width="5"/>
    <rect x="-54" y="-42" width="50" height="84" fill="#fffaf0" stroke="#7a5a3a" stroke-width="4"/>
    <rect x="4" y="-42" width="50" height="84" fill="#fffaf0" stroke="#7a5a3a" stroke-width="4"/>
    <path d="M -54 -14 H -4 M -54 14 H -4 M -29 -42 V 42 M 4 -14 H 54 M 4 14 H 54 M 29 -42 V 42" stroke="#9e7b56" stroke-width="3"/>
    <rect x="-12" y="-6" width="6" height="18" rx="3" fill="#4a3529"/>
    <rect x="6" y="-6" width="6" height="18" rx="3" fill="#4a3529"/>
  </g>`;
}

function smilePairIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-38" cy="4" r="30" fill="${C.yellow}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-48" cy="-2" r="4" fill="#4a3529"/><circle cx="-28" cy="-2" r="4" fill="#4a3529"/>
    <path d="M -48 12 Q -38 22 -28 12" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <circle cx="38" cy="4" r="30" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="28" cy="-2" r="4" fill="#4a3529"/><circle cx="48" cy="-2" r="4" fill="#4a3529"/>
    <path d="M 28 12 Q 38 22 48 12" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    ${heartIcon(0, -30, 0.45, C.redUi)}
  </g>`;
}

function giftBowIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-42" y="-14" width="84" height="58" rx="10" fill="${C.yellow}" stroke="#4a3529" stroke-width="5"/>
    <rect x="-48" y="-26" width="96" height="20" rx="6" fill="#ffd970" stroke="#4a3529" stroke-width="5"/>
    <rect x="-9" y="-26" width="18" height="70" fill="${C.redUi}"/>
    <path d="M 0 -26 C -26 -54 -36 -26 -8 -26 M 0 -26 C 26 -54 36 -26 8 -26" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

// ---------- 2. 導入（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    const kCard = back(clamp((t - 0.4) / 0.6));
    o += g(
      card(1140, 320, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-128, -42, 'ご', { size: 28, w: 700, fill: C.muted }) +
      text(-26, -42, 'めん', { size: 28, w: 700, fill: C.muted }) +
      text(-78, 18, '御免', { size: 84, w: 900, fill: C.accent, ls: 0.12 }) +
      text(122, 22, 'なさい', { size: 70, w: 900, fill: C.ink, ls: 0.04 }) +
      text(0, 108, '「ごめん」って もともと どんな いみ だったの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(forgiveHeartIcon(0, 0, 0.92), { x: 1410, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1555, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1740, 770, { s: 0.50, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「ごめんなさい」の「ごめん」の いみは？', { fill: C.accent, size: 38, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'おめんを かぶる', sub: 'はずかしいから かおを かくす？', icon: maskIcon(0, -56, 1.05) },
      { n: '2', title: 'めんるいを たべる', sub: 'うどんを ごちそう する？', icon: noodleBowlIcon(0, -54, 1.05) },
      { n: '3', title: 'ゆるして ください', sub: '「ゆるしてね」という きもち！', icon: forgiveHeartIcon(0, -54, 0.95) },
    ];
    choices.forEach((c, i) => {
      const cx = 420 + i * 540, cy = 475;
      const st = cue(i + 1) - 0.15;
      const k = back(clamp((t - st) / 0.48));
      if (k <= 0.01) return;
      const active = curLine() === i + 1;
      const body = card(480, 345, { fill: '#fff', stroke: active ? C.gold : C.line, sw: active ? 7 : 3 }) +
        `<circle cx="-185" cy="-120" r="34" fill="${active ? C.gold : C.accent}"/>` +
        text(-185, -118, c.n, { size: 38, w: 900, fill: '#fff' }) +
        c.icon +
        text(0, 62, c.title, { size: 38, w: 900, fill: C.ink }) +
        text(0, 118, c.sub, { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: cx, y: cy, s: k });
    });
    const tEnd = cueE(3), tWait = cue(4) - tEnd;
    if (t >= tEnd && t < cue(4) && tWait > 0.2) {
      const remain = clamp(1 - (t - tEnd) / 3.2);
      o += countdownBar(960, 720, 720, 26, remain, { color: C.gold });
    }
    return o;
  }
});

// ---------- 4. 由来：御免＋なさい（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「御免（ごめん）」＋「なさい」＝ すなおな あやまり！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    // 左カード：「御免」のひみつ
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('かんじ「御免」の ひみつ', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        g(card(145, 114, { fill: '#fff', stroke: C.blueUi, sw: 4 }) + text(0, -10, '御', { size: 52, w: 900, fill: C.blueUi }) + text(0, 36, 'ていねい', { size: 22, w: 700, fill: C.muted }), { x: -195, y: -22 }) +
        text(-95, -22, '＋', { size: 50, w: 900, fill: C.ink }) +
        g(card(145, 114, { fill: '#fff', stroke: C.redUi, sw: 4 }) + text(0, -10, '免', { size: 52, w: 900, fill: C.redUi }) + text(0, 36, 'ゆるす', { size: 22, w: 700, fill: C.muted }), { x: 5, y: -22 }) +
        text(105, -22, '＝', { size: 50, w: 900, fill: C.ink }) +
        forgiveHeartIcon(210, -22, 0.92) +
        text(0, 88, '「どうか ゆるして ください！」', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'ていねいに ゆるしを おねがいする ことば', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    // 右カード：「なさい」がつくと…
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('「なさい」を つけると…', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        smilePairIcon(0, -20, 1.30) +
        text(0, 88, '「どうぞ ゆるしてね！」', { size: 35, w: 900, fill: C.ink }) +
        text(0, 136, 'すなおに きもちを つたえる あやまりに！', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 40 });
    return o;
  }
});

// ---------- 5. 昔の「ごめんください」（visit） ----------
SCENES.push({
  id: 'visit',
  draw(t) {
    let o = paperBg();
    o += pop(badge('むかしは いえを たずねる ときも「ごめんください！」', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.gold, sw: 5 }) +
        g(badge('いえを たずねる とき', { fill: C.gold, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        slidingDoorIcon(0, -22, 1.22) +
        text(0, 88, '「はいっても ゆるしてね！」', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'おじゃまする ときの ていねいな あいさつ', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('あやまる とき', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        forgiveHeartIcon(0, -22, 1.25) +
        text(0, 88, '「まちがえて ゆるしてね！」', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'どちらも あいてを おもいやる ことばなんだね', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 162);

    const k1 = back(clamp((t - 0.5) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('「ごめんなさい」', { fill: C.blueUi, size: 32, pad: 26 }), { x: 0, y: -145 }) +
        forgiveHeartIcon(0, -24, 1.25) +
        text(0, 92, 'あいてに「ゆるしてね」', { size: 35, w: 900, fill: C.ink }) +
        text(0, 142, 'すなおに あやまる ときの ことば', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.gold, sw: 5 }) +
        g(badge('「すみません」', { fill: C.gold, size: 32, pad: 26 }), { x: 0, y: -145 }) +
        giftBowIcon(0, -22, 1.35) +
        text(0, 92, 'じぶんの「きが すまない」', { size: 35, w: 900, fill: C.ink }) +
        text(0, 142, 'あやまる とき ＆ おれい の ときにも つかえるよ！', { size: 24, w: 700, fill: C.muted });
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
        card(1340, 185, { fill: '#fff', stroke: C.green, sw: 6 }) +
        `<circle cx="-555" cy="0" r="56" fill="${C.green}"/>` +
        text(-555, 4, '3', { size: 58, w: 900, fill: '#fff' }) +
        forgiveHeartIcon(-420, 0, 0.72) +
        text(70, 4, '「ゆるして ください」という こと だから！', { size: 42, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['免＝ゆるす', C.accent],
        ['ごめんくださいも仲間', C.blueUi],
        ['すなおに 伝えよう', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.gold, size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'まちがえちゃった とき、やさしく つたえあってみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          forgiveHeartIcon(0, -68, 1.08) +
          text(0, 62, '① めを みて「ごめんなさい」', { size: 35, w: 900, fill: C.ink }) +
          text(0, 118, 'すなおな きもちが しっかり とどくよ！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          smilePairIcon(0, -66, 1.18) +
          text(0, 62, '② いわれたら ニコッと「いいよ！」', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'ふたりとも あったかい きもちに なれるね！', { size: 25, w: 700, fill: C.muted });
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
    out += g(badge(EPISODE_NO + ' ｜ ' + TOPIC, { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
