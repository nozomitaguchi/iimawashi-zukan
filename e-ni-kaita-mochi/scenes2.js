// ------------------------------------------------------------
// 絵に描いた餅
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function framedMochiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-44" y="-36" width="88" height="72" rx="8" fill="${C.ochre}" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-34" y="-26" width="68" height="52" rx="4" fill="#fffdf8" stroke="#4a3529" stroke-width="3"/>
    <ellipse cx="0" cy="8" rx="22" ry="12" fill="#f7f2e4" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="0" cy="-6" rx="15" ry="9" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="0" cy="-16" r="5" fill="${C.redUi}"/>
  </g>`;
}

function realMochiIcon(x, y, s = 1, t = 0) {
  const st = Math.sin(t * 2.5) * 3;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -16 -38 Q -20 -48 -12 -58 M 14 -38 Q 18 -48 10 -58" fill="none" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round" opacity="0.65" transform="translate(0 ${st})"/>
    <ellipse cx="0" cy="22" rx="46" ry="14" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4"/>
    <rect x="-28" y="-14" width="56" height="32" rx="12" fill="#fffdf8" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="0" cy="-16" rx="16" ry="10" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="-6" cy="0" rx="12" ry="5" fill="${C.ochre}" opacity="0.55"/>
  </g>`;
}

function paletteIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="40" ry="30" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-18" cy="-4" r="7" fill="${C.redUi}"/>
    <circle cx="-4" cy="-12" r="7" fill="${C.blueUi}"/>
    <circle cx="14" cy="-8" r="7" fill="${C.accent}"/>
    <circle cx="18" cy="12" r="7" fill="#fff" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function thinkOnlyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -30 4 C -42 4 -42 -18 -24 -18 C -20 -34 10 -34 16 -18 C 36 -18 38 4 24 4 Z" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="-10" cy="18" r="6" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-22" cy="30" r="4.5" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3"/>
    <text x="0" y="-6" font-size="22" font-weight="900" fill="${C.blueUi}" text-anchor="middle">計画…</text>
  </g>`;
}

function hardMochiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-32" y="-22" width="64" height="44" rx="8" fill="#e6dfd1" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -14 -22 L -4 -2 L -12 22 M 12 -22 L 4 0 L 14 22" fill="none" stroke="#69685f" stroke-width="3.5"/>
  </g>`;
}

function actionStarIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-38 11,-12 38,-12 16,6 24,34 0,18 -24,34 -16,6 -38,-12 -11,-12" fill="${C.yellow}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <text x="0" y="6" font-size="22" font-weight="900" fill="#4a3529" text-anchor="middle" dominant-baseline="middle">1歩</text>
  </g>`;
}

function scrollIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-40" y="-28" width="80" height="56" rx="6" fill="#fff5e0" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-48" y="-34" width="12" height="68" rx="5" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="36" y="-34" width="12" height="68" rx="5" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <text x="0" y="4" font-size="30" font-weight="900" fill="${C.ink}" text-anchor="middle" dominant-baseline="middle">画餅</text>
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
      text(-45, 14, '絵に描いた餅', { size: 76, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして おなかが いっぱいに ならないの？', { size: 33, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(framedMochiIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1740, 795, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「えに かいた もち」は どんな たとえ？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'おえかきが じょうず', sub: 'ほんもの みたいに かける？', icon: paletteIcon(0, -50, 0.98) },
      { n: '2', title: 'かんがえる だけで しない', sub: 'じっこう しないと 食べられない！', icon: thinkOnlyIcon(0, -48, 0.98) },
      { n: '3', title: 'かたくて かめない', sub: 'カチコチの おもち？', icon: hardMochiIcon(0, -50, 0.98) },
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
        text(0, 62, c.title, { size: 30, w: 900, fill: C.ink }) +
        text(0, 118, c.sub, { size: 23, w: 700, fill: C.muted });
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

// ---------- 4. 由来：紙の餅 vs 本物の餅（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('どんなに 上手に かいても、え の おもち は 食べられない！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('かみに かいた おもち（おなか 0%）', { fill: C.redUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        framedMochiIcon(0, -14, 1.32) +
        text(0, 92, 'みている だけじゃ たべられない！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'けいかく を たてる だけじゃ まだ やくに たたないよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('ほんもの の おもち（おなか 100%！）', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        realMochiIcon(0, -12, 1.30, t) +
        text(0, 92, 'じっさいに やって 初めて ほんものに！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'うごいて みる ことで ゆめ に ちかづくんだね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 36 });
    return o;
  }
});

// ---------- 5. 1分だけやってみる魔法（action） ----------
SCENES.push({
  id: 'action',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「あしたから…」を 1ぷん やってみると ほんものに へんしん！', { fill: C.accent, size: 33, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('あたま の なか だけ（絵に描いた餅）', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        thinkOnlyIcon(0, -16, 1.32) +
        text(0, 92, '「あしたから がんばるぞ！」で ストップ…', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'かんがえる だけだと なかなか まえへ すすまないよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('まずは 1ぷん だけ やってみる！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        actionStarIcon(0, -14, 1.32) +
        text(0, 92, 'ちいさな 1ぽで ほんものの もちに 変身！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'すこしでも やって みる と どんどん たのしく なるよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 36 });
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
        g(badge('ちゅうごく の ふるい ほん から！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        scrollIcon(0, -20, 1.32) +
        text(0, 92, '「画餅（がべい）は 飢えを 満たさない」', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'むかし の おはなし から にほんへ つたわったよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('2もじ で「画餅（がべい）」！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('画（え）＋ 餅（もち）＝ 画餅！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 0, y: -22 }) +
        text(0, 92, '「がべいに きす」なんて ことばも あるよ', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'けいかく と こうどう を セット に しようね', { size: 23, w: 700, fill: C.muted });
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
        thinkOnlyIcon(-425, 0, 0.85) +
        text(70, 4, '「かんがえる だけで じっこう しない こと」でした！', { size: 35, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['紙の餅は食べられない', C.accent],
        ['1分でも実行が大事', C.blueUi],
        ['中国古典「画餅」が由来', C.ochre],
      ], t, 960, 565, { size: 31, gap: 26, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'やりたいと おもった ことを、きょう 1つだけ ためしてみよう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          actionStarIcon(0, -56, 1.25) +
          text(0, 62, '① 1ぷん だけ やってみよう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'はじめる だけ で 絵 が ほんもの に なるよ！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          realMochiIcon(0, -56, 1.25, t) +
          text(0, 62, '② ちいさな 1ぽ が 宝物！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'できたら じぶんを いっぱい ほめてあげよう！', { size: 23, w: 700, fill: C.muted });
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
