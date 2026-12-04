// ------------------------------------------------------------
// どらやき の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function dorayakiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="14" rx="44" ry="18" fill="#c77b30" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="0" cy="4" rx="38" ry="13" fill="#6b3e33"/>
    <ellipse cx="0" cy="-6" rx="44" ry="20" fill="#c77b30" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="0" cy="-10" rx="34" ry="12" fill="#d99044"/>
  </g>`;
}

function gongIcon(x, y, s = 1, t = 0) {
  const wave = Math.sin(t * 5) * 2;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-22" y1="-44" x2="22" y2="-44" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
    <line x1="-12" y1="-44" x2="-12" y2="-28" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="12" y1="-44" x2="12" y2="-28" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="0" cy="4" r="34" fill="${C.yellow}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="4" r="22" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3"/>
    <circle cx="0" cy="4" r="8" fill="${C.ochre}"/>
    <path d="M 38 -8 Q 48 4 38 16 M 46 -14 Q 58 4 46 22" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round" transform="translate(${wave} 0)"/>
  </g>`;
}

function dragonIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-10" cy="0" r="24" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5"/>
    <polygon points="-24,-18 -34,-36 -10,-24" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-2" cy="-6" r="4" fill="#fff"/>
    <circle cx="-1" cy="-6" r="2" fill="#1e1d19"/>
    <path d="M 14 2 Q 28 -10 44 -4 Q 32 6 44 14 Q 26 16 14 8 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function strayCatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-26,-10 -30,-38 -6,-22" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
    <polygon points="26,-10 30,-38 6,-22" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="0" cy="4" r="28" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-10" cy="0" r="3.5" fill="#1e1d19"/>
    <circle cx="10" cy="0" r="3.5" fill="#1e1d19"/>
    <polygon points="-4,8 4,8 0,13" fill="${C.redUi}"/>
    <line x1="-34" y1="8" x2="-16" y2="10" stroke="#4a3529" stroke-width="3"/>
    <line x1="16" y1="10" x2="34" y2="8" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function oldFoldedIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-36" y="-22" width="72" height="48" rx="14" fill="#d99044" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -36 -6 L 0 10 L 36 -6" fill="none" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="0" cy="-2" rx="14" ry="7" fill="#6b3e33"/>
  </g>`;
}

function mikasaHillIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -48 28 Q 0 -38 48 28 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M -34 28 Q 10 -16 46 28 Z" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="28" cy="-24" r="10" fill="${C.yellow}"/>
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
      g(badge('きょうの ことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'どらやき の ひみつ', { size: 74, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「どら」って つくのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(dorayakiIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 220, 805, { s: 0.48, start: cue(2) - 0.35, side: 'right' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「どらやき」の「どら」は なにから きた？', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'ドラゴン が やいた', sub: 'ひ を ふいて やいた？', icon: dragonIcon(0, -50, 0.98) },
      { n: '2', title: 'どらねこ が たべた', sub: 'こっそり つまみぐい？', icon: strayCatIcon(0, -50, 0.98) },
      { n: '3', title: 'まるい がっき の かたち', sub: 'ゴーン と なる「どら」！', icon: gongIcon(0, -50, 0.96, t) },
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

// ---------- 4. 由来：打楽器の銅鑼（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('まるい きんぞく の がっき「銅鑼（どら）」に そっくり！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('がっき の「どら（銅鑼）」', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        gongIcon(0, -14, 1.30, t) +
        text(0, 92, 'たたいて ゴーン！ と ならす まるい がっき', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'むかし おてら や ふね で つかっていたよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('やいた かわ が そっくり！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        dorayakiIcon(0, -14, 1.35) +
        text(0, 92, 'まるくて すこし ふくらんだ かたち！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'どら に にている から「どらやき」と よんだよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 38 });
    return o;
  }
});

// ---------- 5. 昔と今の形の変化（shape） ----------
SCENES.push({
  id: 'shape',
  draw(t) {
    let o = paperBg();
    o += pop(badge('むかしの どらやきは「1まい」？ いまの かたちは あたらしい！', { fill: C.accent, size: 33, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('むかし の どらやき（1まいの かわ）', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        oldFoldedIcon(0, -16, 1.32) +
        text(0, 92, '1まいの かわで あんこを くるっと 包んだ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'しかくく たたんだ かたち も あったんだよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('いま の どらやき（2まいで はさむ）', { fill: C.redUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        dorayakiIcon(0, -16, 1.35) +
        text(0, 92, '100ねん ほど まえ に うまれた かたち！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'ふわふわ 2まいで あんこを サンド したよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 35 });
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
        g(badge('べんけい の おはなし も あるよ！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        gongIcon(0, -20, 1.28, t) +
        text(0, 92, 'べんけいが どら で やいた という 伝説！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'てっぱん がわりに どら を つかった おはなし だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('かんさい では「みかさ」とも よぶ！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        mikasaHillIcon(0, -18, 1.32) +
        text(0, 92, 'なら の まるい やま「三笠山」から！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'おなじ おかし でも ちいきで なまえ が ちがうんだ', { size: 23, w: 700, fill: C.muted });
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
        gongIcon(-425, 0, 0.85, t) +
        text(70, 4, '「まるくて ひらたい がっきの かたち」でした！', { size: 38, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['打楽器「銅鑼」にそっくり', C.accent],
        ['2枚サンドは約100年前', C.blueUi],
        ['関西では「みかさ」も', C.ochre],
      ], t, 960, 565, { size: 31, gap: 26, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'どらやきを たべる とき、まるい かたちを よこから みてみよう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          dorayakiIcon(0, -56, 1.28) +
          text(0, 62, '① よこから ふくらみを 見よう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'まるくて ふっくら な かたち に きづくよ！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          gongIcon(0, -56, 1.22, t) +
          text(0, 62, '② がっきの「どら」と くらべよう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ゴーン と なる どら に ほんとうに そっくり！', { size: 23, w: 700, fill: C.muted });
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
