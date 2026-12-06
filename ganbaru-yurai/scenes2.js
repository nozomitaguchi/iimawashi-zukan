// ------------------------------------------------------------
// がんばる の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function megaphoneIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-40,8 28,-30 28,30 -40,8" fill="${C.redUi}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <rect x="-32" y="10" width="14" height="24" rx="5" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <path d="M 38 -16 L 52 -24 M 40 0 H 56 M 38 16 L 52 24" stroke="${C.ochre}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function steadyStanceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-24" r="18" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -22 4 H 22 L 32 38 H 12 L 0 18 L -12 38 H -32 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="-42" y1="38" x2="42" y2="38" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

function runningShoeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -42 18 C -42 -12 -14 -24 6 -12 L 24 0 C 44 2 48 18 40 24 H -42 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <line x1="-42" y1="24" x2="44" y2="24" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
    <path d="M -56 -2 H -36 M -52 10 H -34" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function musicNoteIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -14 20 V -26 L 28 -34 V 12" fill="none" stroke="${C.accent}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="-22" cy="22" r="13" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="20" cy="14" r="13" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function wideEyeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -46 0 Q 0 -36 46 0 Q 0 36 -46 0 Z" fill="#fff" stroke="#4a3529" stroke-width="5"/>
    <circle cx="0" cy="0" r="17" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="0" cy="0" r="7" fill="#221714"/>
    <circle cx="6" cy="-5" r="4" fill="#fff"/>
  </g>`;
}

function restBreakIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-32" y="-6" width="58" height="44" rx="12" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="5"/>
    <path d="M 26 2 C 42 2 42 26 26 26" fill="none" stroke="#4a3529" stroke-width="5"/>
    <path d="M -12 -18 Q -16 -30 -10 -38 M 4 -18 Q 0 -30 6 -38" fill="none" stroke="${C.muted}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

function praiseStarIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-40 12,-14 40,-10 18,10 24,38 0,24 -24,38 -18,10 -40,-10 -12,-14" fill="${C.yellow}" stroke="${C.ochre}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="-8" cy="-4" r="3" fill="#4a3529"/><circle cx="8" cy="-4" r="3" fill="#4a3529"/>
    <path d="M -7 6 Q 0 13 7 6" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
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
      text(-40, 14, 'がんばる の ひみつ', { size: 74, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'もともとは どんな ことば から うまれたの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(megaphoneIcon(0, 0, 1.02), { x: 1475, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1615, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1740, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「がんばる」の もとの イメージは？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'しっかり ふんばる', sub: 'きもちを まげずに たつ！', icon: steadyStanceIcon(0, -52, 1.02) },
      { n: '2', title: 'はやく はしる', sub: 'かけっこ 1ばん の こと？', icon: runningShoeIcon(0, -52, 1.02) },
      { n: '3', title: 'おおごえで うたう', sub: 'たのしく うたう こと？', icon: musicNoteIcon(0, -52, 1.02) },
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
        text(0, 62, c.title, { size: 34, w: 900, fill: C.ink }) +
        text(0, 118, c.sub, { size: 25, w: 700, fill: C.muted });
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

// ---------- 4. 由来：我を張る・眼を張る（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「我を張る」「眼を張る」＝ あきらめずに ふんばる！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('せつ①「我を張る（がをはる）」', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        steadyStanceIcon(0, -20, 1.35) +
        text(0, 88, 'じぶん の きもち を まげない！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, '「がをはる」→「がんばる」に かわった おはなし', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('せつ②「眼を張る（がんをはる）」', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        wideEyeIcon(0, -22, 1.35) +
        text(0, 88, 'めを おおきく あけて じっと みはる！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 136, 'どちらも「そのば で ふんばる」つよい パワー！', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 40 });
    return o;
  }
});

// ---------- 5. 応援の言葉へ変身（cheer） ----------
SCENES.push({
  id: 'cheer',
  draw(t) {
    let o = paperBg();
    o += pop(badge('いまは あいてを おうえんする あたたかい ことばに！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.redUi, sw: 5 }) +
        g(badge('「がんばれー！」の おうえん', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        megaphoneIcon(0, -20, 1.35) +
        text(0, 88, 'あいて の こころ に ゆうき を とどける', { size: 30, w: 900, fill: C.ink }) +
        text(0, 136, 'うんどうかい や ならいごと で パワー が わくよ！', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.goldSoft, stroke: C.ochre, sw: 5 }) +
        g(badge('「がんばったね！」の ほめことば', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -136 }) +
        praiseStarIcon(0, -20, 1.32) +
        text(0, 88, 'どりょく を みとめて ニコニコ に！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, 'じぶん にも ともだち にも すてきな プレゼント！', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 40 });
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
        g(badge('かんじ「頑（がん）」の ひみつ！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -145 }) +
        g(badge('頑 ＝ じょうぶ・かたい', { fill: C.ochre, color: '#fff', size: 34, pad: 28 }), { x: 0, y: -22 }) +
        text(0, 92, 'しっかり じょうぶ に ふんばる かんじ！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 142, '「がんじょう（頑丈）」にも つかわれる かんじ だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('「ひとやすみ」も だいじ！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        restBreakIcon(0, -20, 1.38) +
        text(0, 92, 'つかれたら ちょっと やすもう！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 142, 'むり しすぎない のも、ながく がんばる コツ だよ', { size: 23, w: 700, fill: C.muted });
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
        steadyStanceIcon(-425, 0, 0.85) +
        text(70, 4, '「じぶんの きもちを まげずに ふんばる」でした！', { size: 36, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['我を張る・眼を張る説', C.accent],
        ['応援の言葉へ変身', C.blueUi],
        ['ひと休みも大事', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ともだち や かぞく に「がんばったね！」って つたえてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          praiseStarIcon(0, -64, 1.25) +
          text(0, 62, '①「がんばったね！」と ほめよう', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'かぞく や ともだち が ニコニコ に なるよ！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          restBreakIcon(0, -64, 1.25) +
          text(0, 62, '② がんばったら ひとやすみ！', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'じぶん の ことも たくさん ほめて あげよう！', { size: 25, w: 700, fill: C.muted });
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
