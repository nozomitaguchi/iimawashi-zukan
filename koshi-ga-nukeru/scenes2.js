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

const DEEP_TOPIC = 'こしがぬける';

function freezeSwitchSvg(x, y, t, sc = 1) {
  const drop = 12 * (0.5 + 0.5 * Math.sin(t * 2.5));
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-150" y="-115" width="300" height="230" rx="24" fill="#fff" stroke="${C.blueUi}" stroke-width="4"/>
    <text x="0" y="-76" text-anchor="middle" font-size="22" font-weight="900" fill="${C.blueUi}">脳の防衛スイッチ！</text>
    <g transform="translate(0 ${(-6 + drop).toFixed(1)})">
      <circle cx="0" cy="-42" r="24" fill="${C.ochre}" stroke="${C.ink}" stroke-width="4"/>
      <path d="M-26 -8 Q0 -18 26 -8 L32 36 L-32 36 Z" fill="${C.accent}" stroke="${C.ink}" stroke-width="4"/>
      <path d="M-24 36 L-44 58 M24 36 L44 58" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
    </g>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">ペタンと身を伏せて防御！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += freezeSwitchSvg(710, 465, t, 1.2);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, 'びっくりすると', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, 'なぜ立てなくなる？', { size: 34, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '骨は抜けない語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '命を守るフリーズ反応！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, 'すごく驚いた瞬間、足腰の力が抜けてしまう体の仕組みは？', [
      ['1', '骨がゼリーみたいに軟らかく', 'びっくりしてグニャグニャ？'],
      ['2', '脳が筋肉を止め身を伏せさせる', '命を守るフリーズ防御！'],
      ['3', '靴の裏が急にツルツルすべる', '足元がすべって座り込む？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：骨じゃなく「腰の力が抜ける」語源！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('「抜ける」の本当の意味', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -54, '× 骨がスポッと抜ける', { size: 28, w: 800, fill: C.muted }) +
      ctext(0, 12, '◎ 力がフッと抜ける！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 82, '「気が抜ける」「力が抜ける」と同じ', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 134, 'ペタンと座り込むほどの驚き！', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.blueUi), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
        g(badge('腰は体のエンジンの中心！', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, '一番太い筋肉が集まる場所', { size: 28, w: 900, fill: C.blueUi }) +
        ctext(0, 18, 'そこが一瞬でぐにゃっとする', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '＝それほど大きなショック！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 130, '思わず笑っちゃう驚きにも使うよ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('K', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：動物の命を守る「すくみ反応（フリーズ）」！', { fill: C.redUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 445, { fill: '#fff8f4', stroke: C.redUi, sw: 4, rx: 32 }) +
      ctext(0, -162, '危険に出会ったときの動物の3つの防御ワザ（3F）！', { size: 28, w: 900, fill: C.redUi }) +
      g(card(325, 225, { fill: '#fff', stroke: C.ochre, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '① 戦う（Fight）', { size: 26, w: 900, fill: C.ochre }) +
        ctext(0, 18, '力を出して立ち向かう', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, '強いときのモード', { size: 20, w: 700, fill: C.muted }), { x: -375, y: 24 }) +
      g(card(325, 225, { fill: '#fff', stroke: C.accent, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '② 逃げる（Flight）', { size: 26, w: 900, fill: C.accent }) +
        ctext(0, 18, '全力でダッシュして回避', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, '逃げ道があるモード', { size: 20, w: 700, fill: C.muted }), { x: 0, y: 24 }) +
      g(card(345, 225, { fill: '#fff0eb', stroke: C.redUi, sw: 4.5, rx: 20 }) +
        ctext(0, -48, '③ 固まる（Freeze）', { size: 26, w: 900, fill: C.redUi }) +
        ctext(0, 18, '身を伏せて見つからない！', { size: 22, w: 900, fill: C.ink }) +
        ctext(0, 68, '＝腰が抜ける防御反応', { size: 20, w: 900, fill: C.redUi }), { x: 375, y: 24 }),
      { x: 960, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += kidShow('S', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：「腰」がつく やる気のことわざ！', { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
      g(badge('腰を上げる', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
      ctext(0, -45, '「よし、始めよう！」', { size: 32, w: 900, fill: C.accent }) +
      ctext(0, 26, '重い腰を上げて一歩ふみ出す', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 74, '行動スタートのスイッチ！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 134, 'まず動き出すときに使うよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 430, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('腰を据える（すえる）', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
        ctext(0, -45, '「じっくり取り組もう！」', { size: 32, w: 900, fill: C.ochre }) +
        ctext(0, 26, '落ち着いて集中してがんばる', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 74, 'ぶれない集中力のスイッチ！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 134, '腰は心と体の真ん中なんだね', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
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
      ctext(0, -34, '② 脳が危険を察知し、筋肉を止めて身を伏せさせる！', { size: 35, w: 900, fill: C.redUi }) +
      ctext(0, 38, '動物の命を守る「すくみ反応（フリーズ）」＝体のすごい防御ブレーキ！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'びっくりしてドキドキしたら、足の裏を地面につけて深呼吸しよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '体の中心を落ち着かせると、びっくりスイッチがゆっくり解除されるよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('こしがぬける', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
