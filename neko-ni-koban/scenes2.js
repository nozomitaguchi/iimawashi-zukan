// みぢかなことば図鑑 第12話：「猫に小判」って、どうしてネコはキラキラのお金をほしがらないの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第12話 専用のSVGパーツ ----------

// 4つ星きらめき
function starSparkle(x, y, r = 14, col = '#fff8d6', o = 1) {
  if (o <= 0.02) return '';
  return `<path d="M ${x} ${y - r} Q ${x} ${y} ${x + r} ${y} Q ${x} ${y} ${x} ${y + r} Q ${x} ${y} ${x - r} ${y} Q ${x} ${y} ${x} ${y - r} Z" fill="${col}" opacity="${o.toFixed(2)}"/>`;
}

// ハート
function heartIcon(x, y, s = 1, col = '#ef6f7a', o = 1) {
  if (o <= 0.02) return '';
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})" opacity="${o.toFixed(2)}">
    <path d="M 0 14 C -20 0 -24 -16 -11 -22 C -4 -25 0 -17 0 -14 C 0 -17 4 -25 11 -22 C 24 -16 20 0 0 14 Z" fill="${col}"/>
  </g>`;
}

// 江戸時代の小判（楕円形の金貨・茣蓙目の横線＆「壱両」刻印）
function kobanSvg(cx, cy, t = 0, { s = 1, rot = 0, shine = 1, detail = false } = {}) {
  const stripes = [-44, -34, -24, -14, -4, 6, 16, 26, 36, 46].map(yy => {
    const hw = Math.sqrt(Math.max(0, 1 - (yy / 64) ** 2)) * 34;
    return `<line x1="${(-hw).toFixed(1)}" y1="${yy}" x2="${hw.toFixed(1)}" y2="${yy}" stroke="#c98c1c" stroke-width="2.2" opacity="0.55"/>`;
  }).join('');
  const sp1 = shine ? 0.55 + 0.45 * Math.sin(t * 5.2) : 0;
  const sp2 = shine ? 0.55 + 0.45 * Math.sin(t * 5.2 + 2.1) : 0;
  const sp3 = shine ? 0.55 + 0.45 * Math.sin(t * 5.2 + 4.2) : 0;
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
    <ellipse cx="0" cy="4" rx="44" ry="70" fill="rgba(120,82,16,0.16)"/>
    <ellipse cx="0" cy="0" rx="44" ry="70" fill="#f7c948" stroke="#9e6a14" stroke-width="4.5"/>
    <ellipse cx="0" cy="0" rx="37" ry="62" fill="#f2b82e" stroke="#fff0a6" stroke-width="2.5"/>
    ${stripes}
    <path d="M -24 -44 Q -6 -58 18 -46" fill="none" stroke="#fff8d6" stroke-width="5" stroke-linecap="round" opacity="0.75"/>
    <!-- 桐紋ふうの上下スタンプ -->
    <circle cx="0" cy="-42" r="11" fill="#e5a11a" stroke="#9e6a14" stroke-width="2.2"/>
    <circle cx="0" cy="-42" r="4" fill="#fff0a6"/>
    <circle cx="0" cy="42" r="11" fill="#e5a11a" stroke="#9e6a14" stroke-width="2.2"/>
    <circle cx="0" cy="42" r="4" fill="#fff0a6"/>
    ${detail
      ? `<rect x="-20" y="-26" width="40" height="52" rx="8" fill="#f6c23b" stroke="#9e6a14" stroke-width="2"/>
         <text x="0" y="-8" font-size="22" font-weight="900" fill="#734808" text-anchor="middle" dominant-baseline="middle">壱</text>
         <text x="0" y="15" font-size="22" font-weight="900" fill="#734808" text-anchor="middle" dominant-baseline="middle">両</text>`
      : `<rect x="-15" y="-19" width="30" height="38" rx="6" fill="#f7c846" stroke="#9e6a14" stroke-width="2"/>
         <line x1="-8" y1="-6" x2="8" y2="-6" stroke="#8a560b" stroke-width="3.2" stroke-linecap="round"/>
         <line x1="0" y1="-6" x2="0" y2="10" stroke="#8a560b" stroke-width="3.2" stroke-linecap="round"/>
         <line x1="-9" y1="6" x2="9" y2="6" stroke="#8a560b" stroke-width="2.8" stroke-linecap="round"/>`}
    ${shine ? starSparkle(-44, -52, 16, '#ffd24d', sp1) + starSparkle(48, -32, 13, '#ffe98a', sp2) + starSparkle(40, 50, 12, '#ffd24d', sp3) : ''}
  </g>`;
}

// かわいいネコSVG（mood: 'blank' | 'yawn' | 'happy' | 'scared' | 'shop'）
function catSvg(cx, cy, t = 0, { s = 1, mood = 'blank', dir = 1 } = {}) {
  const jumpY = mood === 'happy' ? -Math.abs(Math.sin(t * 7.5)) * 12 : 0;
  const tailWag = mood === 'happy' ? Math.sin(t * 10) * 14 : Math.sin(t * 2.2) * 5;
  const ink = '#4a3529';
  // 目と口
  let eyes = '';
  let mouth = '';
  let extras = '';
  if (mood === 'blank') {
    eyes = `<circle cx="-16" cy="-16" r="5" fill="${ink}"/><circle cx="16" cy="-16" r="5" fill="${ink}"/>
      <line x1="-24" y1="-24" x2="-8" y2="-24" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
      <line x1="8" y1="-24" x2="24" y2="-24" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`;
    mouth = `<path d="M -8 -2 Q 0 3 8 -2" fill="none" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>`;
  } else if (mood === 'yawn') {
    eyes = `<path d="M -23 -18 Q -15 -13 -7 -18" fill="none" stroke="${ink}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M 7 -18 Q 15 -13 23 -18" fill="none" stroke="${ink}" stroke-width="3.6" stroke-linecap="round"/>`;
    mouth = `<ellipse cx="0" cy="2" rx="11" ry="13" fill="#e87a7a" stroke="${ink}" stroke-width="3"/>
      <ellipse cx="0" cy="8" rx="6" ry="5" fill="#f7a8a8"/>`;
  } else if (mood === 'happy') {
    eyes = `<path d="M -24 -14 Q -16 -24 -8 -14" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>
      <path d="M 8 -14 Q 16 -24 24 -14" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="-26" cy="-5" rx="7" ry="4.5" fill="#f5989d" opacity="0.75"/>
      <ellipse cx="26" cy="-5" rx="7" ry="4.5" fill="#f5989d" opacity="0.75"/>`;
    mouth = `<path d="M -11 -4 Q -5 4 0 -3 Q 5 4 11 -4" fill="none" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M -6 0 Q 0 11 6 0 Z" fill="#ef7a82" stroke="${ink}" stroke-width="2.5"/>`;
    extras = heartIcon(-52, -52 - Math.sin(t * 5) * 4, 0.72, '#ef6f7a', 0.92) +
      heartIcon(54, -46 - Math.cos(t * 5) * 4, 0.62, '#f5989d', 0.92) +
      starSparkle(44, -74, 11, C.gold, 0.85);
  } else if (mood === 'scared') {
    eyes = `<circle cx="-15" cy="-16" r="8" fill="#fff" stroke="${ink}" stroke-width="3"/>
      <circle cx="15" cy="-16" r="8" fill="#fff" stroke="${ink}" stroke-width="3"/>
      <circle cx="-17" cy="-16" r="3.5" fill="${ink}"/><circle cx="13" cy="-16" r="3.5" fill="${ink}"/>`;
    mouth = `<path d="M -9 0 Q -4 -5 0 0 Q 4 5 9 0" fill="none" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>`;
    extras = `<path d="M 42 -42 Q 52 -52 46 -62" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="46" cy="-34" r="3.5" fill="${C.blueUi}"/>`;
  } else if (mood === 'shop') {
    eyes = `<circle cx="-15" cy="-16" r="5" fill="${ink}"/><circle cx="15" cy="-16" r="5" fill="${ink}"/>`;
    mouth = `<path d="M -8 -2 Q 0 4 8 -2" fill="none" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>`;
    // 小さなお買い物カゴ
    extras = `<g transform="translate(46 24)">
      <path d="M -18 -14 Q 0 -36 18 -14" fill="none" stroke="#8a5a2b" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M -26 -14 L 26 -14 L 20 18 L -20 18 Z" fill="#e5b36d" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="-22" y1="-2" x2="22" y2="-2" stroke="#a87436" stroke-width="2.5"/>
      <line x1="-20" y1="8" x2="20" y2="8" stroke="#a87436" stroke-width="2.5"/>
      <line x1="-8" y1="-14" x2="-6" y2="18" stroke="#a87436" stroke-width="2.5"/>
      <line x1="8" y1="-14" x2="6" y2="18" stroke="#a87436" stroke-width="2.5"/>
    </g>`;
  }

  return `<g transform="translate(${cx} ${(cy + jumpY).toFixed(1)}) scale(${dir * s} ${s})">
    <!-- しっぽ -->
    <g transform="translate(-38 30) rotate(${tailWag.toFixed(1)})">
      <path d="M 0 0 C -26 -4 -34 -34 -18 -46" fill="none" stroke="#d99352" stroke-width="13" stroke-linecap="round"/>
      <path d="M 0 0 C -26 -4 -34 -34 -18 -46" fill="none" stroke="${ink}" stroke-width="3.5" stroke-linecap="round" opacity="0.35"/>
    </g>
    <!-- からだ -->
    <ellipse cx="0" cy="26" rx="40" ry="34" fill="#faebd2" stroke="${ink}" stroke-width="4"/>
    <!-- おなかの模様 -->
    <ellipse cx="0" cy="30" rx="22" ry="20" fill="#fff7e8"/>
    <!-- まえあし -->
    <ellipse cx="-16" cy="52" rx="11" ry="8" fill="#faebd2" stroke="${ink}" stroke-width="3.5"/>
    <ellipse cx="16" cy="52" rx="11" ry="8" fill="#faebd2" stroke="${ink}" stroke-width="3.5"/>
    <!-- みみ -->
    <path d="M -38 -28 L -42 -66 L -12 -46 Z" fill="#d99352" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -33 -34 L -35 -54 L -18 -44 Z" fill="#f5b3b3"/>
    <path d="M 38 -28 L 42 -66 L 12 -46 Z" fill="#faebd2" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 33 -34 L 35 -54 L 18 -44 Z" fill="#f5b3b3"/>
    <!-- あたま -->
    <ellipse cx="0" cy="-16" rx="44" ry="36" fill="#faebd2" stroke="${ink}" stroke-width="4"/>
    <!-- おでこのぶち模様 -->
    <path d="M -38 -32 Q -18 -48 -4 -36 Q -18 -20 -38 -26 Z" fill="#d99352"/>
    <!-- ひげ -->
    <path d="M -32 -8 L -52 -12 M -32 -1 L -52 1 M 32 -8 L 52 -12 M 32 -1 L 52 1" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>
    <!-- はな -->
    <polygon points="0,-10 -5,-5 5,-5" fill="#e88a8a"/>
    ${eyes}
    ${mouth}
    ${extras}
  </g>`;
}

// おいしいおさかなSVG
function fishSvg(cx, cy, { s = 1, rot = 0 } = {}) {
  const ink = '#364d5e';
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
    <path d="M 34 0 L 62 -24 Q 54 0 62 24 Z" fill="${C.blueUi}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -54 0 C -36 -30 16 -30 40 0 C 16 30 -36 30 -54 0 Z" fill="#63afd4" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -46 4 C -28 24 14 24 34 4 C 10 12 -24 12 -46 4 Z" fill="#f5fbff"/>
    <path d="M -16 -14 Q -22 0 -16 14" fill="none" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M -2 -8 L 14 -2 M 6 -6 L 20 0" stroke="#e6f5fc" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="-30" cy="-4" r="5" fill="#fff" stroke="${ink}" stroke-width="2.5"/>
    <circle cx="-31" cy="-4" r="2.2" fill="${ink}"/>
    <path d="M -18 -32 Q -12 -44 -18 -54 M 4 -34 Q 10 -46 4 -56" fill="none" stroke="${C.gold}" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>
  </g>`;
}

// 江戸時代の人（ちょんまげ・着物で万歳して大喜び！）
function edoPersonSvg(cx, cy, t = 0, { s = 1 } = {}) {
  const hop = -Math.abs(Math.sin(t * 6.5)) * 7;
  const ink = '#4a3529';
  return `<g transform="translate(${cx} ${(cy + hop).toFixed(1)}) scale(${s})">
    <!-- ばんざい腕 -->
    <path d="M -26 6 L -50 -24" stroke="${C.accent}" stroke-width="15" stroke-linecap="round"/>
    <path d="M 26 6 L 50 -24" stroke="${C.accent}" stroke-width="15" stroke-linecap="round"/>
    <circle cx="-52" cy="-28" r="8" fill="#f9dcc4" stroke="${ink}" stroke-width="3"/>
    <circle cx="52" cy="-28" r="8" fill="#f9dcc4" stroke="${ink}" stroke-width="3"/>
    <!-- 着物 -->
    <path d="M -30 4 L 30 4 L 38 56 L -38 56 Z" fill="${C.accent}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -14 4 L 0 26 L 14 4" fill="#fffaf0" stroke="${ink}" stroke-width="3"/>
    <rect x="-33" y="30" width="66" height="14" rx="4" fill="${C.gold}" stroke="${ink}" stroke-width="3"/>
    <!-- 頭＆ちょんまげ -->
    <circle cx="0" cy="-24" r="28" fill="#f9dcc4" stroke="${ink}" stroke-width="4"/>
    <path d="M -28 -28 Q -30 -52 -8 -52 L -6 -38 Q -18 -38 -24 -24 Z" fill="${ink}"/>
    <path d="M 28 -28 Q 30 -52 8 -52 L 6 -38 Q 18 -38 24 -24 Z" fill="${ink}"/>
    <!-- ちょんまげ本体 -->
    <path d="M 0 -52 C 18 -64 20 -46 -4 -44" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>
    <!-- にっこり顔 -->
    <path d="M -15 -26 Q -10 -33 -5 -26" fill="none" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 5 -26 Q 10 -33 15 -26" fill="none" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M -9 -14 Q 0 -3 9 -14 Z" fill="#ef7a82" stroke="${ink}" stroke-width="2.8"/>
    <ellipse cx="-18" cy="-18" rx="5" ry="3.2" fill="#f5989d" opacity="0.7"/>
    <ellipse cx="18" cy="-18" rx="5" ry="3.2" fill="#f5989d" opacity="0.7"/>
    ${starSparkle(-44, -56, 10, C.gold, 0.9) + starSparkle(44, -54, 10, C.gold, 0.9)}
  </g>`;
}

// あかちゃんSVG（mood: 'confused' | 'happy'）
function babySvg(cx, cy, t = 0, { s = 1, mood = 'confused' } = {}) {
  const bob = mood === 'happy' ? -Math.abs(Math.sin(t * 7)) * 8 : 0;
  const ink = '#4a3529';
  const eyes = mood === 'happy'
    ? `<path d="M -18 -14 Q -12 -22 -6 -14" fill="none" stroke="${ink}" stroke-width="3.8" stroke-linecap="round"/>
       <path d="M 6 -14 Q 12 -22 18 -14" fill="none" stroke="${ink}" stroke-width="3.8" stroke-linecap="round"/>`
    : `<circle cx="-13" cy="-14" r="4.5" fill="${ink}"/><circle cx="13" cy="-14" r="4.5" fill="${ink}"/>`;
  const mouth = mood === 'happy'
    ? `<path d="M -10 -2 Q 0 12 10 -2 Z" fill="#ef7a82" stroke="${ink}" stroke-width="3"/>`
    : `<path d="M -7 2 Q -3 -2 0 2 Q 3 6 7 2" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`;
  const arms = mood === 'happy'
    ? `<circle cx="-36" cy="4" r="10" fill="#fde3ce" stroke="${ink}" stroke-width="3.5"/>
       <circle cx="36" cy="4" r="10" fill="#fde3ce" stroke="${ink}" stroke-width="3.5"/>`
    : `<circle cx="-34" cy="24" r="10" fill="#fde3ce" stroke="${ink}" stroke-width="3.5"/>
       <circle cx="34" cy="24" r="10" fill="#fde3ce" stroke="${ink}" stroke-width="3.5"/>`;
  return `<g transform="translate(${cx} ${(cy + bob).toFixed(1)}) scale(${s})">
    <!-- ロンパース体 -->
    <ellipse cx="0" cy="30" rx="36" ry="30" fill="#fff2cc" stroke="${ink}" stroke-width="4"/>
    <!-- よだれかけ -->
    <path d="M -22 12 Q 0 38 22 12 Q 0 18 -22 12 Z" fill="#f7b7b7" stroke="${ink}" stroke-width="3"/>
    ${arms}
    <!-- まるい顔 -->
    <circle cx="0" cy="-14" r="34" fill="#fde3ce" stroke="${ink}" stroke-width="4"/>
    <!-- くるん毛 -->
    <path d="M 0 -48 C -10 -64 12 -64 6 -48" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="-22" cy="-5" rx="6" ry="4" fill="#f5989d" opacity="0.72"/>
    <ellipse cx="22" cy="-5" rx="6" ry="4" fill="#f5989d" opacity="0.72"/>
    ${eyes}
    ${mouth}
  </g>`;
}

// ぶあつい大人の辞書SVG
function dictionarySvg(cx, cy, { s = 1 } = {}) {
  const ink = '#2d3748';
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 分厚いページ側面 -->
    <rect x="-46" y="-44" width="96" height="106" rx="10" fill="#ece5d5" stroke="${ink}" stroke-width="4"/>
    <line x1="34" y1="-34" x2="34" y2="54" stroke="#b9b09c" stroke-width="3"/>
    <line x1="40" y1="-34" x2="40" y2="54" stroke="#b9b09c" stroke-width="3"/>
    <!-- 濃い表紙 -->
    <rect x="-54" y="-54" width="88" height="108" rx="8" fill="#3a4c66" stroke="${ink}" stroke-width="4"/>
    <rect x="-54" y="-54" width="18" height="108" rx="4" fill="#273447" stroke="${ink}" stroke-width="3"/>
    <!-- 金の帯と文字 -->
    <rect x="-26" y="-34" width="50" height="44" rx="6" fill="#f6e7c1" stroke="${C.gold}" stroke-width="2.5"/>
    <text x="-1" y="-12" font-size="22" font-weight="900" fill="${ink}" text-anchor="middle" dominant-baseline="middle">辞典</text>
    <line x1="-22" y1="24" x2="20" y2="24" stroke="${C.gold}" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="-22" y1="36" x2="12" y2="36" stroke="${C.gold}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

// カラフルなガラガラSVG
function rattleSvg(cx, cy, t = 0, { s = 1, shake = true } = {}) {
  const ang = shake ? Math.sin(t * 10) * 14 : 0;
  const ink = '#4a3529';
  return `<g transform="translate(${cx} ${cy}) rotate(${ang.toFixed(1)}) scale(${s})">
    <!-- もち手 -->
    <rect x="-10" y="6" width="20" height="46" rx="10" fill="${C.blueUi}" stroke="${ink}" stroke-width="4"/>
    <circle cx="0" cy="54" r="14" fill="${C.accent}" stroke="${ink}" stroke-width="4"/>
    <!-- まるい頭 -->
    <circle cx="0" cy="-22" r="36" fill="${C.gold}" stroke="${ink}" stroke-width="4"/>
    <circle cx="0" cy="-22" r="22" fill="#fffaf0" stroke="${ink}" stroke-width="3"/>
    <!-- 中のカラフルビーズ -->
    <circle cx="-8" cy="-26" r="6" fill="${C.redUi}"/>
    <circle cx="9" cy="-24" r="6" fill="${C.accent}"/>
    <circle cx="0" cy="-12" r="6" fill="${C.blueUi}"/>
    <!-- 音のマーク -->
    <path d="M -52 -32 Q -62 -22 -52 -12 M 52 -32 Q 62 -22 52 -12" fill="none" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
    <text x="58" y="-44" font-size="28" font-weight="900" fill="${C.redUi}" text-anchor="middle">♪</text>
  </g>`;
}

// かわいいブタSVG（「豚に真珠」用）
function pigSvg(cx, cy, { s = 1 } = {}) {
  const ink = '#5a3a3e';
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- くるんしっぽ -->
    <path d="M -46 12 C -62 6 -60 -10 -48 -6" fill="none" stroke="#f29eb0" stroke-width="6" stroke-linecap="round"/>
    <!-- まるい体 -->
    <ellipse cx="-6" cy="18" rx="44" ry="32" fill="#f7bcc8" stroke="${ink}" stroke-width="4"/>
    <rect x="-32" y="42" width="14" height="16" rx="5" fill="#f29eb0" stroke="${ink}" stroke-width="3.5"/>
    <rect x="8" y="42" width="14" height="16" rx="5" fill="#f29eb0" stroke="${ink}" stroke-width="3.5"/>
    <!-- みみ -->
    <path d="M 4 -34 L -8 -56 L 18 -46 Z" fill="#f29eb0" stroke="${ink}" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M 32 -34 L 46 -54 L 46 -26 Z" fill="#f29eb0" stroke="${ink}" stroke-width="3.8" stroke-linejoin="round"/>
    <!-- あたま -->
    <circle cx="24" cy="-12" r="32" fill="#f7bcc8" stroke="${ink}" stroke-width="4"/>
    <!-- はな -->
    <ellipse cx="44" cy="-6" rx="14" ry="11" fill="#f29eb0" stroke="${ink}" stroke-width="3.5"/>
    <circle cx="40" cy="-6" r="2.8" fill="${ink}"/><circle cx="49" cy="-6" r="2.8" fill="${ink}"/>
    <!-- きょとん目 -->
    <circle cx="18" cy="-20" r="4.2" fill="${ink}"/><circle cx="36" cy="-20" r="4.2" fill="${ink}"/>
  </g>`;
}

// 貝がらの上に光る真珠SVG（「豚に真珠」用）
function pearlSvg(cx, cy, t = 0, { s = 1 } = {}) {
  const sp = 0.55 + 0.45 * Math.sin(t * 5.0);
  const ink = '#4e5d73';
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 貝がら -->
    <path d="M -48 16 Q -34 -18 0 -22 Q 34 -18 48 16 Z" fill="#dceaf7" stroke="${ink}" stroke-width="3.5"/>
    <path d="M -52 16 Q 0 46 52 16 Q 0 26 -52 16 Z" fill="#b7d4ee" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/>
    <!-- キラキラ真珠 -->
    <circle cx="0" cy="4" r="24" fill="#fffdf8" stroke="#9eb2c9" stroke-width="3.5"/>
    <circle cx="-7" cy="-4" r="8" fill="#ffffff"/>
    <circle cx="8" cy="10" r="5" fill="#e6ecf5"/>
    ${starSparkle(-30, -24, 13, C.gold, sp) + starSparkle(32, -16, 11, '#a9d2f5', 1 - sp * 0.4)}
  </g>`;
}

// よろこびゲージ（横バー＋％表示）
function joyGauge(x, y, w, pct, { color = C.accent, label = 'よろこびゲージ', sub = '', h = 28 } = {}) {
  const p = clamp(pct);
  const num = Math.round(p * 100);
  const fillCol = num === 0 ? C.muted : color;
  let out = text(x, y - 26, label, { size: 24, w: 900, anchor: 'start', fill: C.muted });
  out += text(x + w, y - 28, `${num}%`, { size: 38, w: 900, anchor: 'end', fill: fillCol });
  out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="#e6e0d4"/>`;
  if (p > 0.01) {
    out += `<rect x="${x}" y="${y}" width="${Math.max(h, w * p).toFixed(1)}" height="${h}" rx="${h / 2}" fill="${color}"/>`;
  }
  if (sub) {
    out += text(x + w / 2, y + h + 30, sub, { size: 23, w: 700, fill: fillCol });
  }
  return out;
}

// チャレンジ用：にこにこ家族アイコン
function familySmileIcon(cx, cy, s = 1) {
  const ink = '#4a3529';
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${heartIcon(0, -64, 0.9, '#ef6f7a', 0.95)}
    <!-- おとな左 -->
    <circle cx="-48" cy="-12" r="28" fill="#fde3ce" stroke="${ink}" stroke-width="4"/>
    <path d="M -76 -16 Q -72 -46 -48 -44 Q -24 -46 -20 -16 Q -34 -26 -48 -24 Q -62 -26 -76 -16 Z" fill="#6b4b38"/>
    <path d="M -58 -12 Q -53 -18 -48 -12 M -44 -12 Q -39 -18 -34 -12" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
    <path d="M -54 -2 Q -48 6 -42 -2" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
    <!-- おとな右 -->
    <circle cx="48" cy="-12" r="28" fill="#fde3ce" stroke="${ink}" stroke-width="4"/>
    <path d="M 20 -16 Q 22 -48 48 -46 Q 74 -48 76 -16 L 78 6 Q 68 -2 68 -14 Q 56 -24 48 -22 Q 40 -24 28 -14 Q 28 -2 18 6 Z" fill="#6b4b38"/>
    <path d="M 38 -12 Q 43 -18 48 -12 M 52 -12 Q 57 -18 62 -12" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
    <path d="M 42 -2 Q 48 6 54 -2" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
    <!-- 子ども真ん中 -->
    <circle cx="0" cy="14" r="24" fill="#fde3ce" stroke="${ink}" stroke-width="4"/>
    <path d="M -24 10 Q -22 -14 0 -14 Q 22 -14 24 10 Q 12 2 0 4 Q -12 2 -24 10 Z" fill="#543828"/>
    <path d="M -10 14 Q -6 9 -2 14 M 2 14 Q 6 9 10 14" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
    <path d="M -6 22 Q 0 29 6 22" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

// チャレンジ用：ハート付きプレゼントアイコン
function heartGiftIcon(cx, cy, t = 0, s = 1) {
  const ink = '#4a3529';
  const floatY = Math.sin(t * 4) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${heartIcon(0, -64 + floatY, 0.95, '#ef6f7a', 0.95)}
    <rect x="-46" y="-20" width="92" height="64" rx="12" fill="${C.goldSoft}" stroke="${ink}" stroke-width="4"/>
    <rect x="-52" y="-34" width="104" height="22" rx="8" fill="${C.gold}" stroke="${ink}" stroke-width="4"/>
    <rect x="-10" y="-34" width="20" height="78" fill="${C.redUi}" stroke="${ink}" stroke-width="3"/>
    <path d="M 0 -34 C -26 -58 -36 -30 -8 -32 Z" fill="${C.redUi}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 0 -34 C 26 -58 36 -30 8 -32 Z" fill="${C.redUi}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/>
    ${starSparkle(-54, -46, 10, C.gold, 0.9) + starSparkle(54, -42, 10, C.accent, 0.9)}
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const heroCard = card(1380, 380, { stroke: C.goldSoft, sw: 8 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: -200, y: -140 }) +
      rubyText(-200, -4, '「猫に小判」', 'ねこにこばん', { size: 96, rubySize: 34, fill: C.accent }) +
      // ネコがピカピカの小判をきょとん顔で見つめる
      catSvg(265, -2, t, { s: 1.08, mood: 'blank' }) +
      g(badge('…？', { fill: '#f0eadf', color: C.muted, size: 30, pad: 18 }), { x: 372, y: -92 }) +
      kobanSvg(495, -4, t, { s: 1.08, rot: 8, shine: 1 }) +
      text(0, 128, 'ピカピカの おかねなのに、どうして ネコは よろこばないの？', { size: 38, w: 900, fill: C.redUi });
    out += pop(heroCard, t, cue(0), 960, 343);

    // うさぎのみみが登場して質問！
    out += kidShow('S', t, 360, 835, { s: 0.54, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 730, 685, 420, 685, 44);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1745, 290);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「ねこに こばん」は どんな いみ？', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 152);
    const cur = curLine();

    // クイズ1：小判と「？」のネコ＋ハート付きおさかな
    const ic1 = `<g transform="translate(0 -52)">
      ${catSvg(-96, 8, t, { s: 0.68, mood: 'blank' })}
      ${kobanSvg(-20, 6, t, { s: 0.56, shine: 1 })}
      ${text(-56, -54, '？', { size: 36, w: 900, fill: C.muted })}
      <line x1="26" y1="-44" x2="26" y2="48" stroke="${C.line}" stroke-width="4" stroke-dasharray="8 8"/>
      ${fishSvg(106, 12, { s: 0.84 })}
      ${heartIcon(106, -34, 0.85, '#ef6f7a', 0.95)}
    </g>`;

    // クイズ2：キラキラ小判からこわがって隠れるネコ
    const ic2 = `<g transform="translate(0 -52)">
      ${kobanSvg(-76, -4, t, { s: 0.78, rot: -10, shine: 1 })}
      ${catSvg(56, 8, t, { s: 0.82, mood: 'scared', dir: -1 })}
    </g>`;

    // クイズ3：小さな買い物カゴを持つネコ
    const ic3 = `<g transform="translate(0 -52)">
      ${catSvg(-22, 6, t, { s: 0.84, mood: 'shop' })}
      ${kobanSvg(96, -16, t, { s: 0.48, rot: 12, shine: 1 })}
      ${text(94, 38, 'おつり？', { size: 22, w: 900, fill: C.muted })}
    </g>`;

    const cards = [
      ['1', 'かちが わからない', 'あいてには やくに たたない', 'どんなに すばらしい ものでも', ic1],
      ['2', 'ネコは きんいろの', 'キラキラが こわいから', 'まぶしくて にげちゃう？', ic2],
      ['3', 'ネコが おかいもので', 'おつりを わすれるから', 'けいさんが にがて？', ic3],
    ];
    cards.forEach(([num, l1, l2, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 360 + i * 600, cy = 468;
      const inner = card(540, 430, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-208" cy="-158" r="36" fill="${active ? C.redUi : C.accent}"/>` +
        text(-208, -156, num, { size: 42, w: 900, fill: '#fff' }) +
        ic +
        text(0, 76, l1, { size: 32, w: 900, fill: C.ink }) +
        text(0, 122, l2, { size: 32, w: 900, fill: C.ink }) +
        text(0, 172, sub, { size: 24, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 742, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 788, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. かちの マッチング じっけん！（2段アニメーション図解） ----------
SCENES.push({
  id: 'match_diagram',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('かちの マッチング じっけん！', { fill: C.accent, size: 38, pad: 34 }), t, 0.15, 960, 134);

    // ---- Row 1: ミスマッチ（こばん → ネコ：0%） ----
    const arr1 = eo(prog(t, cue(1) + 0.5, 0.9));
    const yawnOn = t >= cue(1) + 1.8;
    const wob = yawnOn && t < cue(1) + 2.8 ? Math.sin((t - cue(1) - 1.8) * 26) * 5 : 0;
    const row1 = card(1680, 218, { fill: '#fbfaf6', stroke: '#d6cfc2', sw: 5 }) +
      g(badge('じっけん① ミスマッチ！', { fill: C.muted, size: 24, pad: 18 }), { x: -670, y: -76 }) +
      kobanSvg(-535, 10, t, { s: 0.80, shine: 1 }) +
      text(-535, 84, 'キラキラの こばん', { size: 24, w: 900, fill: C.ink }) +
      arrow(-435, 10, -250, 10, { color: C.muted, width: 10, head: 24, progress: arr1, dashed: '14 12' }) +
      catSvg(-125, 10, t, { s: 0.90, mood: yawnOn ? 'yawn' : 'blank' }) +
      text(-125, 86, 'ネコ', { size: 24, w: 900, fill: C.ink }) +
      (yawnOn ? pop(badge('たべられないニャ…', { fill: '#ece7dc', color: C.muted, size: 24, pad: 18 }), t, cue(1) + 1.8, 105, -40) : '') +
      g(joyGauge(275, 4, 495, 0, { color: C.muted, label: 'よろこびゲージ', sub: 'おかねの かちが わからない…', h: 28 }), { x: wob, y: 0 });
    out += pop(row1, t, cue(1) - 0.1, 960, 294);

    // ---- Row 2 左: マッチ！（おさかな → ネコ：100%） ----
    const arr2 = eo(prog(t, cue(3) + 0.4, 0.8));
    const g2 = eo(prog(t, cue(3) + 1.3, 0.9));
    const happyCat = t >= cue(3) + 1.2;
    const row2L = card(820, 224, { fill: '#fffdf7', stroke: C.accentSoft, sw: 6 }) +
      g(badge('じっけん② ピッタリ！', { fill: C.accent, size: 21, pad: 15 }), { x: -270, y: -78 }) +
      fishSvg(-295, 8, { s: 0.90 }) +
      text(-295, 82, 'おいしい おさかな', { size: 22, w: 900, fill: C.ink }) +
      arrow(-215, 8, -110, 8, { color: C.gold, width: 10, head: 22, progress: arr2 }) +
      catSvg(-22, 12, t, { s: 0.84, mood: happyCat ? 'happy' : 'blank' }) +
      text(-22, 86, 'ネコ', { size: 21, w: 900, fill: C.ink }) +
      (happyCat ? pop(badge('だいすきニャー！', { fill: C.goldSoft, color: C.redUi, size: 20, pad: 13 }), t, cue(3) + 1.2, 24, -78) : '') +
      joyGauge(105, 8, 274, g2, { color: C.accent, label: 'よろこび', sub: g2 > 0.8 ? 'だいまんぞく！' : '', h: 26 });
    out += pop(row2L, t, cue(3) - 0.1, 530, 536);

    // ---- Row 2 右: マッチ！（こばん → えどじだいのひと：100%） ----
    const arr3 = eo(prog(t, cue(4) + 0.4, 0.8));
    const g3 = eo(prog(t, cue(4) + 1.2, 0.9));
    const row2R = card(820, 224, { fill: '#fffdf7', stroke: C.goldSoft, sw: 6 }) +
      g(badge('じっけん③ こばんは？', { fill: C.gold, color: C.ink, size: 21, pad: 15 }), { x: -270, y: -78 }) +
      kobanSvg(-298, 6, t, { s: 0.74, shine: 1 }) +
      text(-298, 82, 'キラキラの こばん', { size: 22, w: 900, fill: C.ink }) +
      arrow(-228, 6, -120, 6, { color: C.accent, width: 10, head: 22, progress: arr3 }) +
      edoPersonSvg(-22, 12, t, { s: 0.86 }) +
      (g3 > 0.2 ? pop(badge('やったー！', { fill: C.accentSoft, color: C.accent, size: 20, pad: 13 }), t, cue(4) + 1.1, 14, -78) : '') +
      text(-22, 88, 'えどじだいの ひと', { size: 20, w: 900, fill: C.ink }) +
      joyGauge(105, 8, 274, g3, { color: C.gold, label: 'よろこび', sub: g3 > 0.8 ? 'たからもの！' : '', h: 26 });
    out += pop(row2R, t, cue(4) - 0.1, 1390, 536);

    // しばいぬのまめが登場！（カード下 y=648 より下にスッキリ配置）
    out += kidShow('B', t, 1705, 860, { s: 0.44, start: cue(4) + 0.5, n: 0, bubble: false });
    out += talkBubble('B', 1245, 766, 1640, 762, 36);
    return out;
  },
});

// ---------- 4. たとえば…（6歳にも身近なプレゼントの例） ----------
SCENES.push({
  id: 'gift_scene',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('たとえば… あかちゃんへの プレゼント！', { fill: C.blueUi, size: 38, pad: 34 }), t, 0.15, 960, 138);

    // 左カード：あかちゃんに むずかしい じしょ → ？
    const arrL = eo(prog(t, cue(1) + 0.6, 0.9));
    const cardL = card(790, 412, { fill: '#fbfaf6', stroke: C.redSoft, sw: 6 }) +
      g(badge('あかちゃんに むずかしい じしょ', { fill: C.redUi, size: 28, pad: 22 }), { x: 0, y: -158 }) +
      dictionarySvg(-210, -24, { s: 1.02 }) +
      text(-210, 84, 'おとなの じしょ', { size: 26, w: 900, fill: C.ink }) +
      arrow(-102, -24, 52, -24, { color: C.muted, width: 10, head: 24, progress: arrL, dashed: '14 12' }) +
      babySvg(195, -12, t, { s: 1.08, mood: 'confused' }) +
      pop(text(286, -84, '？', { size: 58, w: 900, fill: C.redUi }), t, cue(1) + 1.3, 0, 0) +
      text(195, 84, 'あかちゃん', { size: 26, w: 900, fill: C.ink }) +
      g(badge('よめないから こまっちゃう…', { fill: '#ece7dc', color: C.muted, size: 26, pad: 22 }), { x: 0, y: 148 });
    out += pop(cardL, t, cue(1) - 0.1, 515, 400);

    // 右カード：カラフルな ガラガラ → にこにこ！
    const arrR = eo(prog(t, cue(3) + 0.5, 0.9));
    const cardR = card(790, 412, { fill: '#fffdf7', stroke: C.accentSoft, sw: 6 }) +
      g(badge('カラフルな ガラガラなら…', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -158 }) +
      rattleSvg(-210, -24, t, { s: 1.04, shake: t >= cue(3) }) +
      text(-210, 84, 'ガラガラ', { size: 26, w: 900, fill: C.accent }) +
      arrow(-102, -24, 52, -24, { color: C.gold, width: 10, head: 24, progress: arrR }) +
      babySvg(195, -12, t, { s: 1.08, mood: 'happy' }) +
      pop(badge('にこにこ！', { fill: C.goldSoft, color: C.redUi, size: 25, pad: 16 }), t, cue(3) + 1.0, 225, -102) +
      text(195, 84, 'あかちゃん', { size: 26, w: 900, fill: C.accent }) +
      g(badge('あいてに ピッタリで だいよろこび！', { fill: C.accentSoft, color: C.accent, size: 26, pad: 22 }), { x: 0, y: 148 });
    out += pop(cardR, t, cue(3) - 0.1, 1405, 400);

    // うさぎのみみが登場！（カード下 y=606 より下にスッキリ）
    out += kidShow('S', t, 260, 862, { s: 0.42, start: cue(3) + 0.5, n: 0, bubble: false });
    out += talkBubble('S', 715, 756, 320, 752, 36);
    return out;
  },
});

// ---------- 5. はかせの まめちしき（小判＆豚に真珠） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき！（えどじだい ＆ せかいの ことば）', { fill: C.ochre, size: 34, pad: 30 }), t, 0.15, 960, 140);

    // 左カード：小判ってなに？（壱両・江戸時代）
    const leftCard = card(790, 444, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('小判（こばん）って なに？', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -172 }) +
      kobanSvg(-225, 16, t, { s: 1.58, shine: 1, detail: true }) +
      rubyText(120, -48, '江戸時代', 'えどじだい', { size: 48, rubySize: 22, fill: C.accent }) +
      text(120, 24, 'きんいろの おかね！', { size: 36, w: 900, fill: C.ink }) +
      text(120, 84, 'とても たいせつな', { size: 30, w: 700, fill: C.muted }) +
      text(120, 128, 'たからもの だったよ', { size: 30, w: 700, fill: C.muted });
    out += pop(leftCard, t, cue(1) - 0.1, 515, 424);

    // 右カード：似たことわざ「豚に真珠」
    const rightCard = card(790, 444, { fill: '#fff', stroke: C.blueSoft, sw: 8 }) +
      g(badge('にた ことわざ', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -172 }) +
      rubyText(0, -78, '「豚に真珠」', 'ぶたに しんじゅ', { size: 50, rubySize: 23, fill: C.redUi }) +
      pigSvg(-132, 30, { s: 1.02 }) +
      g(badge('…？', { fill: '#f0eadf', color: C.muted, size: 26, pad: 14 }), { x: 4, y: -6 }) +
      pearlSvg(138, 34, t, { s: 1.06 }) +
      text(0, 128, 'せいようの むかしの ほん（せいしょ）から', { size: 27, w: 700, fill: C.ink }) +
      text(0, 170, 'にほんでは みぢかな ネコと こばんに なったよ！', { size: 25, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(2) - 0.1, 1405, 424);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1715, 850, { s: 0.54, start: cue(2) + 0.5, n: 0, bubble: false });
    out += talkBubble('K', 1245, 750, 1650, 742, 36);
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
      let a = pop(card(1460, 212) +
        `<circle cx="-630" cy="0" r="52" fill="${C.accent}"/>` +
        text(-630, 3, '1', { size: 58, w: 900, fill: '#fff' }) +
        catSvg(-498, 12, t, { s: 0.56, mood: 'blank' }) +
        kobanSvg(-416, 8, t, { s: 0.56, shine: 1 }) +
        text(-330, -28, 'どんなに すばらしい ものでも、', { size: 42, w: 900, anchor: 'start', fill: C.ink }) +
        text(-330, 32, 'かちが わからない あいてには やくに たたない', { size: 42, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.55, 0.5);
      // 1番の丸の中心：card x=960 + (-630) = 330, y=355
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -134, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 330, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['かちが わからないと ゼロ', C.redUi],
        ['あいてに あうものが いちばん', C.accent],
        ['プレゼントえらびの ヒント', C.gold],
      ], t, 960, 618, { size: 34, gap: 28, start: 1.3, step: 0.5 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 160);
      // チャレンジカード1：すきなものを きいてみよう
      b += pop(card(740, 410, { stroke: C.blueSoft, sw: 6 }) +
        familySmileIcon(0, -82, 1.08) +
        text(0, 36, '①「いちばん すきなもの」を', { size: 36, w: 900, fill: C.ink }) +
        text(0, 88, 'かぞくや おともだちに きいてみよう', { size: 34, w: 900, fill: C.accent }) +
        text(0, 148, 'なにが うれしいか しるのが だいいっぽ！', { size: 26, w: 700, fill: C.muted }),
        t, cue(2), 550, 468);
      // チャレンジカード2：よろこぶ おてつだいや プレゼントを かんがえよう
      b += pop(card(740, 410, { stroke: C.accentSoft, sw: 6 }) +
        heartGiftIcon(0, -76, t, 1.08) +
        text(0, 36, '② あいてが よろこぶ おてつだいや', { size: 34, w: 900, fill: C.ink }) +
        text(0, 88, 'プレゼントを かんがえよう！', { size: 36, w: 900, fill: C.redUi }) +
        text(0, 148, 'あいての えがおを おもいうかべてみよう♪', { size: 26, w: 700, fill: C.muted }),
        t, cue(2) + 1.4, 1370, 468);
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
    out += g(badge(EPISODE_NO + ' ｜ ねこにこばん', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
