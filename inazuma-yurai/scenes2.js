// ------------------------------------------------------------
// 稲妻（いなずま）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function lightningRiceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="8,-34 -12,-2 2,-2 -10,32 22,-8 6,-8" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -28 28 Q -24 2 -14 -16" fill="none" stroke="${C.accent}" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="-22" cy="-6" rx="5.5" ry="3.2" fill="${C.gold}" stroke="#4a3529" stroke-width="2" transform="rotate(-35 -22 -6)"/>
    <ellipse cx="-16" cy="-14" rx="5.5" ry="3.2" fill="${C.gold}" stroke="#4a3529" stroke-width="2" transform="rotate(-30 -16 -14)"/>
    <ellipse cx="-26" cy="4" rx="5.5" ry="3.2" fill="${C.gold}" stroke="#4a3529" stroke-width="2" transform="rotate(-40 -26 4)"/>
  </g>`;
}

function shinyLeafIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -24 24 Q -6 -16 26 -22 Q 16 14 -24 24 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -18 18 L 12 -10" stroke="#e8f5ef" stroke-width="3" stroke-linecap="round"/>
    <path d="M -14 -20 V -10 M -19 -15 H -9 M 20 8 V 18 M 15 13 H 25" stroke="${C.gold}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function grasshopperIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="26" ry="11" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-22" cy="-2" r="9" fill="${C.accent}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-25" cy="-4" r="2.2" fill="#fff"/>
    <path d="M -26 -10 L -34 -20 M -20 -11 L -24 -22" stroke="#4a3529" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M 4 4 L 18 -14 L 26 20 M -6 10 L -14 22" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function goldenRiceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -16 30 Q -14 -4 8 -22" fill="none" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 4 30 Q 6 0 24 -16" fill="none" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="-2" cy="-14" rx="7" ry="4" fill="${C.gold}" stroke="#4a3529" stroke-width="2.2" transform="rotate(-30 -2 -14)"/>
    <ellipse cx="8" cy="-20" rx="7" ry="4" fill="${C.gold}" stroke="#4a3529" stroke-width="2.2" transform="rotate(-25 8 -20)"/>
    <ellipse cx="-8" cy="-4" rx="7" ry="4" fill="${C.gold}" stroke="#4a3529" stroke-width="2.2" transform="rotate(-35 -8 -4)"/>
    <ellipse cx="16" cy="-8" rx="7" ry="4" fill="${C.gold}" stroke="#4a3529" stroke-width="2.2" transform="rotate(-30 16 -8)"/>
    <ellipse cx="24" cy="-15" rx="7" ry="4" fill="${C.gold}" stroke="#4a3529" stroke-width="2.2" transform="rotate(-25 24 -15)"/>
    <ellipse cx="10" cy="4" rx="7" ry="4" fill="${C.gold}" stroke="#4a3529" stroke-width="2.2" transform="rotate(-35 10 4)"/>
  </g>`;
}

function partnerHeartIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 24 C -28 6 -34 -18 -14 -24 C -4 -27 0 -16 0 -12 C 0 -16 4 -27 14 -24 C 34 -18 28 6 0 24 Z" fill="#f7a098" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="3,-12 -6,0 1,0 -5,14 9,-2 2,-2" fill="${C.gold}" stroke="#4a3529" stroke-width="2" stroke-linejoin="round"/>
  </g>`;
}

function rainNutrientIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 -6 C -22 -20 -6 -24 2 -14 C 12 -24 28 -16 24 -2 Z" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -14 6 L -18 18 M 0 6 L -4 18 M 14 6 L 10 18" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
    <path d="M -26 26 H 26" stroke="${C.accent}" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

function riceBowlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -26 0 C -22 -22 22 -22 26 0 Z" fill="#fff" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -30 0 H 30 C 26 22 14 26 0 26 C -14 26 -26 22 -30 0 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="-12" y="24" width="24" height="6" rx="2" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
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
      g(badge('きょうの きせつことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '稲妻（いなずま）', { size: 62, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「稲」と「妻」がつくの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(lightningRiceIcon(0, 4, 1.12), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「いなずま」に「いね」がつく わけは？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '稲の葉っぱがピカピカ光る', sub: 'はっぱが きらきら ひかる？', icon: shinyLeafIcon(0, -48, 0.98) },
      { n: '2', title: 'イナゴが空を飛ぶから', sub: 'たんぼの むしが とぶ？', icon: grasshopperIcon(0, -48, 0.98) },
      { n: '3', title: '光るとお米がよく育つと思った', sub: '稲穂が ぐんぐん みのる！', icon: goldenRiceIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：夏の終わりの雷と稲の成長（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('雷が増える夏〜秋は、ちょうど稲の穂が出る時期！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('夏の終わり〜秋の雷', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        lightningRiceIcon(0, -14, 1.38) +
        text(0, 92, 'ピカッと光る日が増えて 稲が育つ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ちょうど たんぼの いねに ほが でる じき だったんだ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('稲を育てるパートナー！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        goldenRiceIcon(0, -14, 1.38) +
        text(0, 92, '「稲の妻（パートナー）」→ 稲妻！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'ひかりが おこめを そだてる と かんがえたんだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 32 });
    return o;
  }
});

// ---------- 5. 深掘り：昔の「つま」はパートナー（rice） ----------
SCENES.push({
  id: 'rice',
  draw(t) {
    let o = paperBg();
    o += pop(badge('昔の「つま」は、大切なパートナー・つれあい のこと！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 稲と光のパートナー', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        partnerHeartIcon(0, -14, 1.38) +
        text(0, 92, 'おたがいに 大切な つれあい！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'むかしは おくさん だけでなく だいじな なかま を「つま」', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② ありがたい自然の恵み', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        goldenRiceIcon(0, -14, 1.38) +
        text(0, 92, 'こわい雷にも 感謝の気持ち！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'おこめ を そだてて くれる たいせつな しぜん なんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 33 });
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
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('雷と雨が 田んぼをうるおす！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        rainNutrientIcon(0, -16, 1.42) +
        text(0, 92, '雷の電気で 植物の栄養もできる！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'あめ と いっしょ に たんぼ へ えいよう が とどくんだ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('昔の観察 × 科学のつながり', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        lightningRiceIcon(0, -16, 1.38) +
        text(0, 92, '昔の人の気づきは すごかった！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'しぜん を よく みる ちから が ことば に のこって いるね', { size: 21, w: 700, fill: C.muted });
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
        goldenRiceIcon(-425, 0, 0.85) +
        text(70, 4, '「ぴかっと ひかると おこめが よく そだつと 思った」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['稲を育てるパートナー', C.accent],
        ['雷の雨と電気の栄養', C.blueUi],
        ['昔の人の自然観察', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ごはんを みたら、しぜんの めぐみを おもいだそう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          riceBowlIcon(0, -56, 1.32) +
          text(0, 62, '① 太陽・雨・雷の恵み！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'たくさんの しぜん の ちから で そだった おこめ だよ', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          goldenRiceIcon(0, -56, 1.28) +
          text(0, 62, '② 感謝して「いただきます！」', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'いつ も の ごはん が もっと おいしく かんじるよ！', { size: 22, w: 700, fill: C.muted });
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
