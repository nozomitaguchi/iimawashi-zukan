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

const DEEP_TOPIC = 'めんこのゆらい';

function menkoAirSvg(x, y, t, sc = 1) {
  const ph = (t * 1.4) % 1;
  const flip = ph > 0.45 ? Math.min(180, (ph - 0.45) * 450) : 0;
  const hitY = ph < 0.45 ? -72 + ph * 160 : 0;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <line x1="-155" y1="62" x2="155" y2="62" stroke="${C.ink}" stroke-width="5"/>
    <g transform="translate(-58 ${(50 + hitY).toFixed(1)})">
      <rect x="-56" y="-12" width="112" height="22" rx="10" fill="${C.redUi}" stroke="${C.ink}" stroke-width="4"/>
      <text x="0" y="5" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">パシッ！</text>
    </g>
    ${ph > 0.4 ? `<path d="M-2 54 Q26 42 52 54" fill="none" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/><text x="14" y="34" text-anchor="middle" font-size="18" font-weight="900" fill="${C.blueUi}">空気の風!</text>` : ''}
    <g transform="translate(82 ${(50 - Math.sin(flip * Math.PI / 180) * 58).toFixed(1)}) rotate(${flip.toFixed(0)})">
      <rect x="-50" y="-10" width="100" height="20" rx="9" fill="${C.ochre}" stroke="${C.ink}" stroke-width="4"/>
    </g>
    <text x="0" y="96" text-anchor="middle" font-size="21" font-weight="900" fill="${C.blueUi}">水平に叩くほど風が強く吹き出す！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += menkoAirSvg(710, 465, t, 1.15);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '江戸時代のめんこは', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, '紙じゃなく粘土！？', { size: 33, w: 900, fill: C.redUi }) +
        ctext(0, 56, '小さな「お面」の語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '空気圧で返す物理ワザ！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '江戸時代のめんこは、今のような紙ではなく何でできていた？', [
      ['1', '丸く削った薄い木の板', '木製コインみたいな札？'],
      ['2', '顔や模様の粘土の焼き物', '小さな「面」＝どろめんこ！'],
      ['3', '平たく磨いた海の貝殻', 'ピカピカ光る貝のメダル？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：粘土の小さな顔「泥面子」から紙めんこへ！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('江戸時代：泥面子（どろめんこ）', { fill: C.ochre, color: '#fff', size: 22, pad: 16 }), { x: 0, y: -175 }) +
      ctext(0, -52, '粘土の小さな「面（かお）」！', { size: 28, w: 900, fill: C.ochre }) +
      ctext(0, 18, '型に粘土をつめて素焼きにした', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '直径2〜3cmのミニおもちゃ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '「面」に愛称の「こ」で「面子」', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.redUi), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('明治〜昭和：紙めんこ！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, 'カラフルな厚紙で大ブーム！', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 18, '武者絵やヒーローが描かれた', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, '軽くて丈夫な紙めんこに進化！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '昔の名前だけが今も残ったんだよ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('K', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（physics）
SCENES.push({
  id: 'physics',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：目に見えない「空気のバネ」で返す物理！', { fill: C.blueUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 32 }) +
      ctext(0, -162, 'なぜ叩きつけるだけで相手のめんこが宙返りするの？', { size: 28, w: 900, fill: C.blueUi }) +
      menkoAirSvg(-255, 22, t, 1.05) +
      g(card(480, 260, { fill: '#fff', stroke: C.accent, sw: 3.5, rx: 22 }) +
        ctext(0, -76, '最強のコツは「地面に平行」！', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, -16, '① 隙間の空気が一瞬で圧縮される', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 28, '② 横へ高速の風がビュッと噴き出す', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 72, '③ 相手の札を下から持ち上げ回転！', { size: 22, w: 900, fill: C.redUi }), { x: 280, y: 20 }),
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
    o += g(badge('はかせの まめちしき：全国でちがうめんこの呼び方！', { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -155, '音や遊び方から、地域ごとにユニークな名前がついたよ！', { size: 28, w: 900, fill: C.accent }) +
      g(card(330, 225, { fill: '#fff', stroke: C.redUi, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '関東：めんこ', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 18, '江戸の「泥面子」から', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, '全国標準の呼び方に！', { size: 20, w: 700, fill: C.muted }), { x: -370, y: 24 }) +
      g(card(330, 225, { fill: '#fff', stroke: C.ochre, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '関西：べったん', { size: 28, w: 900, fill: C.ochre }) +
        ctext(0, 18, '地面に「ベタン！」と', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, '叩く爽快な音が由来！', { size: 20, w: 700, fill: C.muted }), { x: 0, y: 24 }) +
      g(card(330, 225, { fill: '#fff', stroke: C.blueUi, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '九州ほか：ぱっちん', { size: 26, w: 900, fill: C.blueUi }) +
        ctext(0, 18, '「パチン！」という', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, 'はじく音からついたよ', { size: 20, w: 700, fill: C.muted }), { x: 370, y: 24 }),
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
      ctext(0, -34, '② 顔や模様をかたどった「粘土の焼き物（泥面子）」！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '江戸の泥面子から紙めんこへ進化＋空気圧の物理で遊ぶ伝統あそび！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'チラシや厚紙でめんこを作り、地面に平行に叩いて風を試そう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, 'パシッと水平に落とすほど強い風が吹いて、スカッとひっくり返るよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('めんこのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
