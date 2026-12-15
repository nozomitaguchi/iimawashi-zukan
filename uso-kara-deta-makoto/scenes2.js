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
// うそからでたまこと（深掘り図解版：逆転カード・自己成就予言・英語表現）
// ------------------------------------------------------------

// 嘘→実（星が飛び出すびっくりカード）イラスト
function usoToMakotoSvg(x, y, t, s = 1) {
  const pulse = 1 + 0.06 * Math.sin(t * 4);
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-110 0)">
      <rect x="-78" y="-72" width="156" height="144" rx="22" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="5"/>
      <text x="0" y="-12" text-anchor="middle" font-size="38" font-weight="900" fill="${C.blueUi}">うそ？</text>
      <text x="0" y="38" text-anchor="middle" font-size="18" font-weight="900" fill="${C.muted}">冗談・大きな夢</text>
    </g>
    <g transform="translate(0 0)">${arrowH(64, C.redUi)}</g>
    <g transform="translate(115 0) scale(${pulse.toFixed(2)})">
      <rect x="-82" y="-76" width="164" height="152" rx="22" fill="#fff5f2" stroke="${C.redUi}" stroke-width="5.5"/>
      <text x="0" y="-10" text-anchor="middle" font-size="42" font-weight="900" fill="${C.redUi}">まこと!</text>
      <text x="0" y="42" text-anchor="middle" font-size="22" font-weight="900" fill="${C.accent}">本当に実現！</text>
    </g>
  </g>`;
}

// 自己成就予言の3ステップループ図解
function selfFulfillSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-285 5)">
      <rect x="-150" y="-155" width="300" height="310" rx="22" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <text x="0" y="-108" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ochre}">① 声に出す！</text>
      <text x="0" y="-14" text-anchor="middle" font-size="36" font-weight="900" fill="${C.redUi}">「できるぞ！」</text>
      <text x="0" y="64" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">大きな夢や目標を</text>
      <text x="0" y="102" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ochre}">口に出してみる</text>
    </g>
    <g transform="translate(-105 5)">${arrowH(68, C.blueUi)}</g>
    <g transform="translate(30 5)">
      <rect x="-118" y="-155" width="236" height="310" rx="22" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="0" y="-108" text-anchor="middle" font-size="24" font-weight="900" fill="${C.blueUi}">② 脳が本気に！</text>
      <text x="0" y="-10" text-anchor="middle" font-size="32" font-weight="900" fill="${C.blueUi}">方法を探す！</text>
      <text x="0" y="64" text-anchor="middle" font-size="23" font-weight="900" fill="${C.ink}">練習や工夫が</text>
      <text x="0" y="102" text-anchor="middle" font-size="23" font-weight="900" fill="${C.blueUi}">自然と増える！</text>
    </g>
    <g transform="translate(178 5)">${arrowH(68, C.accent)}</g>
    <g transform="translate(325 5)">
      <rect x="-135" y="-155" width="270" height="310" rx="22" fill="#eef8f3" stroke="${C.accent}" stroke-width="5"/>
      <text x="0" y="-108" text-anchor="middle" font-size="24" font-weight="900" fill="${C.accent}">③ 本当に実現！</text>
      <text x="0" y="-10" text-anchor="middle" font-size="38" font-weight="900" fill="${C.accent}">まことに！</text>
      <text x="0" y="64" text-anchor="middle" font-size="23" font-weight="900" fill="${C.ink}">心理学で呼ばれる</text>
      <text x="0" y="102" text-anchor="middle" font-size="23" font-weight="900" fill="${C.redUi}">「自己成就予言」</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('うそからでたまこと', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.redUi }), t, 0.25, 960, 420);
    out += pop(usoToMakotoSvg(0, 0, t, 1.15), t, 0.45, 700, 420);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '「うそでしょ！」と', { size: 34, w: 900, fill: C.blueUi }) +
      text(0, -4, '笑われた夢が', { size: 36, w: 900, fill: C.ink }) +
      text(0, 72, '本当に実現する科学！', { size: 38, w: 900, fill: C.redUi }),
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
    return quizScene(t, '昔「うそでしょ！」と笑われたのに\n本当に実現した 大発明は？', [
      ['1', '空を飛ぶ「飛行機」', '鳥みたいに飛べるなんて無理！？'],
      ['2', '恐竜時代のタイムマシン', 'まだ発明されてないね'],
      ['3', '体が消える透明マント', '魔法みたいな道具だね'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：冗談が偶然本当になる「嘘から出た実」', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('ことわざの意味', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, 'まこと ＝ 真実・本当', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 34, '冗談や作り話のつもりだったのに', { size: 28, w: 900, fill: C.ink }) +
      text(0, 106, 'まさか本当に起きちゃう驚き！', { size: 28, w: 900, fill: C.ochre }),
      t, 0.3, 620, 420);
    out += pop(
      card(560, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('江戸の落語でも大人気！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      usoToMakotoSvg(0, 10, t, 0.92) +
      text(0, 148, 'ウソと本当がひっくり返る面白さ！', { size: 27, w: 900, fill: C.accent }),
      t, 0.9, 1300, 420);
    out += kidShow('B', t, 175, 965, { s: 0.44, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('B', 620, 795, 240, 805, 25);
    return out;
  }
});

// ---------- 5. 心理学の科学（mind） ----------
SCENES.push({
  id: 'mind',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：言葉が行動を変える心理学「自己成就予言」', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 120, o: prog(t, 0.1, 0.3) });
    out += pop(selfFulfillSvg(0, 0, t, 1.18), t, 0.3, 960, 420);
    out += kidShow('S', t, 1750, 965, { s: 0.44, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1300, 795, 1690, 805, 25);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：英語のことわざ＆ワクワクの夢', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(580, 450, { fill: '#eef6ff', stroke: C.blueUi }) +
      g(badge('英語にも同じことわざ！', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, '冗談のなかに真実あり', { size: 38, w: 900, fill: C.blueUi }) +
      text(0, 42, '世界中で使われる表現だよ', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 620, 445);
    out += pop(
      card(580, 450, { fill: '#fff5f2', stroke: C.redUi }) +
      g(badge('大切なルール！', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -40, '傷つけるウソは NG！', { size: 38, w: 900, fill: C.redUi }) +
      text(0, 40, 'ワクワクする夢は OK！', { size: 38, w: 900, fill: C.accent }) +
      text(0, 112, '想像力が未来をつくるよ！', { size: 28, w: 700, fill: C.ink }),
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
    out += g(badge('せいかいは 1ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '① 人間が大空を飛ぶ「飛行機」！', { size: 48, w: 900, fill: C.redUi }) +
      text(0, 46, '「できるわけない！」と笑われた夢を 工夫と行動で本当にした！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, 'ワクワクする夢を1つ声に出して、小さな第一歩を始めよう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, '口に出して動くことで 夢が「まこと」へ ぐっと近づくよ！', { size: 27, w: 700, fill: C.accent }),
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
    out += g(badge('うそからでたまこと', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
