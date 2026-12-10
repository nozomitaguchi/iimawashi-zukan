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

const DEEP_TOPIC = 'あやとりのゆらい';

function stringFigureSvg(x, y, t, sc = 1) {
  const s = 1 + 0.04 * Math.sin(t * 2.5);
  return `<g transform="translate(${x} ${y}) scale(${(sc * s).toFixed(3)})">
    <path d="M-125 -55 L125 -55 L125 55 L-125 55 Z" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M-125 -55 L0 55 L125 -55 M-125 55 L0 -55 L125 55" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M-62 0 L0 -55 L62 0 L0 55 Z" fill="#fff3ee" stroke="${C.accent}" stroke-width="5"/>
    <circle cx="-125" cy="-55" r="10" fill="${C.ochre}"/><circle cx="125" cy="-55" r="10" fill="${C.ochre}"/>
    <circle cx="-125" cy="55" r="10" fill="${C.ochre}"/><circle cx="125" cy="55" r="10" fill="${C.ochre}"/>
    <text x="0" y="96" text-anchor="middle" font-size="22" font-weight="900" fill="${C.accent}">1本の輪っかが生む「綾」模様！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += stringFigureSvg(710, 465, t, 1.15);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '世界じゅうにある遊び！', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, '「あや」って何？', { size: 35, w: 900, fill: C.redUi }) +
        ctext(0, 56, '織物の模様の語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '数学トポロジーのヒミツ！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '「あやとり」の「あや」とは、もともと何の模様のこと？', [
      ['1', '糸を交差させた布模様「綾」', '斜めに交差する美しい織物！'],
      ['2', '川を泳ぐ魚アユのうろこ', 'キラキラ光る魚の模様？'],
      ['3', '夕焼け空の雲のしま模様', '空に浮かぶきれいな縞？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：美しい織物の模様「綾（あや）」が語源！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('織物の「綾（あや）」', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      stringFigureSvg(0, 16, t, 1.0),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.redUi), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('綾をとる ＝ あやとり！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, '指先で「綾」をとりだす！', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 18, 'ほうき・はしご・東京タワー', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '1本の輪から無限のカタチ！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 130, '江戸時代から愛される伝統遊び', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('B', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（math）
SCENES.push({
  id: 'math',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：数学「トポロジー」＆世界じゅうの物語文化！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
      g(badge('数学：トポロジー（位相幾何学）', { fill: C.blueUi, color: '#fff', size: 22, pad: 16 }), { x: 0, y: -175 }) +
      ctext(0, -52, '切らず・貼らずに形を大変身！', { size: 27, w: 900, fill: C.blueUi }) +
      ctext(0, 18, '1本の閉じた輪っかだけで', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '空間のつながりを操る数学！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, 'DNAの結び目研究にもつながるよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('世界共通のストーリートイ！', { fill: C.accent, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -52, '北極イヌイット〜南の島まで！', { size: 27, w: 900, fill: C.accent }) +
        ctext(0, 18, '動物やカヌーをひもで作って', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, '昔話を語り伝える道具だった！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '世界中で数千種類もの技があるよ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：英語の「猫のゆりかご」＆脳トレ効果！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 430, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('英語：Cat’s Cradle', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
      ctext(0, -45, '「猫のゆりかご」！', { size: 32, w: 900, fill: C.ochre }) +
      ctext(0, 24, '2人あやとりの最初の形が', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 68, 'ゆりかごに似ていることから！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 132, '欧米でも大人気の伝統あそび', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('10本指で脳がグングン活性化！', { fill: C.accent, color: '#fff', size: 22, pad: 16 }), { x: 0, y: -165 }) +
        ctext(0, -45, '指先＝「第2の脳」！', { size: 32, w: 900, fill: C.accent }) +
        ctext(0, 24, '左右の指を別々に動かすから', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 68, '考える力・空間認識力がアップ！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 132, '子どもから大人まで最強の脳トレ', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('せいかいは 1ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '① 糸を斜めに交差させて織った美しい布の模様「綾」！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '指先で「綾」をとる遊び＝世界共通＆数学トポロジーのすごい文化！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '1本の毛糸を輪っかにして、家族と「ほうき」や「川」に挑戦しよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '10本の指先をクルクル動かすだけで、脳もワクワク目覚めてくるよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('あやとりのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
