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
// つむじかぜ（深掘り図解版：うずまき語源・上昇気流と渦科学・ダストデビル）
// ------------------------------------------------------------

// クルクル舞い上がるつむじ風SVG
function dustDevilSvg(x, y, t, s = 1) {
  const sw = Math.sin(t * 5) * 10;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="108" rx="90" ry="18" fill="#d9cbb8" opacity="0.6"/>
    ${[
      [78, 36, 10], [42, 52, 13], [4, 72, 16], [-38, 94, 20], [-82, 118, 24]
    ].map(([cy, rx, ry], i) => {
      const dx = Math.sin(t * 6 + i * 1.1) * (5 + i * 2);
      return `<ellipse cx="${dx.toFixed(1)}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${i % 2 ? C.ochre : C.blueUi}" stroke-width="${(5.5 - i * 0.4).toFixed(1)}" stroke-dasharray="28 12"/>`;
    }).join('')}
    <!-- 舞い上がる葉と砂 -->
    <circle cx="${(-65 + sw).toFixed(1)}" cy="-55" r="7" fill="${C.ochre}"/>
    <circle cx="${(72 - sw).toFixed(1)}" cy="-12" r="8" fill="${C.redUi}"/>
    <circle cx="${(-42 - sw).toFixed(1)}" cy="28" r="6" fill="${C.ochre}"/>
  </g>`;
}

// 上昇気流と渦の科学図解
function vortexPhysicsSvg(x, y, t, s = 1) {
  const rise = (t * 60) % 70;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左：太陽が地面をあたためる -->
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="28" font-weight="900" fill="${C.ochre}">① 晴れた地面がアツアツ</text>
      <circle cx="95" cy="-65" r="36" fill="#ffd46b" stroke="${C.redUi}" stroke-width="4"/>
      <rect x="-155" y="75" width="310" height="34" rx="10" fill="#d9a56b"/>
      ${[-75, 0, 75].map(ax => `
        <line x1="${ax}" y1="${(65 - rise * 0.4).toFixed(1)}" x2="${ax}" y2="${(-22 - rise * 0.4).toFixed(1)}" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
        <polygon points="${ax},${(-34 - rise * 0.4).toFixed(1)} ${ax - 10},${(-16 - rise * 0.4).toFixed(1)} ${ax + 10},${(-16 - rise * 0.4).toFixed(1)}" fill="${C.redUi}"/>`).join('')}
      <text x="0" y="142" text-anchor="middle" font-size="24" font-weight="900" fill="${C.redUi}">温かい空気が上へ（上昇気流）</text>
    </g>
    <g transform="translate(-40 5)">${arrowH(90, C.blueUi)}</g>
    <!-- 右：横風が集まり高速回転！ -->
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="28" font-weight="900" fill="${C.blueUi}">② 中心ほど高速回転！</text>
      ${dustDevilSvg(0, 4, t, 0.96)}
      <text x="0" y="142" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">晴れの日に起きる「塵旋風」！</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('つむじかぜの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.ochre }), t, 0.25, 960, 445);
    out += pop(dustDevilSvg(0, 10, t, 1.38), t, 0.45, 700, 445);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '頭のてっぺんの', { size: 34, w: 900, fill: C.ink }) +
      text(0, -4, '「つむじ」と', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 72, '同じ名前なのなぜ！？', { size: 38, w: 900, fill: C.blueUi }),
      t, 0.8, 1260, 445);
    out += kidShow('S', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '校庭で「つむじ風」が起きやすいのは\n地面が どんな とき？', [
      ['1', '雨でびしょびしょ', '水たまりが いっぱい？'],
      ['2', '雪が積もって凍る', 'つるつるの地面？'],
      ['3', '太陽で温まり上昇気流', '晴れてポカポカの日！'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：昔の言葉「つむじ」＝クルクル渦巻き！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(540, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('頭のつむじ', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      `<circle cx="0" cy="-10" r="88" fill="#5c4332"/>` +
      `<path d="M 0 -10 C 16 -26 42 -10 26 16 C 4 42 -42 20 -32 -22 C -20 -66 48 -66 64 -10" fill="none" stroke="#fffaf0" stroke-width="6" stroke-linecap="round"/>` +
      text(0, 148, '髪の毛が 渦を巻く場所！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 620, 445);
    out += g(text(0, 0, '＝', { size: 78, w: 900, fill: C.redUi }), { x: 960, y: 445, o: prog(t, 0.85, 0.3) });
    out += pop(
      card(540, 450, { fill: '#eef6ff', stroke: C.blueUi }) +
      g(badge('つむじ風', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      dustDevilSvg(0, 8, t, 0.96) +
      text(0, 148, '風が 渦を巻いて昇る！', { size: 30, w: 900, fill: C.blueUi }),
      t, 1.0, 1300, 445);
    out += kidShow('K', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return out;
  }
});

// ---------- 5. 渦の科学（vortex） ----------
SCENES.push({
  id: 'vortex',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：太陽の熱と上昇気流がつくる渦の科学', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(vortexPhysicsSvg(0, 0, t, 1.24), t, 0.3, 960, 445);
    out += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：竜巻とのちがい＆英語名', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(580, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('つむじ風（塵旋風）', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -40, '晴れた日の 地面の熱！', { size: 38, w: 900, fill: C.ochre }) +
      text(0, 36, '英語：ダスト デビル', { size: 34, w: 900, fill: C.redUi }) +
      text(0, 102, '（砂の悪魔というカッコいい名！）', { size: 24, w: 700, fill: C.ink }),
      t, 0.3, 620, 445);
    out += pop(
      card(580, 450, { fill: '#eef6ff', stroke: C.blueUi }) +
      g(badge('竜巻（トルネード）', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -40, '巨大な 積乱雲から発生！', { size: 38, w: 900, fill: C.blueUi }) +
      text(0, 36, 'とても強い危険な渦', { size: 34, w: 900, fill: C.ink }) +
      text(0, 102, '発生のしくみが ちがうんだ！', { size: 24, w: 700, fill: C.accent }),
      t, 0.9, 1300, 445);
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
      text(0, -28, '③ 太陽で温められ 上昇気流が生まれるとき！', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 46, '晴れた日の地面の熱と風の渦がつくる「つむじ風」！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '洗面台の水を抜くとき、中心ほど速く回る渦を 観察しよう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, '水も空気も 中心へ集まるほど速く回る 同じ物理ルールが見えるよ！', { size: 27, w: 700, fill: C.accent }),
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
    out += g(badge('つむじかぜ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
