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

const DEEP_TOPIC = 'たんすのゆらい';

function tansuAirSvg(x, y, t, sc = 1) {
  const k = 0.5 + 0.5 * Math.sin(t * 2.4);
  const d1 = -24 * k;
  const d2 = 24 * k;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-110" y="-108" width="220" height="216" rx="14" fill="#d9b382" stroke="${C.ink}" stroke-width="5"/>
    <g transform="translate(${d1.toFixed(1)} 0)">
      <rect x="-94" y="-90" width="188" height="54" rx="8" fill="#f3dfc1" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="0" cy="-63" r="7" fill="${C.ink}"/>
    </g>
    <rect x="-94" y="-27" width="188" height="54" rx="8" fill="#ebd2ad" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="0" cy="0" r="7" fill="${C.ink}"/>
    <g transform="translate(${d2.toFixed(1)} 0)">
      <rect x="-94" y="36" width="188" height="54" rx="8" fill="#f3dfc1" stroke="${C.redUi}" stroke-width="4.5"/>
      <circle cx="0" cy="63" r="7" fill="${C.redUi}"/>
    </g>
    <text x="-134" y="-58" text-anchor="end" font-size="20" font-weight="900" fill="${C.blueUi}">ギュッ→</text>
    <text x="134" y="68" text-anchor="start" font-size="20" font-weight="900" fill="${C.redUi}">→ポンッ!</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += tansuAirSvg(710, 465, t, 1.05);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '1つ閉めると別の段が', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, 'ポンッと飛び出す！？', { size: 31, w: 900, fill: C.redUi }) +
        ctext(0, 56, '江戸の車だんす語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '桐の耐火・気密ハイテク！', { size: 22, w: 700, fill: C.muted }),
        { x: 1230, y: 465, s: k }
      );
    }
    o += kidShow('S', t, 1680, 1020, { s: 0.58, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '桐たんすの引き出しを1つ閉めると別の段が飛び出す理由は？', [
      ['1', '中にバネのしかけがある', 'ビヨーンと押し出すバネ？'],
      ['2', '隙間ゼロで空気が押し出す', '空気も漏れない超精密ワザ！'],
      ['3', '静電気で反発している', 'ビリビリはじきあうから？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：火事から守る「車だんす」の江戸の知恵！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('名前のルーツ', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -52, '担いで運ぶ箱・竹の箱！', { size: 28, w: 900, fill: C.ochre }) +
      ctext(0, 18, '江戸時代に「引き出しつき収納」', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, 'として日本じゅうへ大流行！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '「箪笥」の漢字もそこから定着', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.redUi), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('江戸の大発明：車だんす', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, '底に車輪がついたタンス！', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 18, '「火事だ！」となったら', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, 'そのままガラガラ引いて避難！', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, 130, '日本の暮らしが生んだ防災家具', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('B', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：「桐の木」の天然気密＆耐火シールド科学！', { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
      g(badge('① 湿気でふくらみ完全密閉', { fill: C.blueUi, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
      ctext(0, -48, '空気も虫も入れない気密性！', { size: 27, w: 900, fill: C.blueUi }) +
      ctext(0, 22, '雨の日は桐が水分を吸って膨らみ', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 66, '隙間をピタッと塞いで中を守る！', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 130, '1つ閉めると別の段がポンと出る', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#fff8ec', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('② 火事から守る天然耐火！', { fill: C.redUi, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -48, '表面がすぐ炭のバリアに！', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 22, '桐は空気の粒が多く熱を通しにくい', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 66, '中まで燃えにくく大事な物を守る！', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 130, '自然の知恵と職人ワザの結晶だよ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：世界が注目する「階段だんす」！', { fill: C.blueUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '江戸の省スペース革命「階段だんす（箱階段）」！', { size: 32, w: 900, fill: C.accent }) +
      ctext(0, -52, '2階へ上がる階段の下のデッドスペースを、まるごと引き出し収納に！', { size: 26, w: 800, fill: C.ink }) +
      ctext(0, 22, '限られた空間をムダなく美しく使う知恵は、世界の建築家も大絶賛！', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 106, '日本のたんすは、機能と美しさを両立させたハイテク家具だったんだね！', { size: 24, w: 700, fill: C.muted }),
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
    o += g(badge('せいかいは 2ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '② 隙間がほぼゼロで、押し出された空気が別の段を押すから！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '超精密な職人ワザ＋湿気と火を防ぐ桐の科学＝日本のハイテク家具！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'おうちのタンスや収納を見て、使いやすくする工夫を探してみよう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, '毎日使う家具のしかけに気づくと、お片づけもちょっと楽しくなるよ！', { size: 23, w: 700, fill: C.accent }),
        { x: 960, y: 605, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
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
    out += g(badge('たんすのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
