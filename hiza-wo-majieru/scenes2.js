// ------------------------------------------------------------
// 膝を交える（畳の上でひざとひざが触れ合うほど近づいてじっくり本音で話し合う「膝を交える」×日本の座敷文化と親密な距離感）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
function arrowH(len, col) { return arrow(-len / 2, 0, len / 2, 0, { color: col, width: 10, head: 24, progress: 1 }); }
function quizScene(t, qText, items) {
  let o = paperBg();
  const title1 = qText.replace(/\n/g, ' ');
  o += g(badge('3たくクイズ：' + title1, { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp((t - 0.2) / 0.5)) });
  const cols = [C.redUi, C.ochre, C.blueUi];
  items.forEach(([num, head, sub], idx) => {
    const k = back(clamp((t - cue(idx + 1)) / 0.5));
    if (k <= 0.01) return;
    const col = cols[idx % 3];
    const hMax = Math.max(...head.split('\n').map(x => x.length));
    const sMax = Math.max(...sub.split('\n').map(x => x.length));
    const hSz = Math.min(28, Math.max(19, Math.floor(470 / Math.max(hMax, 1))));
    const sSz = Math.min(22, Math.max(16, Math.floor(470 / Math.max(sMax, 1))));
    o += g(
      `<rect x="-257" y="-230" width="530" height="480" rx="30" fill="#dfd5c3" opacity="0.55"/>` +
      card(530, 480, { fill: '#fff', stroke: col, sw: 5, rx: 30 }) +
      `<rect x="-265" y="-240" width="530" height="22" rx="11" fill="${col}" opacity="0.22"/>` +
      `<circle cx="0" cy="-138" r="54" fill="${col}"/>` +
      ctext(0, -134, num, { size: 54, w: 900, fill: '#fff' }) +
      ctext(0, 4, head, { size: hSz, w: 900, fill: C.ink }) +
      `<line x1="-195" y1="76" x2="195" y2="76" stroke="#ede5d4" stroke-width="3"/>` +
      ctext(0, 136, sub, { size: sSz, w: 700, fill: C.muted }),
      { x: 360 + idx * 600, y: 470, s: k }
    );
  });
  const thinkStart = cueE(3) + 0.15;
  if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
  return o;
}

function heroSvg(x, y, t, s = 1) {
  const bob = Math.sin(t * 2.4) * 4;
  return `<g transform="translate(${x} ${y + bob}) scale(${s})">
    <rect x="-86" y="-56" width="172" height="112" rx="14" fill="#fff7e6" stroke="${C.ochre}" stroke-width="5"/>
    <rect x="-98" y="-64" width="18" height="128" rx="8" fill="#8b5a2b" stroke="${C.ink}" stroke-width="3.5"/>
    <rect x="80" y="-64" width="18" height="128" rx="8" fill="#8b5a2b" stroke="${C.ink}" stroke-width="3.5"/>
    <line x1="-56" y1="-22" x2="56" y2="-22" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <line x1="-56" y1="6" x2="56" y2="6" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <line x1="-56" y1="34" x2="22" y2="34" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    </g>`;
}
function scienceSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-440" y="-175" width="880" height="350" rx="24" fill="#eef8f0" stroke="${C.greenUi}" stroke-width="4.5"/>
    <text x="0" y="-128" text-anchor="middle" font-size="26" font-weight="900" fill="${C.greenUi}">畳の暮らしから生まれた「膝（ひざ）」の 慣用句 3選！</text>
    <g transform="translate(-280 20)">
      <rect x="-125" y="-102" width="250" height="204" rx="18" fill="#fff" stroke="${C.greenUi}" stroke-width="3.5"/>
      <text x="0" y="-64" text-anchor="middle" font-size="20" font-weight="900" fill="${C.greenUi}">膝を交える</text>
      <text x="0" y="-6" text-anchor="middle" font-size="22" font-weight="900" fill="${C.greenUi}">🍵 じっくり本音</text>
      <text x="0" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">ひざが触れるほど近づく</text>
      <text x="0" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="${C.greenUi}">打ち解けて親身に語り合う</text>
    </g>
    <g transform="translate(0 20)">
      <rect x="-125" y="-102" width="250" height="204" rx="18" fill="#fff8ea" stroke="${C.ochre}" stroke-width="3.5"/>
      <text x="0" y="-64" text-anchor="middle" font-size="20" font-weight="900" fill="${C.ochre}">膝を打つ</text>
      <text x="0" y="-6" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ochre}">💡 ひらめいた！</text>
      <text x="0" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">ポンッとひざを叩く</text>
      <text x="0" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ochre}">なるほど！と感心する動作</text>
    </g>
    <g transform="translate(280 20)">
      <rect x="-125" y="-102" width="250" height="204" rx="18" fill="#f0f7ff" stroke="${C.blueUi}" stroke-width="3.5"/>
      <text x="0" y="-64" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">膝を屈する</text>
      <text x="0" y="-6" text-anchor="middle" font-size="22" font-weight="900" fill="${C.blueUi}">🏳️ 降参する</text>
      <text x="0" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">ひざを折って頭を下げる</text>
      <text x="0" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="${C.blueUi}">相手に負けて従うこと</text>
    </g>
  </g>`;
}


// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge("膝を交える", { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(card(1420, 460, { fill: "#eef8f0", stroke: C.greenUi }), t, 0.25, 960, 445);
    o += pop(heroSvg(0, 0, t, 1.15), t, 0.45, 560, 445);
    o += pop(
      card(760, 310, { fill: '#fff', stroke: C.redUi }) +
      text(0, -78, "大事な 話を するとき", { size: 32, w: 900, fill: C.blueUi }) +
      text(0, -2, "「膝（ひざ）を 交えて 話し合おう！」", { size: 36, w: 900, fill: C.redUi }) +
      text(0, 76, "ひざと ひざを くっつけるって どういう こと！？", { size: 28, w: 900, fill: C.accent }),
      t, 0.8, 1210, 445);
    o += kidShow("B", t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, "「膝（ひざ）を 交える」という 慣用句は、どんな 話し合いの ようすを あらわすかな？", [
      ["1", "あぐらを かく\n競争を する ようす", "柔軟体操を しながら 話す？"],
      ["2", "遠くから 大声で\n叫び合う ようす", "離れて けんかする ようす？"],
      ["3", "ひざが 触れ合うほど 近くで、\n打ち解けて じっくり 本音で 話し合う", "心の 距離も 近づけて\nじっくり 語り合う ようす！"]
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge("ヒミツ①：畳の 上で「ひざと ひざが 触れ合う 距離」！", { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#dfd5c3" opacity="0.55"/>` +
      card(620, 440, { fill: '#fffdf7', stroke: C.ochre, sw: 5 }) +
      g(badge("昔の 日本の 畳（たたみ）の 暮らし", { fill: C.ochre, size: 24, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#f0e4cc" stroke-width="2.5"/>` +
      text(0, -40, "テーブルや イスが なかった 時代、", { size: 31, w: 900, fill: C.redUi }) +
      text(0, 36, "向かい合って 畳に 座るとき、遠い 距離だと 堅苦しいけれど", { size: 18, w: 900, fill: C.ink }) +
      text(0, 110, "ひざが 触れ合うくらい 近づくと ぐっと 親密になるよ！", { size: 20, w: 700, fill: C.muted }),
      t, 0.3, 600, 445);
    o += g(arrowH(80, C.accent), { x: 960, y: 445, o: prog(t, 0.85, 0.35) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#cde3d9" opacity="0.60"/>` +
      card(620, 440, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge("「膝を 交える」＝ 心を 開いて じっくり 話す！", { fill: C.accent, size: 22, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#cce7da" stroke-width="2.5"/>` +
      text(0, -40, "「交える」は「たがいに 触れ合わせる・近づける」意味！", { size: 20, w: 900, fill: C.accent }) +
      text(0, 36, "「膝を 突き合わせる」も ほぼ 同じ 意味で、", { size: 25, w: 900, fill: C.ink }) +
      text(0, 110, "真剣に・親身に 話し合う ときに 使うよ！", { size: 24, w: 700, fill: C.blueUi }),
      t, 0.95, 1320, 445);
    o += kidShow("S", t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 5. 図解（science） ----------
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge("ヒミツ②：「ひざ」の 慣用句 3兄弟で 気持ちが ぜんぶ わかる！", { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(scienceSvg(0, 0, t, 1.24), t, 0.3, 960, 445);
    o += kidShow("K", t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge("はかせの まめちしき：膝を打つ・膝を交える・膝を折る！", { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      card(1360, 460, { fill: '#eef7fc', stroke: C.blueUi }) +
      text(0, -126, "① 膝を 交える ＝ 打ち解けて じっくり 本音で 語り合う！", { size: 30, w: 900, fill: C.blueUi }) +
      text(0, -36, "② 膝を 打つ ＝ 「あ、ひらめいた！」と ポンッと 叩く！", { size: 32, w: 900, fill: C.redUi }) +
      text(0, 48, "③ 膝を 屈する（くっする）＝ 相手に 降参して 従う！", { size: 29, w: 900, fill: C.ink }) +
      text(0, 126, "スマホや メッセージも 便利だけれど、ときには 顔を 合わせて じっくり 話す 時間も とっても 大事だね！", { size: 23, w: 900, fill: C.accent }),
      t, 0.3, 960, 445);
    o += pop(owl(t, { holdBook: true }), t, 0.4, 1735, 860, { s: 0.50 });
    return o;
  }
});

// ---------- 7. こたえ＋チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    o += g(badge('せいかいは 3ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      `<rect x="-672" y="-98" width="1360" height="215" rx="28" fill="#e8d6c3" opacity="0.55"/>` +
      card(1360, 215, { fill: '#fffdf7', stroke: C.redUi, sw: 5.5 }) +
      `<text x="-620" y="-44" font-size="44" fill="#f59e0b">★</text><text x="580" y="-44" font-size="44" fill="#f59e0b">★</text>` +
      text(0, -28, "③ ひざが 触れ合うほど 近くで、打ち解けて じっくり 本音で 話し合う ようす！", { size: 31, w: 900, fill: C.redUi }) +
      text(0, 46, "畳の 上で 距離を 近づけて 語り合った 暮らしから 生まれた、心温まる 日本の 慣用句だよ！", { size: 27, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    o += pop(
      `<rect x="-672" y="-110" width="1360" height="240" rx="28" fill="#cde3d9" opacity="0.55"/>` +
      card(1360, 240, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, "今日は スマホや テレビを 少し お休みして、家族と 顔を 合わせて ゆっくり お話ししてみよう！", { size: 25, w: 900, fill: C.ink }) +
      text(0, 68, "「膝を交える・膝を打つ・膝を屈する、ひざの 言葉が 3つも あるんだよ！」と 教えてあげてね！", { size: 25, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    o += kidShow('S', t, 200, 1025, { s: 0.55, start: 0.3, n: 0, bubble: false });
    o += kidShow('B', t, 1720, 1025, { s: 0.55, start: 0.5, n: 1, bubble: false });
    return o;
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
    out += g(badge("膝を交える", { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
