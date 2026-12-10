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

const DEEP_TOPIC = 'プリンのゆらい';

function puddingNetSvg(x, y, t, sc = 1) {
  const jiggle = Math.sin(t * 5.2) * 4;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <ellipse cx="0" cy="54" rx="116" ry="26" fill="#fff" stroke="${C.ink}" stroke-width="4.5"/>
    <g transform="skewX(${jiggle.toFixed(1)})">
      <path d="M-74 48 L-52 -42 Q0 -54 52 -42 L74 48 Q0 62 -74 48 Z" fill="#ffe175" stroke="${C.ink}" stroke-width="5"/>
      <path d="M-54 -36 Q0 -56 54 -36 L48 -14 Q26 -24 12 -6 Q-6 -24 -24 -8 Q-40 -22 -52 -16 Z" fill="#7c3e18" stroke="${C.ink}" stroke-width="3.5"/>
    </g>
    <text x="0" y="106" text-anchor="middle" font-size="20" font-weight="900" fill="${C.ochre}">約80℃で卵タンパク質が網目構造に！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += puddingNetSvg(705, 475, t, 1.02);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '昔は甘いお菓子じゃなく', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, 'お肉の蒸し料理！？', { size: 31, w: 900, fill: C.ochre }) +
        ctext(0, 56, '卵タンパク質の網目化学＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '約160℃のカラメル化反応！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '大昔のイギリスの「プディング」は、もともとどんな料理だった？', [
      ['1', '冷たいかき氷', '氷を削った夏デザート？'],
      ['2', 'お肉やパンの蒸し料理', '袋に詰めた船員のおかず！'],
      ['3', '大きな魚の丸焼き', '海のごちそう料理？'],
    ]);
  }
});

// 3. ヒミツ1：ソーセージ語源＆蒸し料理（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：語源はソーセージ！船員の「蒸しおかず」！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('16世紀イギリスの航海食', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, 'ラテン語＝「ソーセージ」', { size: 30, w: 900, fill: C.ochre }) +
      ctext(0, 16, '船で余った肉・パン・卵・果物を', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '布袋に詰めてグツグツ蒸した料理！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 120, 'イギリスでは今も料理系プディングがあるよ', { size: 21, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('甘いデザートへ大進化！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '卵＋牛乳＋砂糖を蒸す！', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 16, '甘いカスタードプディングが大ヒット！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '江戸末期〜明治に日本へ伝わり', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 120, '「プリン」と呼ばれ大定番になったよ！', { size: 24, w: 900, fill: C.redUi }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：卵タンパク質の網目化学（chemistry）
SCENES.push({
  id: 'chemistry',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：約80℃で手をつなぐ「卵タンパク質」の網目！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('なぜ液体がプルプルに？', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, 'タンパク質の「熱変性」！', { size: 30, w: 900, fill: C.blueUi }) +
      ctext(0, 6, '丸まっていた卵のタンパク質が熱でほどけ', { size: 24, w: 900, fill: C.ink }) +
      ctext(0, 58, 'お隣どうしで手をつないで細かい網目に！', { size: 24, w: 900, fill: C.accent }) +
      ctext(0, 114, '網目の中に牛乳の水分を閉じこめるんだ！', { size: 24, w: 800, fill: C.redUi }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('なめらかに作る温度の科学！', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, 'ベスト温度は「約80℃」！', { size: 31, w: 900, fill: C.redUi }) +
        ctext(0, 6, '◎ 80℃前後：網目が均一で超なめらか！', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, 58, '× 100℃沸騰：気泡ができ「す」が入る！', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 114, '湯せん焼きは温度を守る化学テクだよ！', { size: 24, w: 800, fill: C.blueUi }),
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
    o += g(badge('はかせの まめちしき：約160℃で香る「カラメル化反応」！', { fill: C.accent, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '砂糖を約160℃以上に加熱すると起きる「カラメル化反応」！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, '白い砂糖の分子が熱で分解・結合し、何百種もの香ばしい香り分子が誕生！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '甘味にほろ苦さが加わることで、プリンのコクが何倍も深くなるんだ！', { size: 25, w: 900, fill: C.ochre }) +
      ctext(0, 106, '船員の蒸し料理から生まれたプリンは、温度と分子化学が作る芸術品だね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② お肉やパンを袋に詰めて蒸したおかず料理！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, 'ソーセージ語源＋約80℃の卵タンパク質網目化学＋160℃カラメル化！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'プリンを食べるとき、断面がなめらかか気泡があるか観察しよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, 'なめらかな表面は、約80℃のやさしい熱でタンパク質が並んだ証拠だよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('プリンのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
