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

const DEEP_TOPIC = 'せんすとうちわのゆらい';

function sensuFanSvg(x, y, t, sc = 1) {
  const ang = Math.sin(t * 2.4) * 8;
  return `<g transform="translate(${x} ${y}) scale(${sc}) rotate(${ang.toFixed(1)})">
    <path d="M0 78 L-126 -38 A170 170 0 0 1 126 -38 Z" fill="#fff3e0" stroke="${C.ochre}" stroke-width="5"/>
    <path d="M0 78 L-96 -52 M0 78 L-52 -74 M0 78 L0 -82 M0 78 L52 -74 M0 78 L96 -52" stroke="${C.ochre}" stroke-width="3.5"/>
    <path d="M-92 -28 A124 124 0 0 1 92 -28" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-dasharray="14 10"/>
    <circle cx="0" cy="78" r="10" fill="${C.ink}"/>
    <text x="0" y="114" text-anchor="middle" font-size="22" font-weight="900" fill="${C.accent}">日本生まれの折りたたみ大発明！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += sensuFanSvg(710, 465, t, 1.15);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '折りたためる「扇子」は', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '日本発の世界大発明！', { size: 31, w: 900, fill: C.ochre }) +
        ctext(0, 56, '平安の木のメモ帳語源＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '宇宙に活きる折りたたみ工学', { size: 21, w: 700, fill: C.muted }),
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
    return quizScene(t, '平安時代に生まれた扇子の、びっくりな最初の使い方は？', [
      ['1', '焼きたてのお菓子を冷ます', 'ふーっと風を送る調理道具？'],
      ['2', '薄い木の板を束ねたメモ帳', '予定を書いた「檜扇」！'],
      ['3', '雨の日に傘のかわりに使う', '頭にかざして雨よけにした？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：虫を払う「うちわ」＆日本発明の「扇子」！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
      g(badge('うちわ＝打羽（うちは）', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -52, '虫を打ち払う羽がルーツ！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, 18, '中国・エジプトなど世界中で', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '古くから使われてきた道具だよ', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, 'たためないけど風パワー抜群！', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
        g(badge('扇子＝平安の「檜扇」発祥！', { fill: C.ochre, color: '#fff', size: 23, pad: 16 }), { x: 0, y: -175 }) +
        ctext(0, -52, '薄いヒノキのメモ帳を束ねた！', { size: 27, w: 900, fill: C.redUi }) +
        ctext(0, 18, 'パッと開いて小さくたためる！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '中国〜欧州の貴族まで大ブーム', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '1000年前のメイドインジャパン！', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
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
    o += g(badge('ヒミツ2：「じゃばら折り」の強度＆「気化熱」の涼しさ！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffaf0', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('① じゃばら折り構造', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -48, '山折り・谷折りで強度UP！', { size: 28, w: 900, fill: C.ochre }) +
      ctext(0, 22, 'ペラペラの紙に折り目をつけると', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 66, '曲がりにくくなり強い風を送れる！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '段ボールの波型と同じ構造力学', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
        g(badge('② 汗の「気化熱」パワー', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -48, '風で汗が蒸発→熱を奪う！', { size: 28, w: 900, fill: C.blueUi }) +
        ctext(0, 22, '空気の温度は同じでも', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 66, '肌の熱が一気に逃げてスーッと涼しい', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 130, '電気ゼロのエコな冷却システム！', { size: 21, w: 700, fill: C.muted }),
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
    o += g(badge('はかせの まめちしき：縁起の「末広がり」＆宇宙ロケット！', { fill: C.accent, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 430, { fill: '#fff8ec', stroke: C.redUi, sw: 4, rx: 28 }) +
      g(badge('縁起物「末広がり」', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
      ctext(0, -45, '先に向かって大きく広がる！', { size: 28, w: 900, fill: C.redUi }) +
      ctext(0, 24, '未来がどんどん良くなる形として', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 68, 'お祝いごとや落語でも大活躍！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 132, '日本の美意識がつまったカタチ', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 430, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
        g(badge('人工衛星の太陽パネル！', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -165 }) +
        ctext(0, -45, '宇宙へ運ぶ折りたたみ工学！', { size: 28, w: 900, fill: C.blueUi }) +
        ctext(0, 24, '小さくたたんでロケットに積み', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 68, '宇宙でパッと大きく広げる技術！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 132, '平安の扇子が最先端宇宙技術へ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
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
      ctext(0, -34, '② 薄い木の板を束ねた、スケジュール用のメモ帳（檜扇）！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '平安の日本が生み出し、世界や宇宙技術にまで広がったすごい発明！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '紙をじゃばらに折ってミニ扇子を作り、折る前と丈夫さを比べよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, 'ペラペラの紙が折り目だけでピンと強くなる構造のすごさを体感しよう！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('せんすとうちわのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
