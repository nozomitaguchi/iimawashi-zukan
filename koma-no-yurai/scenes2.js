// ------------------------------------------------------------
// こま（深掘り図解版：高麗の語源・ジャイロ効果・地球も巨大なコマ）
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

// 回る伝統コマのSVG
function spinTopSvg(x, y, t, s = 1, spinning = true) {
  const wobble = spinning ? Math.sin(t * 14) * 2.5 : 58;
  const ring = spinning ? 1 + 0.06 * Math.sin(t * 12) : 0;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${spinning ? `<ellipse cx="0" cy="-16" rx="${(115 * ring).toFixed(1)}" ry="26" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-dasharray="14 10" opacity="0.65"/>
    <ellipse cx="0" cy="88" rx="68" ry="14" fill="#d9cbb8" opacity="0.5"/>` : ''}
    <g transform="rotate(${wobble.toFixed(1)})">
      <line x1="0" y1="-98" x2="0" y2="86" stroke="#6b441d" stroke-width="11" stroke-linecap="round"/>
      <ellipse cx="0" cy="-22" rx="86" ry="26" fill="${C.redUi}" stroke="#1e1d19" stroke-width="4"/>
      <ellipse cx="0" cy="-26" rx="58" ry="17" fill="#ffd46b" stroke="#1e1d19" stroke-width="3"/>
      <ellipse cx="0" cy="-28" rx="28" ry="9" fill="${C.accent}"/>
      <path d="M -86 -22 Q -72 34 0 58 Q 72 34 86 -22 Z" fill="#e6b97a" stroke="#6b441d" stroke-width="4"/>
      <polygon points="-7,56 7,56 0,90" fill="#7c8a96" stroke="#1e1d19" stroke-width="3"/>
    </g>
  </g>`;
}

// ジャイロ効果とハイテク応用図解
function gyroDiagramSvg(x, y, t, s = 1) {
  const pulse = 0.9 + 0.1 * Math.sin(t * 6);
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左：回転軸の安定図 -->
    <g transform="translate(-265 10)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#fffaf0" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="28" font-weight="900" fill="${C.redUi}">ジャイロ効果</text>
      ${spinTopSvg(0, 12, t, 1.05, true)}
      <!-- 上下の軸矢印 -->
      <line x1="0" y1="-108" x2="0" y2="-68" stroke="${C.accent}" stroke-width="7"/>
      <polygon points="0,-122 -12,-100 12,-100" fill="${C.accent}"/>
      <text x="0" y="142" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">軸の向きをピタッと保つ！</text>
    </g>
    <!-- 矢印 -->
    <g transform="translate(-45 10) scale(${pulse.toFixed(2)})">${arrowH(95, C.blueUi)}</g>
    <!-- 右：現代ハイテク3つ -->
    <g transform="translate(245 10)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#f4faff" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="28" font-weight="900" fill="${C.blueUi}">同じ原理が大活躍！</text>
      <g transform="translate(0 -62)">
        <rect x="-165" y="-32" width="330" height="64" rx="14" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
        <text x="0" y="9" text-anchor="middle" font-size="26" font-weight="900" fill="${C.ink}">ロケット・人工衛星</text>
      </g>
      <g transform="translate(0 22)">
        <rect x="-165" y="-32" width="330" height="64" rx="14" fill="#fff" stroke="${C.accent}" stroke-width="3"/>
        <text x="0" y="9" text-anchor="middle" font-size="26" font-weight="900" fill="${C.ink}">スマホの画面回転</text>
      </g>
      <g transform="translate(0 106)">
        <rect x="-165" y="-32" width="330" height="64" rx="14" fill="#fff" stroke="${C.ochre}" stroke-width="3"/>
        <text x="0" y="9" text-anchor="middle" font-size="26" font-weight="900" fill="${C.ink}">走る自転車の安定</text>
      </g>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('こまの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.accent }), t, 0.25, 960, 420);
    out += pop(
      spinTopSvg(-165, 25, t, 1.05, false) +
      text(-165, 165, '止まるとコロン', { size: 28, w: 900, fill: C.ochre }),
      t, 0.4, 720, 420);
    out += g(arrowH(95, C.redUi), { x: 790, y: 420, o: prog(t, 0.7, 0.3) });
    out += pop(
      spinTopSvg(0, 15, t, 1.32, true) +
      text(0, 165, '回すとピタッと立つ！', { size: 32, w: 900, fill: C.redUi }),
      t, 0.85, 1185, 420);
    out += kidShow('S', t, 1735, 965, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1300, 770, 1690, 780, 26);
    
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, 'コマが倒れない すごい物理は\nどんなハイテクに 使われている？', [
      ['1', '電子レンジの 温め', 'マイクロ波の しくみかな？'],
      ['2', '冷蔵庫の 冷却', 'つめたく冷やす しくみかな？'],
      ['3', 'ロケットや スマホの安定', '傾きを ピタッと守る！'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：高麗（こま）の語源＆漢字「独楽」', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(580, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('名前のルーツ', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -56, '高麗（こま）から伝来！', { size: 42, w: 900, fill: C.ochre }) +
      text(0, 22, '貝がら遊び「こまつぶり」', { size: 30, w: 900, fill: C.ink }) +
      text(0, 96, '江戸時代に木のコマが大流行！', { size: 28, w: 700, fill: C.accent }),
      t, 0.3, 620, 420);
    out += pop(
      card(580, 450, { fill: '#fffaf0', stroke: C.redUi }) +
      g(badge('漢字のヒミツ', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -40, '独 ＋ 楽 ＝ 独楽', { size: 54, w: 900, fill: C.redUi }) +
      text(0, 56, 'ひとりでも 夢中に 楽しめる！', { size: 30, w: 900, fill: C.ink }),
      t, 0.9, 1300, 420);
    out += kidShow('K', t, 200, 965, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return out;
  }
});

// ---------- 5. ジャイロ効果（gyro） ----------
SCENES.push({
  id: 'gyro',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：宇宙でも活躍する「ジャイロ効果」', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(gyroDiagramSvg(0, 0, t, 1.20), t, 0.3, 960, 420);
    out += kidShow('B', t, 1735, 965, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：地球も超巨大なコマ！', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#1e2c48', stroke: '#4a77b5' }), t, 0.25, 960, 445);
    // 傾いて自転する地球（地軸23.4°）
    out += pop(
      `<g transform="rotate(23)">
        <line x1="0" y1="-175" x2="0" y2="175" stroke="#ffd46b" stroke-width="6" stroke-dasharray="10 7"/>
        <circle cx="0" cy="0" r="118" fill="#3a86c8" stroke="#9ad0ff" stroke-width="5"/>
        <path d="M -55 -48 Q -12 -74 35 -35 Q 52 8 15 44 Q -32 32 -55 -48 Z" fill="#4fa86c"/>
        <path d="M 48 -68 Q 88 -42 74 18 Q 48 10 48 -68 Z" fill="#4fa86c"/>
        <ellipse cx="0" cy="0" rx="158" ry="30" fill="none" stroke="#ffd46b" stroke-width="4" stroke-dasharray="12 8"/>
      </g>`,
      t, 0.45, 670, 445);
    out += pop(
      text(0, -88, '地軸 23.4° のまま 安定回転！', { size: 36, w: 900, fill: '#ffd46b' }) +
      text(0, -10, 'ジャイロ効果のおかげで', { size: 34, w: 700, fill: '#fff' }) +
      text(0, 62, '春夏秋冬の 季節がめぐる！', { size: 42, w: 900, fill: '#8fe6b8' }),
      t, 0.85, 1210, 445);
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
      text(0, -28, '③ ロケットや スマホの 傾きを安定させる！', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 46, 'コマの「ジャイロ効果」は 宇宙開発でも 大活躍！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '10円玉や フタを「立てた時」と「回した時」で くらべよう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, '勢いよく回るほど ぐらつかない 物理パワーを 体感してね！', { size: 28, w: 700, fill: C.accent }),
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
    out += g(badge('こま', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
