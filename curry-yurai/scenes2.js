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

const DEEP_TOPIC = 'カレーのゆらい';

function curryPlateSvg(x, y, t, sc = 1) {
  const steam = (t * 28) % 34;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <ellipse cx="0" cy="24" rx="126" ry="56" fill="#fff" stroke="${C.ink}" stroke-width="5"/>
    <path d="M-96 22 Q-46 -20 4 22 Q-20 62 -96 42 Z" fill="#fffaf0" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M-8 14 Q48 -24 102 18 Q98 58 2 58 Q-30 42 -8 14 Z" fill="#b56422" stroke="${C.ink}" stroke-width="3.5"/>
    <rect x="28" y="16" width="22" height="16" rx="4" fill="#e87a3d" stroke="${C.ink}" stroke-width="2.5"/>
    <circle cx="64" cy="30" r="10" fill="#f5d57a" stroke="${C.ink}" stroke-width="2.5"/>
    <path d="M22 ${(-18 - steam * 0.4).toFixed(1)} Q12 ${(-40 - steam * 0.4).toFixed(1)} 28 ${(-56 - steam * 0.4).toFixed(1)}" fill="none" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round" opacity="${(1 - steam / 42).toFixed(2)}"/>
    <path d="M62 ${(-14 - steam * 0.4).toFixed(1)} Q52 ${(-36 - steam * 0.4).toFixed(1)} 68 ${(-52 - steam * 0.4).toFixed(1)}" fill="none" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round" opacity="${(1 - steam / 42).toFixed(2)}"/>
    <text x="0" y="106" text-anchor="middle" font-size="20" font-weight="900" fill="${C.ochre}">インド→英国海軍→日本海軍の旅！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += curryPlateSvg(705, 475, t, 1.0);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, 'インド直行じゃない！？', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, 'イギリス海軍がカギ！', { size: 30, w: 900, fill: C.ochre }) +
        ctext(0, 56, '船が揺れてもこぼれない工夫＆', { size: 22, w: 800, fill: C.redUi }) +
        ctext(0, 96, '石けんで赤くなるウコン化学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '日本のカレーがとろとろに進化するきっかけになった国の海軍は？', [
      ['1', 'フランス海軍', 'ソース料理の本場だから？'],
      ['2', 'イギリス海軍', '揺れてもこぼれないとろみ！'],
      ['3', 'エジプト海軍', '古代のスパイス王国？'],
    ]);
  }
});

// 3. ヒミツ1：南インド「カリ」の語源（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：南インドの語源「カリ」＆カレー粉の誕生！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('本場インドの「カリ」', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, 'タミル語「カリ（Kari）」', { size: 31, w: 900, fill: C.ochre }) +
      ctext(0, 16, 'ごはんにかけるソース・おかずの意味！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '本来は決まった「カレー粉」はなく', { size: 24, w: 900, fill: C.ink }) +
      ctext(0, 118, '家庭ごとに数十種のスパイスを調合！', { size: 24, w: 900, fill: C.redUi }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.redUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('イギリスで「カレー粉」誕生！', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, 'スパイスを1つの缶にミックス！', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 16, '18世紀にイギリス人が商品化して大流行', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, '誰でも手軽にインドの香りを作れる', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, 120, '世界標準の「カレー」が生まれたよ！', { size: 24, w: 800, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：イギリス海軍→日本海軍（history）
SCENES.push({
  id: 'history',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：イギリス海軍のとろみ工夫→日本の金曜カレー！', { fill: C.blueUi, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('揺れる船上の大発明', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '小麦粉でとろみをつけた！', { size: 30, w: 900, fill: C.blueUi }) +
      ctext(0, 6, 'サラサラだと波で船が揺れたとき', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 58, 'お皿からバシャッとこぼれちゃう！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 114, '小麦粉のとろみで最強の船上食に！', { size: 24, w: 800, fill: C.accent }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('明治の日本海軍で大定着！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, 'パン→日本の「ごはん」と合体！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 6, 'お肉・野菜・スパイスが一皿で栄養満点', { size: 24, w: 900, fill: C.ink }) +
        ctext(0, 58, '長い航海で曜日感覚を保つ「金曜カレー」', { size: 24, w: 900, fill: C.redUi }) +
        ctext(0, 114, '今も海上自衛隊や日本の食卓で愛されるよ！', { size: 23, w: 800, fill: C.blueUi }),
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
    o += g(badge('はかせの まめちしき：ウコンが石けんで赤くなる化学！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'カレーの黄色「ターメリック（ウコン）」は天然のpH指示薬！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, 'クルクミンという色素が、石けんのアルカリ性に反応して真っ赤に変化！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'ちなみに日光（紫外線）に当てると色素が分解されてシミが薄くなるよ！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 106, '一皿のカレーには南インドから海軍を渡った大冒険と化学が詰まってるね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 船が揺れてもこぼれぬ工夫をしたイギリス海軍！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '南インド「カリ」→イギリス海軍とろみ→日本海軍＋ウコンの化学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'カレーを作るとき、ルーの箱の原材料からスパイスを探してみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, 'ウコン・クミン・コリアンダーなど、世界から集まった香りを見てみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('カレーのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
