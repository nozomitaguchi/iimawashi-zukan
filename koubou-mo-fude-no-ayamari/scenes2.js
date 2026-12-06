// ------------------------------------------------------------
// 弘法も筆の誤り
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function brushScrollIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-26" y="-22" width="38" height="44" rx="4" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -16 -8 H 2 M -16 4 H 0 M -16 14 H -4" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <g transform="translate(18 -2) rotate(25)">
      <rect x="-4" y="-22" width="8" height="32" rx="3" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
      <path d="M -5 10 L 0 24 L 5 10 Z" fill="#2c2420"/>
    </g>
  </g>`;
}

function forgotBrushIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-24" y="-14" width="48" height="34" rx="8" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -12 -14 C -12 -24 12 -24 12 -14" fill="none" stroke="#4a3529" stroke-width="3.5"/>
    <text x="0" y="10" font-size="22" font-weight="900" fill="${C.redUi}" text-anchor="middle">？</text>
  </g>`;
}

function oopsMasterIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="2" r="22" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="4"/>
    <text x="0" y="9" font-size="22" font-weight="900" fill="${C.accent}" text-anchor="middle">名</text>
    <circle cx="20" cy="-16" r="8" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.5"/>
    <text x="20" y="-12" font-size="12" font-weight="900" fill="#fff" text-anchor="middle">!</text>
  </g>`;
}

function fastWriteIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -26 -6 H 4 M -22 6 H 8 M -26 16 H 2" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(16 0) rotate(20)">
      <rect x="-4" y="-18" width="8" height="28" rx="3" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
      <path d="M -4 10 L 0 20 L 4 10 Z" fill="#2c2420"/>
    </g>
  </g>`;
}

function gateSignIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -34 -14 Q 0 -30 34 -14 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="-24" y1="-14" x2="-24" y2="24" stroke="${C.redUi}" stroke-width="6"/>
    <line x1="24" y1="-14" x2="24" y2="24" stroke="${C.redUi}" stroke-width="6"/>
    <rect x="-14" y="-10" width="28" height="20" rx="3" fill="#fffaf0" stroke="#4a3529" stroke-width="3"/>
    <circle cx="4" cy="0" r="3.5" fill="${C.accent}"/>
  </g>`;
}

function smileFixIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="24" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4"/>
    <path d="M -10 -4 Q -7 -9 -4 -4 M 4 -4 Q 7 -9 10 -4" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <path d="M -10 6 Q 0 15 10 6" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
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
      text(-45, 14, '弘法も筆の誤り', { size: 62, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, '字の名人でも書き間違えるの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(brushScrollIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 220, 815, { s: 0.48, start: cue(2) - 0.35, side: 'right' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「こうぼうも ふでの あやまり」は どんな いみ？', { fill: C.accent, size: 30, pad: 30 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '筆を忘れて出かけること', sub: 'かばん に ないよ？', icon: forgotBrushIcon(0, -48, 0.98) },
      { n: '2', title: 'どんな名人でも失敗がある', sub: 'うっかり ミス は だれにも！', icon: oopsMasterIcon(0, -48, 0.98) },
      { n: '3', title: '字を速く書きすぎること', sub: 'びゅんびゅん かきすぎ？', icon: fastWriteIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：平安時代の書道名人「空海（弘法大師）」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「弘法大師（空海）」は平安時代の書道の大名人！', { fill: C.blueUi, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('書道の名人でも うっかり！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        brushScrollIcon(0, -14, 1.42) +
        text(0, 92, '名人の空海でも 書き間違えた！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'じ の めいじん でも ときには うっかり しちゃうんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('だれにでも失敗はあるよ！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        oopsMasterIcon(0, -14, 1.42) +
        text(0, 92, '安心をくれる やさしいことわざ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'どんな すごい ひと でも ミス は ある もの なんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 5. 深掘り：応天門の看板に筆を投げた伝説（story） ----------
SCENES.push({
  id: 'story',
  draw(t) {
    let o = paperBg();
    o += pop(badge('門の看板に「点」を1つ忘れた！？かっこいい伝説！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 看板の字に点を1つ忘れ！', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        gateSignIcon(0, -14, 1.42) +
        text(0, 92, '高い門に掛けたあとで気づいた！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'もん の かんばん の じ に てん を わすれちゃったんだって', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 筆をポーンと投げて直した！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        brushScrollIcon(0, -14, 1.42) +
        text(0, 92, '見事に点を書き足したすごい伝説！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'あわてず なおす すがた が とっても かっこいいんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1740, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 32 });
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
        g(badge('「弘法筆を選ばず」も有名！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        brushScrollIcon(0, -16, 1.42) +
        text(0, 92, '本物の名人はどんな筆でも上手！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'どうぐ の せい に しない すてきな ことわざ も あるよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('間違えてもニコッと直せばOK！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        smileFixIcon(0, -16, 1.42) +
        text(0, 92, '落ち込まずチャレンジしよう！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'めいじん でも まちがえる から だいじょうぶ なんだよ', { size: 21, w: 700, fill: C.muted });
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
        oopsMasterIcon(-425, 0, 0.88) +
        text(70, 4, '「どんな めいじんでも しっぱい する ことが ある」でした！', { size: 29, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['書道名人「空海」', C.accent],
        ['筆を投げた伝説', C.blueUi],
        ['安心して挑戦しよう', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'じを まちがえても、あわてず きれいに なおしてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          brushScrollIcon(0, -56, 1.32) +
          text(0, 62, '① 落ち着いて書き直そう！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'あわてず きれい に なおせたら とっても かっこいいよ', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          smileFixIcon(0, -56, 1.32) +
          text(0, 62, '② 安心してチャレンジしよう！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'めいじん でも まちがえる から どんどん ちょうせん してね', { size: 21, w: 700, fill: C.muted });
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
