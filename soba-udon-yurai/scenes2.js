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
// そば・うどん（深掘り図解版：団子語源・グルテン科学・すする香り）
// ------------------------------------------------------------

// そば＆うどん丼イラスト
function sobaUdonSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左：ざるそば -->
    <g transform="translate(-85 10)">
      <rect x="-82" y="-52" width="164" height="118" rx="14" fill="#d9a56b" stroke="#7c5228" stroke-width="4.5"/>
      <ellipse cx="0" cy="4" rx="64" ry="38" fill="#8f8374" stroke="#574d42" stroke-width="3.5"/>
      ${[-22, -8, 6, 20].map(dy => `<path d="M -46 ${dy} Q 0 ${dy - 12} 46 ${dy}" fill="none" stroke="#574d42" stroke-width="3.5"/>`).join('')}
      <text x="0" y="96" text-anchor="middle" font-size="26" font-weight="900" fill="#6b441d">そば</text>
    </g>
    <!-- 右：かけうどん -->
    <g transform="translate(88 10)">
      <path d="M -78 -12 Q -72 64 0 64 Q 72 64 78 -12 Z" fill="${C.blueUi}" stroke="#275c7a" stroke-width="4.5"/>
      <ellipse cx="0" cy="-12" rx="78" ry="22" fill="#f7e3b2" stroke="#275c7a" stroke-width="4"/>
      ${[-26, -8, 10, 28].map(dx => `<path d="M ${dx - 16} -16 Q ${dx} 6 ${dx + 16} -16" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/>`).join('')}
      <text x="0" y="96" text-anchor="middle" font-size="26" font-weight="900" fill="${C.blueUi}">うどん</text>
    </g>
  </g>`;
}

// グルテンの網目 vs そば粉の香り科学図解
function glutenScienceSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.blueUi}">うどん：グルテンの網目！</text>
      <!-- 強い網目イラスト -->
      ${[-75,-25,25,75].map(gx => `<line x1="${gx}" y1="-82" x2="${gx}" y2="48" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>`).join('')}
      ${[-62,-18,26].map(gy => `<line x1="-102" y1="${gy}" x2="102" y2="${gy}" stroke="${C.accent}" stroke-width="6" stroke-linecap="round"/>`).join('')}
      <text x="0" y="102" text-anchor="middle" font-size="25" font-weight="900" fill="${C.blueUi}">たんぱく質がガッチリ結合！</text>
      <text x="0" y="138" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">もちもち＆強いコシが生まれる</text>
    </g>
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.ochre}">そば：香り＆ルチンたっぷり！</text>
      ${[[-70,-35],[0,-50],[70,-30],[-40,20],[40,25]].map(([cx,cy]) =>
        `<circle cx="${cx}" cy="${cy}" r="22" fill="#c7b59e" stroke="#6b441d" stroke-width="3.5"/>`
      ).join('')}
      <text x="0" y="102" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ochre}">グルテンなし → つなぎで二八そば</text>
      <text x="0" y="138" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">香ばしい風味と栄養がバツグン！</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('そば・うどんの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.ochre }), t, 0.25, 960, 420);
    out += pop(sobaUdonSvg(0, 0, t, 1.32), t, 0.45, 700, 420);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, 'そば も うどん も', { size: 36, w: 900, fill: C.blueUi }) +
      text(0, -4, 'むかしは なんと', { size: 34, w: 900, fill: C.ink }) +
      text(0, 72, '麺じゃなかった！？', { size: 42, w: 900, fill: C.redUi }),
      t, 0.8, 1260, 420);
    out += kidShow('S', t, 1745, 965, { s: 0.45, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1320, 795, 1695, 805, 25);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '昔の「うどん」のもと「こんとん」は\nどんな 形 だった？', [
      ['1', '今と同じ 長〜い麺', 'つるつる すする形？'],
      ['2', 'お星さまみたいな形', '角が とがっていた？'],
      ['3', '皮であんを包むおまんじゅう型', 'お団子みたいな丸い食べ物！'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：どちらも「お団子」から細長い麺へ進化！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('そばの進化', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, 'そばがき（お団子）', { size: 42, w: 900, fill: C.ochre }) +
      text(0, 34, '↓ 江戸時代に細く切る！', { size: 28, w: 900, fill: C.ink }) +
      text(0, 106, '「そば切り」＝今のそば！', { size: 34, w: 900, fill: C.redUi }),
      t, 0.3, 620, 420);
    out += pop(
      card(560, 450, { fill: '#eef6ff', stroke: C.blueUi }) +
      g(badge('うどんの進化', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, '中国の「渾沌（こんとん）」', { size: 38, w: 900, fill: C.blueUi }) +
      text(0, 34, '↓ 温かく食べる「うんとん」', { size: 28, w: 900, fill: C.ink }) +
      text(0, 106, 'なまって「うどん」へ！', { size: 36, w: 900, fill: C.accent }),
      t, 0.9, 1300, 420);
    out += kidShow('K', t, 175, 965, { s: 0.44, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('K', 620, 795, 240, 805, 25);
    return out;
  }
});

// ---------- 5. グルテン科学（science） ----------
SCENES.push({
  id: 'science',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：もちもち「グルテン」vs香り「ルチン」の科学', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(glutenScienceSvg(0, 0, t, 1.24), t, 0.3, 960, 420);
    out += kidShow('B', t, 1745, 965, { s: 0.45, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('B', 1300, 795, 1690, 805, 25);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：ズルズルすする香りの科学！', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 470, { fill: '#eef8f3', stroke: C.accent }) +
      text(0, -132, 'なぜ江戸っ子は 音を立てて そばをすする？', { size: 38, w: 900, fill: C.accent }) +
      text(0, -34, '① 空気といっしょに吸うと、香りが鼻へぶわっと広がる！', { size: 32, w: 900, fill: C.redUi }) +
      text(0, 46, '② アツアツの麺を 空冷して やけども防げる！', { size: 32, w: 900, fill: C.blueUi }) +
      text(0, 126, 'おいしさと食べやすさを両立した 日本の科学の知恵だね！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 960, 445);
    out += pop(owl(t, { holdBook: true }), t, 0.4, 1735, 860, { s: 0.50 });
    return out;
  }
});

// ---------- 7. こたえ＋チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = paperBg();
    out += g(badge('せいかいは 3ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '③ 小麦粉の皮であんを包んだ おまんじゅう型！', { size: 44, w: 900, fill: C.redUi }) +
      text(0, 46, 'そばもうどんも お団子から細長い麺へ進化した名物だよ！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, 'そばとうどんを食べるとき、弾力と香りのちがいをくらべよう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, 'グルテンのもちもち感と そばの香ばしさを 味わってみてね！', { size: 27, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    out += kidShow('S', t, 195, 855, { s: 0.46, start: 0.5, bubble: false });
    out += kidShow('B', t, 1725, 855, { s: 0.46, start: 0.7, bubble: false });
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
    out += g(badge('そば・うどん', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
