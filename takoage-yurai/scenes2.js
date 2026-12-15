// ------------------------------------------------------------
// たこあげ（深掘り図解版：いかのぼり禁止令・揚力の科学・国字「凧」）
// ------------------------------------------------------------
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

// 江戸の奴凧＋ヒラヒラ足
function edoKiteSvg(x, y, t, s = 1, label = 'たこ') {
  const sway = Math.sin(t * 2.6) * 6;
  const tail = Math.sin(t * 4.5) * 14;
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${sway.toFixed(1)})">
    <path d="M -34 75 Q ${(-45 + tail).toFixed(1)} 125 ${(-28 - tail * 0.6).toFixed(1)} 172" fill="none" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
    <path d="M 34 75 Q ${(45 - tail).toFixed(1)} 125 ${(28 + tail * 0.6).toFixed(1)} 172" fill="none" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
    <rect x="-78" y="-82" width="156" height="162" rx="10" fill="#fffaf0" stroke="${C.redUi}" stroke-width="6"/>
    <circle cx="0" cy="-6" r="46" fill="${C.redUi}" opacity="0.16"/>
    <text x="0" y="10" text-anchor="middle" font-size="44" font-weight="900" fill="${C.redUi}">${label}</text>
    <line x1="-78" y1="-82" x2="78" y2="80" stroke="#c79555" stroke-width="3" opacity="0.5"/>
    <line x1="78" y1="-82" x2="-78" y2="80" stroke="#c79555" stroke-width="3" opacity="0.5"/>
  </g>`;
}

// 揚力（ようりょく）の物理図解
function liftPhysicsSvg(x, y, t, s = 1) {
  const shift = ((t * 90) % 70);
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左からの風 -->
    ${[-70, 0, 70].map(dy => `
      <g transform="translate(${(-290 + shift * 0.5).toFixed(1)} ${dy})">
        <line x1="0" y1="0" x2="140" y2="0" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
        <polygon points="145,0 125,-12 125,12" fill="${C.blueUi}"/>
      </g>`).join('')}
    <text x="-215" y="-115" text-anchor="middle" font-size="28" font-weight="900" fill="${C.blueUi}">よこからの 風</text>
    <!-- 斜めに傾いた凧の断面 -->
    <g transform="translate(20 -5) rotate(-32)">
      <rect x="-110" y="-10" width="220" height="20" rx="8" fill="${C.ochre}" stroke="#7c5228" stroke-width="4"/>
      <text x="-85" y="-26" text-anchor="middle" font-size="24" font-weight="900" fill="#7c5228">ななめの 角度！</text>
    </g>
    <!-- 風が下へはじかれる矢印 -->
    <line x1="65" y1="25" x2="195" y2="115" stroke="${C.blueUi}" stroke-width="6" stroke-dasharray="10 7"/>
    <polygon points="205,122 182,118 196,100" fill="${C.blueUi}"/>
    <text x="242" y="74" text-anchor="middle" font-size="23" font-weight="900" fill="${C.blueUi}">風が下へ！</text>
    <!-- 上向きの揚力矢印 -->
    <line x1="20" y1="-25" x2="20" y2="-155" stroke="${C.redUi}" stroke-width="9" stroke-linecap="round"/>
    <polygon points="20,-172 2,-142 38,-142" fill="${C.redUi}"/>
    <g transform="translate(175 -125)">
      <rect x="-115" y="-32" width="230" height="64" rx="16" fill="${C.redUi}"/>
      <text x="0" y="10" text-anchor="middle" font-size="28" font-weight="900" fill="#fff">揚力（上へ！）</text>
    </g>
    <!-- 糸の引く力 -->
    <line x1="20" y1="5" x2="-150" y2="140" stroke="${C.ink}" stroke-width="4" stroke-dasharray="8 6"/>
    <text x="-130" y="165" text-anchor="middle" font-size="23" font-weight="900" fill="${C.ink}">糸で引く力</text>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('たこあげの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#eef7fc', stroke: C.blueUi }), t, 0.25, 960, 420);
    out += pop(edoKiteSvg(0, 0, t, 1.15, 'いか？'), t, 0.45, 700, 390);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -78, '空を飛ぶのになぜ', { size: 34, w: 900, fill: C.ink }) +
      text(0, -6, '海の「タコ」？', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 74, '昔は「イカ」だった！', { size: 36, w: 900, fill: C.blueUi }),
      t, 0.8, 1255, 420);
    out += kidShow('B', t, 1745, 965, { s: 0.45, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('B', 1320, 795, 1695, 805, 25);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '昔「いかのぼり」だった凧が\n「たこ」に変わった 理由は？', [
      ['1', 'タコの墨で 絵をかいた', 'よく飛ぶヒミツだった？'],
      ['2', '禁止令に「タコだ！」', '江戸っ子の とんち作戦！'],
      ['3', 'タコを食べながら 飛ばした', 'お正月のごちそう？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：禁止令をかわした江戸っ子のとんち！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(540, 455, { fill: '#fffaf0', stroke: C.blueUi }) +
      g(badge('江戸のおふれ', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -178 }) +
      edoKiteSvg(0, -10, t, 0.82, 'いか') +
      text(0, 152, '「いかのぼり 禁止！」', { size: 32, w: 900, fill: C.redUi }) +
      text(0, 192, '人がぶつかって危ない！', { size: 22, w: 700, fill: C.ink }),
      t, 0.3, 620, 420);
    out += g(arrowH(120, C.redUi), { x: 905, y: 420, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(540, 455, { fill: '#fffaf0', stroke: C.redUi }) +
      g(badge('江戸っ子の言い返し！', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -178 }) +
      edoKiteSvg(0, -10, t, 0.82, 'たこ') +
      text(0, 152, '「イカじゃない、タコだ！」', { size: 30, w: 900, fill: C.redUi }) +
      text(0, 192, '名前をかえて 遊びつづけた！', { size: 22, w: 700, fill: C.ink }),
      t, 1.0, 1300, 420);
    out += kidShow('S', t, 175, 965, { s: 0.44, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('S', 620, 795, 240, 805, 25);
    return out;
  }
});

// ---------- 5. 揚力の科学（lift） ----------
SCENES.push({
  id: 'lift',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：飛行機と同じ「揚力」で飛ぶ科学', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(card(1380, 470, { fill: '#f4faff', stroke: C.blueUi }), t, 0.25, 960, 420);
    out += pop(liftPhysicsSvg(0, 12, t, 1.22), t, 0.45, 960, 420);
    out += kidShow('K', t, 1750, 965, { s: 0.44, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('K', 1290, 795, 1690, 805, 25);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：国字「凧」と飛行機', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(620, 450, { fill: '#fffaf0', stroke: C.redUi }) +
      g(badge('日本うまれの漢字', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -18, '風 ＋ 巾 ＝ 凧', { size: 58, w: 900, fill: C.redUi }) +
      text(0, 74, '風にのる布を表す「国字」だよ！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 620, 445);
    out += pop(
      card(620, 450, { fill: '#eef7fc', stroke: C.blueUi }) +
      g(badge('ライト兄弟のヒミツ', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -28, '飛行機テストは', { size: 40, w: 900, fill: C.ink }) +
      text(0, 34, '大きな「凧」から！', { size: 46, w: 900, fill: C.blueUi }) +
      text(0, 110, '翼の揚力を たしかめたんだ', { size: 26, w: 700, fill: C.ink }),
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
      text(0, -28, '② 禁止令に「イカじゃない、タコだ！」', { size: 48, w: 900, fill: C.redUi }) +
      text(0, 46, '江戸っ子の とんちで 名前が変わったと 伝わるよ！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, 'うちわや紙を ななめにして 風に 当ててみよう！', { size: 36, w: 900, fill: C.ink }) +
      text(0, 68, '上へ ふわっと 押される「揚力」の 角度を 見つけてね！', { size: 28, w: 700, fill: C.accent }),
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
    out += g(badge('たこあげ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
