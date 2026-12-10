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

const DEEP_TOPIC = 'でんでんむしのゆらい';

function snailSvg(x, y, t, sc = 1) {
  const wiggle = Math.sin(t * 2.4) * 3;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-110 56 Q-60 44 45 48 Q95 48 108 26 Q116 14 98 12 Q65 18 35 28 L-108 42 Z" fill="#e6cfa4" stroke="${C.ink}" stroke-width="4.5"/>
    <line x1="88" y1="16" x2="${(106 + wiggle).toFixed(1)}" y2="-28" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
    <line x1="74" y1="20" x2="${(84 - wiggle).toFixed(1)}" y2="-22" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="${(106 + wiggle).toFixed(1)}" cy="-30" r="6" fill="${C.ink}"/>
    <circle cx="${(84 - wiggle).toFixed(1)}" cy="-24" r="6" fill="${C.ink}"/>
    <circle cx="-16" cy="-8" r="64" fill="#c98b54" stroke="${C.ink}" stroke-width="5"/>
    <path d="M-16 -8 m-42 0 a42 42 0 1 1 84 0 a30 30 0 1 1 -60 0 a18 18 0 1 1 36 0" fill="none" stroke="#6b3e1f" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-46" cy="-58" r="8" fill="${C.blueUi}" opacity="0.8"/>
    <circle cx="10" cy="-68" r="6" fill="${C.blueUi}" opacity="0.8"/>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">雨で汚れが落ちるナノ親水殻！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += snailSvg(705, 475, t, 1.05);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.accent, sw: 4, rx: 24 }) +
        ctext(0, -68, '「でんでん」の意味は', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '「出よ、出よ！」！？', { size: 31, w: 900, fill: C.accent }) +
        ctext(0, 56, 'コンクリートを食べる殻＆', { size: 23, w: 800, fill: C.ochre }) +
        ctext(0, 96, '家の外壁に応用されたナノ構造！', { size: 22, w: 700, fill: C.muted }),
        { x: 1230, y: 465, s: k }
      );
    }
    o += kidShow('B', t, 1680, 1020, { s: 0.58, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '「でんでんむし」の「でんでん」とは、もともと何のことば？', [
      ['1', '電気のように光るから', '殻がピカピカ光る虫？'],
      ['2', '「出よ、出よ」と呼ぶ声', '殻から出ておいでという歌！'],
      ['3', '雷がデンドンと響く音', '雨の日の雷の音から？'],
    ]);
  }
});

// 3. ヒミツ1：出よ出よ虫の由来（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：子どもの呼びかけ「出よ、出よ！」が語源！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('昔の子どもたちの応援歌', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「出よ、出よ！」', { size: 44, w: 900, fill: C.ochre }) +
      ctext(0, 18, '殻に隠れたカタツムリに', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, 'ツノを出して〜と呼びかけた声！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 120, '「でよでよむし」→「でんでんむし」', { size: 23, w: 800, fill: C.redUi }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('「かたつむり」の由来も！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '「笠（かさ）」＋「つぶら」', { size: 34, w: 900, fill: C.accent }) +
        ctext(0, 18, '笠のような丸い殻をかぶった', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '小さな貝（つぶ）という意味だよ！', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 120, '2つの名前に昔の観察眼がたっぷり！', { size: 22, w: 700, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：コンクリート食＆ナノ防汚構造（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：コンクリート食＆雨で洗う「ナノ構造」！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#fffcf2', stroke: C.ochre, sw: 4.5, rx: 28 }) +
      g(badge('驚きのカルシウム補給', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, 'コンクリートをかじる！？', { size: 32, w: 900, fill: C.ochre }) +
      ctext(0, 6, '殻の主成分は炭酸カルシウム！', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 58, '雨の日にブロック塀に集まるのは', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 104, '殻の材料を食べているからなんだ！', { size: 24, w: 900, fill: C.redUi }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
        g(badge('自己洗浄する「ナノ親水構造」', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '泥の中でも殻だけピカピカ！', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 6, '表面の超微細なミゾが水の膜を張り', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, '油汚れを浮かせて雨で洗い流す！', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, 108, 'この仕組みが日本の家の外壁に応用！', { size: 23, w: 800, fill: C.muted }),
        { x: 1230, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(2) - 0.2, n: 0 });
    return o;
  }
});

// 5. はかせのまめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：バイオ技術とナメクジの秘密！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '生き物に学ぶ「バイオミメティクス」で防汚外壁タイルが誕生！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, 'カタツムリの殻のナノ構造をまねて、雨だけでキレイになる家を実現！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, 'ちなみにナメクジも同じ陸の貝の仲間で、殻を脱ぎ捨てて進化した姿！', { size: 25, w: 900, fill: C.ochre }) +
      ctext(0, 106, '子どもの応援歌と最先端科学が詰まった、雨の日のスーパー生き物だね！', { size: 24, w: 700, fill: C.muted }),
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
    o += g(badge('せいかいは 2ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '② 殻から「出よ、出よ」と呼びかけた声から！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '「出よ出よ虫」の語源＋コンクリート食＆ナノ防汚構造のバイオ技術！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '雨上がりにカタツムリのピカピカな殻をそっと観察してみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '※触ったあとは必ず手を洗って、おうちの壁タイルとも比べてみてね！', { size: 22, w: 700, fill: C.redUi }),
        { x: 960, y: 605, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 200, 1025, { s: 0.55, start: 0.3, n: 0, bubble: false });
    o += kidShow('S', t, 1720, 1025, { s: 0.55, start: 0.5, n: 1, bubble: false });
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
    out += g(badge('でんでんむしのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
