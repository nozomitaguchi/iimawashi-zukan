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

const DEEP_TOPIC = 'はながたかい';

function tenguMaskSvg(x, y, t, sc = 1) {
  const nod = Math.sin(t * 2.2) * 4;
  return `<g transform="translate(${x} ${y}) scale(${sc}) rotate(${nod.toFixed(1)})">
    <ellipse cx="0" cy="0" rx="82" ry="96" fill="#d94e3f" stroke="${C.ink}" stroke-width="5"/>
    <path d="M-56 -32 Q-30 -52 -12 -32" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
    <path d="M12 -32 Q30 -52 56 -32" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="-32" cy="-12" r="14" fill="#fff" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="-32" cy="-12" r="6" fill="${C.ink}"/>
    <circle cx="32" cy="-12" r="14" fill="#fff" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="32" cy="-12" r="6" fill="${C.ink}"/>
    <path d="M-24 46 Q0 62 24 46" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <rect x="-12" y="-12" width="128" height="32" rx="16" fill="#e65c4c" stroke="${C.ink}" stroke-width="5"/>
    <path d="M-32 -92 L0 -122 L32 -92 Z" fill="${C.ink}"/>
    <circle cx="0" cy="-102" r="7" fill="#f5c842"/>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += tenguMaskSvg(710, 480, t, 1.18);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '誇らしいときに', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, 'なぜ「鼻が高い」？', { size: 34, w: 900, fill: C.redUi }) +
        ctext(0, 56, '伝説の天狗のヒミツ＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '自信がわく姿勢の心理学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '昔の日本で「鼻が高い」と深く結びついていた存在は？', [
      ['1', '自慢好きな長い鼻の「天狗」', '強さを誇る伝説の妖怪！'],
      ['2', 'お花が好きな長い鼻のゾウ', '長い鼻をゆらして誇らしい？'],
      ['3', '空を飛ぶ龍の長いひげ', 'ヒゲがピンと上を向く？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：顔を上げる誇らしい姿＆天狗の長い鼻！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fff8f4', stroke: C.redUi, sw: 4, rx: 28 }) +
      g(badge('伝説の天狗（てんぐ）', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      tenguMaskSvg(-15, 22, t, 0.96),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.accent), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('明るい「誇らしい」言葉に！', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -56, '顔を上げて胸を張る姿！', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 14, '「おかげで鼻が高いよ！」と', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 58, '家族や仲間の活躍を喜ぶ表現へ', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 128, '自信と喜びを伝えることわざ', { size: 22, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('K', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（body）
SCENES.push({
  id: 'body',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：姿勢をピンと伸ばすと自信がわく心理学！', { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f4f6f9', stroke: '#8c99a8', sw: 4, rx: 28 }) +
      g(badge('しょんぼり姿勢', { fill: '#8c99a8', color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -48, '背中が丸く・下を向く', { size: 30, w: 900, fill: '#5b6775' }) +
      ctext(0, 22, '呼吸が浅くなり、脳も', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 64, '「元気がないかも…」と感じやすい', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '心の状態はすぐ姿勢に出るよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(86, C.redUi), { x: 960, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) });
      o += g(
        card(540, 445, { fill: '#fff8ec', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('胸を張るシャン姿勢！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -48, 'アゴと胸をスッと上げる！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 22, '姿勢を変えるだけで脳が', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 64, '「よし、できるぞ！」と前向きに！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 130, '体から心を元気にする心理学ワザ', { size: 21, w: 700, fill: C.accent }),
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
    o += g(badge('はかせの まめちしき：「鼻」のことわざ3きょうだい！', { fill: C.blueUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 30 }) +
      ctext(0, -155, '自信と謙虚さのバランスを教えてくれる3つの言葉！', { size: 28, w: 900, fill: C.blueUi }) +
      g(card(330, 225, { fill: '#fff', stroke: C.accent, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '鼻が高い', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 18, '誇らしくてうれしい！', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, '明るい自信の表現', { size: 20, w: 700, fill: C.muted }), { x: -370, y: 24 }) +
      g(card(330, 225, { fill: '#fff', stroke: C.ochre, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '天狗になる', { size: 30, w: 900, fill: C.ochre }) +
        ctext(0, 18, 'いばりすぎに注意！', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, '自慢しすぎの戒め', { size: 20, w: 700, fill: C.muted }), { x: 0, y: 24 }) +
      g(card(330, 225, { fill: '#fff', stroke: C.redUi, sw: 3.5, rx: 20 }) +
        ctext(0, -48, '鼻を折られる', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 18, '油断して失敗する！', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 68, '謙虚さを思い出す', { size: 20, w: 700, fill: C.muted }), { x: 370, y: 24 }),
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
      ctext(0, -34, '① 自分の力を自慢する、長い鼻の「天狗」！', { size: 36, w: 900, fill: C.redUi }) +
      ctext(0, 38, '顔を上げて胸を張る誇らしい姿＋天狗の長い鼻＝「鼻が高い」！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'がんばった日は胸を張って「よくやった！」と自分をほめよう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, '姿勢をピンと伸ばすだけで、心までキラキラ元気に変わるよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('はながたかい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
