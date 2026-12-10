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

const DEEP_TOPIC = 'ごきげんようのゆらい';

function greetingWheelSvg(x, y, t, sc = 1) {
  const pulse = 1 + 0.05 * Math.sin(t * 2.5);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <circle cx="0" cy="0" r="88" fill="#fff8ec" stroke="${C.ochre}" stroke-width="5" stroke-dasharray="10 6"/>
    <g transform="scale(${pulse.toFixed(3)})">
      <circle cx="0" cy="0" r="56" fill="${C.accent}"/>
      <text x="0" y="-8" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">ごきげん</text>
      <text x="0" y="18" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">よう！</text>
    </g>
    <rect x="-152" y="-92" width="96" height="34" rx="14" fill="#fff" stroke="${C.redUi}" stroke-width="3.5"/>
    <text x="-104" y="-70" text-anchor="middle" font-size="17" font-weight="900" fill="${C.redUi}">おはよう</text>
    <rect x="56" y="-92" width="96" height="34" rx="14" fill="#fff" stroke="${C.ochre}" stroke-width="3.5"/>
    <text x="104" y="-70" text-anchor="middle" font-size="17" font-weight="900" fill="${C.ochre}">こんにちは</text>
    <rect x="-152" y="58" width="96" height="34" rx="14" fill="#fff" stroke="${C.blueUi}" stroke-width="3.5"/>
    <text x="-104" y="80" text-anchor="middle" font-size="17" font-weight="900" fill="${C.blueUi}">こんばんは</text>
    <rect x="56" y="58" width="96" height="34" rx="14" fill="#fff" stroke="${C.accent}" stroke-width="3.5"/>
    <text x="104" y="80" text-anchor="middle" font-size="17" font-weight="900" fill="${C.accent}">さようなら</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += greetingWheelSvg(710, 465, t, 1.15);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.accent, sw: 4, rx: 24 }) +
        ctext(0, -68, '朝・昼・晩・別れぎわ', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '全部OKの万能語！？', { size: 31, w: 900, fill: C.accent }) +
        ctext(0, 56, '仏教の思いやり語源＆', { size: 23, w: 800, fill: C.ochre }) +
        ctext(0, 96, '幸せを願うあいさつの歴史', { size: 21, w: 700, fill: C.muted }),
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
    return quizScene(t, '「ごきげんよう」の「機嫌」は、もともとは何の言葉だった？', [
      ['1', 'お殿さまの早口ことば', '江戸の遊びから生まれた？'],
      ['2', '仏教で人を思いやる言葉', '相手の心を気遣う深い語源！'],
      ['3', '晴れと雨を表す天気語', '空の様子を聞く言葉だった？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：仏教の思いやり「譏嫌（きげん）」が語源！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('仏教語：譏嫌（きげん）', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -52, '人が嫌がることを避ける！', { size: 28, w: 900, fill: C.ochre }) +
      ctext(0, 18, '相手の気持ちをそっと思いやる', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '優しい心づかいがもとの意味！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, 'のち「体調・気分」を表す言葉へ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.accent), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('ご機嫌 ＋ よう（良く）！', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, '「よい調子でありますように」', { size: 26, w: 900, fill: C.accent }) +
        ctext(0, 18, '体も心も元気でいてね！と', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '相手の幸せを祈るあいさつに！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 130, '丁寧さと温かさのかたまりだよ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('S', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（culture）
SCENES.push({
  id: 'culture',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：江戸の万能あいさつ＆英語とのステキな共通点！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
      g(badge('江戸時代の超万能ワード', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -48, 'おはよう・こんにちは・さようなら', { size: 24, w: 900, fill: C.accent }) +
      ctext(0, 22, '時間帯を選ばず、武士も町人も', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 66, '毎日みんなが使っていたよ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '手紙の結びにも大活躍だったんだ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
        g(badge('英語：Have a nice day!', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -48, '「よい1日を過ごしてね！」', { size: 28, w: 900, fill: C.blueUi }) +
        ctext(0, 22, '日本のごきげんようと同じく', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 66, '相手の幸せを願う世界共通の心！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, 'あいさつは心を結ぶ魔法だね', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('はかせの まめちしき：女学校で広まり「お大事に」にも！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 30 }) +
      ctext(0, -135, '明治時代の女学校で「美しい標準のあいさつ」として定着！', { size: 30, w: 900, fill: C.ochre }) +
      ctext(0, -52, 'それで「お嬢さま言葉」の上品なイメージが現代まで続いているんだよ！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'さらに昔は、風邪をひいた人へ「お大事に」の意味でも使われていたんだ！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 106, '会うときも別れるときも相手を思いやる、日本語の素敵な宝物だね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 仏教で「人の気持ちを思いやる」意味の言葉（譏嫌）！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '朝昼晩・別れぎわ全部OK！相手の幸せを願う優しい日本語の宝物！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '家族や友だちと別れるとき、笑顔で「ごきげんよう！」と言ってみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, 'いつもとちょっと違うやさしいあいさつに、お互いほっこり笑顔になれるよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('ごきげんようのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
