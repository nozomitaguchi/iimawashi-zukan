// ------------------------------------------------------------
// 顔が広い
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function networkCircleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="0" x2="-28" y2="-22" stroke="${C.accent}" stroke-width="4"/>
    <line x1="0" y1="0" x2="28" y2="-22" stroke="${C.blueUi}" stroke-width="4"/>
    <line x1="0" y1="0" x2="-28" y2="22" stroke="${C.ochre}" stroke-width="4"/>
    <line x1="0" y1="0" x2="28" y2="22" stroke="${C.redUi}" stroke-width="4"/>
    <circle cx="0" cy="0" r="14" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-28" cy="-22" r="10" fill="#fde3c8" stroke="#4a3529" stroke-width="3"/>
    <circle cx="28" cy="-22" r="10" fill="#fde3c8" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-28" cy="22" r="10" fill="#fde3c8" stroke="#4a3529" stroke-width="3"/>
    <circle cx="28" cy="22" r="10" fill="#fde3c8" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function rulerFaceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-6" r="26" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-9" cy="-10" r="3.5" fill="#1e1d19"/><circle cx="9" cy="-10" r="3.5" fill="#1e1d19"/>
    <path d="M -8 2 Q 0 10 8 2" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="-34" y="20" width="68" height="14" rx="4" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="-20" y1="20" x2="-20" y2="28" stroke="#4a3529" stroke-width="2.5"/>
    <line x1="0" y1="20" x2="0" y2="30" stroke="#4a3529" stroke-width="2.5"/>
    <line x1="20" y1="20" x2="20" y2="28" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function washFaceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="4" r="24" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-22" cy="-16" r="10" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="22" cy="-18" r="12" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="4" cy="-24" r="9" fill="#fffdf8" stroke="${C.blueUi}" stroke-width="3"/>
    <path d="M -10 2 Q -6 -4 -2 2 M 2 2 Q 6 -4 10 2" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function greetWaveIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-52" y="-26" width="104" height="46" rx="14" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4"/>
    <polygon points="-10,20 4,20 -8,34" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.5" stroke-linejoin="round"/>
    <text x="0" y="-1" font-size="18" font-weight="900" fill="${C.accent}" text-anchor="middle" dominant-baseline="middle">おはよう！</text>
  </g>`;
}

function townFriendsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -36 22 V -4 L -16 -22 L 4 -4 V 22 Z" fill="#fffdf8" stroke="#4a3529" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M 4 22 V 0 L 22 -16 L 40 0 V 22 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.8" stroke-linejoin="round"/>
    <circle cx="-16" cy="8" r="6" fill="${C.redUi}"/>
    <circle cx="22" cy="10" r="6" fill="${C.blueUi}"/>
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
      text(-45, 14, '顔が広い', { size: 78, w: 900, fill: C.accent, ls: 0.06 }) +
      text(0, 108, 'ほんとうに かおが おおきい ひとのこと？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(rulerFaceIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「かおが ひろい」は どんな ひとのこと？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'かおのサイズが 大きい人', sub: 'じょうぎで はかる？', icon: rulerFaceIcon(0, -48, 0.98) },
      { n: '2', title: 'しりあいや 友達が多い人', sub: 'つながりの輪が 広い！', icon: networkCircleIcon(0, -48, 1.0) },
      { n: '3', title: 'かおを 洗うのが 速い人', sub: 'あわあわ スピード？', icon: washFaceIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：つながりの輪が広い（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('にほんごの「かお」には「しりあい・しんらい」の いみもある！', { fill: C.blueUi, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('つながり の 輪 が 広い！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        networkCircleIcon(0, -14, 1.38) +
        text(0, 92, 'いろんな 人と なかよし なんだね', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'かおの 大きさじゃなく 知り合いの 多さ だよ！', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('まちじゅう に なかま が いる！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        townFriendsIcon(0, -12, 1.32) +
        text(0, 92, 'おみせの人・ご近所さん・先生！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'とても うれしい ほめことば なんだね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 34 });
    return o;
  }
});

// ---------- 5. 深掘り：あいさつで輪が広がる（network） ----------
SCENES.push({
  id: 'network',
  draw(t) {
    let o = paperBg();
    o += pop(badge('かおが ひろい ひとは、いつも ニコニコ あいさつ しているよ！', { fill: C.accent, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('①「おはよう！」「こんにちは！」', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -136 }) +
        greetWaveIcon(0, -14, 1.32) +
        text(0, 92, 'げんきな ひとことが きっかけ！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'ニコッと わらうと だれでも うれしく なるね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② つながりの 輪が ぐーんと拡大', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        networkCircleIcon(0, -14, 1.38) +
        text(0, 92, 'あたらしい なかま が ふえていく！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'まいにちの あいさつ が すごい パワー を もってるよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 34 });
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
        g(badge('「顔見知り（かおみしり）」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        townFriendsIcon(0, -16, 1.32) +
        text(0, 92, 'かおを見て 知っている 間柄！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'おなじ「かお＝つながり」の なかま の ことばだよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('かお ＝ 人との きずな！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('顔が広い ／ 顔見知り ／ 顔が利く', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -22 }) +
        text(0, 92, 'きずなの 広さを 表しているんだ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'にほんご では「かお」が 信頼の しるし なんだね', { size: 22, w: 700, fill: C.muted });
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
        networkCircleIcon(-425, 0, 0.88) +
        text(70, 4, '「しりあいや おともだちが とても おおい こと」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['つながりの輪が広い', C.accent],
        ['あいさつで仲間ふえる', C.blueUi],
        ['顔見知りも仲間', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'あった ひとに ニコッと げんきに あいさつ してみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          greetWaveIcon(0, -56, 1.25) +
          text(0, 62, '① ニコッと元気に挨拶しよう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, '「おはよう！」「こんにちは！」が まほうの ことば', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          networkCircleIcon(0, -56, 1.28) +
          text(0, 62, '② まちの人気者に なろう！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'あなたも きっと「かおが ひろい」ひとに なれるよ！', { size: 22, w: 700, fill: C.muted });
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
