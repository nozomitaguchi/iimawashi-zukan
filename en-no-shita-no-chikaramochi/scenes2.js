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

const DEEP_TOPIC = 'えんのしたのちからもち';

function underfloorSvg(x, y, t, sc = 1) {
  const wind = (t * 55) % 80;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-125" y="-58" width="250" height="32" rx="6" fill="#d9a066" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="-92" y="-26" width="24" height="72" fill="#b37840" stroke="${C.ink}" stroke-width="4"/>
    <rect x="-12" y="-26" width="24" height="72" fill="#b37840" stroke="${C.ink}" stroke-width="4"/>
    <rect x="68" y="-26" width="24" height="72" fill="#b37840" stroke="${C.ink}" stroke-width="4"/>
    <ellipse cx="-80" cy="52" rx="22" ry="12" fill="#8f9aa3" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="0" cy="52" rx="22" ry="12" fill="#8f9aa3" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="80" cy="52" rx="22" ry="12" fill="#8f9aa3" stroke="${C.ink}" stroke-width="3.5"/>
    <line x1="-132" y1="62" x2="132" y2="62" stroke="#6b4b2a" stroke-width="6"/>
    <path d="M${(-125 + wind).toFixed(1)} 10 Q${(-95 + wind).toFixed(1)} -4 ${(-65 + wind).toFixed(1)} 10" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
    <path d="M${(-35 + wind).toFixed(1)} 24 Q${(-5 + wind).toFixed(1)} 10 ${(25 + wind).toFixed(1)} 24" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
    <text x="0" y="102" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">床下の風通し＋石場建てで家を守る！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += underfloorSvg(705, 475, t, 0.98);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, 'なぜわざわざ', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '「縁の下」を作る！？', { size: 30, w: 900, fill: C.ochre }) +
        ctext(0, 56, '湿気を逃がす高床通気＆', { size: 23, w: 800, fill: C.blueUi }) +
        ctext(0, 96, '地震に強い石場建て工学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '昔の日本の家に床を高く上げた「縁の下」がある大きな理由は？', [
      ['1', '忍者が隠れる秘密基地', '休む場所にするため？'],
      ['2', '風を通し柱の腐敗を防ぐ', '湿気を逃がす伝統建築！'],
      ['3', '水に浮かんで川を渡る', '船のかわりにするため？'],
    ]);
  }
});

// 3. ヒミツ1：ことわざの由来（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：見えない場所で家全体を支える柱と土台！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('暗くて目立たないけれど…', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '重たい屋根・柱・人を支える！', { size: 28, w: 900, fill: C.ochre }) +
      ctext(0, 16, '縁側の下は誰も注目しない暗い場所', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, 'でもここが崩れたら家ごと倒れる！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 120, '陰でみんなを支える大切な働きだよ', { size: 23, w: 800, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('日本の気候が生んだ名設計！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, 'ヨーロッパの石の家とは別世界！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 16, '雨が多くてジメジメし、地震も多い', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '日本の自然に合わせた高床デザイン！', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 120, '2つのすごい科学が隠れているよ！', { size: 24, w: 900, fill: C.redUi }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：通気＆石場建て免震（architecture）
SCENES.push({
  id: 'architecture',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：湿気を逃がす通気＆地震に強い「石場建て」！', { fill: C.blueUi, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('科学① 高床通気で木材を守る', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '地面から離して風を通す！', { size: 30, w: 900, fill: C.blueUi }) +
      ctext(0, 6, '地面の湿気が木に直接触れないから', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 58, '腐朽菌・カビ・シロアリを強力ガード！', { size: 24, w: 900, fill: C.accent }) +
      ctext(0, 114, '夏の涼しい風も床下から取り込めるよ！', { size: 23, w: 800, fill: C.muted }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('科学② 石の上に置く「石場建て」', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '釘で固定しない天然の免震！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 6, '束石（つかいし）の上に柱をそっと置く', { size: 24, w: 900, fill: C.ink }) +
        ctext(0, 58, '大地震が来ると石の上で少し滑って', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 114, '激しい揺れの力を逃がして折れにくくする！', { size: 23, w: 900, fill: C.accent }),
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
    o += g(badge('はかせの まめちしき：千年建つお寺の土台＆縁の下の舞！', { fill: C.accent, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '千年建ち続ける日本の木造寺院も、縁の下の通気と石場建てが土台！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, -52, 'また江戸時代には「縁の下の舞」という人知れず頑張る言葉もあったよ！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, '縁の下の柱1本1本が助け合うように、社会も裏方さんの力が支えているね！', { size: 24, w: 900, fill: C.ochre }) +
      ctext(0, 106, '見えない場所の工夫が家もチームも長く守る、日本ならではの深い知恵だよ！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 風を通して湿気を逃がし、柱が腐るのを防ぐため！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '高床通気で木材を守る知恵＋石場建てで地震を逃がす伝統建築工学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '古民家やお寺を見かけたら、床下の柱と石の土台を見てみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '普段見えない所で支えてくれる家族や仲間にも「ありがとう」を伝えてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('えんのしたのちからもち', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
