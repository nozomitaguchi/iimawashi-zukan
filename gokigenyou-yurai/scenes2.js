// ------------------------------------------------------------
// ごきげんよう
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function crownSmileIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-18,4 -14,-16 -5,-4 0,-18 5,-4 14,-16 18,4" fill="${C.gold}" stroke="${C.ochre}" stroke-width="3.2" stroke-linejoin="round"/>
    <rect x="-18" y="4" width="36" height="9" rx="3" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="0" cy="-6" r="2.8" fill="${C.redUi}"/>
  </g>`;
}

function lunchPlateIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="2" r="18" fill="#fffaf0" stroke="${C.accent}" stroke-width="3.2"/>
    <circle cx="0" cy="2" r="11" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="2.5"/>
    <line x1="-24" y1="-10" x2="-24" y2="14" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <line x1="24" y1="-10" x2="24" y2="14" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function heartGreetingIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 18 C -22 4 -24 -16 -10 -18 C -3 -19 0 -12 0 -10 C 0 -12 3 -19 10 -18 C 24 -16 22 4 0 18 Z" fill="#f28b9a" stroke="${C.redUi}" stroke-width="3.2" stroke-linejoin="round"/>
    <circle cx="-6" cy="-6" r="2.5" fill="#fff"/>
  </g>`;
}

function moonSleepIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 8 -18 A 18 18 0 1 0 16 12 A 13 13 0 1 1 8 -18 Z" fill="${C.gold}" stroke="${C.ochre}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="14" cy="-8" r="2.5" fill="${C.blueUi}"/>
  </g>`;
}

function allDayClockIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="20" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    <path d="M -20 0 A 20 20 0 0 1 20 0 Z" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3"/>
    <line x1="0" y1="0" x2="0" y2="-11" stroke="#4a3529" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="10" y2="4" stroke="${C.redUi}" stroke-width="3.2" stroke-linecap="round"/>
  </g>`;
}

function letterIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="-14" width="44" height="28" rx="4" fill="#fffaf0" stroke="${C.accent}" stroke-width="3.5"/>
    <path d="M -21 -13 L 0 4 L 21 -13" fill="none" stroke="${C.accent}" stroke-width="3.2" stroke-linejoin="round"/>
    <circle cx="0" cy="4" r="4" fill="${C.redUi}"/>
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
      text(-45, 14, 'ごきげんよう', { size: 58, w: 900, fill: C.accent, ls: 0.06 }) +
      text(0, 108, '朝も夜もいつでも使えるってホント？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(crownSmileIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1720, 825, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「ごきげんよう」は どんな いみの あいさつ？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'お昼ごはんをいっぱい食べてね', sub: 'おなか いっぱい に なろう？', icon: lunchPlateIcon(0, -48, 0.98) },
      { n: '2', title: '元気でいい気分でいてね', sub: 'おもいやり の あいさつ！', icon: heartGreetingIcon(0, -48, 0.98) },
      { n: '3', title: '早く眠ってねのあいさつ', sub: 'おやすみ なさい の こと？', icon: moonSleepIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：「ごきげんよろしゅう」→「ごきげんよう」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「ごきげんよろしゅう」が短くなった思いやりの言葉！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('「ごきげん」＝体や心の調子！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        heartGreetingIcon(0, -14, 1.45) +
        text(0, 92, '「ごきげんよろしゅう」が変化！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'からだ の ちょうし や きぶん が よい こと を ねがうんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('「元気で素敵な気分でいてね！」', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        crownSmileIcon(0, -14, 1.45) +
        text(0, 92, '相手を思いやるやさしい挨拶！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'あいて の げんき を ねがう あたたかい ことば なんだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 29 });
    return o;
  }
});

// ---------- 5. 深掘り：朝・昼・晩いつでも使える万能あいさつ（anytime） ----------
SCENES.push({
  id: 'anytime',
  draw(t) {
    let o = paperBg();
    o += pop(badge('朝・昼・晩・会うときも別れるときもいつでもOK！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 朝も昼も夜もぜんぶ使える！', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -136 }) +
        allDayClockIcon(0, -14, 1.45) +
        text(0, 92, '時間を選ばない便利な挨拶！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'あさ も ひる も よる も いつ いっても ぴったり なんだよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 「おはよう」も「さようなら」も！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        text(0, -12, '会う ⇔ 別れる', { size: 48, w: 900, fill: C.blueUi }) +
        text(0, 92, 'ひとことでぜんぶOKの万能言葉！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'あった とき も わかれる とき も ニコッと つかえるんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 29 });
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
        g(badge('江戸時代はみんなの普段の挨拶！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        heartGreetingIcon(0, -16, 1.45) +
        text(0, 92, '「機嫌」は仏教の言葉がルーツ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'むかし は だれ も が ふつう に つかって いた みぢか な ことば だよ', { size: 18, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('今も学校やお手紙で大活躍！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        letterIcon(0, -16, 1.48) +
        text(0, 92, '大切に受け継がれる素敵な挨拶！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'てがみ の しめくくり や がっこう で たいせつ に つかわれてるよ', { size: 19, w: 700, fill: C.muted });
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
        heartGreetingIcon(-425, 0, 0.88) +
        text(70, 4, '「元気でいい気分でいてねのあいさつ」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['ごきげんよろしゅうが由来', C.accent],
        ['朝昼晩いつでも使える', C.blueUi],
        ['江戸から続く優しい言葉', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'かぞくに ニコッと「ごきげんよう！」と いってみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          heartGreetingIcon(0, -56, 1.32) +
          text(0, 62, '① 笑顔で「ごきげんよう！」', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'あさ でも よる でも いつでも ニコッと つかえるよ', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          crownSmileIcon(0, -56, 1.32) +
          text(0, 62, '② お姫さま・王子さま気分！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'やさしい きもち に なって みんな も ニコニコ に なるよ！', { size: 19, w: 700, fill: C.muted });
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
