// ------------------------------------------------------------
// うどんとそば
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function udonBowlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 2 H 28 C 24 24 12 28 0 28 C -12 28 -24 24 -28 2 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -20 0 Q -10 -12 0 0 Q 10 -12 20 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
    <circle cx="-8" cy="-8" r="5" fill="${C.accent}"/>
    <line x1="-18" y1="-18" x2="26" y2="-22" stroke="${C.ochre}" stroke-width="3.8" stroke-linecap="round"/>
  </g>`;
}

function sobaBowlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 2 H 28 C 24 24 12 28 0 28 C -12 28 -24 24 -28 2 Z" fill="#4a3529" stroke="#2c1f18" stroke-width="3.5"/>
    <path d="M -20 0 Q -10 -12 0 0 Q 10 -12 20 0" fill="none" stroke="#a68a64" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M -16 -6 Q -6 -16 4 -6 Q 14 -16 20 -6" fill="none" stroke="#8d7250" stroke-width="4" stroke-linecap="round"/>
    <rect x="-28" y="2" width="56" height="5" fill="${C.redUi}"/>
  </g>`;
}

function sobaSeedIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-28 24,18 -24,18" fill="#8d7250" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <line x1="0" y1="-28" x2="0" y2="18" stroke="#5d4037" stroke-width="3"/>
    <line x1="0" y1="0" x2="24" y2="18" stroke="#5d4037" stroke-width="2.5"/>
    <line x1="0" y1="0" x2="-24" y2="18" stroke="#5d4037" stroke-width="2.5"/>
  </g>`;
}

function animalChefIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-14" cy="-16" rx="5" ry="12" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <ellipse cx="-4" cy="-16" rx="5" ry="12" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-9" cy="4" r="13" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <circle cx="16" cy="4" r="14" fill="#b0bec5" stroke="#4a3529" stroke-width="3"/>
    <path d="M 24 8 Q 32 18 24 22" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function seaSkyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-30" y="-22" width="60" height="44" rx="8" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    <circle cx="14" cy="-10" r="7" fill="${C.gold}"/>
    <path d="M -28 8 Q -14 0 0 8 T 28 8 V 20 H -28 Z" fill="${C.blueUi}"/>
  </g>`;
}

function sobaGakiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="18" rx="34" ry="10" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3"/>
    <ellipse cx="-10" cy="4" rx="14" ry="11" fill="#a68a64" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="12" cy="6" rx="13" ry="10" fill="#b89b74" stroke="#4a3529" stroke-width="3.5"/>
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
      g(badge('きょうの たべものことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'うどん と そば', { size: 64, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, 'どうして そんな不思議な名前なの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(udonBowlIcon(0, 4, 1.12), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「そば」と「うどん」の名前のひみつは？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'うさぎとぞうが作ったから', sub: 'どうぶつ の かしらもじ？', icon: animalChefIcon(0, -48, 0.98) },
      { n: '2', title: '角のある実の形＆昔の名前', sub: 'カクカクの実と「うんとん」！', icon: sobaSeedIcon(0, -48, 0.98) },
      { n: '3', title: '海と空の色だから', sub: 'うみ と そら の いろ？', icon: seaSkyIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：角のあるそばの実＆「うんとん」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「そば」は角のある実、「うどん」は「うんとん」が由来！', { fill: C.blueUi, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('「そば」＝ 角（かど）のある実！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        sobaSeedIcon(0, -14, 1.38) +
        text(0, 92, '三角すいの カクカクした種！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'かど を「そば」と よんだから「そばむぎ→そば」に！', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('「うどん」← 中国の「うんとん」', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        udonBowlIcon(0, -14, 1.38) +
        text(0, 92, '「うんとん」が変化して「うどん」！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ちゅうごく から つたわった なまえ の おはなし が ゆうめい', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 32 });
    return o;
  }
});

// ---------- 5. 深掘り：小麦のうどん vs そばの実のそば（compare） ----------
SCENES.push({
  id: 'compare',
  draw(t) {
    let o = paperBg();
    o += pop(badge('材料が違うから、色も香りも食感も ぜんぜん違うよ！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 小麦粉 → もちもち うどん', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        udonBowlIcon(0, -14, 1.38) +
        text(0, 92, '白くてつるつる もちもち食感！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'こむぎこ と しお と みず を こねて つくるよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② そばの実 → 香り豊かな そば', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        sobaBowlIcon(0, -14, 1.38) +
        text(0, 92, '香ばしくて さっぱり美味しい！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'ちがう しょくぶつ の めぐみ を めん に した ちえ だね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 31 });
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
        g(badge('昔のそばは「お団子」だった！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        sobaGakiIcon(0, -16, 1.38) +
        text(0, 92, '細切り「そば切り」は江戸時代から', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'むかし は そばがき の よう に おだんご で たべて いたよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('大晦日の「年越しそば」', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        sobaBowlIcon(0, -16, 1.38) +
        text(0, 92, '細く長く 元気に過ごせますように', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, '1ねん の しめくくり に たべる おめでたい めん なんだね', { size: 20, w: 700, fill: C.muted });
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
        sobaSeedIcon(-425, 0, 0.85) +
        text(70, 4, '「かどの ある み の かたち や むかしの なまえ」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['そば＝角のある実', C.accent],
        ['うどん←うんとん', C.blueUi],
        ['江戸から細切りそば', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'うどんや そばを たべる とき、いろと かおりを くらべてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          udonBowlIcon(0, -56, 1.32) +
          text(0, 62, '① 白くてもちもち うどん', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'こむぎ の やさしい いろ と つるつる しょっかん！', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          sobaBowlIcon(0, -56, 1.32) +
          text(0, 62, '② 香ばしい そばの香り', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'ちがい が わかると もっと おいしく なるよ！', { size: 22, w: 700, fill: C.muted });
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
