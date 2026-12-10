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

const DEEP_TOPIC = 'はとがまめでっぽう';

function airPopgunSvg(x, y, t, sc = 1) {
  const push = (t * 45) % 42;
  const pop = push > 32 ? (push - 32) * 7 : 0;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-105" y="-22" width="160" height="44" rx="10" fill="#8cc468" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="-105" y="-12" width="160" height="24" fill="#eef6ff"/>
    <rect x="${(-132 + push * 0.7).toFixed(1)}" y="-6" width="66" height="12" rx="4" fill="#d9a066" stroke="${C.ink}" stroke-width="3"/>
    <circle cx="${(-62 + push * 0.7).toFixed(1)}" cy="0" r="11" fill="${C.ochre}" stroke="${C.ink}" stroke-width="3"/>
    <circle cx="${(48 + pop).toFixed(1)}" cy="0" r="11" fill="${C.redUi}" stroke="${C.ink}" stroke-width="3"/>
    <text x="-4" y="6" text-anchor="middle" font-size="16" font-weight="900" fill="${C.blueUi}">空気ギュッ</text>
    <text x="${(84 + pop * 0.5).toFixed(1)}" y="-28" text-anchor="middle" font-size="24" font-weight="900" fill="${C.redUi}">ポンッ！</text>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">空気圧縮で圧力UP（ボイルの法則）</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += airPopgunSvg(705, 475, t, 1.0);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '江戸の竹の豆鉄砲は', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '空気圧の物理マシン！', { size: 29, w: 900, fill: C.blueUi }) +
        ctext(0, 56, 'ボイルの法則の仕組み＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, 'ハトの首振り手ブレ補正！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '江戸時代のおもちゃ「豆鉄砲」は、何の力で玉をポンッと飛ばした？', [
      ['1', '筒に閉じこめた空気の圧力', '縮めた空気でポンッと発射！'],
      ['2', '火薬を燃やす小さな爆発', '本物の火の力を使った？'],
      ['3', '磁石が反発し合う力', '磁石のパワーで飛ばした？'],
    ]);
  }
});

// 3. ヒミツ1：江戸の豆鉄砲＆キョトンハト（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：江戸っ子の竹おもちゃ＆まん丸目のハト！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('江戸時代の人気おもちゃ', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '竹の筒の「豆鉄砲」！', { size: 31, w: 900, fill: C.ochre }) +
      ctext(0, 16, '細い竹に実や濡れた紙玉を詰め', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '棒で押し出してポンッと飛ばす遊び！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 120, '今の空気鉄砲（水鉄砲の仲間）だよ', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.redUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('ハトのキョトン顔が由来！', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, 'いきなり豆がポーン！！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 16, 'ハトがまん丸い目でキョトンと驚く姿', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '「突然すぎてあっけに取られる」たとえに！', { size: 24, w: 900, fill: C.accent }) +
        ctext(0, 120, 'しかも豆鉄砲には立派な物理学があるよ！', { size: 23, w: 800, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：ボイルの法則（physics）
SCENES.push({
  id: 'physics',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：空気を縮めてポンッ！「ボイルの法則」！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('竹の筒の中で起きる物理', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      airPopgunSvg(0, 35, t, 0.88),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('「体積が半分 → 圧力は2倍」！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -72, '① 前と後ろの2つの玉で空気を密閉！', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, -12, '② 棒で押して空気の体積をギュッと縮小', { size: 24, w: 900, fill: C.blueUi }) +
        ctext(0, 48, '③ 圧力が急上昇し前の玉をポンッと発射！', { size: 24, w: 900, fill: C.redUi }) +
        ctext(0, 114, '自転車の空気入れも同じ原理なんだよ！', { size: 24, w: 800, fill: C.accent }),
        { x: 1230, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(2) - 0.2, n: 0 });
    return o;
  }
});

// 5. はかせのまめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：ハトの首振りは「手ブレ補正」！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'ハトが歩くとき首を前後にピコピコ振るのは、カメラの「手ブレ補正」！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, -52, '実は首を振っているのではなく、頭を空中で一瞬ピタッと静止させているんだ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '目が顔の横についていて視野は約300度！静止した瞬間に敵をクッキリ確認！', { size: 24, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '江戸の空気鉄砲の物理とハトのハイテクな目、どちらも驚きの科学だね！', { size: 24, w: 700, fill: C.muted }),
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
    o += g(badge('せいかいは 1ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '① 竹の筒に閉じこめた「空気の圧力」！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '江戸っ子の豆鉄砲（ボイルの法則）＋ハトの歩くときの手ブレ補正！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '公園でハトが歩く姿を見て、頭が一瞬ピタッと止まるか観察しよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '体は進んでいるのに頭だけ空中で止まる手ブレ補正を確かめてみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('はとがまめでっぽう', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
