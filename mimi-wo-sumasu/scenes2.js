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

const DEEP_TOPIC = 'みみをすます';

function earFilterSvg(x, y, t, sc = 1) {
  const w = (t * 48) % 36;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-25 -62 C24 -76 62 -36 52 12 C46 44 18 68 -8 62 C-28 56 -32 34 -18 22 C-4 10 -4 -14 -20 -24 C-32 -32 -36 -54 -25 -62 Z" fill="#ffd9b3" stroke="${C.ink}" stroke-width="5"/>
    <path d="M-8 -36 C16 -42 32 -18 22 10 C16 26 2 34 -6 24" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
    <path d="M-112 -28 Q-84 -42 -56 -28" fill="none" stroke="#999" stroke-width="3.5" stroke-dasharray="6 6"/>
    <path d="M-112 28 Q-84 42 -56 28" fill="none" stroke="#999" stroke-width="3.5" stroke-dasharray="6 6"/>
    <path d="M${(-115 + w * 0.4).toFixed(1)} 0 Q${(-85 + w * 0.4).toFixed(1)} -18 ${(-55 + w * 0.4).toFixed(1)} 0" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
    <text x="-85" y="-50" text-anchor="middle" font-size="18" font-weight="900" fill="${C.muted}">雑音カット</text>
    <text x="-85" y="60" text-anchor="middle" font-size="19" font-weight="900" fill="${C.redUi}">目的の声UP!</text>
    <text x="0" y="102" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">脳の自動ノイズキャンセリング！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += earFilterSvg(705, 475, t, 1.0);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '最新イヤホン顔負けの', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, -10, '脳のノイズカット！？', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 56, 'カクテルパーティ効果＆', { size: 23, w: 800, fill: C.redUi }) +
        ctext(0, 96, '体で一番小さい3mmの骨！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, '騒がしい場所でも自分の名前や友達の声だけ聞こえる脳の仕組みは？', [
      ['1', 'カクテルパーティ効果', '雑音を消して声だけ拾う！'],
      ['2', 'エコーチェンバー効果', '声が山びこみたいに反響？'],
      ['3', 'ドップラー効果', '救急車の音が変わる現象？'],
    ]);
  }
});

// 3. ヒミツ1：「澄ます」の語源（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：濁った水を澄ませるように心を静める！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('「澄ます」のもとの意味', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '濁った水 → 透明に澄む！', { size: 30, w: 900, fill: C.blueUi }) +
      ctext(0, 16, '砂や泥を静かに沈めて', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '透き通ったきれいな水にすること！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 120, '心の雑念を静めるたとえになったよ', { size: 23, w: 800, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.blueUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
        g(badge('「耳を澄ます」の完成！', { fill: C.blueUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, 'かすかな音も聞き逃さない！', { size: 30, w: 900, fill: C.blueUi }) +
        ctext(0, 16, '集中して音に意識を向けた瞬間、', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '脳の高性能音声フィルターが起動！', { size: 26, w: 900, fill: C.redUi }) +
        ctext(0, 120, '人間だけのすごい聴覚科学なんだよ！', { size: 23, w: 800, fill: C.muted }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：カクテルパーティ効果（brain）
SCENES.push({
  id: 'brain',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：雑音から声だけ拾う「カクテルパーティ効果」！', { fill: C.blueUi, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('1953年聴覚心理学の大発見', { fill: C.blueUi, color: '#fff', size: 21, pad: 14 }), { x: 0, y: -180 }) +
      earFilterSvg(0, 35, t, 0.88),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('脳の「選択的注意」フィルター', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '左右の耳に届く0.0001秒の時間差！', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 6, '① 声の方向と高さ（周波数）を瞬時に特定', { size: 24, w: 900, fill: C.ink }) +
        ctext(0, 58, '② 周りのガヤガヤを脳が自動でボリュームダウン', { size: 23, w: 900, fill: C.redUi }) +
        ctext(0, 114, '③ 自分の名前・友達の声だけクッキリ聞こえる！', { size: 23, w: 900, fill: C.accent }),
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
    o += g(badge('はかせの まめちしき：体で一番小さい3mmの骨「アブミ骨」！', { fill: C.accent, color: '#fff', size: 26, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '耳の奥の「アブミ骨」は長さ約3ミリ＝人間で一番小さな骨！', { size: 29, w: 900, fill: C.accent }) +
      ctext(0, -52, 'ツチ骨・キヌタ骨・アブミ骨の3つの極小の骨がてこの原理で連動し…', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '鼓膜のかすかな震えを約3倍に増幅＆大きすぎる音は筋肉でガード！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '耳を澄ます一瞬には、極小の骨メカと脳の音声フィルターがフル稼働だね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '① カクテルパーティ効果（脳の音声フィルター）！', { size: 33, w: 900, fill: C.redUi }) +
      ctext(0, 38, '心を静める「澄ます」の語源＋体で一番小さい3mmのアブミ骨の科学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '部屋で目を閉じて30秒、ふだん気づかない音を5つ探してみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '時計の針・冷蔵庫・外の風など、耳を澄ますと世界が広がるのを体感してね！', { size: 22, w: 700, fill: C.accent }),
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
    out += g(badge('みみをすます', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
