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

const DEEP_TOPIC = 'ひまわりのゆらい';

function sunflowerSvg(x, y, t, sc = 1) {
  const rot = Math.sin(t * 1.8) * 6;
  let petals = '';
  for (let i = 0; i < 16; i++) {
    petals += `<ellipse cx="0" cy="-76" rx="16" ry="34" fill="${i % 2 ? '#ffd230' : '#ffbe18'}" stroke="${C.ochre}" stroke-width="2.5" transform="rotate(${i * 22.5})"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <line x1="0" y1="30" x2="0" y2="112" stroke="${C.accent}" stroke-width="11" stroke-linecap="round"/>
    <g transform="translate(0 -6) rotate(${rot.toFixed(1)})">
      ${petals}
      <circle cx="0" cy="0" r="46" fill="#6b3e1f" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="-16" cy="-14" r="4" fill="#d99a4e"/><circle cx="16" cy="-14" r="4" fill="#d99a4e"/>
      <circle cx="0" cy="0" r="4" fill="#d99a4e"/><circle cx="-18" cy="14" r="4" fill="#d99a4e"/><circle cx="18" cy="14" r="4" fill="#d99a4e"/>
    </g>
    <text x="0" y="130" text-anchor="middle" font-size="20" font-weight="900" fill="${C.ochre}">満開になると「東向き」で固定！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += sunflowerSvg(710, 455, t, 1.05);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '太陽を追うはずなのに', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '満開は回らない！？', { size: 31, w: 900, fill: C.ochre }) +
        ctext(0, 56, '東向き作戦の植物科学＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, 'フィボナッチらせんの謎！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, 'ひまわりが本当に太陽を追いかけて動くのは、いつごろ？', [
      ['1', '成長中の「つぼみ」のころ', 'ホルモンで茎が伸びて首振り！'],
      ['2', '満開になったあとだけ', '大きな花びらで回転する？'],
      ['3', '雨の日だけクルクル回る', '水滴の重さで回っている？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：つぼみ期に太陽を追う「植物ホルモン」の科学！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('つぼみ期：朝（東）→夕（西）', { fill: C.ochre, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
      ctext(0, -52, '日陰側の茎がぐーんと伸びる！', { size: 26, w: 900, fill: C.ochre }) +
      ctext(0, 18, '成長ホルモン「オーキシン」が', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '反対側を伸ばし太陽へ首を向ける', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 130, '夜のうちにまた東へ戻るんだよ！', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.accent), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('日回り（ひまわり）の名前に！', { fill: C.accent, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -52, '英語でも Sunflower！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 18, '太陽をたっぷり浴びて光合成し', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, 'ぐんぐん背を伸ばす作戦なんだ！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '江戸時代に日本へ伝わったよ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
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
    o += g(badge('ヒミツ2：満開は「東向き」固定！ハチを呼ぶすごい作戦', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fff8ec', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('満開の花 ＝ 東向き固定！', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -48, '茎の成長が止まりピタッと固定', { size: 26, w: 900, fill: C.ochre }) +
      ctext(0, 22, '朝日の当たる「東」を向くことで', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 66, '誰よりも早く花をポカポカに！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 130, 'わざわざ東向きを選ぶ理由がある', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(86, C.redUi), { x: 960, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('ハチが5倍も集まる！', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -48, '朝の暖かい花に虫が殺到！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 22, '西向きに実験で向けた花より', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 66, '東向きのほうが受粉が大成功！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 130, 'サイエンス誌にも載った大発見', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('はかせの まめちしき：1000個の花束＆数学「フィボナッチ」！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 30 }) +
      ctext(0, -135, 'ひまわりの大きな1輪 ＝ じつは1000個以上の小さな花の集合！', { size: 29, w: 900, fill: C.blueUi }) +
      ctext(0, -52, '茶色い真ん中にある1つ1つの小さな花が、ぜんぶ1粒ずつの種になるよ！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'しかも種のらせん数は「21・34・55」など隙間ゼロの「フィボナッチ数列」！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 106, 'ひまわりは自然界で一番美しい数学を咲かせるスーパー植物なんだね！', { size: 24, w: 700, fill: C.muted }),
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
    o += g(badge('せいかいは 1ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '① まだ成長している「つぼみ」のころだけ！', { size: 36, w: 900, fill: C.redUi }) +
      ctext(0, 38, '満開では東向きに固定してハチを呼ぶ＋種のフィボナッチらせん！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '夏に満開のひまわりを見たら、東を向いているか確かめよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, 'さらに花の真ん中のきれいならせん模様も、ぜひじっくり観察してみてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('ひまわりのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
