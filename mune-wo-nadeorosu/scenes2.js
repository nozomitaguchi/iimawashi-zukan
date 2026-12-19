// ------------------------------------------------------------
// 胸をなでおろす（ホッと安心したとき思わず胸をさするしぐさが語源×緊張で速くなった心拍を落ち着かせる自律神経の働き）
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
    <path d="M 0 64 C -68 20 -78 -36 -38 -56 C -14 -68 0 -46 0 -32 C 0 -46 14 -68 38 -56 C 78 -36 68 20 0 64 Z" fill="#ef4444" stroke="#991b1b" stroke-width="5"/>
    <path d="M -42 -4 L -18 -4 L -8 -26 L 6 18 L 16 -4 L 42 -4" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
}
function scienceSvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-440" y="-175" width="880" height="350" rx="24" fill="#eef8f0" stroke="${C.greenUi}" stroke-width="4.5"/>
    <text x="0" y="-128" text-anchor="middle" font-size="26" font-weight="900" fill="${C.greenUi}">心と体がリンク！「胸」の 慣用句と リラックス！</text>
    <g transform="translate(-280 20)">
      <rect x="-125" y="-102" width="250" height="204" rx="18" fill="#fff" stroke="${C.greenUi}" stroke-width="3.5"/>
      <text x="0" y="-64" text-anchor="middle" font-size="20" font-weight="900" fill="${C.greenUi}">胸をなでおろす</text>
      <text x="0" y="-6" text-anchor="middle" font-size="22" font-weight="900" fill="${C.greenUi}">😌 ホッと安心</text>
      <text x="0" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">緊張が解けて胸をさする</text>
      <text x="0" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="${C.greenUi}">副交感神経がONに！</text>
    </g>
    <g transform="translate(0 20)">
      <rect x="-125" y="-102" width="250" height="204" rx="18" fill="#fff8ea" stroke="${C.ochre}" stroke-width="3.5"/>
      <text x="0" y="-64" text-anchor="middle" font-size="20" font-weight="900" fill="${C.ochre}">胸が躍る</text>
      <text x="0" y="-6" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ochre}">✨ ワクワク！</text>
      <text x="0" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">楽しみで心が弾む</text>
      <text x="0" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ochre}">遠足や誕生日など</text>
    </g>
    <g transform="translate(280 20)">
      <rect x="-125" y="-102" width="250" height="204" rx="18" fill="#f0f7ff" stroke="${C.blueUi}" stroke-width="3.5"/>
      <text x="0" y="-64" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">胸を張る</text>
      <text x="0" y="-6" text-anchor="middle" font-size="22" font-weight="900" fill="${C.blueUi}">💪 自信満々！</text>
      <text x="0" y="46" text-anchor="middle" font-size="18" font-weight="800" fill="${C.ink}">堂々と誇らしい気持ち</text>
      <text x="0" y="76" text-anchor="middle" font-size="18" font-weight="800" fill="${C.blueUi}">姿勢もピンと伸びる</text>
    </g>
  </g>`;
}


// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge("胸をなでおろす", { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(card(1420, 460, { fill: "#eef8f0", stroke: C.greenUi }), t, 0.25, 960, 445);
    o += pop(heroSvg(0, 0, t, 1.15), t, 0.45, 560, 445);
    o += pop(
      card(760, 310, { fill: '#fff', stroke: C.redUi }) +
      text(0, -78, "テストが 終わって ホッとしたとき", { size: 32, w: 900, fill: C.blueUi }) +
      text(0, -2, "「胸を なでおろす」って 言うよね！", { size: 38, w: 900, fill: C.redUi }) +
      text(0, 76, "どうして 胸を 上から 下へ なでるの？", { size: 34, w: 900, fill: C.accent }),
      t, 0.8, 1210, 445);
    o += kidShow("B", t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, "「胸を なでおろす」は、どんな 気持ちを あらわす 慣用句かな？", [
      ["1", "心配ごとが なくなって\nホッと 安心する", "ドキドキが 静まって\n気持ちが 落ち着く ようす！"],
      ["2", "おなかが すいて ごはんを 待つ", "おなかを さすって 待つ ようす？"],
      ["3", "すごく びっくりして\n飛び上がる", "おどろいて 声を 出す ようす？"]
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge("ヒミツ①：緊張が とけた ときの「自然な しぐさ」が そのまま 言葉に！", { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#dfd5c3" opacity="0.55"/>` +
      card(620, 440, { fill: '#fffdf7', stroke: C.ochre, sw: 5 }) +
      g(badge("緊張すると 胸が ドキドキ・ギュッ！", { fill: C.ochre, size: 24, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#f0e4cc" stroke-width="2.5"/>` +
      text(0, -40, "心配ごとが 解決して 安心すると", { size: 32, w: 900, fill: C.redUi }) +
      text(0, 36, "人は 無意識に 胸に 手を 当てて", { size: 26, w: 900, fill: C.ink }) +
      text(0, 110, "上から 下へ すーっと なでおろすんだ！", { size: 24, w: 700, fill: C.muted }),
      t, 0.3, 600, 445);
    o += g(arrowH(80, C.accent), { x: 960, y: 445, o: prog(t, 0.85, 0.35) });
    o += pop(
      `<rect x="-302" y="-210" width="620" height="440" rx="28" fill="#cde3d9" opacity="0.60"/>` +
      card(620, 440, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge("反対の 気持ちも「胸」で 表現！", { fill: C.accent, size: 24, pad: 16 }), { x: 0, y: -164 }) +
      `<line x1="-240" y1="-114" x2="240" y2="-114" stroke="#cce7da" stroke-width="2.5"/>` +
      text(0, -40, "胸が 躍る（おどる）＝ ワクワク 楽しみ！", { size: 27, w: 900, fill: C.accent }) +
      text(0, 36, "胸を 痛める ＝ 悲しくて つらい", { size: 26, w: 900, fill: C.ink }) +
      text(0, 110, "胸を 張る ＝ 自信満々！", { size: 24, w: 700, fill: C.blueUi }),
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
    o += g(badge("ヒミツ②：胸を ゆっくり さすると 呼吸が 深くなって リラックス！", { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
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
    o += g(badge("はかせの まめちしき：心臓が ある 胸は「心の 場所」と 考えられてきた！", { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      card(1360, 460, { fill: '#eef7fc', stroke: C.blueUi }) +
      text(0, -126, "不安や 緊張の ときは、交感神経が 働いて 心臓が ドキドキ、呼吸が 浅く なるよ。", { size: 30, w: 900, fill: C.blueUi }) +
      text(0, -36, "安心した 瞬間に 胸を なでおろしながら「ふう〜」と 息を 吐くと、リラックスの 副交感神経に スイッチが 切り替わるんだ！", { size: 20, w: 900, fill: C.redUi }) +
      text(0, 48, "だから 緊張して しまった ときに、わざと 胸を ゆっくり なでて 深呼吸するのも すごく 効果的だよ！", { size: 24, w: 900, fill: C.ink }) +
      text(0, 126, "英語でも 胸（heart）は 心の シンボル。世界中の 人が 同じように 感じているんだね。", { size: 28, w: 900, fill: C.accent }),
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
    o += g(badge('せいかいは 1ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    o += pop(
      `<rect x="-672" y="-98" width="1360" height="215" rx="28" fill="#e8d6c3" opacity="0.55"/>` +
      card(1360, 215, { fill: '#fffdf7', stroke: C.redUi, sw: 5.5 }) +
      `<text x="-620" y="-44" font-size="44" fill="#f59e0b">★</text><text x="580" y="-44" font-size="44" fill="#f59e0b">★</text>` +
      text(0, -28, "① 心配ごとが なくなって ホッと 安心する 気持ち！", { size: 40, w: 900, fill: C.redUi }) +
      text(0, 46, "緊張の ドキドキが 落ち着くときの 自然な しぐさから 生まれた、やさしい 慣用句だよ！", { size: 27, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    o += pop(
      `<rect x="-672" y="-110" width="1360" height="240" rx="28" fill="#cde3d9" opacity="0.55"/>` +
      card(1360, 240, { fill: '#f2fbf6', stroke: C.accent, sw: 5 }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, "発表や テストの前で ドキドキしたら、胸に 手を 当てて ゆっくり 息を 吐いてみよう！", { size: 28, w: 900, fill: C.ink }) +
      text(0, 68, "「胸が躍る」「胸を張る」など、胸の 慣用句も 家族と 探してみてね！", { size: 25, w: 700, fill: C.accent }),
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
    out += g(badge("胸をなでおろす", { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
