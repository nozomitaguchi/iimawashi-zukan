// ------------------------------------------------------------
// 胸がいっぱい
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function heartCupIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -26 -2 H 26 L 20 32 Q 0 38 -20 32 Z" fill="#fffdf8" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 24 4 Q 40 4 40 16 Q 40 26 22 26" fill="none" stroke="#4a3529" stroke-width="4"/>
    <path d="M -18 -4 C -18 -20 0 -22 0 -10 C 0 -22 18 -20 18 -4 C 18 10 0 20 0 20 C 0 20 -18 10 -18 -4 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-24" cy="-24" r="4.5" fill="${C.gold}"/>
    <circle cx="24" cy="-26" r="5" fill="${C.gold}"/>
  </g>`;
}

function waterCupIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -24 -28 H 24 L 18 32 H -18 Z" fill="#fffdf8" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -21 -4 Q 0 -10 21 -4 L 18 32 H -18 Z" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="-6" cy="14" r="4" fill="#fff"/>
    <circle cx="8" cy="4" r="3" fill="#fff"/>
  </g>`;
}

function pocketCandyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -30 -16 H 30 V 14 Q 30 34 0 34 Q -30 34 -30 14 Z" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-10" cy="-18" r="11" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="12" cy="-16" r="11" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="-22" y1="-4" x2="22" y2="-4" stroke="#4a3529" stroke-width="3" stroke-dasharray="6 4"/>
  </g>`;
}

function warmGlowHeartIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="38" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3" stroke-dasharray="6 5"/>
    <path d="M -22 -4 C -22 -22 0 -24 0 -10 C 0 -24 22 -22 22 -4 C 22 14 0 26 0 26 C 0 26 -22 14 -22 -4 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function musicHeartIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -24 2 C -24 -16 -2 -18 -2 -4 C -2 -18 20 -16 20 2 C 20 18 -2 30 -2 30 C -2 30 -24 18 -24 2 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
    <path d="M 24 -26 L 24 -4 M 24 -26 L 38 -30 L 38 -8" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="20" cy="-4" r="5" fill="${C.accent}"/><circle cx="34" cy="-8" r="5" fill="${C.accent}"/>
  </g>`;
}

function riceBowlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -32 0 Q 0 -28 32 0 Z" fill="#fffdf8" stroke="#4a3529" stroke-width="4"/>
    <path d="M -36 0 H 36 Q 30 30 0 30 Q -30 30 -36 0 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <rect x="-14" y="28" width="28" height="8" rx="3" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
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
      g(badge('きょうの いいまわし', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '胸がいっぱい', { size: 74, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, '「おなかが いっぱい」と どう ちがうの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(heartCupIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 795, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「むねが いっぱい」は どんな きもち？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'こころが あふれそう！', sub: 'うれしさ や かんどう', icon: heartCupIcon(0, -48, 0.98) },
      { n: '2', title: 'おみずを たくさん のんだ', sub: 'ごくごく たぷたぷ？', icon: waterCupIcon(0, -50, 0.96) },
      { n: '3', title: 'ポケットに おかしが満タン', sub: 'あまい おやつ？', icon: pocketCandyIcon(0, -48, 0.96) },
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
        text(0, 62, c.title, { size: 28, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：心のうつわが満タン（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('むかしから、こころや きもちは「むね」に あると かんがえたよ！', { fill: C.blueUi, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('うれしい！が ぎゅっと 満タン', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        heartCupIcon(0, -14, 1.32) +
        text(0, 92, 'むねが ぽかぽか いっぱいに なる！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'たべもの じゃなく、たいせつな きもちが あふれるよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('かなしさ・さみしさ の ときも', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        warmGlowHeartIcon(0, -14, 1.28) +
        text(0, 92, 'ことばが でない ほどの きもち！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'つよい かんどう や かなしみ にも 使う ことばだよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 34 });
    return o;
  }
});

// ---------- 5. 深掘り：ぽかぽかあたたかい気持ち（heart） ----------
SCENES.push({
  id: 'heart',
  draw(t) {
    let o = paperBg();
    o += pop(badge('がんばった とき、やさしく された とき、むねが ぽかぽか！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① はっぴょうかい や やさしさ', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        musicHeartIcon(0, -14, 1.32) +
        text(0, 92, 'むねが あつく なって じーん！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'おともだち の やさしさ に うれしく なる 瞬間だね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('②「むねが いっぱい だよ」', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        warmGlowHeartIcon(0, -14, 1.28) +
        text(0, 92, 'すてきな きもちが あいてに とどく！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'ありがとう を こめて つたえると 心も あたたまるよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 34 });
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
        g(badge('「胸をなでおろす」＝ ホッと安心', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        warmGlowHeartIcon(0, -18, 1.25) +
        text(0, 92, 'しんぱい が とけて ほっと する！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'むねを さすって おちつく すがた から 生まれたよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('「胸がおどる」＝ ワクワク♪', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        musicHeartIcon(0, -18, 1.28) +
        text(0, 92, 'むねの ドキドキを たとえた ことば！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'あたたかさ や たのしさ を じょうずに 表しているね', { size: 22, w: 700, fill: C.muted });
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
        heartCupIcon(-425, 0, 0.85) +
        text(70, 4, '「うれしさや かんどうで こころが あふれそう」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['心のうつわが満タン', C.accent],
        ['ぽかぽかの感動', C.blueUi],
        ['胸がおどるも仲間', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'さいきん ぽかぽか うれしかった ことを おもいだしてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          heartCupIcon(0, -56, 1.25) +
          text(0, 62, '① うれしい思い出を 話す', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'かぞく と いっしょに ふりかえって みよう！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          warmGlowHeartIcon(0, -56, 1.22) +
          text(0, 62, '② 心もまた ぽかぽかに！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'おもいだす だけで また あったかく なるよ！', { size: 23, w: 700, fill: C.muted });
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
