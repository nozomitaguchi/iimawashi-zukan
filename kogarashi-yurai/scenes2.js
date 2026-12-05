// ------------------------------------------------------------
// 木枯らし（こがらし）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function northWindLeafIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -36 -10 H 12 A 9 9 0 1 0 12 -28" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -32 8 H 24 A 8 8 0 1 1 24 24" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="22" cy="-12" rx="11" ry="6" fill="${C.redUi}" stroke="#4a3529" stroke-width="3" transform="rotate(-25 22 -12)"/>
    <ellipse cx="-14" cy="22" rx="10" ry="5.5" fill="${C.gold}" stroke="#4a3529" stroke-width="3" transform="rotate(20 -14 22)"/>
  </g>`;
}

function springBreezeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -32 8 Q 0 -10 32 8" fill="none" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-12" cy="-14" r="9" fill="#f7a098" stroke="#4a3529" stroke-width="3"/>
    <circle cx="16" cy="-10" r="8" fill="#f7a098" stroke="#4a3529" stroke-width="3"/>
    <circle cx="2" cy="-22" r="7" fill="#fde2e2" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function summerSeaWindIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="16" cy="-16" r="12" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -34 14 Q -16 2 0 14 T 34 14" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -28 26 Q -12 16 4 26 T 30 26" fill="none" stroke="${C.blueSoft}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function winterBudIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -32 24 L 24 -12" stroke="${C.ochre}" stroke-width="8" stroke-linecap="round"/>
    <path d="M 10 -4 C 14 -24 34 -26 28 -4 C 24 4 14 2 10 -4 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-8" cy="10" r="6" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function scarfWinterIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-30" y="-14" width="60" height="20" rx="8" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
    <rect x="6" y="4" width="18" height="28" rx="6" fill="${C.redUi}" stroke="#4a3529" stroke-width="4"/>
    <line x1="-18" y1="-14" x2="-18" y2="6" stroke="${C.gold}" stroke-width="5"/>
    <line x1="15" y1="22" x2="15" y2="30" stroke="${C.gold}" stroke-width="5"/>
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
      g(badge('きょうの きせつことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '木枯らし（こがらし）', { size: 62, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'ほんとうに 木を からしちゃうの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(northWindLeafIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「こがらし」とは どんな かぜのこと？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '春のぽかぽか暖かい風', sub: 'さくらの 季節の かぜ？', icon: springBreezeIcon(0, -48, 0.98) },
      { n: '2', title: '夏の海から吹く涼しい風', sub: 'ざぶーん 海の かぜ？', icon: summerSeaWindIcon(0, -48, 0.98) },
      { n: '3', title: '葉を吹き落とす冷たい北風', sub: 'ビューッと 冬のはじめ！', icon: northWindLeafIcon(0, -48, 0.98) },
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
        text(0, 62, c.title, { size: 26, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：落ち葉を吹き落とす北風（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('あきの おわりに つよい 北風が 葉を いっきに ふきおとす！', { fill: C.blueUi, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('ビューッと 冷たい 北風！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        northWindLeafIcon(0, -14, 1.38) +
        text(0, 92, '赤や黄色の 落ち葉が いっきに 舞う！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'あっと いうま に 木が えだだけ に なるんだよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('木を 枯らした みたいに見える！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        winterBudIcon(0, -14, 1.35) +
        text(0, 92, 'そこから「木枯らし」と 呼ぶよ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'ほんとう に 枯れる わけでは ないんだね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 33 });
    return o;
  }
});

// ---------- 5. 深掘り：冬芽で春を待つ木（winter） ----------
SCENES.push({
  id: 'winter',
  draw(t) {
    let o = paperBg();
    o += pop(badge('木は 枯れずに、ふゆを のりきる ために ねむって いるんだよ！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 葉をおとして 冬やすみ', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        winterBudIcon(0, -14, 1.35) +
        text(0, 92, 'えだ先に 小さな「冬芽」が 待機！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'さむさ から いのち を 守る すごい くふう だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 春には また みどりの新芽！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        springBreezeIcon(0, -14, 1.35) +
        text(0, 92, 'あたたかくなると にょきっと 芽吹く！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'きせつ の サイクル を くり返して 生きているんだね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 33 });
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
        g(badge('天気予報の「木枯らし1号」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        northWindLeafIcon(0, -16, 1.38) +
        text(0, 92, '冬の はじめの 強い 北風 の 発表！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, '東京 や 大阪 で 気象庁 が おしらせ するんだよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('冬じたく の 合図！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        scarfWinterIcon(0, -16, 1.32) +
        text(0, 92, 'マフラーや コートを 出す タイミング', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'ニュースで きいたら あったかく して でかけようね', { size: 22, w: 700, fill: C.muted });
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
        northWindLeafIcon(-425, 0, 0.85) +
        text(70, 4, '「きのはっぱを ふきおとす つめたい きたかぜ」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['葉を落とす冷たい北風', C.accent],
        ['木は冬芽で春を待つ', C.blueUi],
        ['木枯らし1号は冬の合図', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'つめたい かぜの ひに、きの えだを よく みてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          winterBudIcon(0, -56, 1.28) +
          text(0, 62, '① 枝先の「冬芽」を発見！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'ちいさな め が じっと 春を まって いるよ', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          scarfWinterIcon(0, -56, 1.25) +
          text(0, 62, '② あったかくして観察しよう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'しぜん の いのち の つよさ に 気づけるよ！', { size: 23, w: 700, fill: C.muted });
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
