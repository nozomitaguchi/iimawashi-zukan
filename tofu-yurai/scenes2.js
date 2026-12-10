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

const DEEP_TOPIC = 'とうふのゆらい';

function tofuCubeSvg(x, y, t, sc = 1) {
  const wob = Math.sin(t * 3.5) * 3;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <polygon points="${(-86 + wob).toFixed(1)},-48 ${(14 + wob).toFixed(1)},-84 ${(96 + wob).toFixed(1)},-48 ${(-4 + wob).toFixed(1)},-12" fill="#ffffff" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="${(-86 + wob).toFixed(1)},-48 ${(-4 + wob).toFixed(1)},-12 -4,70 -86,34" fill="#f3f0e6" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="${(-4 + wob).toFixed(1)},-12 ${(96 + wob).toFixed(1)},-48 96,34 -4,70" fill="#e6e1d3" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="-12" cy="-48" r="10" fill="${C.accent}"/><circle cx="14" cy="-54" r="8" fill="${C.accent}"/>
    <text x="0" y="108" text-anchor="middle" font-size="21" font-weight="900" fill="${C.accent}">豆乳＋にがり＝ぷるぷる網目！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += tofuCubeSvg(710, 465, t, 1.12);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.accent, sw: 4, rx: 24 }) +
        ctext(0, -68, '腐ってないのに', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, 'なぜ「豆が腐る」？', { size: 31, w: 900, fill: C.redUi }) +
        ctext(0, 56, '昔の中国語の語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, 'にがりが固める食品化学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '豆腐の「腐」は、昔の中国ではもともとどんな意味だった？', [
      ['1', '発酵してツーンとにおう', '納豆みたいに発酵してる？'],
      ['2', 'ぷるぷる柔らかく固まった', 'ぶよぶよ柔らかい食べ物の意味！'],
      ['3', '真っ白くて四角い形のこと', 'きれいな白いブロック？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：昔の中国語で「腐」は「ぷるぷる柔らかい」意味！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('漢字「腐」の古い意味', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -52, 'ぶよぶよ・ぷるぷるに固まる！', { size: 26, w: 900, fill: C.ochre }) +
      ctext(0, 18, '液体の豆乳を柔らかく固めた', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '食べ物だから「豆腐」と命名！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 130, '約2000年前の漢の時代に誕生', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('豆知識：納豆と逆じゃない？', { fill: C.accent, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -52, '豆腐＝固めたもの（腐）', { size: 27, w: 900, fill: C.accent }) +
        ctext(0, 18, '納豆＝お寺の「納所」で作った豆', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 62, 'どちらも漢字の由来を知ると納得！', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 130, '日本の食卓を支える大豆の双子', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（chemistry）
SCENES.push({
  id: 'chemistry',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：「にがり」の凝固化学！木綿 vs 絹ごしの違い', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
      g(badge('絹ごし豆腐（ツルツル）', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -48, '濃い豆乳をそのまま固める！', { size: 27, w: 900, fill: C.blueUi }) +
      ctext(0, 22, '水分をたっぷり抱え込んだ', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 66, 'なめらかプリンのような食感！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '※絹でこすわけじゃないんだよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('木綿豆腐（しっかり）', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -48, '木綿の布でギュッと絞る！', { size: 27, w: 900, fill: C.ochre }) +
        ctext(0, 22, '余分な水を抜くからタンパク質が', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 66, 'ぎゅっと濃くて煮崩れしにくい！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '表面に布の模様がつくのが目印！', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：江戸の大ヒット本『豆腐百珍』！', { fill: C.accent, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '1782年出版『豆腐百珍』＝100通りの豆腐レシピ本が大ブーム！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, 'お肉をあまり食べなかった江戸時代、大豆の豆腐は大切な「畑の肉」！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, '焼く・揚げる・凍らせる（高野豆腐）など工夫が広がり続編まで出たよ！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 106, '真っ白な1丁に、海のにがりと大豆の栄養がぎっしり詰まっているね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② ぶよぶよ、ぷるぷる柔らかく固まったもの！', { size: 36, w: 900, fill: C.redUi }) +
      ctext(0, 38, '豆乳＋にがりの凝固化学で、絹ごしと木綿の2つの美味しさに変身！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '木綿豆腐と絹ごし豆腐を比べて、表面の模様と食感の違いを見よう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '同じ豆乳から作りかただけでこんなに変わる化学を食卓で楽しもう！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('とうふのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
