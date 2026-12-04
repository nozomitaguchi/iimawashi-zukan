// ------------------------------------------------------------
// つき と すっぽん
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function fullMoonIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="36" fill="${C.yellow}" stroke="${C.ochre}" stroke-width="5"/>
    <circle cx="-12" cy="-10" r="7" fill="${C.goldSoft}"/>
    <circle cx="12" cy="8" r="9" fill="${C.goldSoft}"/>
    <circle cx="-6" cy="14" r="5" fill="${C.goldSoft}"/>
  </g>`;
}

function supponTurtleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-30" cy="-18" rx="9" ry="7" fill="#7c9665" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="30" cy="-18" rx="9" ry="7" fill="#7c9665" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="-28" cy="22" rx="9" ry="7" fill="#7c9665" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="28" cy="22" rx="9" ry="7" fill="#7c9665" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -8 -24 L 0 -42 L 8 -24 Z" fill="#7c9665" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="0" cy="4" r="30" fill="#6d8657" stroke="#4a3529" stroke-width="5"/>
    <circle cx="0" cy="4" r="20" fill="none" stroke="#4a3529" stroke-width="3" opacity="0.45"/>
  </g>`;
}

function notEqualCirclesIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-30" cy="0" r="22" fill="${C.yellow}" stroke="${C.ochre}" stroke-width="4.5"/>
    <circle cx="30" cy="0" r="22" fill="#6d8657" stroke="#4a3529" stroke-width="4.5"/>
    <line x1="-6" y1="-8" x2="6" y2="-8" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <line x1="-6" y1="8" x2="6" y2="8" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <line x1="6" y1="-16" x2="-6" y2="16" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function twinsCirclesIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-24" cy="0" r="24" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="24" cy="0" r="24" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <line x1="-6" y1="-6" x2="6" y2="-6" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
    <line x1="-6" y1="6" x2="6" y2="6" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function nightPlayIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-44" y="-32" width="88" height="64" rx="12" fill="#2d3f59" stroke="#221714" stroke-width="4.5"/>
    <circle cx="-18" cy="-8" r="12" fill="${C.yellow}"/>
    <circle cx="18" cy="10" r="10" fill="${C.redSoft}"/>
    <circle cx="14" cy="-14" r="4" fill="#fff"/><circle cx="26" cy="-6" r="3" fill="#fff"/>
  </g>`;
}

function cakeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-36" y="-8" width="72" height="40" rx="8" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-36" y="8" width="72" height="10" fill="${C.redSoft}"/>
    <circle cx="0" cy="-16" r="11" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function mudBallIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="4" r="30" fill="#a88b6b" stroke="#4a3529" stroke-width="5"/>
    <circle cx="-10" cy="-6" r="5" fill="#c7ae91"/><circle cx="12" cy="12" r="6" fill="#8b6f52"/>
  </g>`;
}

function soccerManjuIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-26" cy="0" r="22" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <polygon points="-26,-10 -18,-3 -21,7 -31,7 -34,-3" fill="#4a3529"/>
    <circle cx="28" cy="4" r="20" fill="#f7e6c9" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="28" cy="0" r="3" fill="#8b5a2b"/>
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
      text(-40, 14, 'つき と すっぽん', { size: 74, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どっちも まるいのに どうして 大ちがい？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(fullMoonIcon(0, 0, 0.98), { x: 1475, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1615, y: 205, s: kMotif });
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
    o += pop(badge('3たくクイズ：「つきと すっぽん」は どんな ことの たとえ？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'ぜんぜん ちがう こと', sub: 'にてる ようで 大ちがい！', icon: notEqualCirclesIcon(0, -52, 1.05) },
      { n: '2', title: 'まんまるで そっくり', sub: 'おなじ かたち で なかよし？', icon: twinsCirclesIcon(0, -52, 1.02) },
      { n: '3', title: 'よるに あそぶ こと', sub: 'おつきさま と あそぶ？', icon: nightPlayIcon(0, -52, 1.02) },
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

// ---------- 4. 由来：シルエット比較（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('かげ は そっくり「まる」なのに、なかみ は 大ちがい！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.goldSoft, stroke: C.ochre, sw: 5 }) +
        g(badge('よぞら の まんげつ（月）', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -136 }) +
        fullMoonIcon(0, -22, 1.38) +
        text(0, 88, 'たかい そら で ピカピカ かがやく！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 136, 'かたち は きれいな まんまる', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('いけ の すっぽん（カメのなかま）', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        supponTurtleIcon(0, -20, 1.35) +
        text(0, 88, 'いけ の どろ の なか に すむよ', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, 'まるい こうら の シルエット だけは そっくり！', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 40 });
    return o;
  }
});

// ---------- 5. たとえのつかいかた（compare） ----------
SCENES.push({
  id: 'compare',
  draw(t) {
    let o = paperBg();
    o += pop(badge('にている かたち で くらべると おもしろい！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.redUi, sw: 5 }) +
        g(badge('プロ の ケーキやさん', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        cakeIcon(0, -20, 1.35) +
        text(0, 88, 'ふわふわ で きれいな まるい ケーキ', { size: 31, w: 900, fill: C.ink }) +
        text(0, 136, 'キラキラ した おつきさま みたい！', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('はじめて の どろだんご', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        mudBallIcon(0, -22, 1.35) +
        text(0, 88, 'おなじ まる でも ぜんぜん ちがう！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 136, '「まるで つきと すっぽん だね！」と つかうよ', { size: 23, w: 700, fill: C.muted });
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
        g(badge('すっぽん は じつは ごちそう！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -145 }) +
        supponTurtleIcon(0, -22, 1.35) +
        text(0, 92, 'ダメ じゃなく「そら と いけ」の 大ちがい', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'むかしから こうきゅうな りょうり にも つかわれるよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('えいご にも にた たとえ！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        g(badge('like chalk and cheese', { fill: C.ochre, color: '#fff', size: 34, pad: 28 }), { x: 0, y: -22 }) +
        text(0, 92, '「チョーク と チーズ みたい！」', { size: 32, w: 900, fill: C.ink }) +
        text(0, 142, 'どちらも しろっぽい けど ぜんぜん べつもの！', { size: 23, w: 700, fill: C.muted });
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
        notEqualCirclesIcon(-425, 0, 0.85) +
        text(70, 4, '「かたちは にているのに、ぜんぜん ちがう」でした！', { size: 35, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['シルエットは同じ丸', C.accent],
        ['空と池で大ちがい', C.blueUi],
        ['英語はチョークとチーズ', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'まるくて にてるけど ぜんぜん ちがう ものを、おうちで さがしてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          soccerManjuIcon(0, -64, 1.25) +
          text(0, 62, '① まるい ペア を さがそう！', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'ボール と おまんじゅう、おさら と フリスビー！', { size: 24, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          notEqualCirclesIcon(0, -64, 1.25) +
          text(0, 62, '② ちがい を くらべっこ しよう', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'かぞく で クイズ にすると たのしいよ！', { size: 25, w: 700, fill: C.muted });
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
