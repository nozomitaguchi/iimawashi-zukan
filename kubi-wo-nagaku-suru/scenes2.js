// ------------------------------------------------------------
// 首を長くして待つ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function giraffeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -14 38 L -8 -24 L 8 -24 L 14 38 Z" fill="#f3c563" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="4" cy="-28" rx="22" ry="15" fill="#f3c563" stroke="#4a3529" stroke-width="4"/>
    <line x1="-8" y1="-40" x2="-12" y2="-54" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <line x1="6" y1="-41" x2="8" y2="-55" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-12" cy="-55" r="4.5" fill="${C.ochre}"/>
    <circle cx="8" cy="-56" r="4.5" fill="${C.ochre}"/>
    <circle cx="-2" cy="0" r="5" fill="${C.ochre}"/>
    <circle cx="5" cy="18" r="5.5" fill="${C.ochre}"/>
    <circle cx="12" cy="-30" r="3.5" fill="#1e1d19"/>
    <path d="M 16 -22 Q 22 -20 24 -24" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function neckStretchIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-12" r="20" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <path d="M -10 8 L -10 26 M 10 8 L 10 26" stroke="#4a3529" stroke-width="4"/>
    <path d="M -26 38 Q 0 18 26 38" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -30 -8 Q -38 -18 -26 -28" fill="none" stroke="${C.accent}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 30 -8 Q 38 -18 26 -28" fill="none" stroke="${C.accent}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="-7" cy="-14" r="3" fill="#1e1d19"/><circle cx="7" cy="-14" r="3" fill="#1e1d19"/>
    <path d="M -5 -4 Q 0 1 5 -4" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function calendarExcitedIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-34" y="-28" width="68" height="62" rx="10" fill="#fffdf8" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -34 -10 H 34" stroke="#4a3529" stroke-width="4"/>
    <rect x="-34" y="-28" width="68" height="18" rx="8" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
    <line x1="-16" y1="-36" x2="-16" y2="-20" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <line x1="16" y1="-36" x2="16" y2="-20" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <path d="M 0 -2 L 4 8 L 15 9 L 7 16 L 9 27 L 0 21 L -9 27 L -7 16 L -15 9 L -4 8 Z" fill="${C.gold}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}

function lookFarIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-24,-10 44,-36 44,16" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3" stroke-dasharray="6 5"/>
    <circle cx="-30" cy="-12" r="16" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <path d="M -38 4 L -22 4 L -20 34 L -40 34 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="-24" cy="-14" r="3" fill="#1e1d19"/>
    <path d="M 28 -18 L 36 -10 L 28 -2" fill="none" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="4" y1="-10" x2="34" y2="-10" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

function craneIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-14" cy="18" rx="26" ry="16" fill="#fffdf8" stroke="#4a3529" stroke-width="4"/>
    <path d="M 6 12 Q 18 -14 14 -34" fill="none" stroke="#4a3529" stroke-width="11" stroke-linecap="round"/>
    <path d="M 6 12 Q 18 -14 14 -34" fill="none" stroke="#fffdf8" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="16" cy="-36" r="8" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="17" cy="-41" r="4" fill="${C.redUi}"/>
    <polygon points="24,-37 38,-34 24,-31" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.5"/>
    <path d="M -34 18 L -46 8 M -32 22 L -46 24" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function windowWaitIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-36" y="-32" width="72" height="64" rx="8" fill="${C.blueSoft}" stroke="${C.ochre}" stroke-width="5"/>
    <line x1="0" y1="-32" x2="0" y2="32" stroke="${C.ochre}" stroke-width="4.5"/>
    <line x1="-36" y1="0" x2="36" y2="0" stroke="${C.ochre}" stroke-width="4.5"/>
    <circle cx="18" cy="-14" r="9" fill="${C.gold}"/>
    <path d="M -28 24 Q -12 8 4 24" fill="${C.accent}" stroke="#4a3529" stroke-width="3"/>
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
      text(-45, 14, '首を長くして待つ', { size: 68, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'ほんとうに キリンみたいに のびちゃうの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(giraffeIcon(0, 6, 1.05), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「くびを ながくして まつ」は どんな きもち？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'くびの たいそうをする', sub: 'ぐるぐる ストレッチ？', icon: neckStretchIcon(0, -50, 0.98) },
      { n: '2', title: 'キリンに へんしんしたい', sub: 'ほんとうに のばす？', icon: giraffeIcon(0, -44, 0.88) },
      { n: '3', title: 'たのしみに まちわびる', sub: 'まだかな ワクワク！', icon: calendarExcitedIcon(0, -50, 0.98) },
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
        text(0, 62, c.title, { size: 29, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：遠くをのぞきこむ姿（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('とおくを みようと せのびして くびを のばす すがた！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('まだかな、まだかな…！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        lookFarIcon(0, -14, 1.32) +
        text(0, 92, 'せのび して とおくを のぞきこむ！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'だいすきな ひとを はやく 見つけたい すがた だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('とても たのしみに 待つ！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        calendarExcitedIcon(0, -14, 1.32) +
        text(0, 92, '「首を長くして待つ」に なったよ', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'ワクワク まちわびる 気もちの たとえ なんだね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 36 });
    return o;
  }
});

// ---------- 5. 深掘り：しぐさと気持ち（pose） ----------
SCENES.push({
  id: 'pose',
  draw(t) {
    let o = paperBg();
    o += pop(badge('からだの うごきと こころの ワクワクが ぴったり！', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① まどから そとを みる とき', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        windowWaitIcon(0, -14, 1.32) +
        text(0, 92, 'じゅんばん待ちの れつでも つい せのび！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'たのしみな とき ほど からだが まえに のびるね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② えんそく・おたんじょうび', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        calendarExcitedIcon(0, -14, 1.32) +
        text(0, 92, 'ワクワクが つたわる かわいい ことば！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'まって いる じかんも たのしく なっちゃうね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 35 });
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
        g(badge('にた ことば「鶴首（かくしゅ）」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        craneIcon(0, -14, 1.32) +
        text(0, 92, 'ツルみたいに 首を のばして 待つ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, '「つるくび」「かくしゅ」とも よむ んだよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('からだの パーツの ことば', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('首を長くする ／ 目が回る ／ 胸がいっぱい', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -22 }) +
        text(0, 92, 'からだの しぐさで きもちが わかる！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'にほんご には たのしい ことばが いっぱい あるよ', { size: 22, w: 700, fill: C.muted });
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
        text(-565, 4, '3', { size: 58, w: 900, fill: '#fff' }) +
        calendarExcitedIcon(-425, 0, 0.85) +
        text(70, 4, '「とても たのしみに まちわびる こと」でした！', { size: 35, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['せのびして遠くを見る', C.accent],
        ['ワクワク待ちわびる', C.blueUi],
        ['鶴首（かくしゅ）ともいう', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'いま たのしみに まっている ことを かぞくに はなそう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          calendarExcitedIcon(0, -56, 1.25) +
          text(0, 62, '① 楽しみな 予定を 話そう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, '「くびを ながくして まってるよ！」と つたえよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          windowWaitIcon(0, -56, 1.25) +
          text(0, 62, '② 待つ時間も ワクワク！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'みんなで はなすと もっと たのしく なるよ！', { size: 23, w: 700, fill: C.muted });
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
