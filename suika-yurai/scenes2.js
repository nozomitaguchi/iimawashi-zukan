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

const DEEP_TOPIC = 'すいかのゆらい';

function watermelonSvg(x, y, t, sc = 1) {
  const bob = Math.sin(t * 2.2) * 5;
  return `<g transform="translate(${x} ${(y + bob).toFixed(1)}) scale(${sc})">
    <path d="M-118 -20 A118 118 0 0 0 118 -20 Z" fill="#2e7d47" stroke="${C.ink}" stroke-width="5"/>
    <path d="M-104 -20 A104 104 0 0 0 104 -20 Z" fill="#f7f5dc"/>
    <path d="M-94 -20 A94 94 0 0 0 94 -20 Z" fill="#f04d58" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="-42" cy="14" rx="5" ry="9" fill="#2d2d2d" transform="rotate(-20 -42 14)"/>
    <ellipse cx="-12" cy="26" rx="5" ry="9" fill="#2d2d2d"/>
    <ellipse cx="18" cy="26" rx="5" ry="9" fill="#2d2d2d"/>
    <ellipse cx="46" cy="14" rx="5" ry="9" fill="#2d2d2d" transform="rotate(20 46 14)"/>
    <ellipse cx="0" cy="-2" rx="5" ry="9" fill="#2d2d2d"/>
    <text x="0" y="122" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">水分約90%×トマト以上のリコピン！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += watermelonSvg(705, 455, t, 1.0);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, 'ふるさとはなんと', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, 'アフリカの砂漠！？', { size: 31, w: 900, fill: C.redUi }) +
        ctext(0, 56, 'シルクロード「西瓜」の旅＆', { size: 22, w: 800, fill: C.accent }) +
        ctext(0, 96, '塩で甘くなる対比効果の科学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, 'スイカを漢字で「西瓜」と書くのは、どんな歴史があるから？', [
      ['1', '西の海から流れてきた', '波に乗って漂流した？'],
      ['2', '中国の「西」から来た', '砂漠→シルクロードの大旅！'],
      ['3', '西の風が吹く夏に実る', '風の向きからついた？'],
    ]);
  }
});

// 3. ヒミツ1：カラハリ砂漠→西瓜の旅（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：カラハリ砂漠の天然水筒→シルクロードの旅！', { fill: C.ochre, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('アフリカ南部のカラハリ砂漠', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '砂漠の「天然水筒」！', { size: 32, w: 900, fill: C.ochre }) +
      ctext(0, 16, '雨がほとんど降らない大地で', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '水分たっぷりのスイカが命を救った！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 120, '古代エジプトの壁画にも描かれているよ', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('「西のうり」→「すいか」！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '中国の「西」から伝来！', { size: 31, w: 900, fill: C.accent }) +
        ctext(0, 16, 'シルクロードを経て中国へ到着し', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '「西瓜（シーグア）」と命名されたよ！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 120, 'その発音が日本で「すいか」になったんだ！', { size: 23, w: 800, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：塩の対比効果＆熱中症対策（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：塩で甘くなる「対比効果」＆水分90%の科学！', { fill: C.redUi, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
      g(badge('なぜ塩をかけると甘くなる？', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '味覚の「対比効果」！', { size: 32, w: 900, fill: C.redUi }) +
      ctext(0, 6, '甘味の中に少しだけ塩味が入ると', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 58, 'コントラストで脳が甘さを強く感じる！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 114, '※かけすぎはしょっぱくなるから少しだけ！', { size: 22, w: 800, fill: C.muted }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
        g(badge('最強の天然スポーツドリンク！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '水分約90%＋糖分＋カリウム！', { size: 28, w: 900, fill: C.blueUi }) +
        ctext(0, 6, 'さらに塩をひとつまみ足せば', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, '汗で失う水分と塩分を同時にチャージ！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 114, '昔の人の知恵は理にかなっていたんだね！', { size: 24, w: 800, fill: C.accent }),
        { x: 1230, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(2) - 0.2, n: 0 });
    return o;
  }
});

// 5. はかせのまめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：トマト以上のリコピン＆実は野菜！', { fill: C.accent, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'スイカの赤い色素「リコピン」は、実はトマトの約1.4倍も豊富！', { size: 29, w: 900, fill: C.redUi }) +
      ctext(0, -52, 'しかもスイカは木じゃなく畑のつるに実る一年草（ウリ科）だから…', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, '農林水産省ではイチゴやメロンと同じ「果実的野菜」に分類されるよ！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 106, 'アフリカの砂漠からやってきたスイカは、夏の体を守るスーパー野菜だね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② アフリカからシルクロードを通り、中国の「西」から来たから！', { size: 31, w: 900, fill: C.redUi }) +
      ctext(0, 38, '砂漠の天然水筒＋塩で甘くなる対比効果＋トマト以上のリコピン！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'スイカをそのまま と 塩ひとつまみ で食べ比べてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '塩で甘味がパッと強くなる味覚の対比効果を、家族みんなで実験してね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('すいかのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
