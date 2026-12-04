// ------------------------------------------------------------
// 棚からぼたもち
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function botamochiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="18" rx="44" ry="12" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.5"/>
    <ellipse cx="0" cy="0" rx="34" ry="22" fill="#6b3e33" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-12" cy="-6" r="4.5" fill="#8c5446"/>
    <circle cx="8" cy="-8" r="5" fill="#8c5446"/>
    <circle cx="16" cy="4" r="4" fill="#8c5446"/>
    <circle cx="-6" cy="6" r="4" fill="#8c5446"/>
    <path d="M -28 -24 L -24 -34 M 0 -30 L 0 -42 M 28 -24 L 24 -34" stroke="${C.yellow}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function shelfDropIcon(x, y, s = 1, t = 0) {
  const drop = (Math.sin(t * 2.2) * 0.5 + 0.5) * 16;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-56" y="-44" width="112" height="14" rx="5" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <line x1="-42" y1="-30" x2="-42" y2="-14" stroke="#4a3529" stroke-width="4"/>
    <line x1="42" y1="-30" x2="42" y2="-14" stroke="#4a3529" stroke-width="4"/>
    <path d="M 0 -22 L 0 18" stroke="${C.redUi}" stroke-width="4" stroke-dasharray="6 6" stroke-linecap="round"/>
    <g transform="translate(0 ${18 + drop})">
      <ellipse cx="0" cy="0" rx="28" ry="18" fill="#6b3e33" stroke="#4a3529" stroke-width="4"/>
      <circle cx="-8" cy="-4" r="3.5" fill="#8c5446"/>
      <circle cx="8" cy="2" r="3.5" fill="#8c5446"/>
    </g>
  </g>`;
}

function cleanShelfIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-42" y="-36" width="84" height="72" rx="8" fill="#fff5e6" stroke="#4a3529" stroke-width="4.5"/>
    <line x1="-42" y1="0" x2="42" y2="0" stroke="#4a3529" stroke-width="4"/>
    <rect x="-30" y="-26" width="16" height="22" rx="3" fill="${C.blueUi}"/>
    <rect x="-8" y="-26" width="16" height="22" rx="3" fill="${C.accent}"/>
    <rect x="14" y="-26" width="16" height="22" rx="3" fill="${C.ochre}"/>
    <rect x="-28" y="10" width="56" height="16" rx="4" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3"/>
  </g>`;
}

function luckyBoxIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-34" y="-12" width="68" height="48" rx="8" fill="${C.redSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-38" y="-24" width="76" height="16" rx="5" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
    <rect x="-7" y="-24" width="14" height="60" fill="${C.yellow}"/>
    <circle cx="0" cy="-34" r="9" fill="${C.yellow}" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function grillMochiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-42" y="10" width="84" height="22" rx="6" fill="#69685f" stroke="#4a3529" stroke-width="4"/>
    <rect x="-26" y="-18" width="52" height="28" rx="10" fill="#fffdf8" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="0" cy="-22" rx="16" ry="9" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="-6" cy="-6" rx="12" ry="5" fill="${C.ochre}" opacity="0.5"/>
  </g>`;
}

function stairsEffortIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -44 34 H -16 V 12 H 12 V -10 H 44 V 34 Z" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="28" cy="-30" r="14" fill="${C.yellow}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -36 -4 L 4 -36" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <polygon points="10,-42 -2,-40 6,-28" fill="${C.redUi}"/>
  </g>`;
}

function seasonFlowerIcon(x, y, s = 1, spring = true) {
  const fill = spring ? '#e87a90' : '#9c6bb5';
  const sub = spring ? '#f7c2cc' : '#d6bde6';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-16" r="14" fill="${fill}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="15" cy="-4" r="14" fill="${fill}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="10" cy="14" r="14" fill="${fill}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-10" cy="14" r="14" fill="${fill}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-15" cy="-4" r="14" fill="${fill}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="0" cy="0" r="11" fill="${sub}"/>
    <circle cx="0" cy="0" r="5" fill="${C.yellow}"/>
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
      text(-45, 14, '棚からぼたもち', { size: 76, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして たなの うえから おちてくるの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(shelfDropIcon(0, 4, 1.08, t), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「たなから ぼたもち」は どんな いみ？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'たなを きれいに おかたづけ', sub: 'ピッカピカ に する こと？', icon: cleanShelfIcon(0, -52, 0.98) },
      { n: '2', title: 'おもいがけない ラッキー！', sub: 'すごい こううん が くる？', icon: luckyBoxIcon(0, -50, 1.02) },
      { n: '3', title: 'おもちを じょうずに やく', sub: 'ぷく〜っと やく こつ？', icon: grillMochiIcon(0, -50, 1.02) },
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

// ---------- 4. 由来：棚の下でぽとん！（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('たなの したで ねころんでいたら…ぼたもちが ぽとん！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('うそみたいな ラッキー の イメージ', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        shelfDropIcon(0, -14, 1.32, t) +
        text(0, 92, 'なにも していないのに ごほうび が！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'たなの うえから あまい ぼたもち が おちてきたよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('ことわざ の いみ', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        luckyBoxIcon(0, -16, 1.32) +
        text(0, 92, '「おもいがけない こううん が まいこむ」', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'びっくりする ほど ラッキーな ときに つかうよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 38 });
    return o;
  }
});

// ---------- 5. 待つだけじゃダメ？コツコツの大切さ（effort） ----------
SCENES.push({
  id: 'effort',
  draw(t) {
    let o = paperBg();
    o += pop(badge('まっている だけ？ それとも コツコツ じゅんび？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('ただ まっている だけ だと…', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        shelfDropIcon(0, -16, 1.25, 0) +
        text(0, 92, 'なかなか おちて こないよね！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 140, 'たなの したで ねている だけじゃ もったいない', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('コツコツ じゅんび しておくと！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        stairsEffortIcon(0, -14, 1.32) +
        text(0, 92, 'チャンス が きたとき しっかり つかめる！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'まいにち の がんばり が ラッキー を よぶんだね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 38 });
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
        g(badge('「ぼたもち」と「おはぎ」は おなじもの！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        seasonFlowerIcon(-135, -26, 1.15, true) +
        text(-135, 38, 'はる：ぼたん→ぼたもち', { size: 22, w: 900, fill: C.redUi }) +
        seasonFlowerIcon(135, -26, 1.15, false) +
        text(135, 38, 'あき：はぎ→おはぎ', { size: 22, w: 900, fill: C.blueUi }) +
        text(0, 102, 'きせつ の はな で よびわける おはなし！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 150, 'はる の ぼたん、あき の はぎ が ゆうめいだよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('みじかい よびかたも あるよ！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('棚からぼたもち → たなぼた！', { fill: C.ochre, color: '#fff', size: 32, pad: 26 }), { x: 0, y: -22 }) +
        text(0, 92, '「たなぼた だったね！」と よく つかうよ', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'みじかく しても ラッキー の いみ は おなじだね', { size: 23, w: 700, fill: C.muted });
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
        luckyBoxIcon(-425, 0, 0.85) +
        text(70, 4, '「おもいがけない ラッキーが おきること」でした！', { size: 37, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['思いがけない幸運', C.accent],
        ['コツコツ準備も大事', C.blueUi],
        ['春ぼたもち・秋おはぎ', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'きょうの ちいさな ラッキーを 1つ はなしてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          luckyBoxIcon(0, -60, 1.25) +
          text(0, 62, '① きょうの ラッキーを 1つ 発表', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'ちいさな「よかった！」も 立派な たなぼた だよ', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          botamochiIcon(0, -60, 1.28) +
          text(0, 62, '② おいしい うれしい を 見つけよう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'まいにちの なかに たくさん 隠れて いるよ！', { size: 23, w: 700, fill: C.muted });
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
