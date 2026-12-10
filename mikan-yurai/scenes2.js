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

const DEEP_TOPIC = 'みかんのゆらい';

function mikanSvg(x, y, t, sc = 1) {
  const bob = Math.sin(t * 2.5) * 5;
  return `<g transform="translate(${x} ${(y + bob).toFixed(1)}) scale(${sc})">
    <ellipse cx="0" cy="8" rx="92" ry="76" fill="#ff9429" stroke="${C.ink}" stroke-width="5"/>
    <path d="M-42 -58 Q0 -76 42 -58" fill="none" stroke="#ffd27d" stroke-width="5" stroke-linecap="round"/>
    <path d="M-24 -64 L0 -78 L24 -64 L0 -54 Z" fill="${C.accent}" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M0 -68 Q34 -96 66 -74 Q36 -54 0 -68 Z" fill="#63b85b" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="-42" cy="12" r="5" fill="#d96b14"/><circle cx="38" cy="24" r="5" fill="#d96b14"/><circle cx="14" cy="-16" r="4" fill="#d96b14"/>
    <text x="0" y="114" text-anchor="middle" font-size="21" font-weight="900" fill="${C.ochre}">蜜のように甘い柑橘＝蜜柑！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += mikanSvg(710, 470, t, 1.12);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '白いスジをとると損！？', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '栄養が実の数十倍！', { size: 31, w: 900, fill: C.redUi }) +
        ctext(0, 56, '「蜜柑」の語源＆もむと', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '甘くなる植物の科学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, 'みかんの実にくっついている「白いスジ」の正体は？', [
      ['1', '水と栄養の通り道（維管束）', 'ビタミンPが実の数十倍！'],
      ['2', '虫よけのクモの糸みたいな膜', '虫を防ぐバリアネット？'],
      ['3', '寒さを防ぐ砂糖のかたまり', '甘い霜みたいなカバー？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：「蜜柑」の語源＆世界へ羽ばたいた温州みかん！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('蜜柑（みっかん）→ みかん', { fill: C.ochre, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
      ctext(0, -52, 'はち蜜みたいに甘い柑橘！', { size: 28, w: 900, fill: C.ochre }) +
      ctext(0, 18, '江戸時代には紀州みかんが大流行', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '冬のビタミンの大スターに！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '「蜜」の漢字が甘さの証拠だよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.accent), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('鹿児島生まれ：温州みかん', { fill: C.accent, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -52, '種なし＆手でスッとむける！', { size: 27, w: 900, fill: C.accent }) +
        ctext(0, 18, '約400年前に薩摩（鹿児島）で誕生', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 62, '海外でも「SATSUMA」と呼ばれ人気！', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 130, '日本の誇るスーパーフルーツだよ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('S', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：白いスジの栄養パワー＆皮のリモネン科学！', { fill: C.redUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fff8ec', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('① 白いスジ（維管束）の秘密', { fill: C.ochre, color: '#fff', size: 22, pad: 16 }), { x: 0, y: -175 }) +
      ctext(0, -48, 'ビタミンPが実の数十倍！', { size: 28, w: 900, fill: C.redUi }) +
      ctext(0, 22, '実へ水と栄養を運んだ大切な管', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 66, '血管を強くし食物繊維もたっぷり！', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 130, 'そのまま一緒に食べると超おトク', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('② 皮の香り「リモネン」', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -48, '油を溶かす天然洗剤パワー！', { size: 27, w: 900, fill: C.accent }) +
        ctext(0, 22, '皮のツブツブに詰まったオイルは', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 66, 'リラックス効果＆お掃除にも大活躍！', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 130, '干した皮は「陳皮」で七味に入るよ', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('はかせの まめちしき：みかんを優しくもむと甘くなる科学！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 30 }) +
      ctext(0, -135, 'みかんをそっともむ → 傷を治そうと「クエン酸」を消費！', { size: 29, w: 900, fill: C.ochre }) +
      ctext(0, -52, '砂糖が増えるのではなく、酸っぱさの素「クエン酸」が減る仕組み！', { size: 26, w: 800, fill: C.ink }) +
      ctext(0, 22, '酸味が少なくなるぶん、本来の甘さがグッと引き立っておいしく感じるよ！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 106, '※強くつぶすと傷みやすいので、食べる直前にそっと優しくもんでね！', { size: 23, w: 700, fill: C.muted }),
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
      ctext(0, -34, '① 栄養や水を運ぶ通り道（維管束）で、ビタミンがたっぷり！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '白いスジも皮のリモネンもぜんぶ宝物＝冬の栄養カプセル！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'みかんを食べるとき、白いスジも少しいっしょに食べてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '皮をむいたときのさわやかなリモネンの香りも、ぜひ深呼吸して楽しんでね！', { size: 22, w: 700, fill: C.accent }),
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
    out += g(badge('みかんのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
