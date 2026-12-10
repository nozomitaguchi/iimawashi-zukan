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

const DEEP_TOPIC = 'たんぽぽのゆらい';

function dandelionSeedSvg(x, y, t, sc = 1) {
  const bob = Math.sin(t * 2.2) * 8;
  const swirl = (t * 40) % 360;
  let hairs = '';
  for (let i = -5; i <= 5; i++) {
    const ang = i * 11;
    hairs += `<line x1="0" y1="-22" x2="${(Math.sin(ang * Math.PI / 180) * 68).toFixed(1)}" y2="${(-22 - Math.cos(ang * Math.PI / 180) * 56).toFixed(1)}" stroke="${C.ink}" stroke-width="2.5" opacity="0.8"/>`;
  }
  return `<g transform="translate(${x} ${(y + bob).toFixed(1)}) scale(${sc})">
    <ellipse cx="-26" cy="-94" rx="22" ry="12" fill="none" stroke="${C.blueUi}" stroke-width="3.5" stroke-dasharray="10 6" transform="rotate(${(swirl * 0.4).toFixed(0)} -26 -94)"/>
    <ellipse cx="26" cy="-94" rx="22" ry="12" fill="none" stroke="${C.blueUi}" stroke-width="3.5" stroke-dasharray="10 6" transform="rotate(${(-swirl * 0.4).toFixed(0)} 26 -94)"/>
    <text x="0" y="-114" text-anchor="middle" font-size="18" font-weight="900" fill="${C.blueUi}">ドーナツ型の空気の渦（揚力）</text>
    ${hairs}
    <line x1="0" y1="-22" x2="0" y2="54" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="0" cy="68" rx="10" ry="20" fill="#a66f34" stroke="${C.ink}" stroke-width="3.5"/>
    <text x="0" y="114" text-anchor="middle" font-size="20" font-weight="900" fill="${C.accent}">パラシュートの4倍浮く！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += dandelionSeedSvg(705, 475, t, 1.02);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '名前の正体は', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '「楽器の音」！？', { size: 32, w: 900, fill: C.ochre }) +
        ctext(0, 56, '鼓草（つづみぐさ）の由来＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '綿毛が作る空気の渦の科学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, 'たんぽぽの名前になった「たん・ぽぽ」とは、何の音？', [
      ['1', '綿毛が風に飛ぶ音', 'フワフワ舞うときの音から？'],
      ['2', '昔の楽器「つづみ」の音', '鼓草を叩く音から来た！？'],
      ['3', '池でカエルが鳴く声', '春の田んぼの鳴き声から？'],
    ]);
  }
});

// 3. ヒミツ1：つづみぐさの由来（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：昔の名前は「鼓草（つづみぐさ）」！', { fill: C.ochre, color: '#fff', size: 30, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('ステップ1：茎を水で丸める', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      `<path d="M-85 -70 Q-25 -25 -85 20 M85 -70 Q25 -25 85 20" fill="none" stroke="${C.accent}" stroke-width="10" stroke-linecap="round"/>` +
      `<rect x="-42" y="-44" width="84" height="38" rx="14" fill="#6aa876" stroke="${C.ink}" stroke-width="3.5"/>` +
      `<circle cx="-90" cy="-76" r="14" fill="none" stroke="${C.accent}" stroke-width="6"/><circle cx="90" cy="-76" r="14" fill="none" stroke="${C.accent}" stroke-width="6"/>` +
      `<circle cx="-90" cy="26" r="14" fill="none" stroke="${C.accent}" stroke-width="6"/><circle cx="90" cy="26" r="14" fill="none" stroke="${C.accent}" stroke-width="6"/>` +
      ctext(0, 88, '両はしを裂いて水につけると', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 128, 'クルッと丸まり「鼓」そっくり！', { size: 24, w: 900, fill: C.ochre }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.redUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('ステップ2：鼓を打つ音！', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -68, '「たん、ぽぽ！」', { size: 46, w: 900, fill: C.redUi }) +
        ctext(0, 12, '日本の伝統楽器「鼓」を叩く音が', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 56, 'そのまま「たんぽぽ」の名前に！', { size: 26, w: 900, fill: C.accent }) +
        ctext(0, 118, '江戸時代の図鑑にも載る有名な由来！', { size: 22, w: 700, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：綿毛の空気の渦（physics）
SCENES.push({
  id: 'physics',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：綿毛が作る「空気の渦」の流体力学！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('2018年ネイチャー誌の大発見', { fill: C.blueUi, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
      dandelionSeedSvg(0, 35, t, 0.92),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('なぜスカスカの毛のほうが飛ぶ？', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -82, '① 綿毛のスキマを風が通り抜ける', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, -24, '② すぐ上にドーナツ型の低圧の渦が発生', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 34, '③ 渦がタネを上へ吸い上げ続ける！', { size: 26, w: 900, fill: C.redUi }) +
        ctext(0, 102, 'ふつうのパラシュートの4倍の揚力で', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 140, '何キロも先まで空の旅ができるよ！', { size: 23, w: 800, fill: C.muted }),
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
    o += g(badge('はかせの まめちしき：日本 vs 西洋の見分け方！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '黄色い1輪＝100個以上の小さな花（頭状花序）の束！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, '日本たんぽぽ：花の下のガク（総苞片）がピタッと閉じている！', { size: 24, w: 900, fill: C.ink }) +
      ctext(0, 22, '西洋たんぽぽ：花の下のガクがクルンと反り返っている！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 106, '鼓の遊び×最先端の航空物理を合わせ持つ春のスーパー植物だね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 昔の楽器「つづみ（鼓）」を打つ音！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '「鼓草」の茎遊び＋綿毛が作る空気の渦（4倍の浮力）の科学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'たんぽぽの花の下のガクが反り返るか調べてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '綿毛にそっと息を吹きかけて、空気の渦で浮く動きも観察してね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('たんぽぽのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
