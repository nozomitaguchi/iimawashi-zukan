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

const DEEP_TOPIC = 'とりはだがたつ';

function goosebumpSkinSvg(x, y, t, sc = 1) {
  const k = 0.5 + 0.5 * Math.sin(t * 2.4);
  const bump = 18 * k;
  const ang = -32 + 30 * k;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-155" y="-110" width="310" height="220" rx="22" fill="#fffaf4" stroke="${C.ochre}" stroke-width="4"/>
    <path d="M-155 15 Q-65 15 -40 ${(15 - bump).toFixed(1)} Q0 ${(-5 - bump).toFixed(1)} 40 ${(15 - bump).toFixed(1)} Q65 15 155 15 L155 110 L-155 110 Z" fill="#ffd9bc" stroke="#d9976c" stroke-width="4"/>
    <g transform="translate(0 ${(42 - bump * 0.4).toFixed(1)}) rotate(${ang.toFixed(1)})">
      <line x1="0" y1="22" x2="0" y2="-96" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="0" cy="24" rx="10" ry="14" fill="${C.ink}"/>
    </g>
    <path d="M12 52 Q52 40 76 16" fill="none" stroke="${C.redUi}" stroke-width="${(7 + 3 * k).toFixed(1)}" stroke-linecap="round"/>
    <text x="38" y="96" text-anchor="middle" font-size="21" font-weight="900" fill="${C.redUi}">立毛筋がキュッ！</text>
    <text x="0" y="-82" text-anchor="middle" font-size="22" font-weight="900" fill="${C.accent}">毛がピンッと立つ！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 120, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 430, s: back(clamp((t - 0.2) / 0.5)) });
    o += goosebumpSkinSvg(710, 430, t, 1.25);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(445, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '寒いとき＆感動で', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, 'なぜブツブツに？', { size: 34, w: 900, fill: C.redUi }) +
        ctext(0, 56, '毛穴の下の小さな筋肉と', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '大昔の進化のヒミツ！', { size: 22, w: 700, fill: C.muted }),
        { x: 1235, y: 430, s: k }
      );
    }
    o += kidShow('S', t, 1745, 965, { s: 0.45, start: cue(2) - 0.3, n: 0, bubble: false });
    o += talkBubble('S', 1320, 795, 1695, 805, 25);
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '鳥肌が立つとき、皮膚の下で起きている仕組みは？', [
      ['1', '毛穴の筋肉が毛を立たせる', '超ミクロな筋肉がキュッと縮む！'],
      ['2', '皮膚の下に空気の泡ができる', 'ぷくぷく泡がふくらむ？'],
      ['3', '鳥の羽のタネがふくらむ', '寒さで羽が生えそうになる？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：毛穴の根元のミクロ筋肉「立毛筋」！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 120, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('鳥の肌そっくり！', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      goosebumpSkinSvg(0, 18, t, 1.15),
      { x: 645, y: 430, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.redUi), { x: 960, y: 430, s: k });
      o += g(
        card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('立毛筋のスイッチ！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -68, '寒い・ビックリ・感動！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 2, '脳からの合図で立毛筋が縮む', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 50, '毛穴が盛り上がりブツブツに！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 128, '自分の意思では止められない反射', { size: 22, w: 700, fill: C.muted }),
        { x: 1275, y: 430, s: k }
      );
    }
    o += kidShow('B', t, 175, 965, { s: 0.44, start: cue(3) - 0.3, n: 0, bubble: false });
    o += talkBubble('B', 600, 795, 240, 805, 25);
    return o;
  }
});

// 4. ヒミツ2（evolution）
SCENES.push({
  id: 'evolution',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：大昔の「防寒＆大きく見せる」進化の名残！', { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 120, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f2f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
      g(badge('① 寒いときの防寒ワザ', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -55, '毛をフワッと立てる！', { size: 32, w: 900, fill: C.blueUi }) +
      ctext(0, 14, '毛と毛のあいだに', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 56, '暖かい「空気のふとん」を作る！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 132, 'ダウンジャケットと同じ断熱科学', { size: 22, w: 700, fill: C.muted }),
      { x: 645, y: 430, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#fff8ec', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('② 敵の前で大きく見せる', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -55, 'ネコが毛を逆立てるのと同じ！', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 14, '体を大きく見せて', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 56, '「強いぞ！」と身を守るスイッチ', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 132, '毛が薄くなった今も反応だけ残る', { size: 22, w: 700, fill: C.muted }),
        { x: 1275, y: 430, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1750, 965, { s: 0.44, start: cue(2) - 0.3, n: 0, bubble: false });
    o += talkBubble('K', 1300, 795, 1690, 805, 25);
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：感動の鳥肌＆英語はガチョウ！？', { fill: C.blueUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 430, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
      g(badge('なぜ感動でも立つ？', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
      ctext(0, -48, '音楽やスポーツで大感動！', { size: 29, w: 900, fill: C.redUi }) +
      ctext(0, 20, '脳がドキドキ物質を出して', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '立毛筋のスイッチが入るよ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '心の震えが体に表れる瞬間', { size: 22, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('英語ではガチョウ肌！', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
        ctext(0, -48, 'Goosebumps', { size: 42, w: 900, fill: C.accent }) +
        ctext(0, 24, 'ガチョウ（Goose）のブツブツ！', { size: 26, w: 800, fill: C.ink }) +
        ctext(0, 74, '日本も世界も「鳥の肌」で共通', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 132, '大昔の進化が残るタイムカプセル', { size: 22, w: 700, fill: C.muted }),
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
      ctext(0, -34, '① 毛穴の小さな筋肉「立毛筋」が毛を立たせている！', { size: 35, w: 900, fill: C.redUi }) +
      ctext(0, 38, '大昔の防寒ワザ＆敵の前で大きく見せる進化の名残スイッチ！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '寒い日や感動したときに、うでの肌をそっと観察してみよう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, '小さな立毛筋ががんばる姿から、体のすごい進化を感じよう！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('とりはだがたつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
