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

const DEEP_TOPIC = 'したをまく';

function tongueMuscleSvg(x, y, t, sc = 1) {
  const curl = Math.sin(t * 2.5) * 14;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-110 26 Q-45 -58 55 -34 Q108 -20 96 ${(18 + curl * 0.6).toFixed(1)} Q84 ${(56 + curl * 0.4).toFixed(1)} 20 50 Q-50 46 -110 26 Z" fill="#f27d8a" stroke="${C.ink}" stroke-width="5"/>
    <path d="M-85 18 Q-10 -24 72 -8" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8" opacity="0.8"/>
    <path d="M-60 36 Q10 6 68 24" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8" opacity="0.8"/>
    <line x1="-22" y1="-22" x2="-12" y2="42" stroke="#ffd230" stroke-width="4" stroke-dasharray="6 6"/>
    <line x1="26" y1="-24" x2="22" y2="44" stroke="#ffd230" stroke-width="4" stroke-dasharray="6 6"/>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">骨ゼロ×8種の筋肉が縦横斜め！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += tongueMuscleSvg(705, 475, t, 1.02);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '骨が1本もないのに', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '自由自在に巻ける！？', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 56, 'タコの足と同じ「筋骨格」＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, 'U字巻きの遺伝ミステリー！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '「したをまく」は、もともとどんな驚きの様子から生まれた？', [
      ['1', '舌をペロリと出す様子', 'おいしいものを食べた話？'],
      ['2', '舌が丸まり言葉が出ない', '驚きすぎて声が出ない姿！'],
      ['3', '舌を長く伸ばしていたずら', '相手を驚かせる遊び？'],
    ]);
  }
});

// 3. ヒミツ1：江戸からの語源（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：驚きすぎて口の中で舌が丸まる！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('あまりのすごさに仰天！', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「すごい…言葉が出ない！」', { size: 29, w: 900, fill: C.ochre }) +
      ctext(0, 16, 'びっくりして口の中で舌が縮こまり', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, 'クルッと丸まって声が出ない瞬間！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 120, '江戸時代から使われる豊かな表現だよ', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.redUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('でも なぜ舌は巻けるの？', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '指は関節の方向にしか曲がらない', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, 10, 'でも舌は360度ぐにゃぐにゃ動く！', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 76, 'そこには動物界でも珍しい', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 118, 'ハイテクな筋肉構造が隠れているよ！', { size: 24, w: 900, fill: C.accent }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：筋骨格（biology）
SCENES.push({
  id: 'biology',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：タコの足・ゾウの鼻と同じ「筋骨格」！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('8種類の筋肉の3Dメッシュ', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      tongueMuscleSvg(0, 35, t, 0.92),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('体積一定で形を変える仕組み', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -72, '① 縦・横・斜めに8種の筋肉が立体交差', { size: 24, w: 900, fill: C.ink }) +
        ctext(0, -12, '② 水風船みたいに押すと反対側が伸びる', { size: 24, w: 900, fill: C.blueUi }) +
        ctext(0, 48, '③ タコの腕・ゾウの鼻と同じハイドロスタット！', { size: 23, w: 900, fill: C.redUi }) +
        ctext(0, 114, '話す・味わう・飲みこむをミリ単位で制御！', { size: 23, w: 800, fill: C.accent }),
        { x: 1230, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(2) - 0.2, n: 0 });
    return o;
  }
});

// 5. はかせのまめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：舌のU字巻きは遺伝だけじゃない！？', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '舌をストローみたいにU字に丸める技「舌巻き」！', { size: 30, w: 900, fill: C.accent }) +
      ctext(0, -52, '昔は遺伝だけで決まると思われていたけど、一卵性双生児の研究で覆ったよ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '実は練習で筋肉の使い方を覚えると、巻けるようになる人もいるんだ！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 106, '話す・味わうを支える舌は、体の中で最強クラスの筋肉マシンなんだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② びっくりして舌が丸まり言葉が出ない様子！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, 'タコの足と同じ8種の筋肉マシン（筋骨格）＋U字巻きの最新研究！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '鏡の前で「あ・い・う・え・お」と言って舌の動きを観察しよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '8種類の筋肉が連携して言葉の音を作るチームワークを見てみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('したをまく', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
