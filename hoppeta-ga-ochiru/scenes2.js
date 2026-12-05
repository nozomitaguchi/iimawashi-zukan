// ------------------------------------------------------------
// ほっぺたが落ちる
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function cakeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -38 26 L -38 -12 L 38 -2 L 38 26 Z" fill="#fffdf8" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -38 4 H 38" stroke="${C.redUi}" stroke-width="7"/>
    <path d="M -38 -12 L 10 -30 L 38 -2 Z" fill="#fff5e6" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="-4" cy="-24" r="12" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -9 -34 L -4 -30 L 2 -35" fill="none" stroke="${C.accent}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="28" cy="-22" r="4" fill="${C.gold}"/>
  </g>`;
}

function cheekSmileIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="30" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-16" cy="8" r="9" fill="#f7a098" fill-opacity="0.8"/>
    <circle cx="16" cy="8" r="9" fill="#f7a098" fill-opacity="0.8"/>
    <path d="M -14 -8 Q -10 -14 -6 -8 M 6 -8 Q 10 -14 14 -8" fill="none" stroke="#4a3529" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M -10 8 Q 0 18 10 8" fill="none" stroke="#4a3529" stroke-width="3.8" stroke-linecap="round"/>
    <ellipse cx="-26" cy="14" rx="10" ry="12" fill="#f6cfa6" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="26" cy="14" rx="10" ry="12" fill="#f6cfa6" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function pinchCheekIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="28" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <path d="M 24 2 Q 38 6 24 16" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-9" cy="-6" r="3.5" fill="#1e1d19"/><circle cx="9" cy="-6" r="3.5" fill="#1e1d19"/>
    <circle cx="0" cy="10" r="5" fill="${C.redUi}"/>
    <path d="M 32 -4 L 44 -10 M 34 12 L 46 16" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function sleepyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-4" cy="4" r="28" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <path d="M -16 0 H -6 M 2 0 H 12" stroke="#4a3529" stroke-width="3.8" stroke-linecap="round"/>
    <circle cx="-4" cy="14" r="4" fill="#4a3529"/>
    <text x="26" y="-14" font-size="24" font-weight="900" fill="${C.blueUi}" text-anchor="middle">Z</text>
    <text x="38" y="-28" font-size="18" font-weight="900" fill="${C.blueUi}" text-anchor="middle">z</text>
  </g>`;
}

function tsuzumiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -32 -22 L 32 -22 L 12 0 L 32 22 L -32 22 L -12 0 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="0" cy="-22" rx="32" ry="9" fill="#fff5e0" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="0" cy="22" rx="32" ry="9" fill="#fff5e0" stroke="#4a3529" stroke-width="4"/>
    <line x1="-22" y1="-16" x2="-22" y2="16" stroke="${C.redUi}" stroke-width="4"/>
    <line x1="22" y1="-16" x2="22" y2="16" stroke="${C.redUi}" stroke-width="4"/>
    <line x1="-14" y1="0" x2="14" y2="0" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function happyTableIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="14" rx="44" ry="18" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -22 8 Q 0 -10 22 8 Z" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -12 -14 Q -14 -24 -8 -28 M 0 -18 Q 2 -28 8 -32 M 12 -14 Q 14 -24 20 -28" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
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
      text(-45, 14, 'ほっぺたが落ちる', { size: 68, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'ほんとうに ぽろっと おちちゃうの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(cakeIcon(0, 6, 1.08), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「ほっぺたが おちる」は どんな ときの ことば？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'びっくり するほど おいしい', sub: 'とろける くらいの 味！', icon: cakeIcon(0, -48, 0.98) },
      { n: '2', title: 'ほっぺたを つよく つねった', sub: 'いたたた…の とき？', icon: pinchCheekIcon(0, -50, 0.98) },
      { n: '3', title: 'ねむくて うとうと する', sub: 'すやすや おひるね？', icon: sleepyIcon(0, -50, 0.98) },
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

// ---------- 4. 由来：ほっぺがゆるむほど幸せ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('おいしくて ほっぺの ちからが ふっと ゆるむ しあわせ！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('うっとり とろける！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        cheekSmileIcon(0, -14, 1.32) +
        text(0, 92, 'ほっぺたの ちからが ふっと ぬける！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, '落ちそうなくらい ニコッと ゆるむ イメージだよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('とびきり おいしい！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        cakeIcon(0, -10, 1.35) +
        text(0, 92, '「ほっぺたが落ちる」って 言うよ', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'ほんとうに 落ちる わけじゃなく うれしさの たとえ！', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 35 });
    return o;
  }
});

// ---------- 5. 深掘り：うれしさが伝わる（smile） ----------
SCENES.push({
  id: 'smile',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「ほっぺが おちそう！」で うれしさが もっと つたわる！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① しぜんに ほっぺに 手をあてる', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        cheekSmileIcon(0, -14, 1.32) +
        text(0, 92, 'ニコッと えがお に なっちゃうね！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, '「おいしい！」の パワーアップ ことば なんだよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② つくって くれた人も にっこり', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        happyTableIcon(0, -14, 1.32) +
        text(0, 92, 'しょくたく が もっと あたたかく なる！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'ありがとう の きもち も いっしょに つたわるよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 34 });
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
        g(badge('「舌鼓（したづつみ）を打つ」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        tsuzumiIcon(0, -18, 1.32) +
        text(0, 92, 'したを ポンと ならす ようす から！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'つづみ の 音みたいに ならす ほど おいしい 意味だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('おいしい の ひょうげん いろいろ', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('ほっぺが落ちる ／ 舌鼓を打つ ／ 絶品', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -22 }) +
        text(0, 92, 'たのしい ことば が たくさん あるよ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'にほんご は 味を つたえる のが とっても 上手だね', { size: 22, w: 700, fill: C.muted });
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
        cakeIcon(-425, 0, 0.85) +
        text(70, 4, '「びっくり するほど おいしい こと」でした！', { size: 35, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['ほっぺがゆるむ幸せ', C.accent],
        ['うれしさが伝わる', C.blueUi],
        ['舌鼓を打つも仲間', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おいしい ごはんに「ほっぺが おちそう！」と いってみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          cheekSmileIcon(0, -56, 1.25) +
          text(0, 62, '① ほっぺに 手をあてて言おう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, '「ほっぺが おちそう！」って ニコッと つたえよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          happyTableIcon(0, -56, 1.25) +
          text(0, 62, '② おうちの人も にっこり！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'つくって くれた ひとが きっと すごく うれしいよ！', { size: 22, w: 700, fill: C.muted });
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
