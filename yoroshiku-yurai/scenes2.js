// ------------------------------------------------------------
// よろしく
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function handshakeSmileIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -32 2 L -10 -12 L 4 0 L -8 12 Z" fill="#f6d2b8" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 32 2 L 10 -12 L -4 0 L 8 12 Z" fill="#f2c4a6" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 0 -24 C -6 -30 -14 -24 -8 -16 L 0 -10 L 8 -16 C 14 -24 6 -30 0 -24 Z" fill="#f7a098" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function futonIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-32" y="-12" width="64" height="36" rx="8" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    <rect x="-24" y="-22" width="48" height="14" rx="6" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <path d="M -32 4 H 32" stroke="${C.blueUi}" stroke-width="3"/>
    <path d="M 18 -26 A 8 8 0 1 0 28 -16 A 6 6 0 1 1 18 -26 Z" fill="${C.gold}"/>
  </g>`;
}

function fourSquaresIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-24" y="-24" width="20" height="20" rx="4" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <rect x="4" y="-24" width="20" height="20" rx="4" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-24" y="4" width="20" height="20" rx="4" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
    <rect x="4" y="4" width="20" height="20" rx="4" fill="${C.accent}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function magicWandIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-24" y1="24" x2="10" y2="-10" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
    <polygon points="12,-28 16,-16 28,-16 18,-8 22,4 12,-4 2,4 6,-8 -4,-16 8,-16" fill="${C.gold}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}

function langBubblesIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-34" y="-22" width="40" height="24" rx="10" fill="${C.accent}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-4" y="0" width="40" height="24" rx="10" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
    <text x="-14" y="-6" font-size="13" font-weight="900" fill="#fff" text-anchor="middle">あ</text>
    <text x="16" y="16" font-size="13" font-weight="900" fill="#fff" text-anchor="middle">A</text>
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
      g(badge('きょうの あいさつことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'よろしく', { size: 68, w: 900, fill: C.accent, ls: 0.08 }) +
      text(0, 108, 'もともと どんな意味の ことばなの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(handshakeSmileIcon(0, 4, 1.12), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「よろしく」の もとの意味は？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '夜にしく おふとんのこと', sub: 'よる＋しく で よろしく？', icon: futonIcon(0, -48, 0.98) },
      { n: '2', title: 'いい感じに うまくお願い！', sub: 'よろしい→よろしく の気持ち', icon: handshakeSmileIcon(0, -48, 0.98) },
      { n: '3', title: 'よっつの四角を作ること', sub: 'しかく が 4つ？', icon: fourSquaresIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：「よろしい」→「よろしく」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「よろしい（良い・ちょうどよい）」から生まれた言葉！', { fill: C.blueUi, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('よろしい → よろしく', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        handshakeSmileIcon(0, -14, 1.38) +
        text(0, 92, '「これからいい関係になれますように」', { size: 26, w: 900, fill: C.ink }) +
        text(0, 140, 'いい かんじ に なろうね という やさしい ねがい だよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('相手を信頼する 思いやり！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        magicWandIcon(0, -14, 1.38) +
        text(0, 92, 'あたたかい 思いやりのあいさつ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'あいて を しんらい して まかせる きもち が こもっているよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 5. 深掘り：いろんな場面の万能あいさつ（magic） ----------
SCENES.push({
  id: 'magic',
  draw(t) {
    let o = paperBg();
    o += pop(badge('はじめまして・ゲームの前・お願い…全部に使える！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 万能な まほうの言葉', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        magicWandIcon(0, -14, 1.38) +
        text(0, 92, '出会い・遊び・お願いに大活躍！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'いろんな ばめん で ひとこと つたわる べんり な あいさつ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 笑顔でぐっと仲良しに！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        handshakeSmileIcon(0, -14, 1.38) +
        text(0, 92, '「よろしくね！」で距離が近づく', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'ひと と ひと を やさしく つないで くれるんだね', { size: 22, w: 700, fill: C.muted });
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
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('英語にひとことで訳せない！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        langBubblesIcon(0, -16, 1.42) +
        text(0, 92, '場面ごとに 言い分けるんだよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'ナイストゥミートユー・プリーズ・サンキュー などいろいろ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('日本語ならではの すごい言葉！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        magicWandIcon(0, -16, 1.38) +
        text(0, 92, 'たくさんの気持ちを 1つに込める！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'あいて を おもう やさしさ が ぎゅっと つまって いるよ', { size: 21, w: 700, fill: C.muted });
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
        handshakeSmileIcon(-425, 0, 0.85) +
        text(70, 4, '「いい かんじに、うまく おねがいします」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['「よろしい」が由来', C.accent],
        ['いろんな場面の万能語', C.blueUi],
        ['思いやりをつなぐ言葉', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'あそぶ まえに「よろしくね！」と いってみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          handshakeSmileIcon(0, -56, 1.32) +
          text(0, 62, '① 笑顔で「よろしくね！」', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'ゲーム や あそび の まえ に いって みよう', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          magicWandIcon(0, -56, 1.32) +
          text(0, 62, '② 気持ちよくスタート！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'もっと たのしく なかよく あそべるよ！', { size: 23, w: 700, fill: C.muted });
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
