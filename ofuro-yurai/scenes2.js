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

const DEEP_TOPIC = 'おふろのゆらい';

function bathPhysicsSvg(x, y, t, sc = 1) {
  const steam = (t * 28) % 34;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-112 -4 L112 -4 L96 58 Q0 72 -96 58 Z" fill="#d9a066" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="0" cy="-4" rx="112" ry="22" fill="#8fd3ff" stroke="${C.ink}" stroke-width="4.5"/>
    <path d="M-54 ${(-26 - steam * 0.4).toFixed(1)} Q-64 ${(-48 - steam * 0.4).toFixed(1)} -48 ${(-66 - steam * 0.4).toFixed(1)}" fill="none" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round" opacity="${(1 - steam / 42).toFixed(2)}"/>
    <path d="M0 ${(-32 - steam * 0.4).toFixed(1)} Q-10 ${(-54 - steam * 0.4).toFixed(1)} 6 ${(-72 - steam * 0.4).toFixed(1)}" fill="none" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round" opacity="${(1 - steam / 42).toFixed(2)}"/>
    <path d="M54 ${(-26 - steam * 0.4).toFixed(1)} Q44 ${(-48 - steam * 0.4).toFixed(1)} 60 ${(-66 - steam * 0.4).toFixed(1)}" fill="none" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round" opacity="${(1 - steam / 42).toFixed(2)}"/>
    <text x="0" y="34" text-anchor="middle" font-size="21" font-weight="900" fill="#fff">温熱×水圧×浮力！</text>
    <text x="0" y="102" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">湯船で体重は約10分の1に！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += bathPhysicsSvg(705, 475, t, 1.0);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '昔のお風呂はなんと', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '「サウナ」だった！？', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 56, '温熱・水圧・浮力の3大物理＆', { size: 22, w: 800, fill: C.blueUi }) +
        ctext(0, 96, '寝る90分前・40℃の睡眠科学！', { size: 21, w: 700, fill: C.muted }),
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
    return quizScene(t, '平安や鎌倉時代の「おふろ」は、どんな入り方だった？', [
      ['1', '湯気を浴びる「蒸し風呂」', '今でいうサウナだった！'],
      ['2', '冷たい川への水浴び', '川に飛びこむだけ？'],
      ['3', '砂に体をうめる砂風呂', '海辺の砂だけだった？'],
    ]);
  }
});

// 3. ヒミツ1：室（むろ）の語源（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：語源は密閉した部屋「室（むろ）」！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('平安〜鎌倉時代の「ふろ」', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「室（むろ）」→「ふろ」！', { size: 32, w: 900, fill: C.ochre }) +
      ctext(0, 16, 'お湯を大量にわかす薪が貴重だったため', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '湯気を閉じこめた「蒸し風呂」が主流！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 120, '※湯船につかるのは「湯（ゆ）」と呼んだよ', { size: 22, w: 700, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.blueUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
        g(badge('江戸時代の銭湯で大合体！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, 'たっぷりのお湯につかる文化！', { size: 29, w: 900, fill: C.blueUi }) +
        ctext(0, 16, '江戸の町で「銭湯」が大ブームになり', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '湯船につかるスタイルが「お風呂」に！', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, 120, '実は湯船にはすごい3大物理があるよ！', { size: 24, w: 900, fill: C.redUi }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：3大物理作用（physics）
SCENES.push({
  id: 'physics',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：疲れが取れる「温熱・水圧・浮力」の3大物理！', { fill: C.blueUi, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
      g(badge('① 温熱作用 ＆ ② 水圧作用', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '① 温熱：血管が広がり血流UP！', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, -4, '疲れの物質が流れて新陳代謝アップ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 56, '② 水圧：全身にやさしい圧力！', { size: 26, w: 900, fill: C.blueUi }) +
      ctext(0, 114, '足にたまった血液を心臓へ押し戻すよ！', { size: 24, w: 800, fill: C.accent }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
        g(badge('③ 浮力作用：体重が約10分の1！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, 'アルキメデスの原理の癒やし！', { size: 29, w: 900, fill: C.blueUi }) +
        ctext(0, 6, '肩までつかると体重が約1/10に軽くなり', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, '1日中体を支えた筋肉・関節がふわっと解放！', { size: 24, w: 900, fill: C.accent }) +
        ctext(0, 114, 'シャワーだけでは得られない湯船の魔法だよ！', { size: 23, w: 800, fill: C.redUi }),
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
    o += g(badge('はかせの まめちしき：寝る90分前・40℃の睡眠科学！', { fill: C.accent, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '寝る90分前に約40℃のぬるめのお湯に10〜15分つかると…', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, 'お風呂で一時的に上がった「深部体温」が、上がったあとスーッと低下！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'その体温が下がるタイミングこそ、脳に深い眠りのスイッチが入る瞬間！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '蒸し風呂から進化した日本のお風呂は、物理と睡眠科学が詰まった癒やしだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '① 湯気を浴びて汗をかく「蒸し風呂（室）」だった！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '温熱・水圧・浮力（体重1/10）の3大物理＋寝る90分前の睡眠科学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '今夜お風呂に入ったら、腕や足がフワッと浮く浮力を感じてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '重力から少し解放される心地よさと、ポカポカ温まる3大物理を体感してね！', { size: 22, w: 700, fill: C.accent }),
        { x: 960, y: 605, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 200, 1025, { s: 0.55, start: 0.3, n: 0, bubble: false });
    o += kidShow('S', t, 1720, 1025, { s: 0.55, start: 0.5, n: 1, bubble: false });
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
    out += g(badge('おふろのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
