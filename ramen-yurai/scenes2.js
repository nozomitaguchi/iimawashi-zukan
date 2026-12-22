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

const DEEP_TOPIC = 'ラーメンのゆらい';

function ramenBowlSvg(x, y, t, sc = 1) {
  const st = Math.sin(t * 2.5) * 6;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-42 -82 Q${(-50 + st).toFixed(1)} -108 -38 -128 M0 -86 Q${(8 - st).toFixed(1)} -112 0 -132 M42 -82 Q${(50 + st).toFixed(1)} -108 38 -128" fill="none" stroke="#ccc" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="0" cy="-24" rx="116" ry="38" fill="#f5c969" stroke="${C.ink}" stroke-width="5"/>
    <path d="M-74 -22 Q-42 -42 -12 -20 Q18 -40 48 -18 Q70 -30 82 -16" fill="none" stroke="#ffe77a" stroke-width="10" stroke-linecap="round"/>
    <circle cx="-46" cy="-32" r="20" fill="#fff" stroke="${C.redUi}" stroke-width="4"/>
    <path d="M-54 -32 Q-46 -40 -38 -32 Q-46 -24 -54 -32" fill="none" stroke="${C.redUi}" stroke-width="3.5"/>
    <ellipse cx="38" cy="-30" rx="28" ry="18" fill="#c9794c" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M-116 -24 C-112 68 112 68 116 -24 Z" fill="${C.redUi}" stroke="${C.ink}" stroke-width="5"/>
    <rect x="-46" y="42" width="92" height="16" rx="5" fill="#b83428" stroke="${C.ink}" stroke-width="4"/>
    <path d="M-70 2 L70 2" stroke="#f5c969" stroke-width="6" stroke-dasharray="12 8"/>
    <text x="0" y="96" text-anchor="middle" font-size="21" font-weight="900" fill="${C.ochre}">「かんすい」で黄色＆モチモチに！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 415, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 410, s: back(clamp((t - 0.2) / 0.5)) });
    o += ramenBowlSvg(710, 422, t, 1.05);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 260, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -64, 'うどんと同じ小麦粉なのに', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, -8, 'なぜ黄色＆モチモチ？', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 54, '魔法の水「かんすい」の化学＆', { size: 22, w: 800, fill: C.accent }) +
        ctext(0, 92, '宇宙ラーメンまでの進化！', { size: 22, w: 700, fill: C.muted }),
        { x: 1230, y: 410, s: k }
      );
    }
    o += kidShow('S', t, 1680, 1055, { s: 0.54, start: cue(2) - 0.3, n: 0, size: 36 });
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '小麦粉なのにラーメンの麺だけ黄色くてコシが強い秘密の材料は？', [
      ['1', 'たっぷりの卵の黄身', '卵の色で黄色くなってる？'],
      ['2', 'アルカリ性の水「かんすい」', '化学反応で黄色＆コシUP！'],
      ['3', 'カレーのスパイスを少し', 'ウコンで色をつけている？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：中国語「拉麺（引っ張る麺）」から国民食へ！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 425, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('語源：拉麺（ラーミェン）', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -166 }) +
      ctext(0, -48, '拉 ＝ 手で引っ張って伸ばす！', { size: 26, w: 900, fill: C.ochre }) +
      ctext(0, 18, '包丁を使わずビヨーンと伸ばす', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '中国伝統の手延べ麺がルーツ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 126, '明治の横浜・浅草から広まったよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 420, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.redUi), { x: 960, y: 420, s: k });
      o += g(
        card(540, 425, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('日本独自のラーメン進化！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -166 }) +
        ctext(0, -48, '醤油・味噌・塩・豚骨！', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 18, '日本のだし文化と合体して', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, 'ご当地ラーメンが大誕生！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 126, '今や「RAMEN」は世界共通語！', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 420, s: k }
      );
    }
    o += kidShow('B', t, 220, 1050, { s: 0.54, start: cue(3) - 0.3, n: 0, size: 36 });
    return o;
  }
});

// 4. ヒミツ2（chemistry）
SCENES.push({
  id: 'chemistry',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：魔法の水「かんすい」が起こす2つの化学反応！', { fill: C.redUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 415, { fill: '#fffdf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('① なぜ黄色くなるの？', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -162 }) +
      ctext(0, -46, 'フラボノイド × アルカリ！', { size: 27, w: 900, fill: C.ochre }) +
      ctext(0, 20, '小麦粉に含まれる天然色素が', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 64, 'アルカリと反応し鮮やかな黄色へ！', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 122, '卵なしでも黄色になる化学だよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 410, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 415, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('② なぜモチモチ＆いい香り？', { fill: C.accent, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -162 }) +
        ctext(0, -46, 'グルテンがギュッと結合！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 20, '伸びにくく弾力たっぷりの麺になり', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 64, '中華麺ならではの香りも誕生！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 122, 'モンゴルの塩湖の水がルーツだよ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 410, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1680, 1055, { s: 0.54, start: cue(2) - 0.3, n: 0, size: 36 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：日本発の即席麺→宇宙ラーメンへ！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 30 }) +
      ctext(0, -135, '1958年：安藤百福さんが世界初の即席ラーメンを大発明！', { size: 30, w: 900, fill: C.blueUi }) +
      ctext(0, -52, 'お湯を注ぐだけで3分で食べられる「瞬間油熱乾燥法」で世界を驚かせたよ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '2005年には無重力でも飛び散らない「スペース・ラム」が宇宙へ！', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 106, '1杯のラーメンは、食品化学と日本の発明パワーの結晶なんだね！', { size: 24, w: 700, fill: C.muted }),
      { x: 960, y: 460, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += pop(owl(t, { holdBook: true }), t, 0.3, 1785, 1025, { s: 0.62 });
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
      ctext(0, -34, '② 「かんすい」というアルカリ性の水を加えている！', { size: 35, w: 900, fill: C.redUi }) +
      ctext(0, 38, '小麦粉が黄色＆モチモチに変わる食品化学＋宇宙へ飛んだ日本の発明！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'ラーメンとうどんを食べ比べて、色や香りとコシの違いを観察しよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '同じ小麦粉から化学の力でこんなに変わるとわかると、ごはんがもっと楽しいよ！', { size: 22, w: 700, fill: C.accent }),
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
    out += g(badge('ラーメンのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
