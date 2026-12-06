// ------------------------------------------------------------
// はさみ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function scissorsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-10" y1="8" x2="22" y2="-16" stroke="#6c757d" stroke-width="5" stroke-linecap="round"/>
    <line x1="-10" y1="-8" x2="22" y2="16" stroke="#6c757d" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-15" cy="-12" r="8" fill="none" stroke="${C.redUi}" stroke-width="4"/>
    <circle cx="-15" cy="12" r="8" fill="none" stroke="${C.blueUi}" stroke-width="4"/>
    <circle cx="4" cy="0" r="3.5" fill="${C.gold}" stroke="#4a3529" stroke-width="2"/>
  </g>`;
}

function paperEdgeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="-20" width="40" height="40" rx="3" fill="#fffaf0" stroke="#4a3529" stroke-width="3"/>
    <line x1="12" y1="-20" x2="12" y2="20" stroke="${C.redUi}" stroke-width="3.5" stroke-dasharray="5 4"/>
  </g>`;
}

function leafPileIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -20 12 Q -10 -18 18 -14 Q 14 14 -20 12 Z" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.5"/>
    <path d="M -18 10 L 10 -8" stroke="${C.accent}" stroke-width="2.5" stroke-linecap="round"/>
  </g>`;
}

function uScissorsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -20 0 C -20 -16 2 -16 20 -12" fill="none" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M -20 0 C -20 16 2 16 20 12" fill="none" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 6 -13 L 22 -8 L 6 -6 Z" fill="#adb5bd" stroke="#4a3529" stroke-width="2"/>
    <path d="M 6 13 L 22 8 L 6 6 Z" fill="#adb5bd" stroke="#4a3529" stroke-width="2"/>
  </g>`;
}

function crabClawIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="6" rx="18" ry="12" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -14 0 C -24 -10 -22 -22 -12 -18 C -8 -16 -12 -10 -8 -6" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <path d="M 14 0 C 24 -10 22 -22 12 -18 C 8 -16 12 -10 8 -6" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-6" cy="2" r="2.2" fill="#fff"/>
    <circle cx="6" cy="2" r="2.2" fill="#fff"/>
  </g>`;
}

function safePassIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-24" y="-14" width="48" height="28" rx="14" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.5"/>
    <path d="M -12 0 H 12 M 4 -7 L 12 0 L 4 7" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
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
      g(badge('きょうの せいかつことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'はさみ', { size: 64, w: 900, fill: C.accent, ls: 0.06 }) +
      text(0, 108, '切る道具なのになぜ「はさみ」？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(scissorsIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「はさみ」という なまえの わけは どれ？', { fill: C.accent, size: 32, pad: 32 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '2枚の刃で紙を「挟む」', sub: 'うえ と した から ぎゅっ！', icon: scissorsIcon(0, -48, 0.98) },
      { n: '2', title: '端っこだけを切る道具', sub: 'はしっこ せんよう？', icon: paperEdgeIcon(0, -48, 0.98) },
      { n: '3', title: '葉っぱを集める道具', sub: 'はっぱ を あつめる？', icon: leafPileIcon(0, -48, 0.98) },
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
        text(0, 62, c.title, { size: 25, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：2枚の刃で上下から「挟む」しくみ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('上下から2枚の刃で「挟む」力でスパッと切れるよ！', { fill: C.blueUi, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('包丁は1枚、はさみは2枚の刃！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        scissorsIcon(0, -14, 1.42) +
        text(0, 92, '上下からぎゅっと挟んで切る！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, '2まい の は が すれちがう ちから で スパッと きれるんだ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('「挟む」道具 →「はさみ」！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        crabClawIcon(0, -14, 1.42) +
        text(0, 92, 'しくみがそのまま名前に！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'はさむ どうぐ だから そのまま「はさみ」と よぶように なったよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 30 });
    return o;
  }
});

// ---------- 5. 深掘り：和ばさみ（U字）vs 洋ばさみ（X字）（blade） ----------
SCENES.push({
  id: 'blade',
  draw(t) {
    let o = paperBg();
    o += pop(badge('昔のU字「にぎりばさみ」と今のX字「洋ばさみ」！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 昔の「にぎりばさみ」（Uの字）', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -136 }) +
        uScissorsIcon(0, -14, 1.42) +
        text(0, 92, 'バネの力でパチッと切る和ばさみ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'むかし の にほん では ユーのじ を て で にぎって つかったよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 今の「洋ばさみ」（Xの字）', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        scissorsIcon(0, -14, 1.42) +
        text(0, 92, 'ネジを支点に「てこ」の力で軽く！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'エックスのじ は てこ の ちえ で かるく スパッと きれるんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 30 });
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
        g(badge('カニのハサミも同じ由来！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        crabClawIcon(0, -16, 1.42) +
        text(0, 92, 'ぎゅっと挟む形がそっくり！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'いきもの の ハサミ も おなじ しくみ から ついた なまえ だよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('渡すときは刃先を自分に向けて！', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -145 }) +
        safePassIcon(0, -16, 1.42) +
        text(0, 92, '安全に使って工作を楽しもう！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'あいて を きずつけない やさしい マナー を まもって つかおうね', { size: 19, w: 700, fill: C.muted });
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
        scissorsIcon(-425, 0, 0.88) +
        text(70, 4, '「2まいの は で かみを『はさむ』から」でした！', { size: 31, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['2枚の刃で挟んで切る', C.accent],
        ['てこの原理の洋ばさみ', C.blueUi],
        ['安全に渡すマナー', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'はさみは もちてを あいてに むけて わたしてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          safePassIcon(0, -56, 1.32) +
          text(0, 62, '① 持ち手を相手に向けて渡そう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'はさき は とじて じぶん の ほう に むける よ', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          scissorsIcon(0, -56, 1.32) +
          text(0, 62, '② 思いやりのマナーが身につく！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'かっこいい つかいかた で こうさく を たのしもう！', { size: 21, w: 700, fill: C.muted });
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
