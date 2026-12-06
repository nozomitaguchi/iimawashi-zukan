// ------------------------------------------------------------
// だいじょうぶ の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function shieldHeartIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -42 L 36 -26 V 4 C 36 26 16 40 0 46 C -16 40 -36 26 -36 4 V -26 Z" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M 0 18 C -20 4 -22 -14 -9 -14 C -3 -14 0 -8 0 -8 C 0 -8 3 -14 9 -14 C 22 -14 20 4 0 18 Z" fill="${C.redUi}"/>
  </g>`;
}

function wizardHatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="24" rx="44" ry="12" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4.5"/>
    <polygon points="-28,22 2,-38 28,22" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="0" cy="-2" r="7" fill="${C.yellow}"/>
  </g>`;
}

function hammerHouseIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-40,0 0,-34 40,0" fill="${C.redUi}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="-30" y="0" width="60" height="36" rx="4" fill="#fff5e6" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-10" y="12" width="20" height="24" fill="${C.ochre}"/>
  </g>`;
}

function reliableHeroIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-24" r="18" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -26 38 C -26 4 26 4 26 38 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -24 12 L -40 28 M 24 12 L 40 28" stroke="${C.redUi}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="0" cy="18" r="7" fill="${C.yellow}"/>
  </g>`;
}

function caringHandIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-22" cy="-14" r="16" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="22" cy="-14" r="16" fill="${C.redSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -38 24 C -24 6 24 6 38 24" fill="none" stroke="${C.accent}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="0" cy="24" r="8" fill="${C.redUi}"/>
  </g>`;
}

function rulerMeasureIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-40" width="36" height="80" rx="6" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <line x1="-18" y1="-22" x2="-4" y2="-22" stroke="#4a3529" stroke-width="4"/>
    <line x1="-18" y1="-4" x2="2" y2="-4" stroke="#4a3529" stroke-width="4"/>
    <line x1="-18" y1="14" x2="-4" y2="14" stroke="#4a3529" stroke-width="4"/>
    <line x1="-18" y1="28" x2="2" y2="28" stroke="#4a3529" stroke-width="4"/>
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
      text(-40, 14, 'だいじょうぶ の ひみつ', { size: 70, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「大丈夫」って かくのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(shieldHeartIcon(0, 0, 1.02), { x: 1475, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1615, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1740, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「だいじょうぶ」は もともと だれのこと？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'せが たかい まほうつかい', sub: 'まほう で まもる ひと？', icon: wizardHatIcon(0, -52, 1.02) },
      { n: '2', title: 'おおきな いえの だいく', sub: 'いえを たてる めいじん？', icon: hammerHouseIcon(0, -52, 1.02) },
      { n: '3', title: 'たよりになる りっぱな人', sub: 'つよくて しっかり してる！', icon: reliableHeroIcon(0, -52, 1.02) },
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
        text(0, 62, c.title, { size: 31, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：大丈夫＝立派な人→安心（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「大」＋「丈夫（りっぱな大人）」→「あんしん・しんぱいない」！', { fill: C.blueUi, size: 33, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('もとの いみ「大丈夫」', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        reliableHeroIcon(0, -20, 1.35) +
        text(0, 88, 'こころ も からだ も つよい りっぱな人！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 136, 'とても たよりになる おとな の ことを さしたよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('いまの いみ へ へんしん！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        shieldHeartIcon(0, -20, 1.32) +
        text(0, 88, '「しっかり していて あんしん！」', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, '「しんぱい ないよ・けが は ない？」に ひろがったよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 5. 2つのやさしさ（meaning） ----------
SCENES.push({
  id: 'meaning',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「しんぱい」と「はげまし」、2つの やさしさ！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('①「だいじょうぶ？」（しんぱい）', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        caringHandIcon(0, -18, 1.35) +
        text(0, 88, 'あいて を きづかう やさしい こえ！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 136, 'ころんだ とき や かなしい とき に そっと かけよう', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('②「きっと だいじょうぶ！」（はげまし）', { fill: C.redUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        shieldHeartIcon(0, -20, 1.32) +
        text(0, 88, 'こころ が ほっと あたたかく なるよ！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 136, 'どきどき している あいて に ゆうき を とどけるよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 40 });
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
        g(badge('「じょうぶな からだ」も おなじ かんじ！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('大丈夫 ／ 丈夫なからだ', { fill: C.ochre, color: '#fff', size: 34, pad: 28 }), { x: 0, y: -22 }) +
        text(0, 92, '「丈夫」＝ しっかり・つよい の しるし！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 142, 'こわれにくくて げんき な ときにも つかうよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('ながさ の たんい「一丈（いちじょう）」', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        rulerMeasureIcon(0, -22, 1.32) +
        text(0, 92, 'むかし の ちゅうごく の ながさ の たんい！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'せ が 高く りっぱな おとな を「丈夫」と よんだよ', { size: 23, w: 700, fill: C.muted });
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
        reliableHeroIcon(-425, 0, 0.85) +
        text(70, 4, '「たよりになる りっぱな ひと」でした！', { size: 40, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['丈夫＝立派な大人', C.accent],
        ['安心・心配ないよへ', C.blueUi],
        ['気づかいと励ましの言葉', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'こまっている ひと に「だいじょうぶ？」と やさしく こえ を かけてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          caringHandIcon(0, -64, 1.25) +
          text(0, 62, '①「だいじょうぶ？」と かけよろう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'やさしい ひとこと が ともだち を たすけるよ！', { size: 24, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          shieldHeartIcon(0, -64, 1.22) +
          text(0, 62, '②「きっと だいじょうぶ！」と 応援', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'あいて の こころ が ぐっと げんき に なるよ！', { size: 24, w: 700, fill: C.muted });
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
