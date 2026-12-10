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
// ようかん（深掘り図解版：羊スープ→小豆代替→寒天練り羊羹・浸透圧保存）
// ------------------------------------------------------------

// 切り分けた艶やか羊羹イラスト
function yokanSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 竹の器・小皿 -->
    <ellipse cx="0" cy="72" rx="145" ry="34" fill="#d9ece2" stroke="${C.accent}" stroke-width="4.5"/>
    <!-- 羊羹のブロック -->
    <polygon points="-95,52 -95,-42 35,-68 35,26" fill="#5e2c26" stroke="#361410" stroke-width="4"/>
    <polygon points="-95,-42 35,-68 85,-42 -45,-16" fill="#7a3b34" stroke="#361410" stroke-width="4"/>
    <polygon points="-45,-16 85,-42 85,52 -45,78" fill="#4a201c" stroke="#361410" stroke-width="4"/>
    <!-- ツヤハイライト -->
    <line x1="-65" y1="-34" x2="18" y2="-50" stroke="#c9857d" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
    <!-- 切り分け1切れ -->
    <polygon points="56,64 56,-2 110,-14 110,52" fill="#5e2c26" stroke="#361410" stroke-width="3.5"/>
  </g>`;
}

// 羊スープ → 小豆蒸し羊羹 → 寒天練り羊羹 3段階進化図解
function yokanEvolutionSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-285 5)">
      <rect x="-150" y="-155" width="300" height="310" rx="22" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <text x="0" y="-110" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ochre}">① 中国の「羊羹」</text>
      <path d="M -68 -8 Q -64 52 0 52 Q 64 52 68 -8 Z" fill="#e6b97a" stroke="#7c5228" stroke-width="4"/>
      <ellipse cx="0" cy="-8" rx="68" ry="18" fill="#ffd46b" stroke="#7c5228" stroke-width="3.5"/>
      <text x="0" y="94" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">本当に羊のスープ！</text>
      <text x="0" y="128" text-anchor="middle" font-size="21" font-weight="900" fill="${C.muted}">冷めるとプルンと固まる</text>
    </g>
    <g transform="translate(-105 5)">${arrowH(68, C.accent)}</g>
    <g transform="translate(30 5)">
      <rect x="-118" y="-155" width="236" height="310" rx="22" fill="#eef8f3" stroke="${C.accent}" stroke-width="4.5"/>
      <text x="0" y="-110" text-anchor="middle" font-size="24" font-weight="900" fill="${C.accent}">② お坊さんの工夫</text>
      <circle cx="-32" cy="-6" r="22" fill="#7a3b34"/><circle cx="28" cy="-16" r="22" fill="#5e2c26"/><circle cx="0" cy="24" r="22" fill="#7a3b34"/>
      <text x="0" y="92" text-anchor="middle" font-size="23" font-weight="900" fill="${C.accent}">お肉のかわりに</text>
      <text x="0" y="126" text-anchor="middle" font-size="23" font-weight="900" fill="${C.ink}">小豆＋小麦粉！</text>
    </g>
    <g transform="translate(178 5)">${arrowH(68, C.redUi)}</g>
    <g transform="translate(325 5)">
      <rect x="-135" y="-155" width="270" height="310" rx="22" fill="#fff5f2" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-110" text-anchor="middle" font-size="24" font-weight="900" fill="${C.redUi}">③ 江戸の練り羊羹</text>
      ${yokanSvg(0, 6, t, 0.72)}
      <text x="0" y="126" text-anchor="middle" font-size="23" font-weight="900" fill="${C.redUi}">寒天＋砂糖でつるん！</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('ようかんの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.ochre }), t, 0.25, 960, 445);
    out += pop(yokanSvg(0, 8, t, 1.32), t, 0.45, 700, 445);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, 'あま〜い 和菓子なのに', { size: 32, w: 900, fill: C.ink }) +
      text(0, -4, '漢字は「羊羹」＝', { size: 38, w: 900, fill: C.ochre }) +
      text(0, 72, '「羊のスープ」！？', { size: 46, w: 900, fill: C.redUi }),
      t, 0.8, 1260, 445);
    out += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '羊のスープだった「羊羹」が\n甘いあんこ菓子に変わった 理由は？', [
      ['1', '日本の羊が甘い草を食べた', '草のあまみが スープに？'],
      ['2', 'お坊さんが小豆で代わりを作った', 'お肉を食べない知恵！'],
      ['3', '船で砂糖とまざってしまった', '偶然のハプニング？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：中国の「羊スープ」→お坊さんの精進料理！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(540, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('大昔の中国', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, '羊 ＋ 羹（スープ）', { size: 46, w: 900, fill: C.ochre }) +
      text(0, 38, '羊のお肉を煮こんだ汁もの！', { size: 30, w: 900, fill: C.ink }) +
      text(0, 108, '冷めるとゼラチンでプルンと固まる', { size: 25, w: 700, fill: C.muted }),
      t, 0.3, 620, 445);
    out += g(arrowH(110, C.accent), { x: 960, y: 445, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(540, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('鎌倉〜室町時代', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, 'お坊さんは お肉NG！', { size: 42, w: 900, fill: C.accent }) +
      text(0, 38, '小豆で そっくりに再現しよう！', { size: 30, w: 900, fill: C.ink }) +
      text(0, 108, 'ここから日本の甘い羊羹が誕生！', { size: 26, w: 700, fill: C.redUi }),
      t, 1.0, 1300, 445);
    out += kidShow('S', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return out;
  }
});

// ---------- 5. 大進化（sweet） ----------
SCENES.push({
  id: 'sweet',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：羊スープ → 蒸し羊羹 → 寒天「練り羊羹」へ！', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(yokanEvolutionSvg(0, 0, t, 1.18), t, 0.3, 960, 445);
    out += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：1年以上保存できる浸透圧の科学！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#eef7fc', stroke: C.blueUi }), t, 0.25, 960, 445);
    out += pop(yokanSvg(0, 12, t, 1.25), t, 0.45, 680, 445);
    out += pop(
      card(520, 320, { fill: '#fff', stroke: C.blueUi }) +
      text(0, -96, 'スーパー非常食のヒミツ！', { size: 32, w: 900, fill: C.blueUi }) +
      text(0, -20, 'たっぷりの砂糖が 水分をキープ', { size: 30, w: 900, fill: C.ink }) +
      text(0, 46, '「浸透圧」で 菌が増えない！', { size: 34, w: 900, fill: C.redUi }) +
      text(0, 114, '未開封なら 1年以上も 常温保存OK！', { size: 26, w: 900, fill: C.accent }),
      t, 0.85, 1245, 445);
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
      text(0, -28, '② お肉を食べないお坊さんが 小豆で代わりを作った！', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 46, '羊スープから 甘い和菓子＆1年保存の非常食へ大変身！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, 'お店で羊羹を見たら 家族に「羊のスープ」クイズを出そう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, '「えっ、ほんとに！？」と きっとびっくりして もりあがるよ！', { size: 27, w: 700, fill: C.accent }),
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
    out += g(badge('ようかん', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
