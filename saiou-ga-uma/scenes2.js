// みぢかなことば図鑑 第18話：「塞翁が馬」って、いいこととわるいことがかわるがわる起きるの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第18話 専用のSVGパーツ ----------

// かわいい絵本タッチの馬（dir: 1=右向き, -1=左向き）
function horseSvg(x, y, { s = 1, dir = 1, col = '#b86b3a', mane = '#5a331c', run = 0, t = 0, happy = true } = {}) {
  const stride = run ? Math.sin(t * 12) * 14 : Math.sin(t * 2.5) * 2;
  const bob = run ? Math.abs(Math.sin(t * 12)) * 6 : Math.sin(t * 2.5) * 2;
  const tailWag = Math.sin(t * (run ? 10 : 3.5)) * 10;
  return `<g transform="translate(${x.toFixed(1)} ${(y - bob).toFixed(1)}) scale(${dir * s} ${s})">
    <!-- しっぽ -->
    <g transform="translate(-52 -8) rotate(${tailWag.toFixed(1)})">
      <path d="M 0 0 Q -26 6 -28 32 Q -12 34 -4 14 Z" fill="${mane}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
    </g>
    <!-- 後ろの足 -->
    <line x1="-30" y1="18" x2="${(-34 - stride).toFixed(1)}" y2="56" stroke="${mane}" stroke-width="11" stroke-linecap="round"/>
    <line x1="22" y1="18" x2="${(18 + stride).toFixed(1)}" y2="56" stroke="${mane}" stroke-width="11" stroke-linecap="round"/>
    <!-- 胴体 -->
    <ellipse cx="-6" cy="4" rx="50" ry="30" fill="${col}" stroke="${C.ink}" stroke-width="4"/>
    <!-- 前の足 -->
    <line x1="-22" y1="20" x2="${(-22 + stride).toFixed(1)}" y2="58" stroke="${col}" stroke-width="12" stroke-linecap="round"/>
    <line x1="28" y1="20" x2="${(32 - stride).toFixed(1)}" y2="58" stroke="${col}" stroke-width="12" stroke-linecap="round"/>
    <!-- ひづめ -->
    <circle cx="${(-22 + stride).toFixed(1)}" cy="58" r="5.5" fill="${C.ink}"/>
    <circle cx="${(32 - stride).toFixed(1)}" cy="58" r="5.5" fill="${C.ink}"/>
    <!-- たてがみ -->
    <path d="M 20 -18 Q 10 -34 24 -48 Q 30 -34 34 -18 Z" fill="${mane}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
    <!-- 首と顔 -->
    <path d="M 22 -8 Q 32 -42 46 -52 L 60 -36 Q 50 -10 42 4 Z" fill="${col}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <!-- 耳 -->
    <path d="M 38 -52 L 32 -70 L 48 -58 Z" fill="${col}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 48 -54 L 54 -72 L 58 -52 Z" fill="${col}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- 頭・鼻先 -->
    <ellipse cx="56" cy="-42" rx="26" ry="18" transform="rotate(14 56 -42)" fill="${col}" stroke="${C.ink}" stroke-width="4"/>
    <ellipse cx="72" cy="-36" rx="12" ry="11" fill="#f3dec8" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="74" cy="-38" r="2.2" fill="${C.ink}"/>
    <!-- 目・ほっぺ -->
    ${happy
      ? `<circle cx="52" cy="-46" r="4.2" fill="${C.ink}"/><circle cx="53.5" cy="-47.5" r="1.4" fill="#fff"/>`
      : `<path d="M 47 -46 Q 52 -42 57 -46" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`}
    <ellipse cx="58" cy="-34" rx="5.5" ry="3.5" fill="#f39c9c" opacity="0.65"/>
    <!-- 前髪たてがみ -->
    <path d="M 38 -56 Q 48 -62 56 -54 Q 46 -50 40 -48 Z" fill="${mane}"/>
  </g>`;
}

// にっこりやさしいおじいさん（塞翁）
function grandpaSvg(x, y, { s = 1, t = 0, calm = true } = {}) {
  const nod = Math.sin(t * 2.4) * 2.5;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">
    <!-- 体（和風の羽織り） -->
    <path d="M -42 56 Q -44 10 -22 0 L 22 0 Q 44 10 42 56 Z" fill="${C.accent}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -14 0 L 0 26 L 14 0" fill="none" stroke="${C.gold}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 頭 -->
    <g transform="translate(0 -30) rotate(${nod.toFixed(1)})">
      <circle cx="0" cy="0" r="34" fill="#f9dec9" stroke="${C.ink}" stroke-width="4"/>
      <!-- ぼうし -->
      <path d="M -30 -16 Q 0 -46 30 -16 Z" fill="${C.ochre}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="-34" y="-20" width="68" height="10" rx="5" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/>
      <!-- 白いまゆげ -->
      <path d="M -20 -6 Q -12 -11 -5 -6" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <path d="M 5 -6 Q 12 -11 20 -6" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <!-- にっこり目 -->
      <path d="M -18 2 Q -12 -4 -6 2" fill="none" stroke="${C.ink}" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M 6 2 Q 12 -4 18 2" fill="none" stroke="${C.ink}" stroke-width="3.8" stroke-linecap="round"/>
      <!-- ほっぺ -->
      <ellipse cx="-20" cy="10" rx="6" ry="4" fill="#f39c9c" opacity="0.6"/>
      <ellipse cx="20" cy="10" rx="6" ry="4" fill="#f39c9c" opacity="0.6"/>
      <!-- ふわふわ白いおひげ -->
      <path d="M -22 14 Q 0 10 22 14 Q 24 38 0 46 Q -24 38 -22 14 Z" fill="#fff" stroke="${C.line}" stroke-width="3"/>
      <path d="M -10 17 Q 0 25 10 17" fill="none" stroke="${C.redUi}" stroke-width="3.2" stroke-linecap="round"/>
    </g>
  </g>`;
}

// 4点キラキラ（星）
function twinkleStar(x, y, r = 14, col = C.gold, o = 1) {
  return `<path d="M ${x} ${y - r} Q ${x + r * 0.22} ${y - r * 0.22} ${x + r} ${y} Q ${x + r * 0.22} ${y + r * 0.22} ${x} ${y + r} Q ${x - r * 0.22} ${y + r * 0.22} ${x - r} ${y} Q ${x - r * 0.22} ${y - r * 0.22} ${x} ${y - r} Z" fill="${col}" opacity="${clamp(o)}"/>`;
}

// クイズ1番アイコン：あがったりさがったり波ライン＋太陽＆雨雲
function quizIconWave(cx, cy, t, s = 1) {
  const rot = t * 24;
  const drop = (t * 28) % 18;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <line x1="-102" y1="6" x2="102" y2="6" stroke="${C.line}" stroke-width="4" stroke-dasharray="8 8"/>
    <path d="M -94 6 C -74 52 -52 52 -32 6" fill="none" stroke="${C.blueUi}" stroke-width="10" stroke-linecap="round"/>
    <path d="M -32 6 C -10 -44 12 -44 34 6" fill="none" stroke="${C.gold}" stroke-width="10" stroke-linecap="round"/>
    <path d="M 34 6 C 52 44 68 44 92 -12" fill="none" stroke="${C.accent}" stroke-width="10" stroke-linecap="round"/>
    <!-- 雨雲（左の谷の上） -->
    <g transform="translate(-62 -28) scale(0.42)">
      <ellipse cx="0" cy="0" rx="64" ry="26" fill="${C.blueUi}"/>
      <circle cx="-22" cy="-16" r="24" fill="${C.blueUi}"/>
      <circle cx="14" cy="-22" r="30" fill="${C.blueUi}"/>
      <line x1="-18" y1="${28 + drop * 0.5}" x2="-22" y2="${42 + drop * 0.5}" stroke="${C.blueUi}" stroke-width="7" stroke-linecap="round"/>
      <line x1="12" y1="${34 + ((drop + 9) % 18) * 0.5}" x2="8" y2="${48 + ((drop + 9) % 18) * 0.5}" stroke="${C.blueUi}" stroke-width="7" stroke-linecap="round"/>
    </g>
    <!-- 太陽（右の山の上） -->
    <g transform="translate(56 -38)">
      <g transform="rotate(${rot.toFixed(1)})">${[0, 60, 120, 180, 240, 300].map(a => `<line x1="0" y1="-22" x2="0" y2="-30" stroke="${C.gold}" stroke-width="5" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}</g>
      <circle r="17" fill="${C.gold}"/>
      <circle cx="-5" cy="-2" r="2" fill="${C.ink}"/><circle cx="5" cy="-2" r="2" fill="${C.ink}"/>
      <path d="M -5 4 Q 0 9 5 4" fill="none" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/>
    </g>
  </g>`;
}

// クイズ2番アイコン：キラキラだけの馬
function quizIconSparkleHorse(cx, cy, t, s = 1) {
  const sp1 = 0.65 + 0.35 * Math.sin(t * 5);
  const sp2 = 0.65 + 0.35 * Math.sin(t * 5 + 2.1);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${horseSvg(-6, 12, { s: 0.78, dir: 1, t, happy: true })}
    ${twinkleStar(-74, -36, 18, C.gold, sp1)}
    ${twinkleStar(78, -42, 16, C.gold, sp2)}
    ${twinkleStar(-62, 34, 12, C.redUi, sp2)}
    ${twinkleStar(74, 24, 14, C.gold, sp1)}
  </g>`;
}

// クイズ3番アイコン：逃げる馬＋「×3」
function quizIconRunHorse(cx, cy, t, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <line x1="-98" y1="-8" x2="-62" y2="-8" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
    <line x1="-108" y1="12" x2="-74" y2="12" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
    <line x1="-92" y1="30" x2="-66" y2="30" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
    ${horseSvg(-12, 12, { s: 0.74, dir: 1, run: 1, t, happy: true })}
    <g transform="translate(74 -42)">
      <rect x="-36" y="-24" width="72" height="48" rx="24" fill="${C.redUi}"/>
      ${text(0, 2, '×3', { size: 32, w: 900, fill: '#fff', ls: 0.02 })}
    </g>
  </g>`;
}

// なめらかな波セグメントの点列を生成（cosine補間）
function waveSegPoints(x1, y1, x2, y2, steps = 28) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = lerp(x1, x2, u);
    const y = lerp(y1, y2, (1 - Math.cos(Math.PI * u)) / 2);
    pts.push([x, y]);
  }
  return pts;
}

// ミニ砦（とりで）アイコン
function miniFortress(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-38" y="-12" width="76" height="40" rx="6" fill="#c7b89e" stroke="${C.ink}" stroke-width="3.5"/>
    <rect x="-42" y="-28" width="18" height="18" rx="3" fill="#c7b89e" stroke="${C.ink}" stroke-width="3.5"/>
    <rect x="-9" y="-28" width="18" height="18" rx="3" fill="#c7b89e" stroke="${C.ink}" stroke-width="3.5"/>
    <rect x="24" y="-28" width="18" height="18" rx="3" fill="#c7b89e" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M -12 28 L -12 6 Q 0 -6 12 6 L 12 28 Z" fill="#7a5230" stroke="${C.ink}" stroke-width="3"/>
    <line x1="0" y1="-28" x2="0" y2="-48" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M 0 -48 L 22 -42 L 0 -36 Z" fill="${C.redUi}"/>
  </g>`;
}

// チャレンジ①アイコン：雨のあとの虹と太陽
function iconRainbowAfterRain(cx, cy, t, s = 1) {
  const rot = t * 22;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 虹のアーチ -->
    <path d="M -86 30 A 86 78 0 0 1 86 30" fill="none" stroke="${C.redUi}" stroke-width="14" stroke-linecap="round"/>
    <path d="M -72 30 A 72 64 0 0 1 72 30" fill="none" stroke="${C.gold}" stroke-width="14" stroke-linecap="round"/>
    <path d="M -58 30 A 58 50 0 0 1 58 30" fill="none" stroke="${C.accent}" stroke-width="14" stroke-linecap="round"/>
    <path d="M -44 30 A 44 36 0 0 1 44 30" fill="none" stroke="${C.blueUi}" stroke-width="12" stroke-linecap="round"/>
    <!-- 左の小さな雲 -->
    <g transform="translate(-76 28) scale(0.46)">
      <ellipse cx="0" cy="0" rx="68" ry="26" fill="#fff" stroke="${C.blueUi}" stroke-width="6"/>
      <circle cx="-22" cy="-16" r="24" fill="#fff"/>
      <circle cx="16" cy="-22" r="28" fill="#fff"/>
    </g>
    <!-- 右の太陽 -->
    <g transform="translate(82 14)">
      <g transform="rotate(${rot.toFixed(1)})">${[0, 60, 120, 180, 240, 300].map(a => `<line x1="0" y1="-24" x2="0" y2="-33" stroke="${C.gold}" stroke-width="5.5" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}</g>
      <circle r="19" fill="${C.gold}"/>
      <circle cx="-6" cy="-2" r="2.2" fill="${C.ink}"/><circle cx="6" cy="-2" r="2.2" fill="${C.ink}"/>
      <path d="M -6 5 Q 0 10 6 5" fill="none" stroke="${C.ink}" stroke-width="2.5" stroke-linecap="round"/>
    </g>
  </g>`;
}

// チャレンジ②アイコン：にっこりハート＋キラキラ
function iconSmilingHeart(cx, cy, t, s = 1) {
  const pulse = 1 + Math.sin(t * 4) * 0.04;
  const sp = 0.65 + 0.35 * Math.sin(t * 5);
  return `<g transform="translate(${cx} ${cy}) scale(${(s * pulse).toFixed(3)})">
    <path d="M 0 48 C -56 12 -74 -34 -38 -52 C -16 -62 -2 -44 0 -30 C 2 -44 16 -62 38 -52 C 74 -34 56 12 0 48 Z" fill="#f0786c" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M -22 -14 Q -15 -22 -8 -14" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
    <path d="M 8 -14 Q 15 -22 22 -14" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="-26" cy="-2" rx="7" ry="4.5" fill="#fff" opacity="0.45"/>
    <ellipse cx="26" cy="-2" rx="7" ry="4.5" fill="#fff" opacity="0.45"/>
    <path d="M -11 2 Q 0 14 11 2" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
    ${twinkleStar(-76, -34, 15, C.gold, sp)}
    ${twinkleStar(78, -28, 13, C.gold, 1.3 - sp * 0.6)}
    ${twinkleStar(62, 34, 11, C.accent, sp)}
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const mainCard = card(1440, 390, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -140 }) +
      horseSvg(-510, 12, { s: 1.02, dir: 1, t, happy: true }) +
      grandpaSvg(520, 22, { s: 1.02, t, calm: true }) +
      rubyText(0, 6, '「塞翁が馬」', 'さいおうがうま', { size: 96, rubySize: 34, fill: C.accent }) +
      text(0, 122, 'いいことと わるいことが なみみたいに かわる おはなし！', { size: 38, w: 900, fill: C.redUi });
    out += pop(mainCard, t, cue(0), 960, 372);

    // しばいぬのまめ（B）が登場して質問！
    out += kidShow('B', t, 345, 836, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 705, 676, 405, 686, 42);

    // 右上にゆらゆら「？」吹き出し
    out += pop(g(bubble(126, 108, '？', { size: 68, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1750, 240);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「さいおうが うま」って どんな いみ？', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 155);
    const cur = curLine();
    const cards = [
      ['1', 'わるいことと いいことが', 'かわるから おちついていよう', 'あわてず まえを むこう', quizIconWave(0, -48, t, 1.05)],
      ['2', 'うまに のると かならず', 'いいことしか おきない', 'ずっと ラッキー？', quizIconSparkleHorse(0, -44, t, 0.98)],
      ['3', 'うまは まいにち 3かい', 'にげる どうぶつ だから', 'まいにち にげるの？', quizIconRunHorse(0, -44, t, 0.98)],
    ];
    cards.forEach(([num, l1, l2, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 360 + i * 600, cy = 470;
      const inner = card(540, 435, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-204" cy="-156" r="36" fill="${active ? C.redUi : C.accent}"/>` +
        text(-204, -154, num, { size: 42, w: 900, fill: '#fff' }) +
        ic +
        text(0, 82, l1, { size: 33, w: 900, fill: C.ink }) +
        text(0, 128, l2, { size: 31, w: 900, fill: C.ink }) +
        text(0, 178, sub, { size: 25, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 745, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 792, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. いいこと・わるいこと なみタイムライン図解 ----------
const WAVE_P0 = [248, 515];
const WAVE_P1 = [380, 615]; // ① 谷（青）
const WAVE_P2 = [675, 415]; // ② 山（金）
const WAVE_P3 = [970, 615]; // ③ 谷（青）
const WAVE_P4 = [1285, 415]; // ④ 山（金）

const SEG_01 = waveSegPoints(WAVE_P0[0], WAVE_P0[1], WAVE_P1[0], WAVE_P1[1]);
const SEG_12 = waveSegPoints(WAVE_P1[0], WAVE_P1[1], WAVE_P2[0], WAVE_P2[1]);
const SEG_23 = waveSegPoints(WAVE_P2[0], WAVE_P2[1], WAVE_P3[0], WAVE_P3[1]);
const SEG_34 = waveSegPoints(WAVE_P3[0], WAVE_P3[1], WAVE_P4[0], WAVE_P4[1]);

SCENES.push({
  id: 'sim_wave',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('いいこと・わるいこと なみタイムライン', { fill: C.accent, size: 38, pad: 34 }), t, 0.15, 810, 146);

    // メインの波タイムラインカード（左〜中央：x 80..1510, y 198..815）
    out += `<g transform="translate(795 506)">${card(1430, 616, { fill: '#fff', stroke: C.line, sw: 5 })}</g>`;
    // 上下ゾーンのうすい色分け
    out += `<rect x="88" y="206" width="1414" height="309" rx="22" fill="${C.goldSoft}" opacity="0.28"/>`;
    out += `<rect x="88" y="515" width="1414" height="292" rx="22" fill="${C.blueSoft}" opacity="0.28"/>`;
    // 中央の基準線
    out += `<line x1="230" y1="515" x2="1470" y2="515" stroke="${C.line}" stroke-width="4" stroke-dasharray="12 10"/>`;
    // 左軸ラベル（いいこと ↑ / わるいこと ↓）
    out += `<g transform="translate(160 355)">
      <path d="M 0 38 L 0 -38 M -14 -22 L 0 -38 L 14 -22" fill="none" stroke="${C.gold}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      ${text(0, -68, 'いいこと', { size: 26, w: 900, fill: C.ochre })}
    </g>`;
    out += `<g transform="translate(160 660)">
      <path d="M 0 -38 L 0 38 M -14 22 L 0 38 L 14 22" fill="none" stroke="${C.blueUi}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      ${text(0, 68, 'わるいこと', { size: 24, w: 900, fill: C.blueUi })}
    </g>`;

    // 4区間のアニメーション進捗（cue(0), cue(2), cue(4), cue(5)に連動）
    const p1 = eo(prog(t, cue(0) + 0.2, 1.3));
    const p2 = eo(prog(t, cue(2) + 0.1, 1.4));
    const p3 = eo(prog(t, cue(4) + 0.1, 1.3));
    const p4 = eo(prog(t, cue(5) + 0.2, 1.6));

    // 波カーブ描画（下がる＝青、上がる＝金）
    if (p1 > 0) out += routeLine(SEG_01, p1, { color: C.blueUi, width: 12, dot: p1 < 0.98, dotR: 13 });
    if (p2 > 0) out += routeLine(SEG_12, p2, { color: C.gold, width: 12, dot: p2 < 0.98, dotR: 13 });
    if (p3 > 0) out += routeLine(SEG_23, p3, { color: C.blueUi, width: 12, dot: p3 < 0.98, dotR: 13 });
    if (p4 > 0) out += routeLine(SEG_34, p4, { color: C.gold, width: 12, dot: p4 < 0.98, dotR: 13 });

    // ① 谷（青）：うまが にげた！
    const k1 = prog(t, cue(0) + 1.0, 0.5);
    if (k1 > 0) {
      out += pop(`<circle r="20" fill="${C.blueUi}" stroke="#fff" stroke-width="6"/>` +
        text(0, 2, '↓', { size: 24, w: 900, fill: '#fff' }), t, cue(0) + 1.0, WAVE_P1[0], WAVE_P1[1]);
      // アイコン（逃げる馬）
      out += pop(
        horseSvg(0, 6, { s: 0.50, dir: 1, run: 1, t, happy: false }) +
        `<circle cx="-46" cy="24" r="6" fill="${C.blueSoft}"/><circle cx="-58" cy="18" r="4" fill="${C.blueSoft}"/>`,
        t, cue(0) + 1.15, WAVE_P1[0], 688);
      // ラベル
      out += pop(badge('① うまが にげた！', { fill: C.blueUi, size: 24, pad: 20 }), t, cue(0) + 1.25, WAVE_P1[0], 770);
    }

    // ② 山（金）：2とうに なって もどった！
    const k2 = prog(t, cue(2) + 1.0, 0.5);
    if (k2 > 0) {
      out += pop(`<circle r="20" fill="${C.gold}" stroke="#fff" stroke-width="6"/>` +
        text(0, 2, '↑', { size: 24, w: 900, fill: C.ink }), t, cue(2) + 1.0, WAVE_P2[0], WAVE_P2[1]);
      // アイコン（2頭の馬＋キラキラ）
      out += pop(
        horseSvg(-44, 6, { s: 0.42, dir: 1, t, happy: true }) +
        horseSvg(44, 10, { s: 0.42, dir: -1, col: '#e3b265', mane: '#8a5824', t, happy: true }) +
        twinkleStar(0, -34, 13, C.gold, 0.9),
        t, cue(2) + 1.15, WAVE_P2[0], 338);
      // ラベル
      out += pop(badge('② 2とうに なって もどった！', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), t, cue(2) + 1.25, WAVE_P2[0], 250);
    }

    // ③ 谷（青）：あしを けがした！
    const k3 = prog(t, cue(4) + 1.0, 0.5);
    if (k3 > 0) {
      out += pop(`<circle r="20" fill="${C.blueUi}" stroke="#fff" stroke-width="6"/>` +
        text(0, 2, '↓', { size: 24, w: 900, fill: '#fff' }), t, cue(4) + 1.0, WAVE_P3[0], WAVE_P3[1]);
      // アイコン（やさしい絆創膏アイコン）
      const bandIc = `<g>
        <g transform="rotate(-24)">
          <rect x="-42" y="-15" width="84" height="30" rx="15" fill="#f7cfa6" stroke="${C.ink}" stroke-width="3.5"/>
          <rect x="-15" y="-14" width="30" height="28" fill="#fffaf0" stroke="${C.line}" stroke-width="2.5"/>
          <circle cx="-28" cy="-4" r="2.2" fill="${C.ochre}"/><circle cx="-28" cy="5" r="2.2" fill="${C.ochre}"/>
          <circle cx="28" cy="-4" r="2.2" fill="${C.ochre}"/><circle cx="28" cy="5" r="2.2" fill="${C.ochre}"/>
        </g>
        <path d="M 42 -22 Q 48 -10 42 -4 Q 36 -10 42 -22 Z" fill="${C.blueUi}"/>
      </g>`;
      out += pop(bandIc, t, cue(4) + 1.15, WAVE_P3[0], 688);
      // ラベル
      out += pop(badge('③ あしを けがした！', { fill: C.blueUi, size: 24, pad: 20 }), t, cue(4) + 1.25, WAVE_P3[0], 770);
    }

    // ④ 山（金）：たいへんな ことに まきこまれず ぶじ！
    const k4 = prog(t, cue(5) + 1.2, 0.5);
    if (k4 > 0) {
      out += pop(`<circle r="20" fill="${C.gold}" stroke="#fff" stroke-width="6"/>` +
        text(0, 2, '↑', { size: 24, w: 900, fill: C.ink }), t, cue(5) + 1.2, WAVE_P4[0], WAVE_P4[1]);
      // アイコン（安心のおうち＋キラキラハート）
      const safeHome = `<g>
        ${house(0, 32, 0.55, '#fff4df', C.accent)}
        ${twinkleStar(-48, -22, 13, C.gold, 0.95)}
        ${twinkleStar(50, -18, 11, C.redUi, 0.9)}
      </g>`;
      out += pop(safeHome, t, cue(5) + 1.35, WAVE_P4[0], 344);
      // 2行コンパクトラベル（カード右端1510にきれいに収まる）
      const lbl4 = `<rect x="-152" y="-34" width="304" height="68" rx="22" fill="${C.ochre}"/>` +
        text(0, -13, '④ たいへんな ことに', { size: 22, w: 900, fill: '#fff' }) +
        text(0, 15, 'まきこまれず ぶじ！', { size: 22, w: 900, fill: '#fff' });
      out += pop(lbl4, t, cue(5) + 1.45, WAVE_P4[0], 254);
    }

    // 右上パネル：おじいさんの おちついた ひとこと（ステップごとに切りかわる！）
    let gMsg1 = '「いいことに', gMsg2 = 'なるかもよ？」', gCol = C.accent;
    if (t >= cue(6)) { gMsg1 = '「ほらね、ぶじで'; gMsg2 = 'よかったよ！」'; gCol = C.ochre; }
    else if (t >= cue(4)) { gMsg1 = '「いいことに'; gMsg2 = 'なるかもよ？」'; gCol = C.accent; }
    else if (t >= cue(3)) { gMsg1 = '「こまることに'; gMsg2 = 'なるかもよ？」'; gCol = C.redUi; }
    const grandpaCard = card(330, 290, { fill: '#fdf8ec', stroke: C.ochreSoft, sw: 6 }) +
      g(badge('おじいさん', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -108 }) +
      grandpaSvg(0, -12, { s: 0.80, t, calm: true }) +
      text(0, 74, gMsg1, { size: 26, w: 900, fill: gCol }) +
      text(0, 110, gMsg2, { size: 26, w: 900, fill: gCol });
    out += pop(grandpaCard, t, cue(1) - 0.1, 1710, 344);

    // うさぎのみみ（S）が登場してリアクション！
    out += kidShow('S', t, 1768, 842, { s: 0.48, start: cue(6) + 0.6, n: 0, bubble: false });
    out += talkBubble('S', 1485, 540, 1742, 618, 32);
    return out;
  },
});

// ---------- 4. 6歳のまいにちの例（雨のこうえん → おうちでこうさく） ----------
SCENES.push({
  id: 'daily_ex',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('まいにちの なかの「さいおうが うま」', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 150);

    // 左カード：あめがふって こうえんに いけなかった（↓）
    const dropY = (t * 42) % 30;
    const rainParkIc = `<g transform="translate(0 -12)">
      <!-- すべり台 -->
      <path d="M -98 54 L -62 -10 L -38 -10 L 32 54" fill="none" stroke="${C.ochre}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="-62" y1="-10" x2="-62" y2="54" stroke="${C.ochre}" stroke-width="8" stroke-linecap="round"/>
      <line x1="-80" y1="22" x2="-62" y2="22" stroke="${C.ochre}" stroke-width="6"/>
      <line x1="22" y1="54" x2="48" y2="54" stroke="${C.ochre}" stroke-width="10" stroke-linecap="round"/>
      <!-- 雨雲 -->
      <g transform="translate(18 -56) scale(0.60)">
        <ellipse cx="0" cy="0" rx="88" ry="34" fill="${C.blueUi}"/>
        <circle cx="-30" cy="-20" r="32" fill="${C.blueUi}"/>
        <circle cx="20" cy="-28" r="40" fill="${C.blueUi}"/>
      </g>
      <!-- 雨つぶ -->
      ${[-26, 8, 42, 72].map((rx, idx) => {
        const yy = -20 + ((dropY + idx * 9) % 30);
        return `<line x1="${rx}" y1="${yy}" x2="${rx - 6}" y2="${yy + 16}" stroke="${C.blueUi}" stroke-width="5.5" stroke-linecap="round"/>`;
      }).join('')}
      <!-- 小さな水たまり -->
      <ellipse cx="36" cy="58" rx="44" ry="8" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
    </g>`;
    const leftCard = card(650, 405, { fill: '#f4fafe', stroke: C.blueSoft, sw: 7 }) +
      g(badge('ざんねん… ↓', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -156 }) +
      rainParkIc +
      text(0, 98, 'あめが ふって', { size: 38, w: 900, fill: C.ink }) +
      text(0, 150, 'こうえんに いけなかった…', { size: 36, w: 900, fill: C.blueUi });
    out += pop(leftCard, t, cue(1) - 0.1, 455, 434);

    // 中央：ぐんっと上向きに変わる矢印！
    const arrP = eo(prog(t, cue(1) + 1.5, 1.0));
    out += arrow(810, 495, 1105, 395, { color: C.gold, width: 15, head: 34, progress: arrP, curve: -42 });
    out += pop(badge('ところが！ ↑', { fill: C.ochre, color: '#fff', size: 30, pad: 22 }), t, cue(1) + 1.8, 955, 345);

    // 右カード：おうちで すてきな こうさくが できた！（↑）
    const sp = 0.65 + 0.35 * Math.sin(t * 5);
    const craftIc = `<g transform="translate(0 -26)">
      <!-- テーブル -->
      <rect x="-118" y="34" width="236" height="18" rx="9" fill="#d9a76c" stroke="${C.ink}" stroke-width="3.5"/>
      <!-- おりがみシート -->
      <rect x="-92" y="-12" width="60" height="46" rx="6" transform="rotate(-10 -62 11)" fill="${C.redUi}" stroke="${C.ink}" stroke-width="3.5"/>
      <rect x="-64" y="-22" width="60" height="46" rx="6" transform="rotate(6 -34 1)" fill="${C.gold}" stroke="${C.ink}" stroke-width="3.5"/>
      <!-- できたキラキラ紙のかんむり -->
      <path d="M 8 34 L 2 -20 L 34 2 L 56 -32 L 78 2 L 108 -20 L 102 34 Z" fill="${C.accent}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="56" cy="8" r="10" fill="${C.gold}"/>
      <circle cx="28" cy="14" r="6" fill="#fff"/>
      <circle cx="84" cy="14" r="6" fill="#fff"/>
      <!-- キラキラ -->
      ${twinkleStar(56, -54, 16, C.gold, sp)}
      ${twinkleStar(-86, -42, 13, C.gold, 1.3 - sp * 0.6)}
      ${twinkleStar(118, -40, 12, C.redUi, sp)}
    </g>`;
    const rightCard = card(650, 405, { fill: '#fffcf2', stroke: C.goldSoft, sw: 7 }) +
      g(badge('うれしい！ ↑', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 0, y: -156 }) +
      craftIc +
      text(0, 98, 'おうちで すてきな', { size: 38, w: 900, fill: C.ink }) +
      text(0, 150, 'こうさくが できた！', { size: 38, w: 900, fill: C.redUi });
    out += pop(rightCard, t, cue(1) + 2.0, 1465, 434);

    // 左下のまとめチップ
    out += pop(badge('ざんねんな ことも、うれしい ことに かわるかも！', { fill: C.accentSoft, color: C.accent, size: 30, pad: 28 }), t, cue(3), 535, 738);

    // しばいぬのまめ（B）が登場してリアクション！
    out += kidShow('B', t, 1740, 838, { s: 0.50, start: cue(1) + 2.2, n: 0, bubble: false });
    out += talkBubble('B', 1355, 734, 1685, 725, 38);
    return out;
  },
});

// ---------- 5. はかせのまめちしき（語源・漢字・出典） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 146);

    // 左カード：漢字の分解（塞・翁・馬）
    const kanjiCard = card(880, 550, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('かんじの いみを みてみよう！', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -216 }) +
      // 1行目：塞
      miniFortress(-330, -108, 0.88) +
      rubyText(-205, -102, '塞', 'さい', { size: 68, rubySize: 24, fill: C.accent }) +
      text(-122, -108, '＝ とりで（まもりの ばしょ）', { size: 34, w: 900, anchor: 'start', fill: C.ink }) +
      // 2行目：翁
      grandpaSvg(-330, 32, { s: 0.68, t, calm: true }) +
      rubyText(-205, 28, '翁', 'おう', { size: 68, rubySize: 24, fill: C.ochre }) +
      text(-122, 22, '＝ おじいさん', { size: 34, w: 900, anchor: 'start', fill: C.ink }) +
      // 3行目：馬
      horseSvg(-336, 152, { s: 0.52, dir: 1, t, happy: true }) +
      rubyText(-205, 154, '馬', 'うま', { size: 68, rubySize: 24, fill: C.redUi }) +
      text(-122, 148, '＝ うま', { size: 34, w: 900, anchor: 'start', fill: C.ink }) +
      // まとめ行
      `<rect x="-392" y="206" width="784" height="50" rx="25" fill="${C.accentSoft}"/>` +
      text(0, 232, '「とりでに すむ おじいさんの うま」だよ！', { size: 30, w: 900, fill: C.accent });
    out += pop(kanjiCard, t, cue(1) - 0.15, 530, 492);

    // 右上カード：出典『淮南子』と「人間万事塞翁が馬」
    const srcCard = card(800, 396, { fill: '#fff', stroke: C.accentSoft, sw: 6 }) +
      g(badge('ちゅうごくの むかしの ほん', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -148 }) +
      text(-216, -24, 'ふるい ほん', { size: 34, w: 900, fill: C.ink }) +
      text(-6, -24, '『淮南子』', { size: 42, w: 900, fill: C.accent }) +
      text(-6, -64, 'えなんじ', { size: 22, w: 700, fill: C.muted, ls: 0.10 }) +
      text(204, -24, 'のおはなし', { size: 34, w: 900, fill: C.ink }) +
      `<rect x="-354" y="26" width="708" height="146" rx="22" fill="${C.goldSoft}"/>` +
      text(0, 52, 'にんげんばんじ さいおうがうま', { size: 20, w: 700, fill: C.muted, ls: 0.08 }) +
      text(0, 94, '人間万事塞翁が馬', { size: 42, w: 900, fill: C.accent }) +
      text(0, 146, 'とも 言うよ！（いいことも わるいことも めぐる）', { size: 25, w: 700, fill: C.muted });
    out += pop(srcCard, t, cue(2) - 0.15, 1425, 415);

    // ふくろうのはかせ（K）が登場！
    out += kidShow('K', t, 1745, 842, { s: 0.60, start: cue(1) + 0.6, n: 0, bubble: false });
    out += talkBubble('K', 1352, 736, 1678, 728, 32);
    return out;
  },
});

// ---------- 6. 正解と「きょうのチャレンジ」 ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const aO = 1 - prog(t, cue(1) - 0.5, 0.45);
    if (aO > 0) {
      let a = pop(card(1380, 200) +
        `<circle cx="-586" cy="0" r="52" fill="${C.accent}"/>` +
        text(-586, 3, '1', { size: 58, w: 900, fill: '#fff' }) +
        quizIconWave(-422, 2, t, 0.72) +
        text(-302, -26, 'わるいことが いいことに なったり、', { size: 44, w: 900, anchor: 'start', fill: C.ink }) +
        text(-302, 34, 'ぎゃくも あるから おちついていよう', { size: 44, w: 900, anchor: 'start', fill: C.ink }),
        t, 0.2, 960, 365);
      // せいかい！の赤丸（番号1の中心 960 - 586 = 374 にぴったり合わせる）
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -135, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 374, y: 365, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['わるいことの あとに いいこと', C.blueUi],
        ['うれしくても ゆだんしない', C.gold],
        ['おちついて まえを むこう', C.accent],
      ], t, 960, 628, { size: 34, gap: 28, start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 46, pad: 40 }), t, cue(1), 960, 162);
      // チャレンジカード1：雨のあとの虹アイコン
      b += pop(card(730, 415, { stroke: C.blueSoft, sw: 6 }) +
        iconRainbowAfterRain(0, -90, t, 1.0) +
        text(0, 30, '① ざんねんな ことが あったら', { size: 36, w: 900, fill: C.ink }) +
        text(0, 90, '「いいことに なるかも！」って', { size: 36, w: 900, fill: C.accent }) +
        text(0, 146, 'いってみよう', { size: 34, w: 900, fill: C.ink }),
        t, cue(2), 555, 476);
      // チャレンジカード2：にっこりハートアイコン
      b += pop(card(730, 415, { stroke: C.redSoft, sw: 6 }) +
        iconSmilingHeart(0, -86, t, 0.98) +
        text(0, 30, '② たのしい ことが あった ときも、', { size: 34, w: 900, fill: C.ink }) +
        text(0, 90, 'ありがとう の きもちを', { size: 36, w: 900, fill: C.redUi }) +
        text(0, 146, 'わすれずに！', { size: 36, w: 900, fill: C.ink }),
        t, cue(3), 1365, 476);
      out += g(b, { o: bO });
    }
    return out;
  },
});

// ---------- 7. おわり ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge('さいおうがうま', { fill: '#fffaf0', color: C.accent, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
  },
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
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
