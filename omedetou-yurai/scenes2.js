// ------------------------------------------------------------
// おめでとう
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function sproutIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 18 V -4" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
    <path d="M 0 -2 C -18 -2 -20 -18 -4 -16 C 0 -15 0 -6 0 -2 Z" fill="#77c37c" stroke="${C.accent}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 0 -4 C 18 -4 20 -20 4 -18 C 0 -17 0 -8 0 -4 Z" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M -16 18 Q 0 12 16 18" fill="none" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function medakaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-2" cy="0" rx="16" ry="9" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3"/>
    <polygon points="14,0 24,-7 24,7" fill="${C.gold}" stroke="${C.ochre}" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="-10" cy="-2" r="2.2" fill="#4a3529"/>
  </g>`;
}

function heartStarIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 18 C -22 4 -24 -16 -10 -18 C -3 -19 0 -12 0 -10 C 0 -12 3 -19 10 -18 C 24 -16 22 4 0 18 Z" fill="#f28b9a" stroke="${C.redUi}" stroke-width="3.2" stroke-linejoin="round"/>
    <polygon points="0,-6 2,-1 7,-1 3,2 4,7 0,4 -4,7 -3,2 -7,-1 -2,-1" fill="${C.gold}"/>
  </g>`;
}

function glassesIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-12" cy="2" r="10" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3.2"/>
    <circle cx="12" cy="2" r="10" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3.2"/>
    <line x1="-2" y1="2" x2="2" y2="2" stroke="#4a3529" stroke-width="3.2"/>
  </g>`;
}

function taiFishIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-3" cy="0" rx="19" ry="13" fill="#f07b67" stroke="#4a3529" stroke-width="3.2"/>
    <polygon points="15,0 25,-10 25,10" fill="#f07b67" stroke="#4a3529" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="-11" cy="-3" r="2.6" fill="#4a3529"/>
    <path d="M -3 -4 Q 2 0 -3 4 M 4 -5 Q 9 0 4 5" fill="none" stroke="#ffd8cf" stroke-width="2.5" stroke-linecap="round"/>
  </g>`;
}

function partyPopperIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-18,18 -6,-8 12,10" fill="${C.gold}" stroke="${C.ochre}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="8" cy="-14" r="4" fill="${C.redUi}"/>
    <circle cx="18" cy="-4" r="3.5" fill="${C.blueUi}"/>
    <circle cx="-2" cy="-18" r="3.5" fill="${C.accent}"/>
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
      g(badge('きょうの おいわいことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'おめでとう', { size: 60, w: 900, fill: C.accent, ls: 0.06 }) +
      text(0, 108, 'どうして「芽が出る（めでたい）」なの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(sproutIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「おめでとう」の もとの ことばは どれ？', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'メダカが泳ぐ「めだかたい」', sub: 'かわいい おさかな？', icon: medakaIcon(0, -48, 0.98) },
      { n: '2', title: 'すばらしい！「愛でたい」', sub: 'こころ から ほめる！', icon: heartStarIcon(0, -48, 0.98) },
      { n: '3', title: 'メガネをかける「めがねたい」', sub: 'よく みえる から？', icon: glassesIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：心からほめる「愛でる（めでる）」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('昔の日本語で心からほめることを「愛でる」と言ったよ！', { fill: C.blueUi, size: 29, pad: 26 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('「すばらしい！」→「愛でたい」', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        heartStarIcon(0, -14, 1.45) +
        text(0, 92, '大好き・すごい！とほめる気持ち！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'こころ から よろこぶ きもち を「めでたい」と よんだよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('ていねいな「お」→「おめでとう」！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        partyPopperIcon(0, -14, 1.48) +
        text(0, 92, '相手の喜びを祝うやさしい言葉！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, '「お」が ついて いま の「おめでとう」に なったんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 29 });
    return o;
  }
});

// ---------- 5. 深掘り：植物の「芽が出る」とかけた「芽出度い」（bud） ----------
SCENES.push({
  id: 'bud',
  draw(t) {
    let o = paperBg();
    o += pop(badge('植物の元気な「芽が出る」とかけて「芽出度い」！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 元気な芽がニョキッと出る！', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -136 }) +
        sproutIcon(0, -14, 1.48) +
        text(0, 92, '「芽が出る」に漢字をあてたよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, '「芽出度い」と かく と げんき いっぱい に みえるよね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 新しいスタートのお祝いにぴったり！', { fill: C.blueUi, size: 22, pad: 18 }), { x: 0, y: -136 }) +
        text(0, -12, '芽 出 度 い', { size: 54, w: 900, fill: C.blueUi, ls: 0.08 }) +
        text(0, 92, '未来へ伸びる成長をお祝い！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'たんじょうび や にゅうがく の よろこび に ぴったり だね', { size: 19, w: 700, fill: C.muted });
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
        g(badge('お祝いの魚「鯛（たい）」も由来！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        taiFishIcon(0, -16, 1.48) +
        text(0, 92, '「めでたい」に響きがそっくり！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'ことば あそび から えんぎ の いい おさかな に なったんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('一緒に喜ぶすてきな日本語！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        partyPopperIcon(0, -16, 1.48) +
        text(0, 92, 'うれしい気持ちが広がる言葉！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'あいて の しあわせ を ニコッと いわう やさしい ことば だよ', { size: 19, w: 700, fill: C.muted });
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
        heartStarIcon(-425, 0, 0.88) +
        text(70, 4, '「すばらしい！とほめる『めでたい』」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['愛でる（ほめる）が由来', C.accent],
        ['芽が出る「芽出度い」', C.blueUi],
        ['お祝いの「鯛」も同じ', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'いい ことが あった ひとに「おめでとう！」と いおう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          partyPopperIcon(0, -56, 1.32) +
          text(0, 62, '① 笑顔で「おめでとう！」を伝えよう', { size: 27, w: 900, fill: C.ink }) +
          text(0, 118, 'できた こと や うれしい こと を いっしょ に いわおう', { size: 19, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          heartStarIcon(0, -56, 1.32) +
          text(0, 62, '② 心もぽかぽか嬉しくなるよ！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'いう ひと も いわれた ひと も えがお に なれるよ！', { size: 20, w: 700, fill: C.muted });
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
