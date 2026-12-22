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

const DEEP_TOPIC = 'オムライスのゆらい';

function omuriceSvg(x, y, t, sc = 1) {
  const s = 1 + 0.03 * Math.sin(t * 2.6);
  return `<g transform="translate(${x} ${y}) scale(${(sc * s).toFixed(3)})">
    <ellipse cx="0" cy="24" rx="142" ry="62" fill="#fff" stroke="${C.line}" stroke-width="5"/>
    <ellipse cx="0" cy="18" rx="122" ry="48" fill="#f7f2e6"/>
    <path d="M-112 10 C-95 -54 95 -54 112 10 C95 56 -95 56 -112 10 Z" fill="#ffd94a" stroke="${C.ochre}" stroke-width="5"/>
    <path d="M-66 4 Q-42 -22 -18 6 Q6 32 30 4 Q54 -22 72 6" fill="none" stroke="${C.redUi}" stroke-width="11" stroke-linecap="round"/>
    <text x="0" y="106" text-anchor="middle" font-size="21" font-weight="900" fill="${C.redUi}">仏オムレツ＋英ライス＝日本発！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 415, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 410, s: back(clamp((t - 0.2) / 0.5)) });
    o += omuriceSvg(710, 415, t, 1.08);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 260, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -64, '外国料理っぽいのに', { size: 27, w: 900, fill: C.ink }) +
        ctext(0, -8, '実は日本生まれ！？', { size: 32, w: 900, fill: C.redUi }) +
        ctext(0, 54, '明治・大正の誕生秘話＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 92, 'ふわとろ卵の調理科学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, 'オムライスはフランス語の「オムレツ」と何の言葉を合体させた？', [
      ['1', '冷たいデザートの「アイス」', 'ひんやりおいしい名前？'],
      ['2', '英語でごはんの「ライス」', 'オムレツ＋ライスで誕生！'],
      ['3', '太陽が昇る「ライズ」', '朝ごはんに食べるから？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：仏語オムレツ＋英語ライス＝日本生まれの洋食！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 425, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('和製外来語の合体！', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -166 }) +
      ctext(0, -48, '仏：オムレツ ＋ 英：ライス', { size: 27, w: 900, fill: C.ochre }) +
      ctext(0, 18, '2つの外国語を日本で合体！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, 'フランスには無い日本オリジナル', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 126, '明治〜大正の洋食文化で誕生！', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 420, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.redUi), { x: 960, y: 420, s: k });
      o += g(
        card(540, 425, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('優しさから生まれた一皿！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -166 }) +
        ctext(0, -48, '胃が弱いお客さんのために…', { size: 27, w: 900, fill: C.redUi }) +
        ctext(0, 18, '東京・銀座「煉瓦亭」や', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, '大阪「北極星」の工夫から大ヒット！', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 126, '今は海外でも「OMURICE」大人気', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 420, s: k }
      );
    }
    o += kidShow('B', t, 220, 1050, { s: 0.54, start: cue(3) - 0.3, n: 0, size: 36 });
    return o;
  }
});

// 4. ヒミツ2（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：お店みたいな「ふわとろ卵」になる温度の科学！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 415, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('① 白身と黄身の固まる温度', { fill: C.ochre, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -162 }) +
      ctext(0, -46, '白身：約60〜80℃で固まる', { size: 26, w: 900, fill: C.ochre }) +
      ctext(0, 20, '黄身：約65〜70℃で固まる', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 66, '焼きすぎると水分が抜けてパサパサ', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 122, '半熟ゾーンで止めるのがプロ技！', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 410, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 415, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('② 水蒸気と油のふわふわ科学', { fill: C.accent, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -162 }) +
        ctext(0, -46, '手早く混ぜて空気をイン！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 20, '熱いフライパンの油でサッと焼くと', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 64, '水蒸気の小さな泡が膨らみふわとろ！', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 122, '牛乳やバターを少し足すとなお滑らか', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('はかせの まめちしき：じつは「日本生まれ」の洋食3きょうだい！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 30 }) +
      ctext(0, -155, '外国の料理名っぽいけど、ぜんぶ日本で誕生したんだよ！', { size: 28, w: 900, fill: C.blueUi }) +
      g(card(330, 225, { fill: '#fff', stroke: C.redUi, sw: 3.5, rx: 20 }) +
        ctext(0, -48, 'ナポリタン', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 18, '横浜のホテルで誕生！', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, 'ケチャップ味のパスタ', { size: 20, w: 700, fill: C.muted }), { x: -370, y: 24 }) +
      g(card(330, 225, { fill: '#fff', stroke: C.ochre, sw: 3.5, rx: 20 }) +
        ctext(0, -48, 'ドリア', { size: 28, w: 900, fill: C.ochre }) +
        ctext(0, 18, '横浜のフランス人料理長', { size: 21, w: 800, fill: C.ink }) +
        ctext(0, 68, 'が日本で考案した名作！', { size: 20, w: 700, fill: C.muted }), { x: 0, y: 24 }) +
      g(card(330, 225, { fill: '#fff', stroke: C.accent, sw: 3.5, rx: 20 }) +
        ctext(0, -48, 'エビフライ', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 18, '天ぷらとフライを合体！', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, 'サクサク衣の日本洋食', { size: 20, w: 700, fill: C.muted }), { x: 370, y: 24 }),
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
      ctext(0, -34, '② 英語でごはんを意味する「ライス」（オムレツ＋ライス）！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, 'お客さんを思う日本の洋食文化＋温度で決まるふわとろ卵の科学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'オムライスを食べるとき、ケチャップで好きな絵を描いてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, 'ふわふわ卵の秘密を思い出しながら食べると、もっとおいしいよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('オムライスのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
