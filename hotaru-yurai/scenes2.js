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

const DEEP_TOPIC = 'ほたるのゆらい';

function fireflySvg(x, y, t, sc = 1) {
  const glow = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 3.1));
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-155" y="-110" width="310" height="220" rx="24" fill="#1b2a47" stroke="${C.blueUi}" stroke-width="4"/>
    <circle cx="52" cy="18" r="${(54 + 14 * glow).toFixed(1)}" fill="#e5ff70" opacity="${(0.35 * glow).toFixed(2)}"/>
    <circle cx="52" cy="18" r="24" fill="#f3ff9c" opacity="${(0.65 + 0.35 * glow).toFixed(2)}"/>
    <ellipse cx="-18" cy="14" rx="54" ry="26" fill="#2c2c34" stroke="#fff" stroke-width="3"/>
    <circle cx="-66" cy="10" r="18" fill="#d94e3f" stroke="#fff" stroke-width="3"/>
    <path d="M-78 -2 Q-98 -22 -114 -16 M-78 18 Q-98 34 -112 28" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
    <text x="0" y="-72" text-anchor="middle" font-size="21" font-weight="900" fill="#f3ff9c">熱くならない超省エネ「冷光」！</text>
    <text x="0" y="92" text-anchor="middle" font-size="19" font-weight="800" fill="#cce7ff">ルシフェリン＋酵素＋酸素＝光！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += fireflySvg(710, 465, t, 1.15);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '電球よりずっとすごい', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '熱くならない光！', { size: 32, w: 900, fill: C.ochre }) +
        ctext(0, 56, '「火垂る」の語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '東日本vs西日本の光方言！', { size: 21, w: 700, fill: C.muted }),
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
    return quizScene(t, 'ホタルの光が、ふつうの電球とぜんぜん違うすごい特徴は？', [
      ['1', '太陽と同じ温度で燃える', 'すごく熱い炎が光ってる？'],
      ['2', '熱を出さず大半を光に変える', '超省エネの「冷光」化学！'],
      ['3', '昼の太陽光を反射してる', '夜にピカッと照り返す？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：「火垂る」の語源＆体の化学発光システム！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('名前のルーツ：火垂る', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -52, '火が垂れる → ほたる！', { size: 30, w: 900, fill: C.ochre }) +
      ctext(0, 18, '夜空に火のしずくがふわっと', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '舞い落ちる美しい姿から命名！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '平安時代の和歌にもたくさん登場', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.accent), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('おしりの化学工場！', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, 'ルシフェリン ＋ 酵素 ＋ 酸素', { size: 26, w: 900, fill: C.accent }) +
        ctext(0, 18, '燃やさず化学反応で光を作る！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, 'だからヤケドせず安全に光れる', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '医療の検査技術にも応用されてるよ', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('ヒミツ2：超省エネ「冷光」＆東4秒 vs 西2秒の光方言！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fff8ec', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('① 白熱電球 vs ホタル', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -48, '白熱電球：熱90%・光10%', { size: 26, w: 800, fill: C.muted }) +
      ctext(0, 22, 'ホタル：ほとんどが光！', { size: 30, w: 900, fill: C.redUi }) +
      ctext(0, 70, 'LEDもびっくりの超省エネ発光', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 132, '自然界のエコライトのお手本！', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
        g(badge('② ゲンジボタルの光方言！', { fill: C.blueUi, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -48, '東日本：ゆったり 4秒おき', { size: 27, w: 900, fill: C.blueUi }) +
        ctext(0, 22, '西日本：せっかち 2秒おき', { size: 27, w: 900, fill: C.redUi }) +
        ctext(0, 70, '中部地方はちょうど中間の3秒！', { size: 24, w: 800, fill: C.accent }) +
        ctext(0, 132, '日本の大地（フォッサマグナ）が境目', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('はかせの まめちしき：光のラブレター＆きれいな川の証！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '成虫のホタルは、なんと「水だけ」を飲んで約2週間を生きるよ！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, '光のリズムは「ここにいるよ！」と相手を見つける大切なラブレター！', { size: 26, w: 800, fill: C.ink }) +
      ctext(0, 22, '幼虫が育つにはきれいな川とカワニナ（貝）が必要＝豊かな自然の証！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, 'ホタルが舞う川をみんなで守っていくことがとっても大切なんだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② ほとんど熱を出さず、エネルギーの大半を光に変える！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '超省エネ「冷光」の化学パワー＋東4秒・西2秒の光の方言！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '夏の夜にホタルを見たら、点滅リズムをそっと数えてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '※強いライトを当てず、暗いままやさしく観察してホタルを守ろうね！', { size: 23, w: 700, fill: C.redUi }),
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
    out += g(badge('ほたるのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
