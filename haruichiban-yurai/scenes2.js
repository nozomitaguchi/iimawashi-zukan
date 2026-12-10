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

const DEEP_TOPIC = 'はるいちばんのゆらい';

function springWindSvg(x, y, t, sc = 1) {
  const s = (t * 40) % 60;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-155" y="-108" width="310" height="216" rx="22" fill="#e8f5ff" stroke="${C.blueUi}" stroke-width="4"/>
    <circle cx="0" cy="-42" r="34" fill="#fff" stroke="${C.redUi}" stroke-width="4.5"/>
    <text x="0" y="-34" text-anchor="middle" font-size="30" font-weight="900" fill="${C.redUi}">低</text>
    <text x="72" y="-42" font-size="19" font-weight="900" fill="${C.blueUi}">日本海</text>
    <path d="M-75 72 Q-42 ${(22 - s * 0.25).toFixed(1)} -12 4" fill="none" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
    <path d="M0 78 Q12 ${(26 - s * 0.25).toFixed(1)} 6 4" fill="none" stroke="${C.redUi}" stroke-width="7" stroke-linecap="round"/>
    <path d="M75 72 Q42 ${(22 - s * 0.25).toFixed(1)} 20 4" fill="none" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">南から暖かい強風が一気に流入！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += springWindSvg(710, 465, t, 1.15);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '明るい名前なのに実は', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '命を守る警告だった！', { size: 31, w: 900, fill: C.redUi }) +
        ctext(0, 56, '長崎・壱岐の漁師語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '日本海低気圧の気象科学', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '「春一番」という言葉をはじめて使いだした人たちは？', [
      ['1', '桜を待つお花見の名人たち', '満開を知らせる優しい風？'],
      ['2', '海の嵐を警戒した長崎の漁師', '命を守る大切な警告だった！'],
      ['3', '大きな凧を揚げる江戸の子ども', 'よく揚がる強い風の名？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：長崎・壱岐の海から生まれた「命の警告」！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('幕末（1859年）：長崎・壱岐', { fill: C.ochre, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
      ctext(0, -52, '春先の急な南の大嵐！', { size: 29, w: 900, fill: C.redUi }) +
      ctext(0, 18, 'たくさんの漁船が遭難した悲劇から', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 62, '「春一番の嵐に気をつけろ！」', { size: 25, w: 900, fill: C.ochre }) +
      ctext(0, 130, '壱岐には「春一番の塔」があるよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.accent), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('1950年代〜天気予報へ！', { fill: C.accent, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -52, '全国に広まった春の合図！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 18, '春の訪れを知らせると同時に', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, '強風・雪崩に注意を促す言葉に！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '先人の教訓が今も生きているよ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('S', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（weather）
SCENES.push({
  id: 'weather',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：日本海の低気圧へ吹き込む「南風」の気象科学！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 32 }) +
      ctext(0, -162, '気象庁が「春一番」を発表する4つの条件！', { size: 28, w: 900, fill: C.blueUi }) +
      springWindSvg(-255, 22, t, 1.05) +
      g(card(480, 260, { fill: '#fff', stroke: C.redUi, sw: 3.5, rx: 22 }) +
        ctext(0, -76, '春一番のチェックリスト', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, -22, '① 立春〜春分のあいだ', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 18, '② 日本海に発達した低気圧', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 58, '③ 最大風速8m以上の強い南風', { size: 22, w: 900, fill: C.blueUi }) +
        ctext(0, 98, '④ 前日より気温がグッと上昇！', { size: 22, w: 800, fill: C.accent }), { x: 285, y: 20 }),
      { x: 960, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += kidShow('B', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：「春二番・春三番」＆地域ごとの違い！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 430, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('春二番・春三番もある！', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
      ctext(0, -45, '春一番のあとも続く南風！', { size: 28, w: 900, fill: C.ochre }) +
      ctext(0, 24, '2回目は「春二番」、3回目は「春三番」', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 68, '暖かさと寒さをくり返し春へ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 132, 'いわゆる「三寒四温」の季節だよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
        g(badge('北海道・東北には発表なし？', { fill: C.blueUi, color: '#fff', size: 22, pad: 16 }), { x: 0, y: -165 }) +
        ctext(0, -45, '北国は春分でもまだ冬！', { size: 28, w: 900, fill: C.blueUi }) +
        ctext(0, 24, '沖縄は冬が短く、北日本はまだ雪', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 68, '南北に長い日本の気候の面白さ！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 132, '春一番が吹かない年もあるんだよ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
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
      ctext(0, -34, '② 海の急な嵐を警戒していた長崎・壱岐の漁師さんたち！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '命を守る警告の言葉＋日本海の低気圧へ吹く南風の気象科学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '2月〜3月の天気予報で「日本海の低気圧」と南風をチェックしよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '天気図を見ながら春の訪れを予想できたら、きみもお天気はかせだよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('はるいちばんのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
