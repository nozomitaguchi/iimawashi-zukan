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

const DEEP_TOPIC = 'ちくわのゆらい';

function chikuwaSvg(x, y, t, sc = 1) {
  const rot = Math.sin(t * 2.2) * 5;
  return `<g transform="translate(${x} ${y}) scale(${sc}) rotate(${rot.toFixed(1)})">
    <path d="M-92 -42 L78 -42 A34 42 0 0 1 78 42 L-92 42 Z" fill="#f5e7cf" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="-10" cy="-2" rx="64" ry="26" fill="#c97a36" opacity="0.82"/>
    <ellipse cx="-92" cy="0" rx="28" ry="42" fill="#fff7ea" stroke="${C.ink}" stroke-width="5"/>
    <ellipse cx="-92" cy="0" rx="13" ry="20" fill="#7c5636" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M-126 0 L-100 0" stroke="${C.accent}" stroke-width="7" stroke-linecap="round"/>
    <text x="0" y="88" text-anchor="middle" font-size="21" font-weight="900" fill="${C.ochre}">竹の棒を抜いた「竹の輪」だよ！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += chikuwaSvg(710, 470, t, 1.15);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '真ん中にポッカリ穴！', { size: 27, w: 900, fill: C.ink }) +
        ctext(0, -10, 'なぜ開いているの？', { size: 32, w: 900, fill: C.ochre }) +
        ctext(0, 56, '竹の輪の語源＆中まで焼ける', { size: 22, w: 800, fill: C.accent }) +
        ctext(0, 96, '熱の物理と元祖かまぼこ！', { size: 21, w: 700, fill: C.muted }),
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
    return quizScene(t, 'ちくわの穴の理由で、名前の語源にもなった植物は？', [
      ['1', 'すり身を巻いて焼いた「竹」', '切り口が竹の輪そっくり！'],
      ['2', '穴がいっぱいの「レンコン」', '丸い穴をマネして作った？'],
      ['3', 'ストローみたいな「ねぎ」', 'ねぎの茎で穴をあけた？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：竹の棒に巻いて焼いた「竹の輪（竹輪）」！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('竹の棒にクルクル巻く！', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      chikuwaSvg(0, 18, t, 1.0),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.accent), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('竹の輪 ＝ ちくわ！', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, '竹を抜くと切り口がそっくり！', { size: 26, w: 900, fill: C.accent }) +
        ctext(0, 18, '平安時代の「蒲鉾（かまぼこ）」は', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 62, 'ガマの穂に似た棒つき型だったよ！', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 130, 'ちくわこそ元祖かまぼこの姿なんだ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('S', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（physics）
SCENES.push({
  id: 'physics',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：中までムラなく焼ける「熱伝導」＆焼き目の化学！', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
      g(badge('① 穴があるから素早く焼ける！', { fill: C.redUi, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
      ctext(0, -48, '外＋中の両側から熱が入る！', { size: 27, w: 900, fill: C.redUi }) +
      ctext(0, 22, '丸い塊だと中まで焼くのに時間が', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 66, 'かかるけど、筒状なら一瞬で均一！', { size: 23, w: 800, fill: C.ink }) +
      ctext(0, 130, 'ドーナツの穴と同じ熱の物理だよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('② こんがり焼き目の化学', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -48, 'メイラード反応で香りUP！', { size: 28, w: 900, fill: C.ochre }) +
        ctext(0, 22, '魚のタンパク質と糖が熱で反応し', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 66, 'おいしい焼き色と香ばしさが生まれる', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 130, 'おでんのだしも穴からしみこむよ！', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('はかせの まめちしき：板かまぼこの登場で名前が分かれた！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '平安〜室町：棒に巻いた「ちくわ型」＝ かまぼこ！', { size: 30, w: 900, fill: C.accent }) +
      ctext(0, -52, '江戸時代になって、木の板にのせた「板かまぼこ」が大人気になったよ！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'そこで区別するため、元の棒に巻く型を「竹輪かまぼこ」→「ちくわ」と呼んだんだ！', { size: 24, w: 900, fill: C.redUi }) +
      ctext(0, 106, 'ちなみに現代の工場では、衛生的な金属の棒に巻いて自動回転焼きしてるよ！', { size: 23, w: 700, fill: C.muted }),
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
      ctext(0, -34, '① すり身を巻きつけて焼いた「竹」の輪切り！', { size: 36, w: 900, fill: C.redUi }) +
      ctext(0, 38, '竹の輪の語源＋中まで均一に焼ける熱伝導物理＝ちくわの穴の知恵！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'ちくわの穴にキュウリやチーズをつめて、断面を観察してみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '焼き目の香ばしさとプリプリ食感を味わいながら、竹の棒の歴史を思い出してね！', { size: 22, w: 700, fill: C.accent }),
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
    out += g(badge('ちくわのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
