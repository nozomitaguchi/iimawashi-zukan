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

const DEEP_TOPIC = 'かちょうふうげつ';

function fourNatureSvg(x, y, t, sc = 1) {
  const glow = 0.72 + 0.28 * Math.sin(t * 2.5);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-112" y="-88" width="104" height="78" rx="18" fill="#fff0f5" stroke="${C.redUi}" stroke-width="4"/>
    <text x="-60" y="-42" text-anchor="middle" font-size="36" font-weight="900" fill="${C.redUi}">花</text>
    <rect x="8" y="-88" width="104" height="78" rx="18" fill="#eef9f2" stroke="${C.accent}" stroke-width="4"/>
    <text x="60" y="-42" text-anchor="middle" font-size="36" font-weight="900" fill="${C.accent}">鳥</text>
    <rect x="-112" y="2" width="104" height="78" rx="18" fill="#eef6ff" stroke="${C.blueUi}" stroke-width="4"/>
    <text x="-60" y="48" text-anchor="middle" font-size="36" font-weight="900" fill="${C.blueUi}">風</text>
    <rect x="8" y="2" width="104" height="78" rx="18" fill="#fff9e6" stroke="${C.ochre}" stroke-width="4"/>
    <text x="60" y="48" text-anchor="middle" font-size="36" font-weight="900" fill="${C.ochre}" opacity="${glow.toFixed(2)}">月</text>
    <text x="0" y="110" text-anchor="middle" font-size="20" font-weight="900" fill="${C.accent}">自然を感じるだけで脳が回復！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += fourNatureSvg(705, 470, t, 0.98);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.accent, sw: 4, rx: 24 }) +
        ctext(0, -68, '四季の自然を眺めると', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '脳の疲れが回復！？', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 56, '心理学「自然回復理論」＆', { size: 23, w: 800, fill: C.blueUi }) +
        ctext(0, 96, '本能「バイオフィリア」の科学！', { size: 21, w: 700, fill: C.muted }),
        { x: 1230, y: 465, s: k }
      );
    }
    o += kidShow('B', t, 1680, 1020, { s: 0.58, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '自然の景色や鳥の声を少し感じるだけで、脳に起きるすごい効果は？', [
      ['1', '身長が10センチ伸びる', 'その場で背が伸びる？'],
      ['2', '暗闇で目が光る', '猫みたいな視力になる？'],
      ['3', 'ストレス減＆集中力回復', '疲れた脳がスッキリ復活！'],
    ]);
  }
});

// 3. ヒミツ1：四季を味わう風流（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：日本の四季を彩る4つの自然「花鳥風月」！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('4文字が表す四季の美しさ', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -64, '花（春）・鳥（夏）', { size: 31, w: 900, fill: C.redUi }) +
      ctext(0, -2, '風（秋）・月（冬）', { size: 31, w: 900, fill: C.blueUi }) +
      ctext(0, 64, '自然の美しさと、それを味わう', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 114, '豊かな心「風流」を表す四字熟語！', { size: 25, w: 900, fill: C.accent }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('平安から続く心の知恵！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '和歌・俳句・お花見・お月見', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 16, '季節の移ろいをじっくり感じる文化！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '実はこれ、現代の脳科学で証明された', { size: 24, w: 900, fill: C.ink }) +
        ctext(0, 118, '最強の「脳の回復法」だったんだよ！', { size: 25, w: 900, fill: C.redUi }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：自然回復理論（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：ストレス減＆集中力回復「自然回復理論」！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('スマホや勉強で疲れた脳に…', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '自然は「やさしい注意」！', { size: 30, w: 900, fill: C.blueUi }) +
      ctext(0, 6, '画面や文字は脳の前頭葉を酷使するけど', { size: 24, w: 900, fill: C.ink }) +
      ctext(0, 58, '揺れる葉・鳥の声・雲の動きは', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 114, '力を入れずに脳をそっと休ませるよ！', { size: 24, w: 800, fill: C.redUi }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('科学で実証された3つの効果！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '① ストレスホルモン（コルチゾール）減少', { size: 24, w: 900, fill: C.redUi }) +
        ctext(0, -4, '② 副交感神経が優位になりリラックス', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '③ テストや勉強の集中力がしっかり復活！', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, 118, 'たった数分、自然を見るだけで効果大！', { size: 24, w: 900, fill: C.ochre }),
        { x: 1230, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(2) - 0.2, n: 0 });
    return o;
  }
});

// 5. はかせのまめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：自然を求める本能「バイオフィリア」！', { fill: C.accent, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '人間には生まれつき自然とつながりたい本能「バイオフィリア」があるよ！', { size: 27, w: 900, fill: C.accent }) +
      ctext(0, -52, 'サイエンス誌の研究：病院の窓から「木々が見える部屋」の患者さんは…', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, '「壁しか見えない部屋」より退院が早まり、痛み止めの量も少なかった！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 106, '花鳥風月を楽しむ心は、千年受け継がれた最強の脳メンテナンス術だったんだね！', { size: 24, w: 700, fill: C.muted }),
      { x: 960, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += pop(owl(t, { holdBook: true }), t, 0.3, 1715, 1020, { s: 0.72 });
    return o;
  }
});

// 6. せいかい＆チャレンジ（answer）
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    o += g(badge('せいかいは 3ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '③ ストレスが減って脳の疲れと集中力が回復する！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '四季を愛でる風流＋自然回復理論（ART）＆バイオフィリアの脳科学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '勉強の合間に1分だけ、窓の外の空や木々や鳥の声を感じてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '花・鳥・風・月のどれかを1つ見つけるだけで頭がスッキリするのを体感してね！', { size: 22, w: 700, fill: C.accent }),
        { x: 960, y: 605, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 200, 1025, { s: 0.55, start: 0.3, n: 0, bubble: false });
    o += kidShow('S', t, 1720, 1025, { s: 0.55, start: 0.5, n: 1, bubble: false });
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
    out += g(badge('かちょうふうげつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
