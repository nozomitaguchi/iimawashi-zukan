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

const DEEP_TOPIC = 'ひざをうつ';

function ahaBulbSvg(x, y, t, sc = 1) {
  const glow = 0.65 + 0.35 * Math.sin(t * 4);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <circle cx="0" cy="-24" r="78" fill="#ffe985" opacity="${(0.35 * glow).toFixed(2)}"/>
    <path d="M-46 -28 C-46 -78 46 -78 46 -28 C46 2 24 14 22 36 L-22 36 C-24 14 -46 2 -46 -28 Z" fill="#ffd94a" stroke="${C.ink}" stroke-width="5"/>
    <rect x="-20" y="38" width="40" height="16" rx="6" fill="#99a8b5" stroke="${C.ink}" stroke-width="4"/>
    <rect x="-14" y="56" width="28" height="12" rx="6" fill="#7c8b99" stroke="${C.ink}" stroke-width="4"/>
    <path d="M-12 -18 L0 -34 L12 -18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <path d="M0 -98 L0 -116 M68 -74 L84 -86 M-68 -74 L-84 -86 M84 -16 L104 -16 M-84 -16 L-104 -16" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round"/>
    <text x="0" y="102" text-anchor="middle" font-size="24" font-weight="900" fill="${C.redUi}">ピカッ！アハ体験！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += ahaBulbSvg(710, 470, t, 1.15);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '「なるほど！」の瞬間', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, 'なぜポンッと叩く？', { size: 33, w: 900, fill: C.ochre }) +
        ctext(0, 56, '畳の暮らしの語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, 'アハ体験の脳科学！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '「あっ、わかった！」とひらめいた瞬間、脳の中で起きる現象は？', [
      ['1', '脳の中に豆電球が光る', '本当にピカッと電気が出る？'],
      ['2', '膝と手のひらが磁石みたい', 'カチッと引き寄せられる？'],
      ['3', '記憶がつながり快感物質が出る', 'ごほうびパワーで体もポン！'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：畳の暮らしから生まれた「ポンッ！」の仕草！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f4fbf4', stroke: C.accent, sw: 4, rx: 28 }) +
      g(badge('昔の日本＝畳の生活', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -52, '正座・あぐらで座って話す！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, 18, '手のすぐ下に自分の膝がある', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '「おおっ、名案！」でポンッ！', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 130, '感動が自然と手の動きに出たよ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.ochre), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('深く納得・ひらめく！', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, '「思わず膝を打つ！」', { size: 32, w: 900, fill: C.ochre }) +
        ctext(0, 18, '① すばらしい名案がひらめく', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, '② 話に深く感心してうなずく', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '心の感動が体にあふれる日本語', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('B', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（brain）
SCENES.push({
  id: 'brain',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：脳科学の「アハ体験」＆ごほうび物質！', { fill: C.redUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 445, { fill: '#fffaf2', stroke: C.redUi, sw: 4, rx: 32 }) +
      ctext(0, -162, 'バラバラの記憶がカチッとつながる「アハ体験」！', { size: 28, w: 900, fill: C.redUi }) +
      g(card(310, 210, { fill: '#fff', stroke: C.blueUi, sw: 3.5, rx: 20 }) +
        ctext(0, -45, 'モヤモヤ考え中', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 16, '記憶のピースが', { size: 22, w: 800, fill: C.ink }) +
        ctext(0, 56, 'あちこちにバラバラ', { size: 22, w: 800, fill: C.ink }), { x: -375, y: 20 }) +
      g(arrowH(56, C.ochre), { x: -188, y: 20 }) +
      g(card(310, 210, { fill: '#fff8dc', stroke: C.ochre, sw: 4, rx: 20 }) +
        ctext(0, -45, 'カチッと結合！', { size: 26, w: 900, fill: C.ochre }) +
        ctext(0, 16, '「あっ、わかった！」', { size: 24, w: 900, fill: C.redUi }) +
        ctext(0, 56, '神経回路が一気につながる', { size: 20, w: 700, fill: C.ink }), { x: 0, y: 20 }) +
      g(arrowH(56, C.redUi), { x: 188, y: 20 }) +
      g(card(310, 210, { fill: '#fff3ef', stroke: C.redUi, sw: 3.5, rx: 20 }) +
        ctext(0, -45, 'ごほうび物質！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 16, 'ドーパミンがあふれ', { size: 22, w: 900, fill: C.accent }) +
        ctext(0, 56, 'うれしくて膝をポン！', { size: 22, w: 800, fill: C.ink }), { x: 375, y: 20 }) +
      ctext(0, 174, 'アハ体験で覚えたことは、脳に強く記憶されやすいんだよ！', { size: 23, w: 800, fill: C.ink }),
      { x: 960, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += kidShow('S', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：アルキメデスの「ユリイカ！」', { fill: C.blueUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 30 }) +
      ctext(0, -135, 'ギリシャの大科学者・アルキメデス（約2200年前）', { size: 30, w: 900, fill: C.blueUi }) +
      ctext(0, -52, 'お風呂に入ったとき「あふれた水の量＝体の体積だ！」と大ひらめき！', { size: 26, w: 800, fill: C.ink }) +
      ctext(0, 22, 'うれしすぎて「ユリイカ（見つけた）！」と叫んで飛び出した伝説！', { size: 28, w: 900, fill: C.redUi }) +
      ctext(0, 106, '世界の大発見も、みんな「膝を打つ」ひらめきの瞬間から生まれるんだね！', { size: 24, w: 700, fill: C.muted }),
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
    o += g(badge('せいかいは 3ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '③ バラバラだった記憶が一瞬でつながり、快感物質が出る！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '「アハ体験」のうれしさが思わず手のひらからポンッとあふれるよ！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, 'クイズや問題が解けたら、ポンッと膝を叩いて脳をほめよう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, '体で「わかった！」を喜ぶほど、記憶が定着して学びがもっと楽しくなるよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('ひざをうつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
