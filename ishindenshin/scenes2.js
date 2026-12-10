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

const DEEP_TOPIC = 'いしんでんしん';

function lotusMirrorSvg(x, y, t, sc = 1) {
  const glow = 0.65 + 0.35 * Math.sin(t * 2.5);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <circle cx="0" cy="-12" r="72" fill="#ffe6f2" opacity="${glow.toFixed(2)}"/>
    <ellipse cx="0" cy="46" rx="88" ry="18" fill="#5da673" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="-38" cy="14" rx="22" ry="44" fill="#ff9ec4" stroke="${C.ink}" stroke-width="3.5" transform="rotate(-38 -38 14)"/>
    <ellipse cx="38" cy="14" rx="22" ry="44" fill="#ff9ec4" stroke="${C.ink}" stroke-width="3.5" transform="rotate(38 38 14)"/>
    <ellipse cx="-20" cy="4" rx="22" ry="48" fill="#ffb8d4" stroke="${C.ink}" stroke-width="3.5" transform="rotate(-18 -20 4)"/>
    <ellipse cx="20" cy="4" rx="22" ry="48" fill="#ffb8d4" stroke="${C.ink}" stroke-width="3.5" transform="rotate(18 20 4)"/>
    <ellipse cx="0" cy="0" rx="24" ry="54" fill="#ffd6e7" stroke="${C.ink}" stroke-width="4"/>
    <circle cx="0" cy="18" r="14" fill="#ffd230"/>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.redUi}">黙って掲げた1輪のハスの花！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += lotusMirrorSvg(705, 475, t, 1.02);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.accent, sw: 4, rx: 24 }) +
        ctext(0, -68, 'テレパシーじゃなく', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '「1輪の花」の伝説！？', { size: 31, w: 900, fill: C.redUi }) +
        ctext(0, 56, '2500年前の語源「拈華微笑」＆', { size: 22, w: 800, fill: C.accent }) +
        ctext(0, 96, '脳の共感細胞ミラーニューロン！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '以心伝心の由来で、お釈迦さまが言葉のかわりに見せたものは？', [
      ['1', '光りかがやく金の鏡', '鏡に心を映した？'],
      ['2', '1輪のきれいなハスの花', '黙って花を掲げた物語！'],
      ['3', '大きな太鼓の音', '音の響きで伝えた？'],
    ]);
  }
});

// 3. ヒミツ1：拈華微笑の由来（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：2500年前の伝説「拈華微笑（ねんげみしょう）」！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('言葉を使わない説法', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '黙って1輪のハスの花を掲げる', { size: 28, w: 900, fill: C.ochre }) +
      ctext(0, 16, '大勢の弟子たちは「？」と戸惑う', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, 'しかし弟子の摩訶迦葉（まかかしょう）', { size: 24, w: 900, fill: C.accent }) +
      ctext(0, 118, 'ただ1人だけがニッコリ微笑んだ！', { size: 25, w: 900, fill: C.redUi }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('「以心伝心」の誕生！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '心を以て 心に伝える', { size: 32, w: 900, fill: C.accent }) +
        ctext(0, 16, '言葉や文字だけでは伝えきれない', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '深い真理を心から心へ受け継ぐ教え！', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 120, 'それが日常の「通じ合う心」に広まったよ', { size: 22, w: 700, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：ミラーニューロン（brain）
SCENES.push({
  id: 'brain',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：心を映す脳の鏡「ミラーニューロン」！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('1990年代イタリアの大発見', { fill: C.blueUi, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '見るだけで脳が同じ反応！', { size: 30, w: 900, fill: C.blueUi }) +
      ctext(0, 6, '相手の笑顔・おどろき・動きを見ると', { size: 24, w: 900, fill: C.ink }) +
      ctext(0, 58, '自分の脳の神経細胞も鏡みたいに発動！', { size: 24, w: 900, fill: C.redUi }) +
      ctext(0, 114, 'だから言葉なしでも気持ちがわかるんだ', { size: 23, w: 800, fill: C.muted }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('身近なミラーニューロン体験！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '① 笑顔を見ると自分もニコッ！', { size: 26, w: 900, fill: C.accent }) +
        ctext(0, -4, '② あくびがうつっちゃうのも仲間！', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, 56, '③ 映画を見て涙が出る共感パワー！', { size: 26, w: 900, fill: C.blueUi }) +
        ctext(0, 118, '脳に備わった天然の「以心伝心」だね！', { size: 24, w: 900, fill: C.redUi }),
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
    o += g(badge('はかせの まめちしき：犬と人の「種を超えた絆」！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '日本の研究（サイエンス誌）：犬と飼い主が見つめ合うと…', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, '人間と犬、お互いの脳に幸せホルモン「オキシトシン」が増える！', { size: 25, w: 900, fill: C.redUi }) +
      ctext(0, 22, 'お母さんと赤ちゃんの絆と同じ仕組みで、種を超えて心がつながるよ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 106, '2500年前の花の物語と脳の共感パワー、言葉以上の力ってすごいね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 1輪のきれいなハスの花（拈華微笑の伝説）！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '心から心へ伝える語源＋脳のミラーニューロン＆犬と人の絆科学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '家族と目を合わせて、言葉なしでニコッと笑顔を送り合おう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '相手の顔も自然にほころぶ、脳のミラーニューロンの力を感じてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('いしんでんしん', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
