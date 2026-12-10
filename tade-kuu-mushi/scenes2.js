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
// ------------------------------------------------------------
// たでくうむしもすきずき（深掘り図解版：辛いタデ・すみわけ戦略・紅たで）
// ------------------------------------------------------------

// ピリ辛タデの葉＋ニコニコ虫イラスト
function tadeLeafBugSvg(x, y, t, s = 1) {
  const wiggle = Math.sin(t * 4) * 5;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- タデの葉っぱ -->
    <path d="M -120 30 Q -50 -78 95 -45 Q 35 62 -120 30 Z" fill="#4fa86c" stroke="#226b42" stroke-width="5"/>
    <path d="M -110 26 Q -20 -6 82 -38" fill="none" stroke="#226b42" stroke-width="4"/>
    <!-- ピリ辛マーク -->
    <g transform="translate(88 -64)">
      <rect x="-46" y="-22" width="92" height="44" rx="16" fill="${C.redUi}"/>
      <text x="0" y="7" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">ピリ辛!</text>
    </g>
    <!-- ニコニコ食べるハムシ -->
    <g transform="translate(${(-24 + wiggle).toFixed(1)} -12)">
      <ellipse cx="0" cy="0" rx="34" ry="24" fill="${C.blueUi}" stroke="#1e3a5f" stroke-width="4"/>
      <circle cx="24" cy="-6" r="14" fill="#1e3a5f"/>
      <circle cx="28" cy="-9" r="3.5" fill="#fff"/>
      <path d="M 32 -16 L 44 -28 M 34 -10 L 48 -16" stroke="#1e3a5f" stroke-width="3" stroke-linecap="round"/>
    </g>
  </g>`;
}

// 甘い草（大混雑）vs 辛いタデ（食べ放題！）すみわけ戦略図解
function nicheStrategySvg(x, y, t, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-255 5)">
      <rect x="-185" y="-175" width="370" height="350" rx="22" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.ochre}">甘い草：ライバル大混雑！</text>
      <ellipse cx="0" cy="-10" rx="98" ry="42" fill="#8fd694" stroke="#226b42" stroke-width="4"/>
      ${[[-64,-34],[-22,-42],[24,-38],[64,-28],[-48,22],[0,28],[48,20]].map(([cx,cy]) =>
        `<circle cx="${cx}" cy="${cy}" r="14" fill="${C.ochre}" stroke="#6b441d" stroke-width="3"/>`
      ).join('')}
      <text x="0" y="102" text-anchor="middle" font-size="25" font-weight="900" fill="${C.redUi}">みんな狙うから 取り合い！</text>
      <text x="0" y="138" text-anchor="middle" font-size="23" font-weight="900" fill="${C.ink}">すぐ食べつくされちゃう</text>
    </g>
    <g transform="translate(245 5)">
      <rect x="-200" y="-175" width="400" height="350" rx="22" fill="#eef8f3" stroke="${C.accent}" stroke-width="4.5"/>
      <text x="0" y="-132" text-anchor="middle" font-size="27" font-weight="900" fill="${C.accent}">辛いタデ：ライバルゼロ！</text>
      ${tadeLeafBugSvg(0, 6, t, 0.88)}
      <text x="0" y="102" text-anchor="middle" font-size="25" font-weight="900" fill="${C.accent}">ひとり占めで 毎日食べ放題！</text>
      <text x="0" y="138" text-anchor="middle" font-size="23" font-weight="900" fill="${C.ink}">自然界の賢い「すみわけ戦略」</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('たでくうむしもすきずき', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#eef8f3', stroke: C.accent }), t, 0.25, 960, 445);
    out += pop(tadeLeafBugSvg(0, 12, t, 1.38), t, 0.45, 700, 445);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, 'ピリッと辛い「たで」', { size: 34, w: 900, fill: C.redUi }) +
      text(0, -4, 'わざわざ食べる虫の', { size: 34, w: 900, fill: C.ink }) +
      text(0, 72, '最強の生き残り戦略！', { size: 38, w: 900, fill: C.accent }),
      t, 0.8, 1260, 445);
    out += kidShow('B', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '「たで」という植物の葉っぱは\nかじると どんな 味 が する？', [
      ['1', 'イチゴみたいに甘い味', 'フルーツみたいに ジューシー？'],
      ['2', 'わさびみたいにピリッと辛い', '大人っぽい スパイシーハーブ！'],
      ['3', 'お塩みたいにしょっぱい', '海のちかくの 味？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：ピリッと辛いハーブ「たで」が語源！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(560, 450, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('川べりの草「たで」', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      tadeLeafBugSvg(0, 12, t, 0.96) +
      text(0, 152, '他の虫は逃げる 辛い葉っぱ！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 620, 445);
    out += g(arrowH(110, C.redUi), { x: 960, y: 445, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(560, 450, { fill: '#fffaf0', stroke: C.redUi }) +
      g(badge('人の好みもいろいろ！', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -40, '辛い葉が 大好物の虫も！', { size: 36, w: 900, fill: C.redUi }) +
      text(0, 38, '→ 好みは人それぞれ', { size: 36, w: 900, fill: C.ink }) +
      text(0, 112, '「好き好き」を認め合うことわざ！', { size: 28, w: 900, fill: C.accent }),
      t, 1.0, 1300, 445);
    out += kidShow('S', t, 200, 845, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 26 });
    return out;
  }
});

// ---------- 5. 生態学の戦略（ecology） ----------
SCENES.push({
  id: 'ecology',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：ライバルゼロで食べ放題！「すみわけ戦略」', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(nicheStrategySvg(0, 0, t, 1.24), t, 0.3, 960, 445);
    out += kidShow('K', t, 1735, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 26 });
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：お刺身の「紅たで」と抗菌パワー！', { fill: C.redUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 470, { fill: '#fff5f2', stroke: C.redUi }) +
      text(0, -132, 'お刺身の横の 赤い小さな芽＝「紅たで」！', { size: 40, w: 900, fill: C.redUi }) +
      text(0, -34, 'ピリッとした辛み成分に 抗菌＆臭み消しパワー！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 48, '鮎の塩焼きにつける「たで酢」も日本の知恵！', { size: 34, w: 900, fill: C.accent }) +
      text(0, 128, '「みんなと違う好き」は 自然界でも人間でもすごい強みだね！', { size: 28, w: 900, fill: C.blueUi }),
      t, 0.3, 960, 445);
    out += pop(owl(t, { holdBook: true }), t, 0.4, 1735, 860, { s: 0.50 });
    return out;
  }
});

// ---------- 7. こたえ＋チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = paperBg();
    out += g(badge('せいかいは 2ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '② わさびみたいに ピリッと辛い味！', { size: 48, w: 900, fill: C.redUi }) +
      text(0, 46, '誰も食べない辛い葉を独占する 賢いすみわけ戦略だった！', { size: 30, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '家族や友達と「いちばん好きな食べ物」を言い合ってみよう！', { size: 34, w: 900, fill: C.ink }) +
      text(0, 68, 'ちがう好みを知り合うと「そういう良さもあるんだ！」と広がるよ！', { size: 27, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    out += kidShow('B', t, 195, 855, { s: 0.46, start: 0.5, bubble: false });
    out += kidShow('S', t, 1725, 855, { s: 0.46, start: 0.7, bubble: false });
    return out;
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
    out += g(badge('たでくうむしもすきずき', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
