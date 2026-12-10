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

const DEEP_TOPIC = 'みっかぼうず';

function calendarWallSvg(x, y, t, sc = 1) {
  const pulse = 1 + 0.08 * Math.sin(t * 4);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-125" y="-68" width="74" height="88" rx="14" fill="#fff" stroke="${C.accent}" stroke-width="4"/>
    <text x="-88" y="-36" text-anchor="middle" font-size="18" font-weight="900" fill="${C.accent}">1日目</text>
    <circle cx="-88" cy="-4" r="18" fill="none" stroke="${C.accent}" stroke-width="5"/>
    <rect x="-37" y="-68" width="74" height="88" rx="14" fill="#fff" stroke="${C.accent}" stroke-width="4"/>
    <text x="0" y="-36" text-anchor="middle" font-size="18" font-weight="900" fill="${C.accent}">2日目</text>
    <circle cx="0" cy="-4" r="18" fill="none" stroke="${C.accent}" stroke-width="5"/>
    <g transform="translate(88 -24) scale(${pulse.toFixed(2)})">
      <rect x="-37" y="-44" width="74" height="88" rx="14" fill="#fff0f0" stroke="${C.redUi}" stroke-width="5"/>
      <text x="0" y="-12" text-anchor="middle" font-size="18" font-weight="900" fill="${C.redUi}">3日目</text>
      <text x="0" y="24" text-anchor="middle" font-size="26" font-weight="900" fill="${C.redUi}">壁！</text>
    </g>
    <text x="0" y="72" text-anchor="middle" font-size="21" font-weight="900" fill="${C.redUi}">脳の現状維持ブレーキが発動！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += calendarWallSvg(705, 480, t, 1.02);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '意志が弱いんじゃない！', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '3日目の脳ブレーキ！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 56, 'お寺の修行の由来＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '66日習慣化の突破テク！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '「みっかぼうず」とは、もともとどんな人のたとえ？', [
      ['1', '修行を3日でやめた人', '厳しさにギブアップして帰宅！'],
      ['2', '3日ごとに髪をそる人', 'おしゃれなお坊さんの話？'],
      ['3', '3日泊まる旅行のお客', 'お寺の観光ツアーのこと？'],
    ]);
  }
});

// 3. ヒミツ1：お寺の修行の由来（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：頭を丸めたのに3日でギブアップ！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('決意してお寺へ！', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「立派なお坊さんになるぞ！」', { size: 28, w: 900, fill: C.ochre }) +
      ctext(0, 16, '頭を丸めて修行スタート！', { size: 26, w: 800, fill: C.ink }) +
      ctext(0, 62, 'でも朝4時起き・掃除・座禅が超大変', { size: 24, w: 900, fill: C.redUi }) +
      ctext(0, 120, 'たった3日で耐えられず帰宅…！', { size: 24, w: 800, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.redUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('そこから「三日坊主」に！', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '「すぐ飽きてやめる人」のたとえ', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 16, 'でも昔も今も、なぜか「3日目」が', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '一番やめたくなる不思議な壁！', { size: 26, w: 900, fill: C.accent }) +
        ctext(0, 120, 'そこには人間の脳の深い仕組みが！', { size: 23, w: 800, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：ホメオスタシス（psychology）
SCENES.push({
  id: 'psychology',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：脳の現状維持ブレーキ「ホメオスタシス」！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('なぜ脳は変化を嫌うの？', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '「いつも通り」＝安全！', { size: 32, w: 900, fill: C.blueUi }) +
      ctext(0, 6, '脳は新しい習慣を「危険な変化かも」と', { size: 24, w: 900, fill: C.ink }) +
      ctext(0, 58, '自動でブレーキをかける性質があるよ！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 114, '3日目ごろに元の生活へ戻そうとする！', { size: 23, w: 800, fill: C.muted }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('ブレーキを鳴らさない裏ワザ！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '「1日1分だけ」から始める！', { size: 32, w: 900, fill: C.accent }) +
        ctext(0, 6, '小さすぎる一歩なら脳が気づかず', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, '現状維持ブレーキが鳴らないよ！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 114, 'まずは3日の壁をゆる〜く突破しよう！', { size: 24, w: 800, fill: C.blueUi }),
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
    o += g(badge('はかせの まめちしき：習慣化「66日」の科学！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'ロンドン大学の研究：新しい習慣が定着するのは平均「66日」！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, '歯みがきのように無意識でできるようになるまで、約2か月かかるんだ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, 'しかも「1日休んでも次から再開すればOK」という心強い結果も！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 106, '三日坊主は意志の弱さじゃなく脳の防御反応。小さく続ければ勝てるよ！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '① お寺の厳しい修行をたった3日でやめて帰った人！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '3日目の脳ブレーキ（ホメオスタシス）＋習慣化66日＆1日1分作戦！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '続けたいことは「毎日1分だけ」の超小さな目標にしてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, 'カレンダーに3日つづけて丸がついたら、脳の最初の壁を突破した証拠だよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('みっかぼうず', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
