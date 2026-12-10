const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
function arrowH(len, col) { return arrow(-len / 2, 0, len / 2, 0, { color: col, width: 10, head: 24, progress: 1 }); }
function quizScene(t, qText, items) {
  let o = paperBg();
  const title1 = qText.replace(/\n/g, ' ');
  o += g(badge('3たくクイズ：' + title1, { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.2) / 0.5)) });
  const cols = [C.redUi, C.ochre, C.blueUi];
  items.forEach(([num, head, sub], idx) => {
    const k = back(clamp((t - cue(idx + 1)) / 0.5));
    if (k <= 0.01) return;
    const col = cols[idx % 3];
    o += g(
      card(530, 480, { fill: '#fff', stroke: col, sw: 4.5, rx: 30 }) +
      `<circle cx="0" cy="-130" r="56" fill="${col}"/>` +
      ctext(0, -126, num, { size: 58, w: 900, fill: '#fff' }) +
      ctext(0, 20, head, { size: 32, w: 900, fill: C.ink }) +
      ctext(0, 110, sub, { size: 24, w: 700, fill: C.muted }),
      { x: 360 + idx * 600, y: 470, s: k }
    );
  });
  const thinkStart = cueE(3) + 0.15;
  if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
  return o;
}

const DEEP_TOPIC = 'かんなづきのゆらい';

function toriiIzumoSvg(x, y, t, sc = 1) {
  const glow = 0.6 + 0.4 * Math.sin(t * 2.2);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <circle cx="0" cy="-10" r="102" fill="#ffe9b3" opacity="${(0.28 * glow).toFixed(2)}"/>
    <path d="M-118 -58 Q0 -80 118 -58 L108 -38 Q0 -56 -108 -38 Z" fill="${C.redUi}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="-92" y="-22" width="184" height="16" rx="5" fill="${C.redUi}" stroke="${C.ink}" stroke-width="4"/>
    <rect x="-66" y="-44" width="22" height="122" rx="4" fill="${C.redUi}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="44" y="-44" width="22" height="122" rx="4" fill="${C.redUi}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="-18" y="-42" width="36" height="32" rx="5" fill="#fffaf0" stroke="${C.ochre}" stroke-width="3.5"/>
    <text x="0" y="-20" text-anchor="middle" font-size="16" font-weight="900" fill="${C.ink}">出雲</text>
    <text x="0" y="106" text-anchor="middle" font-size="22" font-weight="900" fill="${C.accent}">出雲だけは「神在月」だよ！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += toriiIzumoSvg(710, 465, t, 1.1);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '10月「神無月」の「無」は', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, -10, '「いない」じゃない！？', { size: 31, w: 900, fill: C.redUi }) +
        ctext(0, 56, '古語のひみつ＆出雲大社の', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '神在月ロマンをのぞこう！', { size: 22, w: 700, fill: C.muted }),
        { x: 1230, y: 465, s: k }
      );
    }
    o += kidShow('S', t, 1680, 1020, { s: 0.58, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '「神無月」の「無」は、大昔の日本語ではもともとどんな意味だった？', [
      ['1', '神さまがお昼寝している', '1ヶ月ぐっすりお休み中？'],
      ['2', '神さまが宇宙へ旅行中', '遠い星へお出かけしてる？'],
      ['3', '「〜の」＝実は「神の月」！', '6月の水無月と同じ古語！'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：大昔の古語「な＝の」！実は「神の月」だった！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('10月：神無月（かんなづき）', { fill: C.ochre, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
      ctext(0, -52, '神 ＋ な（の）＋ 月！', { size: 30, w: 900, fill: C.redUi }) +
      ctext(0, 18, '秋の新米を神さまに捧げる', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '大切な「神の月」が本来の語源！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 130, '当て字の「無」から伝説が誕生', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
        g(badge('6月：水無月（みなづき）も同じ！', { fill: C.blueUi, color: '#fff', size: 22, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -52, '水 ＋ な（の）＋ 月！', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 18, '梅雨で雨がいっぱい降る6月！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, '田んぼに水を引く「水の月」だよ', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '「無＝の」を知るとスッキリ納得！', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（legend）
SCENES.push({
  id: 'legend',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：島根の出雲大社だけ「神在月」の縁結び伝説！', { fill: C.redUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 445, { fill: '#fff8f4', stroke: C.redUi, sw: 4, rx: 32 }) +
      ctext(0, -162, '全国の八百万（やおよろず）の神さまが出雲へ大集合！', { size: 28, w: 900, fill: C.redUi }) +
      toriiIzumoSvg(-255, 22, t, 1.0) +
      g(card(480, 260, { fill: '#fff', stroke: C.ochre, sw: 3.5, rx: 22 }) +
        ctext(0, -76, '出雲の「神議り（会議）」！', { size: 25, w: 900, fill: C.ochre }) +
        ctext(0, -16, '・全国：神さまが留守→「神無月」', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 28, '・出雲：神さまが集結→「神在月」', { size: 23, w: 900, fill: C.redUi }) +
        ctext(0, 74, '来年のご縁や豊作を話し合うよ！', { size: 22, w: 800, fill: C.accent }), { x: 285, y: 20 }),
      { x: 960, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += kidShow('B', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：実は「お留守番の神さま」がいる！', { fill: C.accent, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '10月も町を守ってくれる「留守神さま」がいるよ！', { size: 32, w: 900, fill: C.accent }) +
      ctext(0, -52, '商売繁盛の「えびす様」や、おうちの火を守る「かまどの神さま」は居残り！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'だから10月でも安心して神社へお参りして大丈夫なんだね！', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 106, '古語の語源と出雲のロマン、2つが重なる素敵な10月の名前だよ！', { size: 24, w: 700, fill: C.muted }),
      { x: 960, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += pop(owl(t, { holdBook: true }), t, 0.3, 1715, 1020, { s: 0.72 });
    return o;
  }
});

// 6. せいかい＆チャレンジ（answer）
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    o += g(badge('せいかいは 3ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '③ 「〜の」という意味で、じつは「神の月」だった！', { size: 35, w: 900, fill: C.redUi }) +
      ctext(0, 38, '6月の水無月（水の月）と同じ古語＋出雲大社「神在月」のロマン！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '1月〜12月の昔の呼びかたを、家族といくつ言えるか比べてみよう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, '師走・水無月・神無月…日本の季節の名前には楽しい物語がいっぱい！', { size: 23, w: 700, fill: C.accent }),
        { x: 960, y: 605, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 200, 1025, { s: 0.55, start: 0.3, n: 0, bubble: false });
    o += kidShow('B', t, 1720, 1025, { s: 0.55, start: 0.5, n: 1, bubble: false });
    return o;
  }
});

// ---------- 8. エンディング（end） ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge('かんなづきのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
  }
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
  const capMax = L ? Math.max(...L.text.split('\n').map(x => x.length)) : 0;
  capEl.style.fontSize = capMax > 28 ? Math.floor(1552 / (capMax * 1.04)) + 'px' : '';
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
