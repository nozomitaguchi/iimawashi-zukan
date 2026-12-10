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

const DEEP_TOPIC = 'ほねをおる';

function boneRemodelSvg(x, y, t, sc = 1) {
  const glow = 0.65 + 0.35 * Math.sin(t * 3.0);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-86 -26 C-108 -36 -116 -10 -96 0 C-116 10 -108 36 -86 26 L86 26 C108 36 116 10 96 0 C116 -10 108 -36 86 -26 Z" fill="#fffdf5" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="-36" cy="0" r="18" fill="${C.redUi}" opacity="${glow.toFixed(2)}"/>
    <text x="-36" y="6" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">壊す</text>
    <path d="M-12 0 L12 0" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
    <polygon points="8,-7 20,0 8,7" fill="${C.ink}"/>
    <circle cx="42" cy="0" r="18" fill="${C.accent}" opacity="${glow.toFixed(2)}"/>
    <text x="42" y="6" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">作る</text>
    <text x="0" y="-58" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">約3〜5年で全身の骨が入れ替わる！</text>
    <text x="0" y="96" text-anchor="middle" font-size="20" font-weight="900" fill="${C.accent}">生きた細胞が毎日リフォーム中！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += boneRemodelSvg(705, 475, t, 0.98);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '固くて変わらない？', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '毎日リフォーム中！？', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '骨のリモデリングの科学＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '宇宙飛行士が毎日運動する理由！', { size: 21, w: 700, fill: C.muted }),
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
    return quizScene(t, '人間の体の約200本の骨は、生きている間ずっと何をしている？', [
      ['1', '一生まったく変わらない', '石みたいにそのまま？'],
      ['2', '壊して毎日作り替える', '骨のリモデリング工事！'],
      ['3', '満月の夜にだけ伸びる', '月の力で成長する？'],
    ]);
  }
});

// 3. ヒミツ1：ことわざの由来（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：全力のがんばりをねぎらう「骨を折る」！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('江戸時代からのねぎらい言葉', { fill: C.ochre, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「お骨折りありがとう！」', { size: 30, w: 900, fill: C.ochre }) +
      ctext(0, 16, '骨が折れそうなほど体と頭を使い', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '大変な仕事を全力でやり遂げること！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 120, '相手の努力に感謝する温かい表現だよ', { size: 23, w: 800, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.blueUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
        g(badge('実は本物の骨も毎日工事！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '骨は生きた細胞の工場！', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 16, '白くてカチカチに見えるけれど、', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '中では血管も通い細胞がフル稼働！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 120, '毎日せっせと新品に作り替えているよ！', { size: 24, w: 900, fill: C.accent }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：骨のリモデリング（biology）
SCENES.push({
  id: 'biology',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：壊して作り直す「骨のリモデリング」！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('2種類の職人細胞チーム', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      boneRemodelSvg(0, 38, t, 0.86),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('約3〜5年で全身ピカピカ！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '① 破骨細胞が古くなった骨を溶かす', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, -4, '② 骨芽細胞が新しいカルシウムで修復', { size: 25, w: 900, fill: C.accent }) +
        ctext(0, 56, '③ 小さなヒビも毎日自動でメンテナンス！', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 118, 'さらに刺激がかかるほど丈夫になるよ！', { size: 24, w: 900, fill: C.ochre }),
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
    o += g(badge('はかせの まめちしき：宇宙飛行士が毎日2時間運動する理由！', { fill: C.accent, color: '#fff', size: 26, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '骨には「力がかかるほど強くなり、使わないと弱る」法則があるよ！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, -52, '無重力の宇宙ステーションでは骨に重さがかからず、急速に弱っちゃう！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'だから宇宙飛行士は特別なマシンで毎日2時間も骨に刺激を与えているんだ！', { size: 24, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '毎日リフォームする骨のように、コツコツ続ける努力が体を強くするんだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 古い骨を壊して新しい骨に毎日作り替えている！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '破骨・骨芽細胞の骨リモデリング＋宇宙飛行士が毎日2時間運動する科学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '縄跳びや散歩など、骨にやさしい刺激が伝わる運動を楽しもう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '牛乳や小魚のカルシウムとお日さまの光も合わせて強い骨づくりをしてね！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('ほねをおる', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
