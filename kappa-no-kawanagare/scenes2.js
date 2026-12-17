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
// かっぱのかわながれ（深掘り図解版：河童イラスト・水1トンの水圧科学）
// ------------------------------------------------------------

// ぷかぷか河童イラスト
function kappaSvg(x, y, t, s = 1) {
  const bob = Math.sin(t * 3.5) * 7;
  return `<g transform="translate(${x} ${(y + bob).toFixed(1)}) scale(${s})">
    <!-- 川の波 -->
    <path d="M -135 55 Q -85 35 -35 55 T 65 55 T 135 55 L 135 95 L -135 95 Z" fill="#82cdf5"/>
    <!-- 河童の顔 -->
    <circle cx="0" cy="8" r="70" fill="#6bc47d" stroke="#226b42" stroke-width="5"/>
    <!-- お皿 -->
    <ellipse cx="0" cy="-54" rx="46" ry="15" fill="#d9eefc" stroke="#226b42" stroke-width="4"/>
    <!-- 目とくちばし -->
    <circle cx="-24" cy="-2" r="7" fill="#1e1d19"/><circle cx="24" cy="-2" r="7" fill="#1e1d19"/>
    <polygon points="0,8 22,24 -22,24" fill="#ffd447" stroke="#9e6d14" stroke-width="3.5"/>
  </g>`;
}

// 水1立方m＝1トンの水圧科学図解
function waterForceSvg(x, y, t, s = 1) {
  const shift = (t * 80) % 60;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.blueUi}">水は見た目より超重い！</text>
      <rect x="-118" y="-76" width="236" height="132" rx="14" fill="#82cdf5" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="0" y="-22" text-anchor="middle" font-size="26" font-weight="900" fill="#1e3a5f">1m × 1m × 1m</text>
      <text x="0" y="26" text-anchor="middle" font-size="38" font-weight="900" fill="${C.redUi}">約 1 トン！</text>
      <text x="0" y="102" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ink}">なんと 自動車と同じ重さ！</text>
      <text x="0" y="138" text-anchor="middle" font-size="23" font-weight="900" fill="${C.blueUi}">動き出すと強烈なパワーに</text>
    </g>
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#fff5f2" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.redUi}">浅い川でも油断キケン！</text>
      ${[-45, 5, 55].map(dy => `
        <g transform="translate(${(-130 + shift).toFixed(1)} ${dy})">
          <line x1="0" y1="0" x2="180" y2="0" stroke="${C.blueUi}" stroke-width="8" stroke-linecap="round"/>
          <polygon points="194,0 172,-12 172,12" fill="${C.blueUi}"/>
        </g>`).join('')}
      <text x="0" y="106" text-anchor="middle" font-size="25" font-weight="900" fill="${C.redUi}">ひざ下の水でも大人を倒す力！</text>
      <text x="0" y="140" text-anchor="middle" font-size="23" font-weight="900" fill="${C.ink}">泳ぎが得意でも絶対油断しない</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('かっぱのかわながれ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#eef7fc', stroke: C.blueUi }), t, 0.25, 960, 420);
    out += pop(kappaSvg(0, 10, t, 1.38), t, 0.45, 700, 420);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '泳ぎのプロの河童も', { size: 34, w: 900, fill: C.accent }) +
      text(0, -4, 'なぜ川に流される？', { size: 38, w: 900, fill: C.ink }) +
      text(0, 72, '水1トンの物理パワー！', { size: 36, w: 900, fill: C.redUi }),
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
    return quizScene(t, '穏やかに見える川でも 急に\n流されやすくなる 危険な現象は？', [
      ['1', '川の水がぜんぶ氷になる', '真冬みたいに カチコチ？'],
      ['2', '上流の雨で水量と速さが急増', '晴れでも山が雨なら急増水！'],
      ['3', '魚がみんなで水を押し戻す', 'お魚パワーの波？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：泳ぎの名人でも「油断」は禁物！', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('伝説の泳ぎプロ・河童', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      kappaSvg(0, 8, t, 0.96) +
      text(0, 152, '水かきがあって泳ぎの達人！', { size: 28, w: 900, fill: C.accent }),
      t, 0.3, 620, 420);
    out += g(arrowH(110, C.redUi), { x: 960, y: 420, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(560, 450, { fill: '#fff5f2', stroke: C.redUi }) +
      g(badge('それでも流される！', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -40, '「自分は得意だから」', { size: 36, w: 900, fill: C.ink }) +
      text(0, 38, '油断した瞬間が 一番あぶない！', { size: 32, w: 900, fill: C.redUi }) +
      text(0, 112, '得意なことほど慎重に！', { size: 30, w: 900, fill: C.blueUi }),
      t, 1.0, 1300, 420);
    out += kidShow('B', t, 175, 965, { s: 0.44, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('B', 620, 795, 240, 805, 25);
    return out;
  }
});

// ---------- 5. 水圧の物理（river） ----------
SCENES.push({
  id: 'river',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：水1立方m＝1トン！浅い川でも強い水圧の物理', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(waterForceSvg(0, 0, t, 1.24), t, 0.3, 960, 420);
    out += kidShow('K', t, 1750, 965, { s: 0.44, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('K', 1300, 795, 1690, 805, 25);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：頭のお皿＝水分補給＆天気チェック！', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(580, 450, { fill: '#eef7fc', stroke: C.blueUi }) +
      g(badge('河童のお皿のヒミツ', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, 'お皿が乾くと力が出ない！', { size: 36, w: 900, fill: C.blueUi }) +
      text(0, 44, '人間も夏は「水分補給」が命！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 620, 445);
    out += pop(
      card(580, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('川遊びの安全チェック', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, '上流の天気も確認！', { size: 38, w: 900, fill: C.accent }) +
      text(0, 44, '得意なことほど基本を守る謙虚さ！', { size: 28, w: 900, fill: C.ink }),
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
    out += g(badge('せいかいは 2ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '② 上流の雨で 急に水量と速さが増える！', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 46, '1m四方で1トンの重さになる水――得意でも絶対油断しない！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '得意なことをする前に「基本よし！」と1回声に出して確認しよう！', { size: 33, w: 900, fill: C.ink }) +
      text(0, 68, 'プロほど基本を大切にするから ずっとすごい力を発揮できるよ！', { size: 27, w: 700, fill: C.accent }),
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
    out += g(badge('かっぱのかわながれ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
