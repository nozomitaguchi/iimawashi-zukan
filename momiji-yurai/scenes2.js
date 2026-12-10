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

const DEEP_TOPIC = 'もみじのゆらい';

function mapleLeafSvg(x, y, t, sc = 1) {
  const sway = Math.sin(t * 2.0) * 6;
  return `<g transform="translate(${x} ${y}) scale(${sc}) rotate(${sway.toFixed(1)})">
    <path d="M0 78 L0 32" stroke="#6b3e1f" stroke-width="7" stroke-linecap="round"/>
    <path d="M0 32 L-72 48 L-52 14 L-96 -14 L-44 -20 L-62 -66 L-18 -38 L0 -94 L18 -38 L62 -66 L44 -20 L96 -14 L52 14 L72 48 Z" fill="${C.redUi}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M0 32 L0 -74 M0 12 L-62 -8 M0 12 L62 -8 M0 -8 L-42 -48 M0 -8 L42 -48" stroke="#ffd230" stroke-width="3" opacity="0.8"/>
    <text x="0" y="110" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">赤い日焼け止め「アントシアニン」！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += mapleLeafSvg(705, 475, t, 0.96);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '葉っぱが真っ赤になるのは', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, -10, '天然の日焼け止め！？', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 56, '染料「揉み出づ」の語源＆', { size: 23, w: 800, fill: C.ochre }) +
        ctext(0, 96, 'アントシアニン冬支度の化学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '秋にモミジの葉が真っ赤になるのは、木が何をしているから？', [
      ['1', '寒さでしもやけになった', '冷えすぎて赤くなった？'],
      ['2', '赤い日焼け止めを作る', '栄養回収中の光ガード！'],
      ['3', '赤い虫が絵を描いた', '虫のしわざで染まった？'],
    ]);
  }
});

// 3. ヒミツ1：揉み出づ＆カエルの手（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：赤い染料「揉み出づ」＆「カエルの手」の語源！', { fill: C.ochre, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('「もみじ」の語源', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '揉み出づ → もみつ → もみじ', { size: 28, w: 900, fill: C.redUi }) +
      ctext(0, 16, 'ベニバナを水で揉んで赤い色を出す', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '染色の言葉が秋の葉のたとえに！', { size: 25, w: 900, fill: C.ochre }) +
      ctext(0, 120, '昔は色づく葉っぱ全部が「もみじ」だよ', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.redUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('「かえで」の語源も！', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '「カエルの手（かえるで）」！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 16, '5つ〜7つに切れこんだ葉の形が', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, 'かわいいカエルの手にそっくり！', { size: 26, w: 900, fill: C.accent }) +
        ctext(0, 120, '万葉集の時代から愛される名前だよ！', { size: 23, w: 800, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：アントシアニン生成化学（chemistry）
SCENES.push({
  id: 'chemistry',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：冬眠前の栄養回収＆アントシアニンの化学！', { fill: C.redUi, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
      g(badge('ステップ① 緑の栄養を幹へ回収', { fill: C.accent, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '気温約8℃以下で冬支度スタート！', { size: 27, w: 900, fill: C.accent }) +
      ctext(0, 6, '葉の根元に「離層」というフタを作り', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 58, '緑の葉緑素（クロロフィル）を分解して', { size: 24, w: 900, fill: C.blueUi }) +
      ctext(0, 114, '大切な栄養を幹へしっかり回収するよ！', { size: 24, w: 800, fill: C.ink }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('ステップ② 赤い日焼け止めを生成！', { fill: C.redUi, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '葉の糖＋日光 → アントシアニン！', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 6, '回収中に強い紫外線で葉が傷まぬよう', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, '赤い色素をわざわざ新合成してガード！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 114, 'だから日当たりの良い葉ほど真っ赤だよ！', { size: 24, w: 800, fill: C.ochre }),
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
    o += g(badge('はかせの まめちしき：イチョウが黄色い理由＆紅葉3条件！', { fill: C.accent, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'イチョウ（黄葉）：緑の後ろに最初から隠れていた黄色が顔を出す！', { size: 28, w: 900, fill: C.ochre }) +
      ctext(0, -52, 'モミジ（紅葉）：秋になってから赤いアントシアニンを新しく作る！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 22, '美しい紅葉の3条件＝「大きな寒暖差」「たっぷり日光」「適度な水分」！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 106, '秋の絶景の裏には、冬を生き抜く木々のすごい化学作戦が隠れていたんだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 栄養を回収しながら赤い日焼け止めを作るから！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '「揉み出づ」語源＋アントシアニン生成化学＋イチョウとの仕組みの違い！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '秋にモミジの葉を見たら、日なた側がより真っ赤か観察しよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '日光を浴びるほどアントシアニンがたくさん作られる化学を確かめてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('もみじのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
