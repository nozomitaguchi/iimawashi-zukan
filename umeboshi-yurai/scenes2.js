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
// うめぼし（深掘り図解版：戦国武将の薬・条件反射脳科学・100年保存＆赤じそ）
// ------------------------------------------------------------

// まっかなしわしわ梅干しイラスト
function umeboshiSvg(x, y, t, s = 1) {
  const pulse = 1 + 0.03 * Math.sin(t * 4);
  return `<g transform="translate(${x} ${y}) scale(${(s * pulse).toFixed(2)})">
    <circle cx="0" cy="0" r="92" fill="${C.redUi}" stroke="#8f2014" stroke-width="6"/>
    <!-- しわしわハイライト -->
    <path d="M -52 -24 Q -24 -48 10 -32 M -38 26 Q 4 46 46 18 M 18 -46 Q 48 -18 36 22" fill="none" stroke="#ff9485" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
    <circle cx="-28" cy="-10" r="6" fill="#4a140e"/><circle cx="28" cy="-10" r="6" fill="#4a140e"/>
    <path d="M -14 14 Q -7 2 0 14 Q 7 2 14 14" fill="none" stroke="#4a140e" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

// 脳の条件反射メカニズム図解
function reflexBrainSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-285 5)">
      <rect x="-150" y="-155" width="300" height="310" rx="22" fill="#fff5f2" stroke="${C.redUi}" stroke-width="4.5"/>
      <text x="0" y="-110" text-anchor="middle" font-size="25" font-weight="900" fill="${C.redUi}">① 見る・思い出す</text>
      ${umeboshiSvg(0, -4, t, 0.72)}
      <text x="0" y="106" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ink}">「梅干し」を想像！</text>
    </g>
    <g transform="translate(-105 5)">${arrowH(68, C.ochre)}</g>
    <g transform="translate(30 5)">
      <rect x="-118" y="-155" width="236" height="310" rx="22" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <text x="0" y="-110" text-anchor="middle" font-size="24" font-weight="900" fill="${C.ochre}">② 脳が記憶を再生</text>
      <circle cx="0" cy="-10" r="68" fill="#fde3a7" stroke="${C.ochre}" stroke-width="4"/>
      <text x="0" y="-1" text-anchor="middle" font-size="24" font-weight="900" fill="${C.redUi}">すっぱい!</text>
      <text x="0" y="96" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ink}">強い酸から</text>
      <text x="0" y="128" text-anchor="middle" font-size="22" font-weight="900" fill="${C.redUi}">口を守れ！指令</text>
    </g>
    <g transform="translate(178 5)">${arrowH(68, C.blueUi)}</g>
    <g transform="translate(325 5)">
      <rect x="-135" y="-155" width="270" height="310" rx="22" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4.5"/>
      <text x="0" y="-110" text-anchor="middle" font-size="24" font-weight="900" fill="${C.blueUi}">③ 条件反射ON！</text>
      <circle cx="-30" cy="-18" r="18" fill="#7bc4f2"/>
      <circle cx="24" cy="-2" r="22" fill="${C.blueUi}"/>
      <circle cx="-8" cy="34" r="16" fill="#7bc4f2"/>
      <text x="0" y="102" text-anchor="middle" font-size="24" font-weight="900" fill="${C.blueUi}">自動でツバが出る！</text>
      <text x="0" y="134" text-anchor="middle" font-size="21" font-weight="900" fill="${C.ink}">酸を薄める防御ワザ</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('うめぼしの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fff5f2', stroke: C.redUi }), t, 0.25, 960, 420);
    out += pop(umeboshiSvg(0, 0, t, 1.42), t, 0.45, 700, 420);
    out += pop(
      card(490, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '見るだけでツバが出る', { size: 34, w: 900, fill: C.blueUi }) +
      text(0, -4, '＆ 100年腐らない', { size: 36, w: 900, fill: C.ink }) +
      text(0, 72, '最強パワーの秘密！', { size: 42, w: 900, fill: C.redUi }),
      t, 0.8, 1260, 420);
    out += kidShow('S', t, 1735, 965, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1300, 790, 1690, 800, 25);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '戦国時代の武将たちは なぜ戦場へ\n梅干しを 持っていった？', [
      ['1', '赤い色で顔メイク', 'かっこよく 戦うため？'],
      ['2', '種をおはじきにする', 'ひまつぶしの 遊び？'],
      ['3', '疲れ＆食あたりを防ぐ薬', '戦場の命を守るスーパー食品！'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：クエン酸＆塩の抗菌パワーが命を守った！', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('奈良〜戦国時代', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, 'もとは中国の「薬」！', { size: 42, w: 900, fill: C.ochre }) +
      text(0, 34, 'クエン酸＋たっぷりの塩で', { size: 30, w: 900, fill: C.ink }) +
      text(0, 106, '戦国武将の疲れ＆食中毒を防ぐ！', { size: 27, w: 900, fill: C.redUi }),
      t, 0.3, 620, 420);
    out += pop(
      card(560, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('日の丸弁当の知恵', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      `<rect x="-110" y="-65" width="220" height="128" rx="16" fill="#fff" stroke="${C.line}" stroke-width="4"/>` +
      `<circle cx="0" cy="-1" r="34" fill="${C.redUi}"/>` +
      text(0, 114, 'ごはんが傷むのを防ぐ 抗菌の知恵！', { size: 27, w: 900, fill: C.accent }),
      t, 0.9, 1300, 420);
    out += kidShow('K', t, 200, 965, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 25 });
    return out;
  }
});

// ---------- 5. 条件反射の脳科学（science） ----------
SCENES.push({
  id: 'science',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：想像だけでツバが出る脳の「条件反射」！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(reflexBrainSvg(0, 0, t, 1.18), t, 0.3, 960, 425);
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
    out += g(badge('はかせの まめちしき：100年保存＆赤い色の正体！', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(580, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('驚異の保存食', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, '100年以上 腐らない！？', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 44, '高い塩分＋クエン酸のおかげで', { size: 28, w: 900, fill: C.ink }) +
      text(0, 108, '江戸時代の梅干しが残る例も！', { size: 26, w: 700, fill: C.accent }),
      t, 0.3, 620, 445);
    out += pop(
      card(580, 450, { fill: '#fff5f2', stroke: C.redUi }) +
      g(badge('赤い色のヒミツ', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -34, '正体は「赤じそ」の葉！', { size: 42, w: 900, fill: C.redUi }) +
      text(0, 44, '梅じたいは 黄色〜うす茶色', { size: 29, w: 900, fill: C.ink }) +
      text(0, 108, '赤じその酸反応で真っ赤になるよ！', { size: 26, w: 700, fill: C.blueUi }),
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
      text(0, -28, '③ 疲れをとり、傷や食あたりを防ぐ薬だった！', { size: 44, w: 900, fill: C.redUi }) +
      text(0, 46, 'クエン酸と塩の抗菌力で 1000年愛される最強の保存食！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '梅干しやレモンを頭で想像して、ツバが出るか試してみよう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, '脳が自動で口を守ってくれる「条件反射」を体感できるよ！', { size: 27, w: 700, fill: C.accent }),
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
    out += g(badge('うめぼし', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
