// ------------------------------------------------------------
// タブー（「やってはいけないこと＝タブー」の語源は南太平洋ポリネシア（トンガ語）の「tapu（神聖で触れてはいけない）」！）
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
    <circle cx="0" cy="0" r="64" fill="#38bdf8" stroke="#0369a1" stroke-width="5"/>
    <path d="M -36 -38 Q -10 -46 8 -20 Q -6 2 -32 -6 Z" fill="#4ade80" stroke="#166534" stroke-width="3"/>
    <path d="M 16 4 Q 44 -4 46 28 Q 22 44 10 24 Z" fill="#4ade80" stroke="#166534" stroke-width="3"/>
    <path d="M -52 24 Q -24 18 -14 44 Q -36 52 -52 24 Z" fill="#4ade80" stroke="#166534" stroke-width="3"/>
    </g>`;
}
function scienceSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-440" y="-175" width="880" height="350" rx="24" fill="#fff0f0" stroke="${C.redUi}" stroke-width="4.5"/>
    <text x="0" y="-128" text-anchor="middle" font-size="26" font-weight="900" fill="${C.redUi}">南の島トンガから世界へ！「タブー」の 語源！</text>
    <g transform="translate(-210 18)">
      <rect x="-185" y="-114" width="370" height="228" rx="18" fill="#fff" stroke="${C.redUi}" stroke-width="3.5"/>
      <text x="0" y="-74" text-anchor="middle" font-size="22" font-weight="900" fill="${C.redUi}">トンガ語 tapu</text>
      <text x="0" y="-10" text-anchor="middle" font-size="25" font-weight="900" fill="${C.redUi}">🏝️ 神聖・触れてはダメ</text>
      <text x="0" y="42" text-anchor="middle" font-size="19" font-weight="800" fill="${C.ink}">1777年クック船長が航海記に記録</text>
      <text x="0" y="76" text-anchor="middle" font-size="19" font-weight="900" fill="${C.redUi}">英語taboo→世界共通語に！</text>
    </g>
    <g transform="translate(210 18)">
      <rect x="-185" y="-114" width="370" height="228" rx="18" fill="#eef4fc" stroke="${C.blueUi}" stroke-width="3.5"/>
      <text x="0" y="-74" text-anchor="middle" font-size="22" font-weight="900" fill="${C.blueUi}">同じポリネシア語仲間</text>
      <text x="0" y="-10" text-anchor="middle" font-size="25" font-weight="900" fill="${C.blueUi}">🧭 タトゥー(tatau)</text>
      <text x="0" y="42" text-anchor="middle" font-size="19" font-weight="800" fill="${C.ink}">タヒチ語から同じく世界へ！</text>
      <text x="0" y="76" text-anchor="middle" font-size="19" font-weight="900" fill="${C.blueUi}">日本語訳：禁忌(きんき)・禁句</text>
    </g>
  </g>`;
}


// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge("タブー", { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(card(1420, 460, { fill: "#fff0f0", stroke: C.redUi }), t, 0.25, 960, 445);
    o += pop(heroSvg(0, 0, t, 1.15), t, 0.45, 560, 445);
    o += pop(
      card(760, 310, { fill: '#fff', stroke: C.redUi }) +
      text(0, -78, "「それを 言うのは タブーだよ！」", { size: 32, w: 900, fill: C.blueUi }) +
      text(0, -2, "「やってはいけない 禁止の こと」を 呼ぶ「タブー」", { size: 27, w: 900, fill: C.redUi }) +
      text(0, 76, "じつは 英語じゃなく 南太平洋の 島の 言葉だった！？", { size: 26, w: 900, fill: C.accent }),
      t, 0.8, 1210, 445);
    o += kidShow("B", t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, "「タブー（taboo）」は、どこの 地域の 言葉「tapu」が 語源かな？", [
      ["1", "ヨーロッパの フランス", "フランス語の ルール？"],
      ["2", "南太平洋の 島々・\nポリネシア（トンガ語など）", "18世紀に 探検家キャプテン・クックが\nヨーロッパに 紹介して 世界中に 広まったんだよ！"],
      ["3", "北極の 氷の 国", "寒い 地域の 言葉？"]
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge("ヒミツ①：ポリネシア（トンガ語）の「tapu（タプ）」＝ 神聖で 触れてはいけない！", { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#dfd5c3" opacity="0.55"/>` +
      card(620, 440, { fill: '#fffdf7', stroke: C.ochre, sw: 5 }) +
      g(badge("1777年、イギリスの 探検家キャプテン・クックが", { fill: C.ochre, size: 22, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#f0e4cc" stroke-width="2.5"/>` +
      text(0, -40, "南太平洋の トンガ王国を 訪れた ときの こと！", { size: 23, w: 900, fill: C.redUi }) +
      text(0, 36, "現地の 人が「神聖だから 触れては ダメ・禁止」を", { size: 22, w: 900, fill: C.ink }) +
      text(0, 110, "「tapu（タプ）」と 呼んでいるのを 航海日誌に 書いたよ！", { size: 19, w: 700, fill: C.muted }),
      t, 0.3, 600, 445);
    o += g(arrowH(80, C.accent), { x: 960, y: 445, o: prog(t, 0.85, 0.35) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#cde3d9" opacity="0.60"/>` +
      card(620, 440, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge("ヨーロッパへ 伝わり「taboo（タブー）」に！", { fill: C.accent, size: 24, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#cce7da" stroke-width="2.5"/>` +
      text(0, -40, "もともと「神聖で 特別な ものだから 守る」と いう", { size: 22, w: 900, fill: C.accent }) +
      text(0, 36, "意味から、だんだん「社会の ルールや マナーで", { size: 24, w: 900, fill: C.ink }) +
      text(0, 110, "やってはいけない 禁句・禁止事項」の 意味に 広がったよ！", { size: 19, w: 700, fill: C.blueUi }),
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
    o += g(badge("ヒミツ②：じつは「タトゥー（tattoo）」も 同じ キャプテン・クックが 広めた ポリネシア語！", { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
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
    o += g(badge("はかせの まめちしき：南太平洋から 世界へ 広まった 言葉 2選！", { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      card(1360, 460, { fill: '#eef7fc', stroke: C.blueUi }) +
      text(0, -126, "「タブー（taboo）」＝ トンガ語「tapu（神聖・禁止）」が 語源！", { size: 30, w: 900, fill: C.blueUi }) +
      text(0, -36, "「タトゥー（tattoo）」＝ タヒチ語・サモア語「tatau（打つ・刻む）」が 語源！ どちらも クックの 航海記から 世界へ 広まったんだ。", { size: 19, w: 900, fill: C.redUi }) +
      text(0, 48, "日本語では「禁句（きんく）」「禁忌（きんき）」と 訳されるよ。", { size: 29, w: 900, fill: C.ink }) +
      text(0, 126, "地球の 反対側の 南の 島の 言葉が、いまや 世界中で 使われているなんて すごいね！", { size: 28, w: 900, fill: C.accent }),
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
    o += g(badge('せいかいは 2ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      `<rect x="-672" y="-98" width="1360" height="215" rx="28" fill="#e8d6c3" opacity="0.55"/>` +
      card(1360, 215, { fill: '#fffdf7', stroke: C.redUi, sw: 5.5 }) +
      `<text x="-620" y="-44" font-size="44" fill="#f59e0b">★</text><text x="580" y="-44" font-size="44" fill="#f59e0b">★</text>` +
      text(0, -28, "② 南太平洋の 島々・ポリネシア（トンガ語など）！", { size: 40, w: 900, fill: C.redUi }) +
      text(0, 46, "トンガ語の「tapu（神聖で触れてはいけない）」を キャプテン・クックが 紹介して 世界中に 広まったんだよ！", { size: 22, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    o += pop(
      `<rect x="-672" y="-110" width="1360" height="240" rx="28" fill="#cde3d9" opacity="0.55"/>` +
      card(1360, 240, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, "ニュースや 本で「タブー」を 見かけたら、「南の島トンガの 言葉なんだよ！」と 話してみよう！", { size: 26, w: 900, fill: C.ink }) +
      text(0, 68, "「探検家キャプテン・クックが 広めたんだって！」と 家族に 教えてあげてね！", { size: 25, w: 700, fill: C.accent }),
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
    out += g(badge("タブー", { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
