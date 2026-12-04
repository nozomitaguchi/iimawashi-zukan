// ------------------------------------------------------------
// せんりのみちも いっぽから
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function windingRoadIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -46 38 C -10 20 26 24 8 0 C -10 -24 24 -26 42 -38" fill="none" stroke="${C.accent}" stroke-width="14" stroke-linecap="round"/>
    <path d="M -46 38 C -10 20 26 24 8 0 C -10 -24 24 -26 42 -38" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 8"/>
    <circle cx="-46" cy="38" r="10" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <polygon points="42,-46 58,-38 42,-30" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <line x1="42" y1="-48" x2="42" y2="-22" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function parkLoopIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="44" ry="26" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="5"/>
    <circle cx="-18" cy="-4" r="12" fill="${C.accent}"/>
    <circle cx="16" cy="6" r="10" fill="${C.accent}"/>
    <rect x="-20" y="6" width="5" height="12" fill="${C.ochre}"/>
  </g>`;
}

function japanMapIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-48" y="-36" width="96" height="72" rx="10" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M 24 -24 L 34 -14 L 22 -8 L 14 -16 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3"/>
    <path d="M 18 -4 C 12 8 -6 14 -24 18 L -32 28 L -18 28 C 4 22 22 10 26 -2 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -36 28 Q 0 18 32 -22" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-dasharray="6 5" stroke-linecap="round"/>
  </g>`;
}

function hallwayIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-46" y="-32" width="92" height="64" rx="8" fill="#f7e6c9" stroke="#4a3529" stroke-width="5"/>
    <line x1="-46" y1="32" x2="-16" y2="8" stroke="#4a3529" stroke-width="4"/>
    <line x1="46" y1="32" x2="16" y2="8" stroke="#4a3529" stroke-width="4"/>
    <rect x="-16" y="-22" width="32" height="30" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function footstepsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-26" cy="18" rx="13" ry="20" transform="rotate(-18 -26 18)" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="4" cy="-4" rx="13" ry="20" transform="rotate(14 4 -4)" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="30" cy="-24" rx="13" ry="20" transform="rotate(-12 30 -24)" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function stairGoalIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -46 34 H -20 V 14 H 6 V -6 H 32 V -26 H 50 V 34 Z" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="36,-44 50,-36 36,-28" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <line x1="36" y1="-46" x2="36" y2="-26" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function scrollWiseIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-42" y="-26" width="84" height="52" rx="6" fill="#fff5e6" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-50" y="-32" width="14" height="64" rx="6" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <rect x="36" y="-32" width="14" height="64" rx="6" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <line x1="-22" y1="-10" x2="22" y2="-10" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
    <line x1="-22" y1="6" x2="14" y2="6" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

// ---------- 2. 導入（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    const kCard = back(clamp((t - 0.4) / 0.6));
    o += g(
      card(1220, 320, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことわざ', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'せんりのみちも いっぽから', { size: 62, w: 900, fill: C.accent, ls: 0.03 }) +
      text(0, 108, '「せんり」って どれくらい とおいの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(windingRoadIcon(0, 0, 1.00), { x: 1495, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1635, y: 205, s: kMotif });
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
    o += pop(badge('3たくクイズ：「せんりの みち」は どれくらいの ながさ？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'こうえん 1しゅう', sub: 'おさんぽ くらい の ながさ？', icon: parkLoopIcon(0, -52, 1.02) },
      { n: '2', title: 'にほん ぜんぶ より 長い', sub: 'やく 4,000キロメートル！', icon: japanMapIcon(0, -52, 1.02) },
      { n: '3', title: 'おうちの ろうか', sub: 'すぐ つけちゃう ながさ？', icon: hallwayIcon(0, -52, 1.02) },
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
        text(0, 62, c.title, { size: 32, w: 900, fill: C.ink }) +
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

// ---------- 4. 千里のながさと1歩（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('1里＝やく4km → 千里は やく4,000km！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('にほんれっとう より ずっと 長い！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        japanMapIcon(0, -22, 1.38) +
        text(0, 88, 'やく 4,000キロメートル の 大旅行！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 136, 'ほっかいどう から おきなわ よりも まだ 長い！', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('はじまりは さいしょ の 1ぽ！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        footstepsIcon(0, -20, 1.35) +
        text(0, 88, 'ちいさな 1ぽ を ふみだそう！', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'ふみださなければ、どこにも つけないんだね', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 5. コツコツの力（steps） ----------
SCENES.push({
  id: 'steps',
  draw(t) {
    let o = paperBg();
    o += pop(badge('おおきな チャレンジ も「きょうの 1ぽ」から！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.redUi, sw: 5 }) +
        g(badge('いちど に ぜんぶは むずかしい…', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        windingRoadIcon(0, -20, 1.32) +
        text(0, 88, 'さかあがり・ピアノ・どくしょ', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'とおい ゴール を みると ちょっと たいへん', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.goldSoft, stroke: C.ochre, sw: 5 }) +
        g(badge('まいにち コツコツ 1ぽ ずつ！', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -136 }) +
        stairGoalIcon(0, -20, 1.35) +
        text(0, 88, 'いつのまにか とおくまで すすんでる！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 136, 'ちいさな 1ぽ が おおきな せいちょう に つながるよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 40 });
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
        g(badge('ちゅうごく の「老子（ろうし）」の ことば！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        scrollWiseIcon(0, -22, 1.38) +
        text(0, 92, '中国1里≒500m ／ 日本1里≒4km', { size: 31, w: 900, fill: C.ink }) +
        text(0, 142, 'どちらも「すごく とおい みち」の たとえ だよ！', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('えいご にも そっくりな ことわざ！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -145 }) +
        g(badge('A journey of 1,000 miles', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 0, y: -42 }) +
        g(badge('begins with a single step', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: 26 }) +
        text(0, 102, '「千マイルの 旅も 1歩から」', { size: 32, w: 900, fill: C.ink }) +
        text(0, 150, 'せかい じゅう で たいせつ に されている ことば！', { size: 23, w: 700, fill: C.muted });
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
        japanMapIcon(-425, 0, 0.85) +
        text(70, 4, '「にほんれっとう ぜんぶ よりも ながい みち」でした！', { size: 36, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['千里＝約4,000km', C.accent],
        ['まずは小さな1歩から', C.blueUi],
        ['老子の言葉がルーツ', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'やってみたい ことが あったら、きょう ちいさな 1ぽ を ふみだそう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          footstepsIcon(0, -64, 1.25) +
          text(0, 62, '① まずは 5ふん だけ やってみよう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'ほん を 1ページ ひらく だけでも 大せいこう！', { size: 24, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          stairGoalIcon(0, -64, 1.25) +
          text(0, 62, '② あした も もう 1ぽ つづけよう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'コツコツ つづける と びっくり する ほど 上手 に！', { size: 24, w: 700, fill: C.muted });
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
