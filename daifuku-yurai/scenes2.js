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
// だいふく（深掘り図解版：うずら餅・腹太餅→大福1文字革命・焼き大福）
// ------------------------------------------------------------

// ぷっくり大福＋断面あんこイラスト
function daifukuSvg(x, y, t, s = 1) {
  const squish = 1 + 0.04 * Math.sin(t * 3.5);
  return `<g transform="translate(${x} ${y}) scale(${(s * squish).toFixed(2)} ${(s / squish).toFixed(2)})">
    <ellipse cx="0" cy="76" rx="115" ry="22" fill="#d9cbb8" opacity="0.5"/>
    <path d="M -110 56 Q -116 -64 0 -64 Q 116 -64 110 56 Q 0 82 -110 56 Z" fill="#fffaf0" stroke="#b59d82" stroke-width="5"/>
    <!-- ほんのりピンクのほっぺ＆笑顔 -->
    <circle cx="-34" cy="-6" r="6" fill="#4a3822"/><circle cx="34" cy="-6" r="6" fill="#4a3822"/>
    <ellipse cx="-54" cy="10" rx="12" ry="7" fill="#ffb8cc" opacity="0.7"/>
    <ellipse cx="54" cy="10" rx="12" ry="7" fill="#ffb8cc" opacity="0.7"/>
    <path d="M -14 14 Q 0 28 14 14" fill="none" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- 右下にあんこ断面チラ見え -->
    <circle cx="84" cy="48" r="36" fill="#fffaf0" stroke="#b59d82" stroke-width="4"/>
    <circle cx="84" cy="48" r="24" fill="#5e3226"/>
  </g>`;
}

// 大腹 → 大福 1文字ネーミング革命図解
function daifukuRenameSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-280 5)">
      <rect x="-150" y="-155" width="300" height="310" rx="22" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <text x="0" y="-108" text-anchor="middle" font-size="25" font-weight="900" fill="${C.ochre}">ステップ①</text>
      <text x="0" y="-18" text-anchor="middle" font-size="52" font-weight="900" fill="${C.ink}">腹太餅</text>
      <text x="0" y="38" text-anchor="middle" font-size="26" font-weight="900" fill="${C.muted}">（はらぶともち）</text>
      <text x="0" y="102" text-anchor="middle" font-size="23" font-weight="900" fill="${C.ochre}">おなかにズッシリ！</text>
    </g>
    <g transform="translate(-100 5)">${arrowH(68, C.ochre)}</g>
    <g transform="translate(30 5)">
      <rect x="-115" y="-155" width="230" height="310" rx="22" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="0" y="-108" text-anchor="middle" font-size="25" font-weight="900" fill="${C.blueUi}">ステップ②</text>
      <text x="0" y="-18" text-anchor="middle" font-size="56" font-weight="900" fill="${C.blueUi}">大腹</text>
      <text x="0" y="38" text-anchor="middle" font-size="26" font-weight="900" fill="${C.ink}">（だいふく）</text>
      <text x="0" y="102" text-anchor="middle" font-size="22" font-weight="900" fill="${C.blueUi}">音読みにチェンジ！</text>
    </g>
    <g transform="translate(175 5)">${arrowH(68, C.redUi)}</g>
    <g transform="translate(325 5)">
      <rect x="-135" y="-155" width="270" height="310" rx="22" fill="#fff5f2" stroke="${C.redUi}" stroke-width="5"/>
      <text x="0" y="-108" text-anchor="middle" font-size="25" font-weight="900" fill="${C.redUi}">大ヒット誕生！</text>
      <text x="0" y="-10" text-anchor="middle" font-size="66" font-weight="900" fill="${C.redUi}">大福</text>
      <text x="0" y="48" text-anchor="middle" font-size="24" font-weight="900" fill="${C.accent}">「腹」→「福」の1文字！</text>
      <text x="0" y="102" text-anchor="middle" font-size="23" font-weight="900" fill="${C.redUi}">大きな福が舞いこむ！</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('だいふくの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.redUi }), t, 0.25, 960, 425);
    out += pop(daifukuSvg(0, 10, t, 1.32), t, 0.45, 700, 425);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, 'おめでたい「大福」', { size: 34, w: 900, fill: C.redUi }) +
      text(0, -4, '生まれたときは', { size: 34, w: 900, fill: C.ink }) +
      text(0, 72, '「腹太餅」だった！？', { size: 42, w: 900, fill: C.ochre }),
      t, 0.8, 1260, 425);
    out += kidShow('S', t, 1735, 990, { s: 0.52, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1315, 770, 1715, 795, 28);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '江戸時代に誕生した「大福」の\n最初の名前は どれ？', [
      ['1', 'うずら餅・はらぶと餅', '形と腹持ちから ついた名前！'],
      ['2', 'まんげつ餅', 'お月さまみたいに 丸いから？'],
      ['3', 'ゆきだるま餅', 'まっしろで フワフワだから？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：最初の名前は「うずら餅」「腹太餅」！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('見た目の名前', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, 'うずら餅', { size: 54, w: 900, fill: C.ochre }) +
      text(0, 46, 'コロンとした姿が 鳥のうずら似！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 620, 425);
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.blueUi }) +
      g(badge('食べごたえの名前', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, '腹太餅（はらぶともち）', { size: 42, w: 900, fill: C.blueUi }) +
      text(0, 46, 'おなかが太るほど 腹持ちバッチリ！', { size: 28, w: 900, fill: C.ink }),
      t, 0.9, 1300, 425);
    out += kidShow('K', t, 200, 990, { s: 0.52, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('K', 655, 770, 225, 840, 28);
    return out;
  }
});

// ---------- 5. ネーミング革命（name） ----------
SCENES.push({
  id: 'name',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：たった1文字「腹 → 福」の大ヒット革命！', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(daifukuRenameSvg(0, 0, t, 1.18), t, 0.3, 960, 425);
    out += kidShow('B', t, 1735, 990, { s: 0.52, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('B', 1300, 770, 1715, 815, 28);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：江戸のアツアツ焼き大福！', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(580, 450, { fill: '#fff5f2', stroke: C.redUi }) +
      g(badge('江戸の冬の夜', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, '焼き大福の屋台！', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 44, '炭火でこんがり アツアツが大人気', { size: 28, w: 900, fill: C.ink }) +
      text(0, 108, '今の焼きいも屋台みたいだね！', { size: 26, w: 700, fill: C.ochre }),
      t, 0.3, 620, 445);
    out += pop(
      card(580, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('令和まで続く進化！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, 'いちご大福・フルーツ大福', { size: 38, w: 900, fill: C.accent }) +
      text(0, 44, '昭和の終わりに誕生して大ヒット', { size: 28, w: 900, fill: C.ink }) +
      text(0, 108, 'いまや世界中で愛される和スイーツ！', { size: 26, w: 700, fill: C.redUi }),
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
      text(0, -28, '① うずら餅・はらぶと餅（腹太餅）！', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 46, '「腹」を「福」の1文字に変えたアイデアで江戸じゅうの大スターに！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, 'いつものおやつに 大福みたいな縁起のいい名前をつけよう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, '「ニコニコもち」「ラッキーパン」――名前でもっとおいしくなるよ！', { size: 27, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    out += kidShow('S', t, 195, 965, { s: 0.48, start: 0.5, bubble: false });
    out += kidShow('B', t, 1725, 965, { s: 0.48, start: 0.7, bubble: false });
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
    out += g(badge('だいふく', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
