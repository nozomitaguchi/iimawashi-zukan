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

const DEEP_TOPIC = 'てんとうむしのゆらい';

function ladybugSvg(x, y, t, sc = 1) {
  const climb = Math.sin(t * 2.2) * 8;
  return `<g transform="translate(${x} ${(y + climb).toFixed(1)}) scale(${sc})">
    <circle cx="88" cy="-86" r="30" fill="#ffd94a" stroke="${C.ochre}" stroke-width="4"/>
    <path d="M88 -126 L88 -138 M126 -86 L138 -86 M52 -86 L40 -86 M114 -112 L124 -122 M62 -112 L52 -122" stroke="${C.ochre}" stroke-width="5" stroke-linecap="round"/>
    <g transform="rotate(24)">
      <ellipse cx="0" cy="8" rx="68" ry="80" fill="#e04338" stroke="${C.ink}" stroke-width="5"/>
      <path d="M-44 -54 C-40 -86 40 -86 44 -54 Z" fill="${C.ink}"/>
      <line x1="0" y1="-54" x2="0" y2="88" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="0" cy="-22" r="11" fill="${C.ink}"/>
      <circle cx="-32" cy="-2" r="11" fill="${C.ink}"/><circle cx="32" cy="-2" r="11" fill="${C.ink}"/>
      <circle cx="-36" cy="36" r="11" fill="${C.ink}"/><circle cx="36" cy="36" r="11" fill="${C.ink}"/>
      <circle cx="-18" cy="64" r="9" fill="${C.ink}"/><circle cx="18" cy="64" r="9" fill="${C.ink}"/>
      <circle cx="-16" cy="-68" r="6" fill="#fff"/><circle cx="16" cy="-68" r="6" fill="#fff"/>
    </g>
    <text x="0" y="114" text-anchor="middle" font-size="21" font-weight="900" fill="${C.redUi}">太陽へ登って飛び立つ天道虫！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += ladybugSvg(710, 470, t, 1.05);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.redUi, sw: 4, rx: 24 }) +
        ctext(0, -68, '漢字で「天道虫」！', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, -10, '太陽の虫のヒミツ', { size: 32, w: 900, fill: C.redUi }) +
        ctext(0, 56, '赤黒の警告色パワー＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '畑を守るヒーロー伝説！', { size: 22, w: 700, fill: C.muted }),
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
    return quizScene(t, 'てんとう虫が「太陽の虫」と呼ばれるようになった習性は？', [
      ['1', '背中が太陽みたいに熱い', 'さわるとポカポカする？'],
      ['2', '枝の上へ登り太陽へ飛ぶ', 'お天道さまを目指す習性！'],
      ['3', 'お昼の正午しか起きない', '太陽が一番高いときだけ活動？'],
    ]);
  }
});

// 3. ヒミツ1（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ1：お天道さまへ登る「正の走光性」が語源！', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fffdf7', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('太陽 ＝ お天道さま', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -52, '高い所＆明るい方へ登る！', { size: 28, w: 900, fill: C.ochre }) +
      ctext(0, 18, '草のてっぺんまで登りつめると', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '太陽へ向かってパッと飛び立つ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '「正の走光性」という昆虫の本能', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(arrowH(86, C.redUi), { x: 960, y: 475, s: k });
      o += g(
        card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
        g(badge('天道虫（てんとうむし）！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -52, '太陽へ向かうかっこいい名前', { size: 27, w: 900, fill: C.redUi }) +
        ctext(0, 18, '高い場所から飛び立つほうが', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 62, '風に乗りやすくエサも見つけやすい', { size: 23, w: 800, fill: C.ink }) +
        ctext(0, 130, '理にかなったすごい習性だよ！', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: k }
      );
    }
    o += kidShow('S', t, 220, 1020, { s: 0.56, start: cue(3) - 0.3, n: 0 });
    return o;
  }
});

// 4. ヒミツ2（science）
SCENES.push({
  id: 'science',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ2：赤黒の「警告色」＆畑のスーパーヒーロー！', { fill: C.redUi, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 445, { fill: '#fff6f2', stroke: C.redUi, sw: 4, rx: 28 }) +
      g(badge('① 赤と黒は「警告色」！', { fill: C.redUi, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
      ctext(0, -48, '「食べると苦いぞ！」のサイン', { size: 27, w: 900, fill: C.redUi }) +
      ctext(0, 22, '危険を感じると足から黄色い', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 66, '苦い汁を出して鳥を撃退するよ！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 130, '目立つ色で食べられない戦略！', { size: 21, w: 700, fill: C.muted }),
      { x: 645, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(540, 445, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 28 }) +
        g(badge('② 畑を守る益虫ヒーロー！', { fill: C.accent, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -175 }) +
        ctext(0, -48, '一生に数千匹のアブラムシ退治！', { size: 26, w: 900, fill: C.accent }) +
        ctext(0, 22, '作物を弱らせるアブラムシを', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 66, '幼虫も成虫もモリモリ食べる！', { size: 24, w: 800, fill: C.ink }) +
        ctext(0, 130, '農薬を減らす強い味方なんだ', { size: 21, w: 700, fill: C.muted }),
        { x: 1275, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1680, 1020, { s: 0.56, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 5. まめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：世界中で愛される幸せのシンボル！', { fill: C.accent, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '英語：Ladybird / Ladybug（聖母マリアの鳥）！', { size: 32, w: 900, fill: C.redUi }) +
      ctext(0, -52, '大昔、ヨーロッパの畑が害虫でピンチのとき、てんとう虫の大群が作物を救った伝説！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '「手にとまると幸せが訪れる」と日本でも世界でも大人気のラッキー昆虫だよ！', { size: 25, w: 900, fill: C.accent }) +
      ctext(0, 106, '※野菜の葉を食べる「ニジュウヤホシテントウ（星が多い）」だけは別仲間だよ', { size: 22, w: 700, fill: C.muted }),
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
      ctext(0, -34, '② 枝の一番上まで登って、太陽へ向かって飛び立つから！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, 'お天道さまを目指す習性＋警告色＆畑を守るスーパー益虫！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '公園でてんとう虫を見つけたら、枝の先から飛び立つ瞬間を見よう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '赤い羽の下から透明な後ろ羽がパッと広がるカッコいい姿に注目だよ！', { size: 23, w: 700, fill: C.accent }),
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
    out += g(badge('てんとうむしのゆらい', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
