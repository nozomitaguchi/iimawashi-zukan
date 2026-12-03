// ------------------------------------------------------------
// おもてなしのひみつ（No.042）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function matchaCupIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -46 -12 Q -42 36 0 38 Q 42 36 46 -12 Z" fill="#f2e6d0" stroke="#4a3529" stroke-width="5"/>
    <ellipse cx="0" cy="-12" rx="46" ry="13" fill="#63b56c" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-20" y="34" width="40" height="9" rx="4" fill="#c8b08a" stroke="#4a3529" stroke-width="4"/>
    <path d="M -16 -30 Q -22 -42 -12 -50 M 2 -32 Q -4 -44 6 -52 M 18 -30 Q 12 -42 22 -50"
      fill="none" stroke="${C.muted}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
  </g>`;
}

function mochiPestleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -38 -4 L -30 40 H 30 L 38 -4 Z" fill="#c89250" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="0" cy="-4" rx="38" ry="12" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M 8 -46 L 26 -14" stroke="#9e6d36" stroke-width="10" stroke-linecap="round"/>
    <rect x="-8" y="-54" width="32" height="14" rx="6" transform="rotate(28 8 -47)" fill="#d9a86c" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function trayCareIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="24" rx="58" ry="14" fill="${C.redUi}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -30 4 Q -28 24 -14 24 Q 0 24 2 4 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="-14" cy="4" rx="16" ry="5" fill="#63b56c" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="24" cy="12" r="14" fill="#f7b2b7" stroke="#4a3529" stroke-width="4"/>
    <path d="M 0 -4 C -26 -24 -30 -44 -12 -48 C -2 -50 0 -40 0 -36 C 0 -40 2 -50 12 -48 C 30 -44 26 -24 0 -4 Z"
      fill="${C.redUi}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
  </g>`;
}

function runnerShoeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -42 22 L -36 -14 L -8 -8 L 14 4 Q 44 6 44 22 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <rect x="-44" y="20" width="90" height="12" rx="6" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -60 -2 H -46 M -56 10 H -44" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function pureHeartIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="52" fill="${C.goldSoft}"/>
    <path d="M 0 30 C -40 4 -46 -30 -20 -38 C -6 -42 0 -28 0 -20 C 0 -28 6 -42 20 -38 C 46 -30 40 4 0 30 Z"
      fill="${C.redUi}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="-36" cy="-30" r="5" fill="${C.gold}"/><circle cx="38" cy="-24" r="5" fill="${C.gold}"/>
  </g>`;
}

function waterGlassIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -30 -36 L -22 36 Q 0 42 22 36 L 30 -36 Z" fill="#e6f5fc" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -26 -8 L -22 34 Q 0 39 22 34 L 26 -8 Q 0 -16 -26 -8 Z" fill="#6cc0e5"/>
    <ellipse cx="0" cy="-36" rx="30" ry="8" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-10" cy="6" r="4" fill="#fff" opacity="0.7"/>
  </g>`;
}

function smileSunIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="40" fill="${C.yellow}" stroke="#4a3529" stroke-width="5"/>
    <circle cx="-13" cy="-6" r="4.5" fill="#4a3529"/><circle cx="13" cy="-6" r="4.5" fill="#4a3529"/>
    <path d="M -14 10 Q 0 22 14 10" fill="none" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="-22" cy="4" r="5" fill="${C.redUi}" opacity="0.5"/><circle cx="22" cy="4" r="5" fill="${C.redUi}" opacity="0.5"/>
  </g>`;
}

// ---------- 2. 導入（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    const kCard = back(clamp((t - 0.4) / 0.6));
    o += g(
      card(1160, 320, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(0, 14, 'おもてなし', { size: 86, w: 900, fill: C.accent, ls: 0.08 }) +
      text(0, 108, '「うら・おもて が ない」って ことなのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(matchaCupIcon(0, 0, 1.05), { x: 1415, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1560, y: 205, s: kMotif });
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
    o += pop(badge('3たくクイズ：「もてなす」って もともと どんな いみ？', { fill: C.accent, size: 37, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'おもちを ついて わける', sub: 'ぺったん おもち を くばる？', icon: mochiPestleIcon(0, -54, 1.05) },
      { n: '2', title: 'ものを もって せわする', sub: 'たいせつに 心を こめる！', icon: trayCareIcon(0, -52, 1.02) },
      { n: '3', title: 'おそとで かけっこする', sub: 'げんきに はしりまわる？', icon: runnerShoeIcon(0, -52, 1.05) },
    ];
    choices.forEach((c, i) => {
      const cx = 420 + i * 540, cy = 475;
      const st = cue(i + 1) - 0.15;
      const k = back(clamp((t - st) / 0.48));
      if (k <= 0.01) return;
      const active = curLine() === i + 1;
      const body = card(480, 345, { fill: '#fff', stroke: active ? C.gold : C.line, sw: active ? 7 : 3 }) +
        `<circle cx="-185" cy="-120" r="34" fill="${active ? C.gold : C.accent}"/>` +
        text(-185, -118, c.n, { size: 38, w: 900, fill: '#fff' }) +
        c.icon +
        text(0, 62, c.title, { size: 35, w: 900, fill: C.ink }) +
        text(0, 118, c.sub, { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: cx, y: cy, s: k });
    });
    const tEnd = cueE(3), tWait = cue(4) - tEnd;
    if (t >= tEnd && t < cue(4) && tWait > 0.2) {
      const remain = clamp(1 - (t - tEnd) / 3.2);
      o += countdownBar(960, 720, 720, 26, remain, { color: C.gold });
    }
    return o;
  }
});

// ---------- 4. 由来：持て成す＆表裏なし（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「お」＋「持て成す」＆「うら・おもて なし」！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('もともとの ことば「もてなす」', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        trayCareIcon(0, -22, 1.32) +
        text(0, 88, 'ものを もって せわを する', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'ていねいな「お」がついて「おもてなし」！', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('もう ひとつの すてきな いみ', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        pureHeartIcon(0, -22, 1.25) +
        text(0, 88, '「うら・おもて が なし！」', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'ウソのない まっすぐな こころづくし！', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 40 });
    return o;
  }
});

// ---------- 5. 思いやりの心（heart） ----------
SCENES.push({
  id: 'heart',
  draw(t) {
    let o = paperBg();
    o += pop(badge('あいてが よろこぶ ことを さきに かんがえる！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('いわれる まえに きづく！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        matchaCupIcon(0, -22, 1.35) +
        text(0, 88, '「あつくないかな？ どうぞ！」', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'あいての きもちを そうぞう してみるよ', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.goldSoft, stroke: C.gold, sw: 5 }) +
        g(badge('えがおが うれしい！', { fill: C.gold, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        smileSunIcon(0, -22, 1.35) +
        text(0, 88, 'よろこぶ かおを おもって じゅんび', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'おたがいに ぽかぽか あたたかい きもちに！', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.50, start: cue(2) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 162);

    const k1 = back(clamp((t - 0.5) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('おちゃ の せかい「さどう」', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        matchaCupIcon(0, -22, 1.38) +
        text(0, 92, 'おちゃを たてる おもいやり', { size: 35, w: 900, fill: C.ink }) +
        text(0, 142, 'むかしの「さどう」から うけつがれた こころだよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.gold, sw: 5 }) +
        g(badge('せかいでも ゆうめい！', { fill: C.gold, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        g(badge('OMOTENASHI !', { fill: C.blueUi, size: 46, pad: 38 }), { x: 0, y: -22 }) +
        text(0, 92, 'そのまま せかいに つうじるよ', { size: 35, w: 900, fill: C.ink }) +
        text(0, 142, 'にほんの やさしさ として だい人気 なんだ！', { size: 25, w: 700, fill: C.muted });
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
        trayCareIcon(-425, 0, 0.78) +
        text(70, 4, 'ものを もって、たいせつに せわを する こと！', { size: 40, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['お＋持て成す', C.accent],
        ['うら・おもて なし', C.blueUi],
        ['せかいのOMOTENASHI', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.gold, size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おうちの ひとに、ちいさな「おもてなし」を してみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          waterGlassIcon(0, -64, 1.25) +
          text(0, 62, '① おみずを そっと だしてみよう', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, '「どうぞ！」と やさしく わたしてみようね', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          smileSunIcon(0, -64, 1.18) +
          text(0, 62, '② 「ありがとう！」の えがお', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'みんなが うれしくなる ステキな まほうだよ！', { size: 25, w: 700, fill: C.muted });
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
    out += g(badge(EPISODE_NO + ' ｜ ' + TOPIC, { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
