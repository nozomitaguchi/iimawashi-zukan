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
// なきっつらにはち（深掘り図解版：ハチの生態科学・安全3ルール・深呼吸）
// ------------------------------------------------------------

// ぷっくりハチイラスト
function beeSvg(x, y, t, s = 1) {
  const bob = Math.sin(t * 7) * 8;
  const wing = Math.sin(t * 24) * 14;
  return `<g transform="translate(${x} ${(y + bob).toFixed(1)}) scale(${s})">
    <!-- 羽 -->
    <ellipse cx="-16" cy="-42" rx="34" ry="18" fill="#e8f6ff" stroke="${C.blueUi}" stroke-width="3.5" transform="rotate(${(-24 + wing).toFixed(1)} -16 -42)"/>
    <ellipse cx="18" cy="-42" rx="30" ry="16" fill="#e8f6ff" stroke="${C.blueUi}" stroke-width="3.5" transform="rotate(${(24 - wing).toFixed(1)} 18 -42)"/>
    <!-- しましま体 -->
    <ellipse cx="0" cy="0" rx="68" ry="44" fill="#ffd447" stroke="#2c2416" stroke-width="5"/>
    <path d="M -22 -40 L -22 40 M 8 -43 L 8 43 M 36 -34 L 36 34" stroke="#2c2416" stroke-width="14"/>
    <polygon points="66,0 88,-6 66,10" fill="#2c2416"/>
    <!-- 顔 -->
    <circle cx="-44" cy="-8" r="6" fill="#2c2416"/>
    <path d="M -52 -24 L -68 -44 M -40 -26 L -48 -46" stroke="#2c2416" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

// ハチ対策 NG vs OK 科学図解
function beeSafetySvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#fff5f2" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.redUi}">NG：手で払う・走る！</text>
      ${beeSvg(0, -18, t, 0.85)}
      <text x="0" y="88" text-anchor="middle" font-size="25" font-weight="900" fill="${C.redUi}">「黒色＋素早い動き」＝</text>
      <text x="0" y="128" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ink}">天敵クマと誤解して攻撃！</text>
    </g>
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#eef8f3" stroke="${C.accent}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.accent}">OK：安全の3ルール！</text>
      ${[
        [-58, '① 手を振らず じっとする', C.accent],
        [16,  '② 姿勢を低く かがむ', C.blueUi],
        [90,  '③ 静かに ゆっくり離れる', C.ochre],
      ].map(([cy, txt, col]) => `
        <rect x="-168" y="${cy - 26}" width="336" height="54" rx="14" fill="#fff" stroke="${col}" stroke-width="3"/>
        <text x="0" y="${cy + 8}" text-anchor="middle" font-size="24" font-weight="900" fill="${col}">${txt}</text>`).join('')}
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('なきっつらにはち', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.ochre }), t, 0.25, 960, 445);
    out += pop(beeSvg(0, 0, t, 1.38), t, 0.45, 700, 445);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, 'ハチが来たとき', { size: 34, w: 900, fill: C.ink }) +
      text(0, -4, '手で払うのは NG！', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 72, '生態学の安全ルール！', { size: 36, w: 900, fill: C.accent }),
      t, 0.8, 1260, 445);
    out += kidShow('S', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, 'ハチが近くに飛んできたとき\n刺されない 正しい行動は？', [
      ['1', '手でブンブン追い払う', 'あっちへ行って！と振る？'],
      ['2', '大声でダッシュして走る', '全速力で にげる？'],
      ['3', '低く静かにゆっくり離れる', '刺激しないのが一番安全！'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：つらいことが重なる「泣きっ面に蜂」', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('江戸からのことわざ', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, '泣き顔 ＋ ハチがチクリ！', { size: 38, w: 900, fill: C.redUi }) +
      text(0, 34, 'イヤなことが続けて起きる', { size: 30, w: 900, fill: C.ink }) +
      text(0, 106, '「踏んだり蹴ったり」のたとえ！', { size: 28, w: 900, fill: C.ochre }),
      t, 0.3, 620, 445);
    out += pop(
      card(560, 450, { fill: '#eef6ff', stroke: C.blueUi }) +
      g(badge('英語にも同じ表現！', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, '「降れば土砂降り」', { size: 42, w: 900, fill: C.blueUi }) +
      text(0, 44, 'It never rains but it pours', { size: 28, w: 900, fill: C.ink }) +
      text(0, 108, '世界じゅうで共感されることわざ！', { size: 26, w: 700, fill: C.accent }),
      t, 0.9, 1300, 445);
    out += kidShow('B', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return out;
  }
});

// ---------- 5. ハチの生態科学（defense） ----------
SCENES.push({
  id: 'defense',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：ハチが「黒＆素早い動き」を狙う生態科学！', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(beeSafetySvg(0, 0, t, 1.24), t, 0.3, 960, 445);
    out += kidShow('S', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：ピンチの連鎖を止めるコツ！', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 470, { fill: '#eef8f3', stroke: C.accent }) +
      text(0, -132, 'なぜ「イヤなこと」は 続けて起きやすいの？', { size: 38, w: 900, fill: C.accent }) +
      text(0, -34, '焦ったり慌てたりすると、次のミスを呼びやすいから！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 48, 'いったん止まって「ゆっくり深呼吸」で連鎖をストップ！', { size: 36, w: 900, fill: C.redUi }) +
      text(0, 128, 'ピンチのときほど落ち着く冷静さが 一番の守りになるよ！', { size: 28, w: 900, fill: C.blueUi }),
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
      text(0, -28, '③ 低い姿勢で 静かにゆっくり離れる！', { size: 48, w: 900, fill: C.redUi }) +
      text(0, 46, '素早い動きでハチを刺激しないのが 一番安全な科学ルール！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '「手は振らない・走らない・静かに離れる」の合言葉を覚えよう！', { size: 33, w: 900, fill: C.ink }) +
      text(0, 68, '正しい知識があれば ハチにもピンチにも落ち着いて対応できるよ！', { size: 27, w: 700, fill: C.accent }),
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
    out += g(badge('なきっつらにはち', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
