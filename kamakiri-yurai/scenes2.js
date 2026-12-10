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

const DEEP_TOPIC = 'かまきりのゆらい';

function mantisHeadSvg(x, y, t, sc = 1) {
  const px = Math.sin(t * 2.4) * 8;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-42 -58 Q-68 -104 -94 -112 M42 -58 Q68 -104 94 -112" fill="none" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
    <polygon points="-76,-48 76,-48 0,74" fill="#76c468" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="-68" cy="-42" r="32" fill="#9be08e" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="${(-68 + px).toFixed(1)}" cy="-42" r="9" fill="${C.ink}"/>
    <circle cx="68" cy="-42" r="32" fill="#9be08e" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="${(68 + px).toFixed(1)}" cy="-42" r="9" fill="${C.ink}"/>
    <circle cx="-12" cy="-24" r="5" fill="${C.ochre}"/><circle cx="12" cy="-24" r="5" fill="${C.ochre}"/><circle cx="0" cy="-12" r="5" fill="${C.ochre}"/>
    <text x="0" y="108" text-anchor="middle" font-size="21" font-weight="900" fill="${C.accent}">複眼の「偽瞳孔」でいつも目が合う！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#f5fbf5', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += mantisHeadSvg(710, 470, t, 1.05);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.accent, sw: 4, rx: 24 }) +
        ctext(0, -68, 'どの角度から見ても', { size: 27, w: 900, fill: C.ink }) +
        ctext(0, -10, '目が合うヒミツ！？', { size: 32, w: 900, fill: C.accent }) +
        ctext(0, 56, '昆虫界唯一の3D立体視＆', { size: 22, w: 800, fill: C.blueUi }) +
        ctext(0, 96, '発泡スチロールの卵ハウス', { size: 21, w: 700, fill: C.muted }),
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
    return quizScene(t, 'カマキリの大きな目に見える黒い点は、じつはどんな仕組み？', [
      ['1', '人間と同じ黒目が動く', 'ギョロッと視線を送ってる？'],
      ['2', '複眼の奥が光を吸収してる', '見る角度で黒く見える「偽瞳孔」'],
      ['3', '獲物を狙うレーザー装置', '距離を測るビームが出る？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：「鎌切」＆世界共通「お祈りする虫」の語源！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
      g(badge('日本語：鎌切・拝み虫', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -52, '鋭いカマで獲物をキャッチ！', { size: 27, w: 900, fill: C.accent }) +
      ctext(0, 18, '草刈りの鎌で切る姿→「カマキリ」', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 62, 'カマを胸で合わせる→「拝み虫」', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 130, '見た目の特徴そのままの名づけ！', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('英語：Praying Mantis', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, '「お祈りする預言者」！', { size: 29, w: 900, fill: C.ochre }) +
        ctext(0, 18, '英語でも昔の日本とそっくりに', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, '手を合わせて祈る姿に見えたよ！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '世界じゅうで発想が同じなんだね', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：昆虫界唯一の「3D立体視」＆超高速ハンター！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
      g(badge('① 昆虫界唯一の3D視覚！', { fill: C.blueUi, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
      ctext(0, -48, '両目で距離をピタリと測定！', { size: 27, w: 900, fill: C.blueUi }) +
      ctext(0, 22, '極小3Dメガネをかけた実験で', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 66, '立体映像に反応すると証明された！', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 130, 'ロボットの視覚AIにも応用研究！', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('② 180度回転＆0.05秒の一撃', { fill: C.redUi, color: '#fff', size: 22, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -48, 'まばたきより速い超高速カマ！', { size: 27, w: 900, fill: C.redUi }) +
        ctext(0, 22, '首が180度ぐるっと回って背後も確認', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 66, 'ノコギリ状のトゲでガッチリ捕獲！', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 130, '最強のハンター構造なんだよ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：発泡スチロールの卵ハウス「卵鞘」！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 30 }) +
      ctext(0, -135, '冬の枝にくっつく茶色の泡＝天然の断熱ハウス！', { size: 31, w: 900, fill: C.ochre }) +
      ctext(0, -52, 'お母さんカマキリが泡と卵をいっしょに産み、空気たっぷりのスポンジ状に固まるよ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '氷点下の雪や鳥のクチバシから、何百匹もの赤ちゃんを守りぬくすごい設計！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 106, '春になると暖かい朝に一斉に小さな赤ちゃんが生まれてくるんだよ！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 複眼の奥が光を吸収し、見る角度で黒く見えている（偽瞳孔）！', { size: 31, w: 900, fill: C.redUi }) +
      ctext(0, 38, '昆虫界唯一の3D立体視×断熱卵ハウス＝自然界のスーパーハンター！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'カマキリを見つけたら、顔をそっと左右に動かして目を観察しよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '黒い点がずっと追いかけてくる複眼のふしぎ、ぜひじっくり見てみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('かまきりのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
