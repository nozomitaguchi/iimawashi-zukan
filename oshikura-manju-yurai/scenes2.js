// ------------------------------------------------------------
// おしくらまんじゅう（深掘り図解版：せいろ饅頭・熱産生科学・ペンギンハドル）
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

// せいろにぎゅうぎゅうのホカホカまんじゅう
function seiroManjuSvg(x, y, t, s = 1) {
  const st = Math.sin(t * 3) * 8;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 湯気 -->
    ${[-75, 0, 75].map((dx, i) => `<path d="M ${dx} -78 Q ${(dx - 16 + st * (i % 2 ? 1 : -1)).toFixed(1)} -118 ${dx} -156" fill="none" stroke="#e89a64" stroke-width="6" stroke-linecap="round" opacity="0.65"/>`).join('')}
    <!-- せいろ本体 -->
    <ellipse cx="0" cy="45" rx="160" ry="44" fill="#d9a56b" stroke="#7c5228" stroke-width="5"/>
    <rect x="-160" y="-18" width="320" height="63" fill="#e6b97a" stroke="#7c5228" stroke-width="5"/>
    <ellipse cx="0" cy="-18" rx="160" ry="44" fill="#c79555" stroke="#7c5228" stroke-width="5"/>
    <!-- ぎゅうぎゅうまんじゅう3つ -->
    ${[[-72, -26], [72, -26], [0, -14]].map(([mx, my]) => `
      <g transform="translate(${mx} ${my})">
        <path d="M -52 16 Q -52 -42 0 -42 Q 52 -42 52 16 Z" fill="#fffaf0" stroke="#9e7a52" stroke-width="4"/>
        <circle cx="-14" cy="-10" r="3.5" fill="#4a3822"/><circle cx="14" cy="-10" r="3.5" fill="#4a3822"/>
        <path d="M -7 -1 Q 0 5 7 -1" fill="none" stroke="${C.redUi}" stroke-width="3" stroke-linecap="round"/>
      </g>`).join('')}
  </g>`;
}

// 筋肉の熱産生＋密着保温＋ペンギンハドル図解
function warmthScienceSvg(x, y, t, s = 1) {
  const glow = 0.85 + 0.15 * Math.sin(t * 4);
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左：1人で寒い -->
    <g transform="translate(-260 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="28" font-weight="900" fill="${C.blueUi}">1人だと熱が逃げる</text>
      <circle cx="0" cy="-8" r="64" fill="#d4ebff" stroke="${C.blueUi}" stroke-width="4"/>
      <text x="0" y="1" text-anchor="middle" font-size="26" font-weight="900" fill="${C.blueUi}">ブルブル</text>
      ${[0, 60, 120, 180, 240, 300].map(a => {
        const r1 = 74, r2 = 108;
        const rad = a * Math.PI / 180;
        return `<line x1="${(Math.cos(rad)*r1).toFixed(1)}" y1="${(-8+Math.sin(rad)*r1).toFixed(1)}" x2="${(Math.cos(rad)*r2).toFixed(1)}" y2="${(-8+Math.sin(rad)*r2).toFixed(1)}" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>`;
      }).join('')}
      <text x="0" y="138" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">冷たい空気に 体温を奪われる</text>
    </g>
    <g transform="translate(-45 5)">${arrowH(95, C.redUi)}</g>
    <!-- 右：ぎゅうぎゅう＋筋肉発熱 -->
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#fff5ee" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="28" font-weight="900" fill="${C.redUi}">ぎゅうぎゅう＋押し合い！</text>
      <circle cx="0" cy="-8" r="${(106 * glow).toFixed(1)}" fill="#ffd5bc" opacity="0.55"/>
      ${[[-48, -10], [48, -10], [0, -48], [0, 30]].map(([px, py]) =>
        `<circle cx="${px}" cy="${py}" r="36" fill="#fffaf0" stroke="${C.redUi}" stroke-width="4"/>`
      ).join('')}
      <rect x="-86" y="-28" width="172" height="42" rx="21" fill="#fffaf0" opacity="0.92"/>
      <text x="0" y="2" text-anchor="middle" font-size="30" font-weight="900" fill="${C.redUi}">ポカポカ！</text>
      <text x="0" y="114" text-anchor="middle" font-size="23" font-weight="900" fill="${C.redUi}">① 筋肉が熱をつくる（熱産生）</text>
      <text x="0" y="148" text-anchor="middle" font-size="23" font-weight="900" fill="${C.ink}">② 密着して 体温を逃がさない！</text>
    </g>
  </g>`;
}

// コウテイペンギンのハドル図解
function penguinHuddleSvg(x, y, t, s = 1) {
  const angle = (t * 28) % 360;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="138" fill="#ffe6d4" stroke="${C.redUi}" stroke-width="4" stroke-dasharray="12 8"/>
    ${[0, 60, 120, 180, 240, 300].map(a => {
      const rad = (a + angle) * Math.PI / 180;
      const px = Math.cos(rad) * 78, py = Math.sin(rad) * 78;
      return `<g transform="translate(${px.toFixed(1)} ${py.toFixed(1)})">
        <circle cx="0" cy="0" r="28" fill="#2c3e55" stroke="#1e1d19" stroke-width="3"/>
        <ellipse cx="0" cy="6" rx="16" ry="18" fill="#fff"/>
        <polygon points="0,-6 6,2 -6,2" fill="#f59e0b"/>
      </g>`;
    }).join('')}
    <circle cx="0" cy="0" r="34" fill="#2c3e55" stroke="${C.redUi}" stroke-width="4"/>
    <ellipse cx="0" cy="7" rx="19" ry="20" fill="#fff"/>
    <text x="0" y="176" text-anchor="middle" font-size="26" font-weight="900" fill="${C.blueUi}">外側と内側を みんなで交代！</text>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('おしくらまんじゅうの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.accent }), t, 0.25, 960, 420);
    out += pop(seiroManjuSvg(0, 20, t, 1.18), t, 0.45, 700, 430);
    out += pop(
      card(470, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '寒い冬の 押し合い遊び', { size: 32, w: 900, fill: C.ink }) +
      text(0, -4, 'なぜ お菓子の', { size: 34, w: 900, fill: C.blueUi }) +
      text(0, 72, '「まんじゅう」！？', { size: 46, w: 900, fill: C.redUi }),
      t, 0.8, 1265, 420);
    out += kidShow('S', t, 1735, 965, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1300, 790, 1690, 800, 25);

    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '寒い南極で おしくらまんじゅう\nそっくりの作戦で 温まる動物は？', [
      ['1', 'ホッキョクグマ', '北極の 白いクマだよ'],
      ['2', 'コウテイ ペンギン', 'みんなで ぎゅうぎゅう大集合！'],
      ['3', 'トナカイ', '寒い北の 森にくらすよ'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：「押し合い競べ」＋せいろの饅頭！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(540, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('言葉のパーツ', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -48, '押し合い くらべ', { size: 42, w: 900, fill: C.ochre }) +
      text(0, 26, '↓ 短くなって', { size: 28, w: 900, fill: C.ink }) +
      text(0, 102, '「おしくら」！', { size: 52, w: 900, fill: C.redUi }),
      t, 0.3, 620, 420);
    out += g(text(0, 0, '＋', { size: 78, w: 900, fill: C.redUi }), { x: 960, y: 420, o: prog(t, 0.85, 0.3) });
    out += pop(
      card(540, 450, { fill: '#fffaf0', stroke: C.redUi }) +
      g(badge('せいろの饅頭みたい！', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      seiroManjuSvg(0, 32, t, 0.96) +
      text(0, 174, 'ぎゅうぎゅう＆ホカホカの姿！', { size: 25, w: 900, fill: C.redUi }),
      t, 1.0, 1300, 420);
    out += kidShow('K', t, 200, 965, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 25 });
    return out;
  }
});

// ---------- 5. ぽかぽか科学（warmth） ----------
SCENES.push({
  id: 'warmth',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：筋肉の発熱＆密着保温の科学', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(warmthScienceSvg(0, 0, t, 1.24), t, 0.3, 960, 425);
    out += kidShow('B', t, 1735, 965, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('B', 1300, 790, 1690, 800, 25);

    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：南極ペンギンのハドル作戦', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#eef7fc', stroke: C.blueUi }), t, 0.25, 960, 445);
    out += pop(penguinHuddleSvg(0, -10, t, 1.12), t, 0.45, 680, 445);
    out += pop(
      card(480, 310, { fill: '#fff', stroke: C.blueUi }) +
      text(0, -96, 'マイナス40℃の南極！', { size: 32, w: 900, fill: C.blueUi }) +
      text(0, -24, 'コウテイペンギンの', { size: 34, w: 900, fill: C.ink }) +
      text(0, 42, '「ハドル」作戦', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 108, 'チームワークで命を守る！', { size: 26, w: 700, fill: C.accent }),
      t, 0.85, 1265, 445);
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
      text(0, -28, '② コウテイ ペンギン', { size: 54, w: 900, fill: C.redUi }) +
      text(0, 46, 'マイナス40℃の南極で みんなで交代しながら温まるよ！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '家族で 背中合わせになって ギュッと 押してみよう！', { size: 36, w: 900, fill: C.ink }) +
      text(0, 68, '1人のときと 背中をくっつけたときの 温かさを くらべてね！', { size: 28, w: 700, fill: C.accent }),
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
    out += g(badge('おしくらまんじゅう', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
