// ------------------------------------------------------------
// あとの祭り
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function dashiFloatIcon(x, y, s = 1, active = true) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -38 -16 L 0 -36 L 38 -16 Z" fill="${active ? C.redUi : '#8f8b82'}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="-28" y="-16" width="56" height="40" rx="4" fill="${active ? C.goldSoft : '#e6dfd1'}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-14" cy="-2" r="7" fill="${active ? C.redUi : '#b5b0a6'}"/>
    <circle cx="14" cy="-2" r="7" fill="${active ? C.redUi : '#b5b0a6'}"/>
    <circle cx="-20" cy="30" r="10" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="20" cy="30" r="10" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function partyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-32,32 -12,-22 24,14" fill="${C.redUi}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="16" cy="-24" r="6" fill="${C.yellow}"/>
    <circle cx="34" cy="-8" r="5" fill="${C.blueUi}"/>
    <circle cx="2" cy="-34" r="5" fill="${C.accent}"/>
  </g>`;
}

function nextYearIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-34" y="-30" width="68" height="66" rx="10" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-34" y="-30" width="68" height="22" rx="8" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <text x="0" y="14" font-size="24" font-weight="900" fill="${C.accent}" text-anchor="middle" dominant-baseline="middle">来年</text>
  </g>`;
}

function lateClockIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="34" fill="#fffdf5" stroke="${C.redUi}" stroke-width="5.5"/>
    <line x1="0" y1="0" x2="0" y2="-20" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="16" y2="10" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="4.5" fill="#4a3529"/>
    <text x="34" y="-24" font-size="28" font-weight="900" fill="${C.redUi}">!</text>
  </g>`;
}

function prepBagIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-30" y="-26" width="60" height="62" rx="14" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-20" y="-4" width="40" height="24" rx="6" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -14 -26 C -14 -40 14 -40 14 -26" fill="none" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <circle cx="24" cy="-26" r="12" fill="${C.yellow}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 18 -26 L 23 -21 L 31 -31" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function karutaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-30" y="-40" width="60" height="80" rx="8" fill="#fffdf8" stroke="${C.accent}" stroke-width="5"/>
    <circle cx="-12" cy="-22" r="11" fill="${C.redUi}"/>
    <text x="-12" y="-20" font-size="16" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">あ</text>
    <text x="4" y="14" font-size="22" font-weight="900" fill="${C.ink}" text-anchor="middle" dominant-baseline="middle">祭</text>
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
      text(-45, 14, 'あとの祭り', { size: 78, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'おまつりの あとに なにか あるのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(dashiFloatIcon(0, 4, 1.08, false), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「あとの まつり」は どんな いみ？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'うちあげ パーティー', sub: 'おまつりの あとに お祝い？', icon: partyIcon(0, -50, 0.98) },
      { n: '2', title: 'らいねん の じゅんび', sub: 'はやめに けいかく？', icon: nextYearIcon(0, -50, 0.96) },
      { n: '3', title: 'おそすぎて まにあわない', sub: 'タイミング を のがした！', icon: lateClockIcon(0, -50, 0.98) },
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

// ---------- 4. 由来：終わった後に山車を出しても遅い（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('おまつりが おわった あとに おみこしを 出しても ておくれ！', { fill: C.blueUi, size: 33, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('おまつり とうじつ（にぎやか！）', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        dashiFloatIcon(0, -14, 1.30, true) +
        text(0, 92, 'みんなが 集まって いる タイミング！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'この じかんに まにあえば 大もりあがり だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('おわった あと（だれも いない…）', { fill: C.redUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        dashiFloatIcon(0, -14, 1.30, false) +
        text(0, 92, 'もう おそすぎて ておくれ に！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 140, 'タイミング を のがす ことを「あとの まつり」と いうよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 38 });
    return o;
  }
});

// ---------- 5. 早めの準備でバッチリ！（timing） ----------
SCENES.push({
  id: 'timing',
  draw(t) {
    let o = paperBg();
    o += pop(badge('あわてる まえに！ すこし はやめに じゅんび しよう', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('あとから あわてると…', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        lateClockIcon(0, -16, 1.32) +
        text(0, 92, 'あめが 降ってから かさ を さがす！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'ちこく しそうで バタバタ あせっちゃうよね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('まえもって すこし はやめに！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        prepBagIcon(0, -14, 1.30) +
        text(0, 92, 'あとの まつりに ならずに ニコニコ！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'ゆとり を もって げんき に でかけられるよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 36 });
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
        g(badge('もとは「あとの まつりの だし」！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        dashiFloatIcon(0, -20, 1.28, true) +
        text(0, 92, '「だし（山車）」＝ おまつりの やたい！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'おまつりの あとに 出しても もう まにあわないね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('えどじだいの かるた にも 登場！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        karutaIcon(0, -20, 1.28) +
        text(0, 92, 'むかしから みんなが 知ってる ことわざ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'あそび ながら タイミング の 大切さ を 学んだんだ', { size: 23, w: 700, fill: C.muted });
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
        lateClockIcon(-425, 0, 0.85) +
        text(70, 4, '「おそすぎて もう まにあわない こと」でした！', { size: 37, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['終わった後の山車', C.accent],
        ['手遅れのたとえ', C.blueUi],
        ['早めの準備がカギ', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'あしたの もちものを、きょうのうちに じゅんび しよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          prepBagIcon(0, -56, 1.24) +
          text(0, 62, '① まえの ばんに そろえよう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'わすれもの が なくなって 安心 だよ！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          dashiFloatIcon(0, -54, 1.22, true) +
          text(0, 62, '② あさ ニコニコ でかけよう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'はやめ の じゅんび で 1にち が もっと 楽しい！', { size: 23, w: 700, fill: C.muted });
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
