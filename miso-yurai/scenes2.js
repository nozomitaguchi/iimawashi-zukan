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
// ------------------------------------------------------------
// みそ（深掘り図解版：未醤語源・メイラード反応熟成・国菌麹菌）
// ------------------------------------------------------------

// 白みそ→淡色→赤みそ グラデーション椀イラスト
function misoGradientSvg(x, y, t, s = 1) {
  const bowls = [
    [-115, '#f5d996', '#b89448', '白みそ', '短い熟成'],
    [0,    '#d9944a', '#8c531b', '信州みそ', 'ほどよい熟成'],
    [115,  '#7d321c', '#45160a', '赤みそ', '長い熟成！'],
  ];
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${bowls.map(([bx, fill, st, name, sub]) => `
      <g transform="translate(${bx} 0)">
        <path d="M -46 6 Q -42 54 0 54 Q 42 54 46 6 Z" fill="#3a2820" stroke="#1e1510" stroke-width="3.5"/>
        <ellipse cx="0" cy="6" rx="46" ry="16" fill="${fill}" stroke="${st}" stroke-width="3.5"/>
        <text x="0" y="84" text-anchor="middle" font-size="22" font-weight="900" fill="${st}">${name}</text>
        <text x="0" y="108" text-anchor="middle" font-size="16" font-weight="700" fill="${C.muted}">${sub}</text>
      </g>`).join('')}
  </g>`;
}

// メイラード反応（アミノ酸＋糖＋時間）図解
function maillardSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-440" y="-175" width="880" height="350" rx="24" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
    <text x="0" y="-128" text-anchor="middle" font-size="30" font-weight="900" fill="${C.redUi}">熟成の科学「メイラード反応」で色＆コクUP！</text>
    <!-- 左：材料 -->
    <g transform="translate(-280 -8)">
      <rect x="-125" y="-76" width="250" height="152" rx="18" fill="#fff" stroke="${C.accent}" stroke-width="4"/>
      <text x="0" y="-22" text-anchor="middle" font-size="26" font-weight="900" fill="${C.accent}">大豆のアミノ酸</text>
      <text x="0" y="16" text-anchor="middle" font-size="26" font-weight="900" fill="${C.ink}">＋ 麹の糖</text>
      <text x="0" y="54" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ochre}">ゆっくり結合！</text>
    </g>
    <g transform="translate(-95 -8)">${arrowH(82, C.redUi)}</g>
    <!-- 右：3色グラデーション -->
    ${misoGradientSvg(175, -24, t, 1.05)}
    <text x="0" y="136" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ink}">焼いたパンやしょうゆが茶色く香ばしくなるのも同じ科学！</text>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('みその ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.ochre }), t, 0.25, 960, 420);
    out += pop(misoGradientSvg(0, -10, t, 1.38), t, 0.45, 700, 420);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '同じ大豆から作るのに', { size: 32, w: 900, fill: C.ink }) +
      text(0, -4, '白みそ・赤みそ', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 72, 'なぜ色がちがうの！？', { size: 38, w: 900, fill: C.ochre }),
      t, 0.8, 1260, 420);
    out += kidShow('B', t, 1745, 965, { s: 0.45, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('B', 1320, 795, 1695, 805, 25);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '同じ材料なのに 赤みそが濃い赤茶色に\n変わる 大きな理由は？', [
      ['1', '赤いトマトをまぜる', '野菜の赤い色？'],
      ['2', '長い熟成・メイラード反応', '時間とともに色とコクUP！'],
      ['3', '強火で鍋で焦がす', 'こんがり焼き色？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：1300年まえの「未醤（みしょう）」語源！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(540, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('名前の由来', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -44, '未醤（みしょう）', { size: 48, w: 900, fill: C.ochre }) +
      text(0, 34, '中国の調味料「醤（ひしお）」の途中', { size: 26, w: 900, fill: C.ink }) +
      text(0, 106, 'なまって「みそ」になった！', { size: 34, w: 900, fill: C.redUi }),
      t, 0.3, 620, 420);
    out += g(arrowH(110, C.redUi), { x: 960, y: 420, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(540, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('戦国武将のパワー食！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -44, '栄養満点＆腐りにくい！', { size: 38, w: 900, fill: C.accent }) +
      text(0, 34, '武田信玄や徳川家康も愛用', { size: 30, w: 900, fill: C.ink }) +
      text(0, 106, '日本各地に個性派みそが誕生！', { size: 28, w: 900, fill: C.ochre }),
      t, 1.0, 1300, 420);
    out += kidShow('S', t, 175, 965, { s: 0.44, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('S', 620, 795, 240, 805, 25);
    return out;
  }
});

// ---------- 5. 発酵・メイラード科学（ferment） ----------
SCENES.push({
  id: 'ferment',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：色とコクが変わる「メイラード反応」の科学', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(maillardSvg(0, 0, t, 1.32), t, 0.3, 960, 420);
    out += kidShow('K', t, 1750, 965, { s: 0.44, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('K', 1300, 795, 1690, 805, 25);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：日本の「国菌」麹菌！', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1360, 470, { fill: '#eef8f3', stroke: C.accent }) +
      text(0, -168, '和食のおいしさをぜんぶ支える 日本の「国菌」こうじ菌！', { size: 34, w: 900, fill: C.accent }),
      t, 0.25, 960, 445);
    const foods = [
      [-410, 'みそ', '大豆を発酵！', C.ochre],
      [0,    'しょうゆ', '香ばしいうま味！', C.redUi],
      [410,  'みりん・甘酒', 'やさしい自然な甘み！', C.blueUi],
    ];
    foods.forEach(([dx, title, sub, col], idx) => {
      out += pop(
        card(360, 230, { fill: '#fff', stroke: col }) +
        text(0, -34, title, { size: 42, w: 900, fill: col }) +
        text(0, 46, sub, { size: 26, w: 900, fill: C.ink }),
        t, 0.55 + idx * 0.4, 960 + dx, 485);
    });
    out += pop(owl(t, { holdBook: true }), t, 0.4, 1735, 860, { s: 0.50 });
    return out;
  }
});

// ---------- 7. こたえ＋チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = paperBg();
    out += g(badge('せいかいは 2ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '② 長く寝かせることで「メイラード反応」が進む！', { size: 44, w: 900, fill: C.redUi }) +
      text(0, 46, '熟成期間の長さで 白みそ〜赤みそへ色もコクも大変身！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, 'おうちのみそ汁の色を見て 白めか赤めか観察してみよう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, '熟成の違いによる色と香りを感じると ごはんがもっと楽しいよ！', { size: 27, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    out += kidShow('B', t, 195, 855, { s: 0.46, start: 0.5, bubble: false });
    out += kidShow('S', t, 1725, 855, { s: 0.46, start: 0.7, bubble: false });
    return out;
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
    out += g(badge('みそ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
