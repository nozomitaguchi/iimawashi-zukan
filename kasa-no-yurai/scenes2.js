// ------------------------------------------------------------
// かさ（傘）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function umbrellaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -36 2 A 36 32 0 0 1 36 2 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -14 2 Q 0 -30 14 2" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
    <line x1="0" y1="2" x2="0" y2="28" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 0 28 A 7 7 0 0 1 -14 28" fill="none" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

function sedgeHatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -40 12 L 0 -22 L 40 12 Z" fill="#e5c088" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <line x1="-22" y1="-2" x2="22" y2="-2" stroke="${C.ochre}" stroke-width="3"/>
    <path d="M -14 12 Q 0 32 14 12" fill="none" stroke="${C.redUi}" stroke-width="3.5"/>
  </g>`;
}

function rustleLeafIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 16 C -26 -14 4 -28 28 -18 C 24 10 4 26 -28 16 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <line x1="-20" y1="12" x2="18" y2="-10" stroke="#4a3529" stroke-width="3"/>
    <path d="M 24 8 L 36 14 M 26 -2 L 38 0" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function frogRainIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="10" rx="28" ry="20" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-14" cy="-12" r="10" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="14" cy="-12" r="10" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-14" cy="-12" r="4" fill="#1e1d19"/><circle cx="14" cy="-12" r="4" fill="#1e1d19"/>
    <path d="M -12 12 Q 0 20 12 12" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function kanjiKasaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-34" y="-34" width="68" height="68" rx="12" fill="#fffdf8" stroke="${C.accent}" stroke-width="4"/>
    <text x="0" y="5" font-size="48" font-weight="900" fill="${C.accent}" text-anchor="middle" dominant-baseline="middle">傘</text>
  </g>`;
}

function wagasaDropIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -36 10 L 0 -20 L 36 10 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <line x1="0" y1="-20" x2="-16" y2="10" stroke="#fff5e0" stroke-width="2.5"/>
    <line x1="0" y1="-20" x2="16" y2="10" stroke="#fff5e0" stroke-width="2.5"/>
    <circle cx="-22" cy="-22" r="6" fill="${C.blueUi}"/>
    <circle cx="24" cy="-24" r="5" fill="${C.blueUi}"/>
    <circle cx="0" cy="-32" r="5" fill="${C.blueUi}"/>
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
      g(badge('きょうの みぢかなことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'かさ（傘）', { size: 74, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, 'どうして「かさ」って よぶのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(umbrellaIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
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
    o += pop(badge('3たくクイズ：「かさ」の ことばの ひみつに ちかいのは？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '頭にかぶる「笠」と同じ', sub: 'うえから おおって守る！', icon: sedgeHatIcon(0, -48, 0.98) },
      { n: '2', title: 'カサカサ 音が鳴るから', sub: 'おちば の 音みたい？', icon: rustleLeafIcon(0, -48, 0.98) },
      { n: '3', title: 'かえる が持っているから', sub: '雨のひ の なかよし？', icon: frogRainIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：かぶる笠 → さす傘（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('あたまの うえに かぶる「笠（かさ）」が もとに なったよ！', { fill: C.blueUi, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('むかしの「笠（かさ）」', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        sedgeHatIcon(0, -14, 1.35) +
        text(0, 92, 'うえから おおって「かさねる」！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'あめ や ひざし を ふせぐ まるい ぼうし だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('もちて（ぼう）がついて進化！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        umbrellaIcon(0, -12, 1.32) +
        text(0, 92, 'いまの ひらく「傘（かさ）」へ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'きのこの かさ も うえから おおう 形が おなじだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 33 });
    return o;
  }
});

// ---------- 5. 深掘り：漢字「傘」のかたち（kanji） ----------
SCENES.push({
  id: 'kanji',
  draw(t) {
    let o = paperBg();
    o += pop(badge('かんじの「傘」は、ひらいた かさの かたち そのまま！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① やねの下に「人」が 4つ！', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        kanjiKasaIcon(0, -14, 1.32) +
        text(0, 92, 'ほねぐみ が ひろがる すがた！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'あめ から みんなを まもる ように 見えるね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② そっくり で おぼえやすい！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        umbrellaIcon(0, -14, 1.32) +
        text(0, 92, 'かたち そのまま の 漢字 だよ！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'いちど 見たら わすれない ユニークな 漢字だね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 33 });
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
        g(badge('竹と和紙の「和傘（わがさ）」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        wagasaDropIcon(0, -16, 1.32) +
        text(0, 92, 'あぶら を ぬって 雨を はじく！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'かみ でも ぬれない むかしの すごい 知恵 だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('おおむかし は「ひよけ」だった！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        g(badge('えらい人の しるし・日よけ → 雨よけへ', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -22 }) +
        text(0, 92, '最初は 雨よけ じゃなかったんだ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'たいよう の 光を ふせぐ 大切な どうぐ だったよ', { size: 22, w: 700, fill: C.muted });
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
        sedgeHatIcon(-425, 0, 0.85) +
        text(70, 4, '「あたまの うえに かぶる『かさ』と おなじ」でした！', { size: 33, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['頭にかぶる笠が由来', C.accent],
        ['漢字「傘」は形そのまま', C.blueUi],
        ['竹と和紙の和傘の知恵', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'あめの ひに かさの ほねを かぞえて しくみを みてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          umbrellaIcon(0, -56, 1.25) +
          text(0, 62, '① かさの骨を 数えてみよう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, '8ほん？ 16ほん？ じぶんの かさは なんぼんかな', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          kanjiKasaIcon(0, -56, 1.25) +
          text(0, 62, '② ひらく仕組みを 観察！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'きれいに ひらく しくみ に きっと びっくり するよ！', { size: 22, w: 700, fill: C.muted });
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
