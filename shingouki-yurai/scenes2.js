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

const DEEP_TOPIC = 'しんごうきのゆらい';

function trafficLightSvg(x, y, t, sc = 1) {
  const phase = Math.floor(t / 1.4) % 3;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-125" y="-56" width="250" height="96" rx="34" fill="#3a444c" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="-74" cy="-8" r="30" fill="${phase === 0 ? '#18c4a0' : '#1b473e'}" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="0" cy="-8" r="30" fill="${phase === 1 ? '#ffd230' : '#5c4d18'}" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="74" cy="-8" r="30" fill="${phase === 2 ? '#ff4d4d' : '#5e2222'}" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M-108 66 Q-75 50 -42 66 Q-9 82 24 66 Q57 50 90 66" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <text x="0" y="102" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">赤い光は一番波長が長い（約650nm）！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += trafficLightSvg(705, 470, t, 1.0);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '緑なのに「青信号」！？', { size: 27, w: 900, fill: C.accent }) +
        ctext(0, -10, '赤が止まれな物理学！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 56, '1930年の日本語史＆', { size: 23, w: 800, fill: C.blueUi }) +
        ctext(0, 96, '雪に強い薄型LEDの工夫！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '信号機の「止まれ」が世界共通で赤色な光の科学の理由は？', [
      ['1', '赤い電球が一番安い', '値段が安かったから？'],
      ['2', '波が長く遠くまで届く', '霧や雨でも散らばりにくい！'],
      ['3', '馬が赤い旗を好きだった', '昔の馬車の好みから？'],
    ]);
  }
});

// 3. ヒミツ1：青信号の日本語史（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：1930年日本初設置＆「青」の日本語史！', { fill: C.accent, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
      g(badge('日本語の「青」は広い！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '青葉・青りんご・青野菜', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, 16, '昔は緑もまとめて「青」と呼んだ！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '1930年日本初の信号機を新聞が', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 114, '「青信号」と書いて全国に大定着！', { size: 25, w: 900, fill: C.blueUi }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.blueUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
        g(badge('色まで青寄りに調整！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '1973年、ついに法律でも…', { size: 27, w: 900, fill: C.ink }) +
        ctext(0, 8, '一番青に近い緑色に決定！', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 74, '海外の信号機と比べると、日本の信号は', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 118, '本当に青っぽいエメラルド色なんだよ！', { size: 24, w: 900, fill: C.accent }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：赤い光の波長物理（physics）
SCENES.push({
  id: 'physics',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：「赤＝止まれ」は光の波長の物理学！', { fill: C.redUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
      g(badge('赤い光＝波長がいちばん長い！', { fill: C.redUi, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '赤（約650nm）：長い波で直進！', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 6, '青（約450nm）：短い波で散乱しやすい', { size: 24, w: 900, fill: C.blueUi }) +
      ctext(0, 62, '空気の粒・雨・霧にぶつかっても', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 112, '赤い光は一番遠くまで突き抜ける！', { size: 25, w: 900, fill: C.redUi }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('命を守るための世界ルール！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '一番大切な「止まれ」に赤を採用！', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 6, '大雨・濃い霧・夜道でも遠くから見え', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, '車が余裕をもってブレーキを踏めるよ！', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, 114, '夕焼けが赤いのも同じ光の物理なんだ！', { size: 24, w: 900, fill: C.ochre }),
        { x: 1230, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(2) - 0.2, n: 0 });
    return o;
  }
});

// 5. はかせのまめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：西日＆雪に強い最新薄型LED！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '最新のLED信号機は、昔よりうんと薄くて省エネ＆長寿命！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, '西日が当たっても誤点灯して見えない設計で事故を防ぐよ！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, '雪国では縦向きにしたり斜めカバーで雪が積もらない工夫も！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '交差点の信号機には、言葉の歴史と光の物理と命を守る技術が満載だね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 赤い光は波が長く、霧や雨でも遠くまで届くから！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '青寄り緑の日本語史＋赤い光の波長物理＋最新薄型LEDの安全技術！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'お散歩で信号機を見上げて、青っぽい緑か観察してみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '昔ながらの厚いタイプか新しい薄いタイプかも、親子で探してみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('しんごうきのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
