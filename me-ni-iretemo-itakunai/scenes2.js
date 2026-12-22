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

const DEEP_TOPIC = 'めにいれてもいたくない';

function corneaGuardSvg(x, y, t, sc = 1) {
  const blink = Math.sin(t * 2.6) > 0.85 ? 0.25 : 1;
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <path d="M-115 0 Q0 ${(-72 * blink).toFixed(1)} 115 0 Q0 ${(72 * blink).toFixed(1)} -115 0 Z" fill="#fff" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="0" cy="0" r="${(36 * blink).toFixed(1)}" fill="#4a3728"/>
    <circle cx="0" cy="0" r="${(17 * blink).toFixed(1)}" fill="#111"/>
    <circle cx="-10" cy="-10" r="${(7 * blink).toFixed(1)}" fill="#fff"/>
    <circle cx="0" cy="0" r="88" fill="none" stroke="${C.blueUi}" stroke-width="3.5" stroke-dasharray="10 8" opacity="0.75"/>
    <text x="0" y="114" text-anchor="middle" font-size="22" font-weight="900" fill="${C.blueUi}">角膜の超敏感ガード！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 415, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 410, s: back(clamp((t - 0.2) / 0.5)) });
    o += corneaGuardSvg(710, 405, t, 1.12);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(460, 260, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -64, 'ゴミ1粒で激痛の目！', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -8, '皮膚の数百倍も敏感', { size: 33, w: 900, fill: C.redUi }) +
        ctext(0, 54, '目を守る神経パワー＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 92, '「かわいい！」の脳科学！', { size: 22, w: 700, fill: C.muted }),
        { x: 1230, y: 410, s: k }
      );
    }
    o += kidShow('S', t, 1680, 1055, { s: 0.54, start: cue(2) - 0.3, n: 0, size: 36 });
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '目の表面が体のほかの場所よりずっと痛みに敏感な理由は？', [
      ['1', '視力を守る神経がぎっしり', '皮膚の数百倍のセンサー！'],
      ['2', '涙がしょっぱくてシミる', '塩分が強いから痛い？'],
      ['3', 'まぶたの裏がザラザラ', 'こすれて痛くなりやすい？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：視力を命がけで守る「角膜の超敏感センサー」！', { fill: C.blueUi, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 425, { fill: '#f4f9ff', stroke: C.blueUi, sw: 4, rx: 28 }) +
      g(badge('角膜のすごい神経密度', { fill: C.blueUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -166 }) +
      corneaGuardSvg(0, 12, t, 0.96),
      { x: 645, y: 420, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.redUi), { x: 960, y: 420, s: k });
      o += g(
        card(540, 425, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('それくらい超かわいい！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -166 }) +
        ctext(0, -52, 'まつげ1本でも大ピンチ！', { size: 30, w: 900, fill: C.redUi }) +
        ctext(0, 14, 'そんな超敏感な目の中へ', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 58, '入れても平気なほど大切！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 124, '日本最大の愛情表現のことわざ', { size: 22, w: 700, fill: C.muted }),
        { x: 1275, y: 420, s: k }
      );
    }
    o += kidShow('K', t, 220, 1045, { s: 0.54, start: cue(3) - 0.3, n: 0, size: 36 });
    return o;
  }
});

// 4. ヒミツ2（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：「かわいい！」と守ってあげたくなる脳科学！', { fill: C.redUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 420, { fill: '#fff9f4', stroke: C.redUi, sw: 4, rx: 32 }) +
      ctext(0, -154, '動物行動学「ベビースキーマ」の魔法！', { size: 30, w: 900, fill: C.redUi }) +
      g(card(480, 245, { fill: '#fff', stroke: C.ochre, sw: 3.5, rx: 22 }) +
        ctext(0, -66, '赤ちゃん・子犬・子猫の特徴', { size: 25, w: 900, fill: C.ochre }) +
        ctext(0, -10, '・大きなクリクリの目', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 30, '・丸いおでこ＆ぷっくりほっぺ', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 72, '・小さくて丸いからだ', { size: 23, w: 800, fill: C.ink }), { x: -290, y: 22 }) +
      g(arrowH(68, C.redUi), { x: 0, y: 22 }) +
      g(card(480, 245, { fill: '#fff4f0', stroke: C.redUi, sw: 3.5, rx: 22 }) +
        ctext(0, -66, '見る人の脳で大スイッチ！', { size: 25, w: 900, fill: C.redUi }) +
        ctext(0, -8, '愛情ホルモン「オキシトシン」', { size: 24, w: 900, fill: C.accent }) +
        ctext(0, 34, 'が ふわっと あふれ出す！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 78, '命をつなぐ優しい本能パワー', { size: 21, w: 700, fill: C.muted }), { x: 290, y: 22 }),
      { x: 960, y: 415, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += kidShow('B', t, 1680, 1050, { s: 0.54, start: cue(2) - 0.3, n: 0, size: 36 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：英語の「目のリンゴ」って！？', { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'Apple of my eye（わたしの目のリンゴ）', { size: 36, w: 900, fill: C.accent }) +
      ctext(0, -52, '昔の英語では、丸い黒目（瞳）を「リンゴ」と呼んだよ！', { size: 26, w: 800, fill: C.ink }) +
      ctext(0, 18, '「瞳のように何よりも大事な宝物」＝目に入れても痛くない！', { size: 28, w: 900, fill: C.redUi }) +
      ctext(0, 104, '日本も世界も、大切な存在は「目」にたとえるほど宝物なんだね！', { size: 24, w: 700, fill: C.muted }),
      { x: 960, y: 460, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += pop(owl(t, { holdBook: true }), t, 0.3, 1785, 1025, { s: 0.62 });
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
      ctext(0, -34, '① 大事な視力を守るため、神経がぎっしり集まっている！', { size: 35, w: 900, fill: C.redUi }) +
      ctext(0, 38, '皮膚の数百倍敏感な目＋ベビースキーマの愛情パワー＝最大の「大好き」！', { size: 23, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '家族やペットの「ここが大好き！」を1つ見つけて言葉にしよう！', { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 52, 'やさしい気持ちを伝えるだけで、お互いの心がポカポカになるよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('めにいれてもいたくない', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
