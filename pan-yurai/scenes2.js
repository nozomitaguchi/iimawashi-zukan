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
// パン（深掘り図解版：ポルトガル語Pão・イースト菌風船科学・日本発パン）
// ------------------------------------------------------------

// こんがり食パン＋断面気泡イラスト
function breadSliceSvg(x, y, t, s = 1) {
  const puff = 1 + 0.03 * Math.sin(t * 3.5);
  return `<g transform="translate(${x} ${y}) scale(${(s * puff).toFixed(2)})">
    <path d="M -86 -16 C -108 -74 -58 -102 0 -92 C 58 -102 108 -74 86 -16 L 80 86 Q 80 100 64 100 L -64 100 Q -80 100 -80 86 Z" fill="#c77b34" stroke="#7c4714" stroke-width="5.5"/>
    <path d="M -72 -12 C -90 -60 -48 -84 0 -76 C 48 -84 90 -60 72 -12 L 68 76 Q 68 86 56 86 L -56 86 Q -68 86 -68 76 Z" fill="#fff7e2"/>
    <!-- 気泡（二酸化炭素の風船あと！） -->
    ${[[-34,-32,9],[26,-40,8],[-16,18,11],[34,12,9],[-42,46,7],[16,52,8],[4,-12,7]].map(([cx,cy,r]) =>
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f2deb4" stroke="#d9b87c" stroke-width="2"/>`
    ).join('')}
  </g>`;
}

// イースト菌の二酸化炭素風船科学図解
function yeastBalloonSvg(x, y, t, s = 1) {
  const expand = 1 + 0.1 * Math.sin(t * 3);
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.ochre}">① イースト菌がパクッ！</text>
      <circle cx="-55" cy="-12" r="42" fill="#fde3a7" stroke="${C.ochre}" stroke-width="4"/>
      <text x="-55" y="-4" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ochre}">イースト</text>
      <text x="15" y="-4" text-anchor="middle" font-size="30" font-weight="900" fill="${C.redUi}">→</text>
      <circle cx="78" cy="-42" r="20" fill="#d9eefc" stroke="${C.blueUi}" stroke-width="3.5"/>
      <circle cx="96" cy="12" r="24" fill="#d9eefc" stroke="${C.blueUi}" stroke-width="3.5"/>
      <text x="90" y="18" text-anchor="middle" font-size="16" font-weight="900" fill="${C.blueUi}">CO2</text>
      <text x="0" y="102" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ink}">糖を食べて 二酸化炭素の</text>
      <text x="0" y="138" text-anchor="middle" font-size="25" font-weight="900" fill="${C.blueUi}">プクプク泡を 発生！</text>
    </g>
    <g transform="translate(-40 5)">${arrowH(88, C.redUi)}</g>
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#fff5f2" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.redUi}">② グルテン膜でフワッと！</text>
      <g transform="translate(0 -12) scale(${expand.toFixed(2)})">
        ${breadSliceSvg(0, 0, t, 0.72)}
      </g>
      <text x="0" y="110" text-anchor="middle" font-size="24" font-weight="900" fill="${C.redUi}">伸びる膜が泡を閉じこめて</text>
      <text x="0" y="144" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ink}">オーブンで大きくフワフワ！</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('パンの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.ochre }), t, 0.25, 960, 445);
    out += pop(breadSliceSvg(0, 0, t, 1.38), t, 0.45, 700, 445);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '英語はブレッドなのに', { size: 32, w: 900, fill: C.blueUi }) +
      text(0, -4, 'なぜ「パン」？', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 72, '＆フワフワの秘密！', { size: 38, w: 900, fill: C.ochre }),
      t, 0.8, 1260, 445);
    out += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '日本語の「パン」は 約480年まえ\nどの国の 言葉から 伝わった？', [
      ['1', 'ポルトガル語「パオ」', 'カステラと 同じ仲間！'],
      ['2', '英語「フライパン」', '焼く道具から 来た？'],
      ['3', '中国語「パンダ」', '白黒で ふっくら？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：戦国時代に伝わったポルトガル語「Pão」！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('1543年ごろ・戦国時代', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -44, 'ポルトガル語「Pão」', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 34, '鉄砲と一緒に 海をこえて伝来！', { size: 29, w: 900, fill: C.ink }) +
      text(0, 106, '英語よりずっと先に定着したよ', { size: 27, w: 700, fill: C.accent }),
      t, 0.3, 620, 445);
    out += pop(
      card(560, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('ぜんぶポルトガル語の仲間！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -52, 'カステラ・こんぺいとう', { size: 34, w: 900, fill: C.ochre }) +
      text(0, 22, 'かるた・ボタン・コップ', { size: 34, w: 900, fill: C.blueUi }) +
      text(0, 102, '身近な言葉にいっぱい隠れてる！', { size: 27, w: 900, fill: C.accent }),
      t, 0.9, 1300, 445);
    out += kidShow('S', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return out;
  }
});

// ---------- 5. イースト菌の科学（yeast） ----------
SCENES.push({
  id: 'yeast',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：イースト菌の泡×グルテン風船の科学！', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(yeastBalloonSvg(0, 0, t, 1.24), t, 0.3, 960, 445);
    out += kidShow('K', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：日本生まれのパンが大集合！', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1360, 470, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -168, '海をこえたパンを 日本の職人さんが大進化させたよ！', { size: 34, w: 900, fill: C.redUi }),
      t, 0.25, 960, 445);
    const items = [
      [-410, 'あんパン', '酒種酵母＋和のあんこ', C.redUi],
      [0,    'メロンパン', 'クッキー生地のサクふわ', C.accent],
      [410,  'カレーパン', '揚げてアツアツ大発明', C.ochre],
    ];
    items.forEach(([dx, title, sub, col], idx) => {
      out += pop(
        card(360, 230, { fill: '#fff', stroke: col }) +
        text(0, -34, title, { size: 42, w: 900, fill: col }) +
        text(0, 46, sub, { size: 25, w: 900, fill: C.ink }),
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
    out += g(badge('せいかいは 1ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '① ポルトガル語の「パオ（Pão）」！', { size: 48, w: 900, fill: C.redUi }) +
      text(0, 46, '戦国時代に海をこえて伝わり 日本流に大進化したよ！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '食パンをちぎって、断面の小さな穴をじっくり見てみよう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, 'イースト菌が膨らませた「二酸化炭素の風船あと」が見えるよ！', { size: 27, w: 700, fill: C.accent }),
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
    out += g(badge('パン', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
