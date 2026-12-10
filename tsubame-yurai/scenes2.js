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

const DEEP_TOPIC = 'つばめのゆらい';

function swallowCompassSvg(x, y, t, sc = 1) {
  const flap = Math.sin(t * 7) * 14;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <circle cx="0" cy="-14" r="78" fill="none" stroke="${C.blueUi}" stroke-width="3" stroke-dasharray="10 7" opacity="0.65"/>
    <text x="0" y="-96" text-anchor="middle" font-size="18" font-weight="900" fill="${C.blueUi}">N（地球の磁場コンパス）</text>
    <path d="M-20 -10 L-88 ${(-54 + flap).toFixed(1)} L-14 4 Z" fill="#23374d" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M18 -10 L92 ${(-46 - flap).toFixed(1)} L12 8 Z" fill="#23374d" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="0" cy="4" rx="44" ry="22" fill="#23374d" stroke="${C.ink}" stroke-width="4"/>
    <ellipse cx="4" cy="12" rx="28" ry="12" fill="#fff"/>
    <circle cx="38" cy="-4" r="14" fill="#23374d" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="42" cy="2" r="7" fill="${C.redUi}"/>
    <polygon points="50,-6 68,-2 50,3" fill="${C.ochre}"/>
    <polygon points="-38,4 -98,28 -44,14" fill="#23374d"/>
    <polygon points="-38,8 -88,48 -34,18" fill="#23374d"/>
    <text x="0" y="102" text-anchor="middle" font-size="20" font-weight="900" fill="${C.accent}">数千キロ先から同じ軒下へ帰還！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += swallowCompassSvg(705, 480, t, 0.96);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '数千キロを迷わず帰る', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, -10, '地磁気コンパス！？', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 56, '人間をボディガードにする作戦＆', { size: 22, w: 800, fill: C.accent }) +
        ctext(0, 96, '二股尾羽の急カーブ航空力学！', { size: 21, w: 700, fill: C.muted }),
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
    return quizScene(t, 'ツバメがわざわざ人の出入りが多い軒下に巣を作る理由は？', [
      ['1', 'ごはんのにおいが好き', '人間の食べ物をねらう？'],
      ['2', '天敵が人に近づけない', '人間をボディガードに！'],
      ['3', '雨の音が静かだから', '雨宿りできるからだけ？'],
    ]);
  }
});

// 3. ヒミツ1：つばくらめ＆人間ボディガード（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：「つばくらめ」の語源＆人間ボディガード作戦！', { fill: C.ochre, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('古語「つばくらめ」が語源！', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, 'つばくらめ → つばめ', { size: 31, w: 900, fill: C.ochre }) +
      ctext(0, 16, '泥の粒（つば）をくわえて巣を作る姿や', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '黒い羽（くろめ）から来た説が有名！', { size: 24, w: 900, fill: C.ink }) +
      ctext(0, 120, '害虫を食べてくれる大切な益鳥だよ', { size: 23, w: 800, fill: C.accent }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('人間＝最強のボディガード！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '駅・お店の軒下は超安全！', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 16, 'ヒナをねらうカラスやヘビは', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '人間が多い場所には近づけない！', { size: 26, w: 900, fill: C.redUi }) +
        ctext(0, 120, '人との信頼関係が生んだ共生ワザだね！', { size: 23, w: 800, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：地磁気センサー（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：目の奥に「地球の磁場コンパス」がある！？', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('数千キロの大移動ルート', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      swallowCompassSvg(0, 38, t, 0.85),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('なぜ海の上でも迷わない？', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '目の網膜に「クリプトクロム」！', { size: 28, w: 900, fill: C.blueUi }) +
        ctext(0, 6, '地球の磁場（N極・S極）に反応して', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, 'まるで視界に方位マークが浮かぶように', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, 114, '方角を感じ取るすごい量子生物学だよ！', { size: 24, w: 800, fill: C.accent }),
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
    o += g(badge('はかせの まめちしき：急カーブの二股尾羽＆時速50km！', { fill: C.accent, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'ツバメのV字に割れた長い尾羽＝空中で急旋回する航空力学の舵！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, -52, '時速50キロ以上で飛びながら、小さなハエや蚊を空中でパッとキャッチ！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, 'ちなみに「燕尾服（えんびふく）」の名前もツバメの尾羽の形が由来だよ！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '人間との共生ワザと地球コンパスを持つツバメは、春のスーパー渡り鳥だね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② カラスやヘビなどの天敵が人間に近づけないから！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '人間ボディガード作戦＋目の奥の地磁気コンパス＆二股尾羽の航空力学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '春〜夏に駅やお店の軒下でツバメの巣をそっと探してみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '※ひな鳥を驚かせないよう離れて、丈夫な泥の巣と急旋回を観察してね！', { size: 22, w: 700, fill: C.redUi }),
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
    out += g(badge('つばめのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
