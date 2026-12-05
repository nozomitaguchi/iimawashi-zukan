// ------------------------------------------------------------
// こま（独楽）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function spinTopIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="-34" x2="0" y2="34" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="0" cy="-4" rx="34" ry="12" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -26 2 L 0 26 L 26 2 Z" fill="${C.gold}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="0" cy="-4" rx="18" ry="6" fill="${C.accent}"/>
  </g>`;
}

function puzzledFaceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="28" fill="#fde3c8" stroke="#4a3529" stroke-width="4"/>
    <path d="M -14 -10 L -6 -6 M 14 -10 L 6 -6" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="-9" cy="-2" r="3" fill="#1e1d19"/><circle cx="9" cy="-2" r="3" fill="#1e1d19"/>
    <path d="M -8 12 Q 0 6 8 12" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function patternTileIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-28" y="-28" width="56" height="56" rx="8" fill="#fffdf8" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-12" cy="-12" r="7" fill="${C.blueUi}"/>
    <circle cx="12" cy="-12" r="7" fill="${C.redUi}"/>
    <circle cx="-12" cy="12" r="7" fill="${C.gold}"/>
    <circle cx="12" cy="12" r="7" fill="${C.accent}"/>
  </g>`;
}

function seaRouteKomaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -32 6 H 32 L 22 22 H -22 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.8" stroke-linejoin="round"/>
    <line x1="0" y1="6" x2="0" y2="-26" stroke="#4a3529" stroke-width="4"/>
    <polygon points="0,-24 24,-4 0,-4" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -36 28 Q -18 22 0 28 T 36 28" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function kanjiKomaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-46" y="-28" width="92" height="56" rx="12" fill="#fffdf8" stroke="${C.accent}" stroke-width="4"/>
    <text x="0" y="4" font-size="36" font-weight="900" fill="${C.accent}" text-anchor="middle" dominant-baseline="middle">独楽</text>
  </g>`;
}

function acornTopIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="-34" x2="0" y2="-16" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="0" cy="6" rx="22" ry="22" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -24 -4 A 24 16 0 0 1 24 -4 Z" fill="#6b4423" stroke="#4a3529" stroke-width="4"/>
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
      text(-45, 14, 'こま（独楽）', { size: 72, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, 'どうして「ひとりで たのしむ」って 書くの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(spinTopIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「こま」の なまえの ゆらいで ゆうめいなのは？', { fill: C.accent, size: 33, pad: 32 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'こまった時に 回すから', sub: 'うーん と なやむ時？', icon: puzzledFaceIcon(0, -48, 0.98) },
      { n: '2', title: 'こまかい模様があるから', sub: 'ちいさな ドットもよう？', icon: patternTileIcon(0, -48, 0.98) },
      { n: '3', title: '昔の国「高麗」から伝来', sub: 'うみを わたって きた！', icon: seaRouteKomaIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：高麗（こま）＋独楽（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('むかしの国「高麗（こま）」と「独楽（どくらく）」の ひみつ！', { fill: C.blueUi, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('高麗（こま）から 伝来説！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        seaRouteKomaIcon(0, -14, 1.35) +
        text(0, 92, '「こまのつぶり」→「こま」に！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, '朝鮮半島の むかしの 国から 伝わった 説が有名だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('「独（ひとり）」＋「楽（たのしむ）」', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        kanjiKomaIcon(0, -14, 1.32) +
        text(0, 92, 'ひとりでも 楽しく 遊べる 当て字！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, '「どくらく」に「こま」の 読みを あてたんだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 35 });
    return o;
  }
});

// ---------- 5. 深掘り：回ると倒れない科学（spin） ----------
SCENES.push({
  id: 'spin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('はやく まわると ピシッと たつ、ふしぎな かがくの ちから！', { fill: C.accent, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① まわすと 姿勢を キープ！', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        spinTopIcon(0, -14, 1.35) +
        text(0, 92, 'とまると 倒れるのに 回ると 立つ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'まわる ちから（ジャイロ効果）が 軸を ささえるよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② じてんしゃ と おなじ しくみ', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        g(badge('回転する → まっすぐ安定する！', { fill: C.accent, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -18 }) +
        text(0, 92, 'はしる 自転車 が 倒れないのと 同じ', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'あそび の なかに すてきな 科学が かくれているよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 33 });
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
        g(badge('1200年以上前・奈良時代から！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        spinTopIcon(0, -16, 1.35) +
        text(0, 92, '平城京の いせき からも 出土！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'おおむかし から 日本の 子どもたちが 回していたよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('お正月の えんぎもの！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('「ことが うまく 回る」ように！', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -22 }) +
        text(0, 92, '1ねんが 順調に まわる ねがい！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'おしょうがつ に こま回し を する ステキな 理由だよ', { size: 22, w: 700, fill: C.muted });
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
        seaRouteKomaIcon(-425, 0, 0.85) +
        text(70, 4, '「むかしの くに『こま』から つたわった せつ」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['高麗（こま）から伝来説', C.accent],
        ['独楽＝ひとりで楽しむ', C.blueUi],
        ['回転で立つ科学の力', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'どんぐりや ふたで 手づくり こまを まわしてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          acornTopIcon(0, -56, 1.25) +
          text(0, 62, '① どんぐりこまを 回そう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'ペットボトルの ふた でも 楽しく つくれるよ！', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          spinTopIcon(0, -56, 1.25) +
          text(0, 62, '② 長く回るコツを 発見！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'かがく の はかせ みたいで ワクワク するよ！', { size: 23, w: 700, fill: C.muted });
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
