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

const DEEP_TOPIC = 'かばんのゆらい';

function bagGravitySvg(x, y, t, sc = 1) {
  const pulse = 1 + 0.04 * Math.sin(t * 2.5);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-110" y="-92" width="120" height="175" rx="22" fill="${C.redUi}" stroke="${C.ink}" stroke-width="5"/>
    <rect x="-98" y="-76" width="44" height="142" rx="10" fill="${C.blueUi}" stroke="#fff" stroke-width="3"/>
    <text x="-76" y="-4" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">重い</text>
    <text x="-76" y="20" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">本</text>
    <rect x="-46" y="-76" width="42" height="142" rx="10" fill="#ffe6df" stroke="#fff" stroke-width="3"/>
    <text x="-25" y="-4" text-anchor="middle" font-size="17" font-weight="900" fill="${C.redUi}">軽い</text>
    <text x="-25" y="20" text-anchor="middle" font-size="17" font-weight="900" fill="${C.redUi}">物</text>
    <path d="M-110 -56 L-134 -56 L-134 54 L-110 54" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
    <g transform="translate(82 0) scale(${pulse.toFixed(3)})">
      <text x="0" y="-36" text-anchor="middle" font-size="22" font-weight="900" fill="${C.blueUi}">←背中側が</text>
      <text x="0" y="0" text-anchor="middle" font-size="24" font-weight="900" fill="${C.accent}">重心に近い！</text>
      <text x="0" y="38" text-anchor="middle" font-size="20" font-weight="800" fill="${C.muted}">軽く感じるコツ</text>
    </g>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += bagGravitySvg(710, 465, t, 1.12);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '重い本は背中側で', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, 'ぐっと軽くなる！？', { size: 32, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '「夾板」からの語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '重心の人間工学パワー！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '「かばん」の語源の1つ「夾板」は、もともと何をする道具だった？', [
      ['1', '川を渡る木のいかだ', '荷物を浮かべて運んだ？'],
      ['2', '書類を2枚の板ではさむ道具', 'パタンとはさんで運ぶ板！'],
      ['3', 'お弁当をつつむ大きな布袋', 'きゅっと結んで持ち歩いた？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：書類をはさむ「夾板」＆オランダ語「カバス」！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('有力な2つの語源説', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -54, '① 夾板（きゃばん）', { size: 29, w: 900, fill: C.ochre }) +
      ctext(0, -8, '書類を2枚の木の板ではさむ道具', { size: 22, w: 800, fill: C.ink }) +
      ctext(0, 56, '② オランダ語「カバス」', { size: 29, w: 900, fill: C.blueUi }) +
      ctext(0, 102, '手提げ袋を意味する外国語！', { size: 22, w: 800, fill: C.ink }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.redUi), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('明治に「鞄（かばん）」大流行！', { fill: C.redUi, color: '#fff', size: 22, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -52, '洋服文化といっしょに定着！', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 18, '革へん＋包む ＝「鞄」！', { size: 27, w: 900, fill: C.ink }) +
        ctext(0, 66, '風呂敷からカバンへ大変身！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '幕末〜明治の国際交流の証だよ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('B', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（design）
SCENES.push({
  id: 'design',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：重い物は背中側！「重心とてこ」の物理！', { fill: C.blueUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 32 }) +
      ctext(0, -162, '同じ重さなのに、入れ方だけで体感の重さが変わる物理！', { size: 28, w: 900, fill: C.blueUi }) +
      bagGravitySvg(-260, 22, t, 0.98) +
      g(card(480, 260, { fill: '#fff', stroke: C.accent, sw: 3.5, rx: 22 }) +
        ctext(0, -76, 'なぜ背中側だと軽いの？', { size: 26, w: 900, fill: C.accent }) +
        ctext(0, -16, '× 外側：てこの腕が長くなり', { size: 22, w: 800, fill: C.redUi }) +
        ctext(0, 22, '　後ろへグイッと引っ張られる！', { size: 21, w: 700, fill: C.ink }) +
        ctext(0, 68, '◎ 背中側：体の重心にピタッと近く', { size: 22, w: 900, fill: C.blueUi }) +
        ctext(0, 104, '　姿勢もラクで軽く感じる！', { size: 21, w: 800, fill: C.accent }), { x: 285, y: 20 }),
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
    o += g(badge('はかせの まめちしき：「ランドセル」もオランダ語だった！', { fill: C.accent, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'オランダ語「ランセル（ransel＝背のう）」→ ランドセル！', { size: 32, w: 900, fill: C.accent }) +
      ctext(0, -52, '明治時代に学習院で「両手が空いて安全な通学かばん」として採用！', { size: 26, w: 800, fill: C.ink }) +
      ctext(0, 22, '両肩に重さを均等に分け、6年間こわれない世界トップクラスの丈夫さ！', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 106, '毎日のカバンにも、歴史の出会いと体を守る知恵がいっぱいだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 書類を2枚の木の板でパタンとはさんで運ぶ道具（夾板）！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '幕末〜明治の国際交流＋重心を近づけて軽くなる物理の知恵！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '明日使うリュックは、重い本を背中側に入れて軽さを比べよう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, '入れ方をちょっと工夫するだけで、毎日の登下校がぐっと軽やかになるよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('かばんのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
