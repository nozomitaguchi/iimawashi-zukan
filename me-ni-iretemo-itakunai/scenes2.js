// ------------------------------------------------------------
// 目に入れても痛くない
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function loveEyeHeartIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -30 0 Q 0 -24 30 0 Q 0 24 -30 0 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 0 11 C -11 4 -12 -5 -5 -8 C -2 -9 0 -5 0 -3 C 0 -5 2 -9 5 -8 C 12 -5 11 4 0 11 Z" fill="${C.redUi}"/>
  </g>`;
}

function strongEyeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="22" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <path d="M -10 -4 L 0 -14 L 10 -4 M 0 -14 V 14" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function eyeDropIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-12" y="-12" width="24" height="32" rx="6" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <polygon points="-6,-12 6,-12 0,-26" fill="#fffaf0" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="0" cy="4" r="5" fill="${C.blueUi}"/>
  </g>`;
}

function sensitiveEyeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 0 Q 0 -22 28 0 Q 0 22 -28 0 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="0" cy="0" r="9" fill="${C.blueUi}"/>
    <circle cx="14" cy="14" r="5" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="2"/>
  </g>`;
}

function petPuppyLoveIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-18" cy="-4" rx="7" ry="12" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.5"/>
    <ellipse cx="18" cy="-4" rx="7" ry="12" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="0" cy="2" r="18" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-6" cy="0" r="2.5" fill="#4a3529"/>
    <circle cx="6" cy="0" r="2.5" fill="#4a3529"/>
    <path d="M -4 8 Q 0 12 4 8" fill="none" stroke="#4a3529" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M 18 -14 C 13 -18 12 -24 16 -25 C 18 -26 20 -23 20 -22 C 20 -23 22 -26 24 -25 C 28 -24 27 -18 20 -14 Z" fill="${C.redUi}"/>
  </g>`;
}

function gentleSmileEyesIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="24" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -13 -3 Q -8 -10 -3 -3 M 3 -3 Q 8 -10 13 -3" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M -8 8 Q 0 15 8 8" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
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
      g(badge('きょうの からだことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '目に入れても痛くない', { size: 56, w: 900, fill: C.accent, ls: 0.03 }) +
      text(0, 108, '本当に目に入れるわけじゃないよね！？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(loveEyeHeartIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1710, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「めに いれても いたくない」は どんな きもち？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '目がとっても強い自慢', sub: 'つよい め なんだぞ？', icon: strongEyeIcon(0, -48, 0.98) },
      { n: '2', title: '目薬をさすのが上手', sub: 'ぽたっと めぐすり？', icon: eyeDropIcon(0, -48, 0.98) },
      { n: '3', title: 'かわいくて大切でたまらない', sub: 'あふれる だいすき！', icon: loveEyeHeartIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：敏感な目に入れても平気なくらい大切（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('小さなほこりでも痛む敏感な目！そこに入れても平気なくらい大切', { fill: C.blueUi, size: 29, pad: 26 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('目はとても敏感な場所！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        sensitiveEyeIcon(0, -14, 1.42) +
        text(0, 92, 'ほこり1つでもすぐ涙が出る！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'それくらい デリケート な ばしょ に たとえて いるよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('世界で一番大切！の愛情', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        loveEyeHeartIcon(0, -14, 1.42) +
        text(0, 92, 'かわいくてたまらない深い愛情！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'あたたかい「だいすき！」が つまった ことば なんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1740, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 32 });
    return o;
  }
});

// ---------- 5. 深掘り：あふれる「だいすき！」のたとえ（love） ----------
SCENES.push({
  id: 'love',
  draw(t) {
    let o = paperBg();
    o += pop(badge('おおげさにたとえることで、あふれる「だいすき！」が伝わる！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 赤ちゃんやペットを見てニコッ', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -136 }) +
        petPuppyLoveIcon(0, -14, 1.42) +
        text(0, 92, 'つい出ちゃう愛情いっぱいの言葉！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'かわいくて たまらない とき に ニコニコ でて くるよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 聞いていてポカポカうれしい！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        gentleSmileEyesIcon(0, -14, 1.42) +
        text(0, 92, '大きな愛を伝える日本語の工夫！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'おおげさな たとえ が ぬくもり を とどけて くれるね', { size: 21, w: 700, fill: C.muted });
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
        g(badge('「目を細める」も愛情の言葉！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        gentleSmileEyesIcon(0, -16, 1.42) +
        text(0, 92, 'うれしくてニコニコ優しい目に！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'だいすきな こ を みる と しぜん に やさしい め に なるね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('家族へのやさしい言葉がいっぱい', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -145 }) +
        loveEyeHeartIcon(0, -16, 1.42) +
        text(0, 92, '愛情をあらわす日本語の宝もの！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'あたたかい きもち を つたえる ことば が たくさん あるよ', { size: 20, w: 700, fill: C.muted });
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
        loveEyeHeartIcon(-425, 0, 0.88) +
        text(70, 4, '「すごく かわいくて たいせつで たまらない」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['敏感な目でも平気な愛', C.accent],
        ['あふれる「だいすき！」', C.blueUi],
        ['目を細めてニコニコ', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'かぞくや ペットに「いつも ありがとう」と つたえよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          petPuppyLoveIcon(0, -56, 1.32) +
          text(0, 62, '① 「いつもありがとう！」', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'かぞく や ペット に やさしく こえ を かけよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          gentleSmileEyesIcon(0, -56, 1.32) +
          text(0, 62, '② 目を細めてニコニコ笑顔！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'みんな うれしく なって えがお に なるよ！', { size: 22, w: 700, fill: C.muted });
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
