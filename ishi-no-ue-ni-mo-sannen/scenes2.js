// みぢかなことば図鑑 第13話：「石の上にも三年」って、ほんとうに3ねんも石にすわるの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第13話 専用のSVGパーツ ----------

// かわいい石＋上にちょこんとすわる子ども（warmth: 0=ひんやり青グレー 〜 1=ぽかぽかオレンジゴールド）
function sittingKidOnStone(cx, cy, t, { warmth = 0, s = 1, shiver = false, showSteam = true, showFlowers = 0 } = {}) {
  const w = clamp(warmth);
  const stoneMain = w < 0.5
    ? mix('#8ea7bc', '#e9b288', w * 2)
    : mix('#e9b288', '#f09443', (w - 0.5) * 2);
  const stoneLight = w < 0.5
    ? mix('#b6ccdd', '#f7d1b0', w * 2)
    : mix('#f7d1b0', '#ffca6b', (w - 0.5) * 2);
  const stoneDark = w < 0.5
    ? mix('#6b8499', '#c48658', w * 2)
    : mix('#c48658', '#c96b26', (w - 0.5) * 2);

  const shX = shiver ? Math.sin(t * 30) * 3.2 * (1 - w) : 0;
  const bob = Math.sin(t * 2.6) * 2.5;
  let out = `<g transform="translate(${(cx + shX).toFixed(1)} ${cy.toFixed(1)}) scale(${s})">`;

  // あたたかい光のオーラ
  if (w > 0.25) {
    const go = clamp((w - 0.25) / 0.75) * 0.48;
    const pulse = 1 + Math.sin(t * 3.2) * 0.05;
    out += `<ellipse cx="0" cy="-12" rx="${(142 * pulse).toFixed(1)}" ry="${(118 * pulse).toFixed(1)}" fill="#ffbe55" opacity="${go.toFixed(2)}" filter="url(#glow)"/>`;
  }

  // 足もとの影
  out += `<ellipse cx="0" cy="64" rx="116" ry="20" fill="#4a3529" opacity="0.14"/>`;

  // 大きなまるい石
  out += `<path d="M -104 42 C -112 -4 -78 -38 -12 -42 C 56 -46 106 -14 106 38 C 106 60 72 68 0 68 C -72 68 -100 62 -104 42 Z" fill="${stoneMain}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>`;
  out += `<path d="M -78 16 C -74 -14 -44 -30 4 -32 C 44 -34 74 -16 78 6 C 48 -6 -36 -8 -78 16 Z" fill="${stoneLight}" opacity="0.72"/>`;
  out += `<path d="M -92 44 C -68 58 64 58 92 42 C 86 58 58 64 0 64 C -60 64 -86 58 -92 44 Z" fill="${stoneDark}" opacity="0.45"/>`;

  // 石のやさしい顔（冷たいときはちょっとぶるぶる、あたたかいとにっこり）
  if (w < 0.35) {
    out += `<circle cx="-26" cy="18" r="4.5" fill="#4a3529"/><circle cx="26" cy="18" r="4.5" fill="#4a3529"/>`;
    out += `<path d="M -10 30 Q -5 25 0 30 Q 5 35 10 30" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>`;
    // ひんやり氷マーク
    const fo = (1 - w / 0.35) * 0.85;
    out += `<g opacity="${fo.toFixed(2)}" stroke="#5fa6d1" stroke-width="3.5" stroke-linecap="round">
      <path d="M -116 -12 L -102 -12 M -109 -19 L -109 -5"/>
      <path d="M 106 -24 L 122 -24 M 114 -32 L 114 -16"/>
      <path d="M -126 16 Q -134 22 -126 28 M 126 12 Q 134 18 126 24" fill="none"/>
    </g>`;
  } else {
    out += `<path d="M -34 18 Q -24 8 -14 18" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>`;
    out += `<path d="M 14 18 Q 24 8 34 18" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>`;
    out += `<ellipse cx="-44" cy="26" rx="9" ry="5.5" fill="#f0786c" opacity="${(0.35 + w * 0.45).toFixed(2)}"/>`;
    out += `<ellipse cx="44" cy="26" rx="9" ry="5.5" fill="#f0786c" opacity="${(0.35 + w * 0.45).toFixed(2)}"/>`;
    out += `<path d="M -12 26 Q 0 38 12 26" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>`;
  }

  // 石の上にちょこんと座るかわいい子ども
  out += `<g transform="translate(0 ${(-42 + bob).toFixed(1)})">
    <!-- ちょこんと組んだ足 -->
    <ellipse cx="-20" cy="4" rx="18" ry="10" fill="#5e7f6d" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="20" cy="4" rx="18" ry="10" fill="#5e7f6d" stroke="#4a3529" stroke-width="3.5"/>
    <!-- からだ -->
    <path d="M -26 -42 Q 0 -48 26 -42 L 32 0 Q 0 8 -32 0 Z" fill="${mix('#56a88d', '#e2725b', w * 0.75)}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <!-- て -->
    <ellipse cx="-24" cy="-14" rx="9" ry="7" fill="#fce1cb" stroke="#4a3529" stroke-width="3"/>
    <ellipse cx="24" cy="-14" rx="9" ry="7" fill="#fce1cb" stroke="#4a3529" stroke-width="3"/>
    <!-- あたま -->
    <circle cx="0" cy="-68" r="32" fill="#fce1cb" stroke="#4a3529" stroke-width="4"/>
    <!-- かみのけ（おかっぱ） -->
    <path d="M -33 -68 C -34 -102 34 -102 33 -68 C 24 -84 -24 -84 -33 -68 Z" fill="#5a3d2b" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="-30" cy="-86" r="10" fill="#5a3d2b" stroke="#4a3529" stroke-width="3"/>
    <circle cx="30" cy="-86" r="10" fill="#5a3d2b" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-25" cy="-86" r="4.5" fill="${C.gold}"/>
    <circle cx="25" cy="-86" r="4.5" fill="${C.gold}"/>
    <!-- かお -->
    ${w > 0.65
      ? `<path d="M -17 -68 Q -11 -75 -5 -68" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
         <path d="M 5 -68 Q 11 -75 17 -68" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>`
      : `<circle cx="-11" cy="-68" r="3.8" fill="#4a3529"/><circle cx="11" cy="-68" r="3.8" fill="#4a3529"/>`}
    <ellipse cx="-20" cy="-58" rx="6" ry="3.8" fill="#f49b90" opacity="0.7"/>
    <ellipse cx="20" cy="-58" rx="6" ry="3.8" fill="#f49b90" opacity="0.7"/>
    <path d="${w > 0.5 ? 'M -8 -56 Q 0 -47 8 -56' : 'M -6 -55 Q 0 -51 6 -55'}" fill="none" stroke="#4a3529" stroke-width="3.2" stroke-linecap="round"/>
  </g>`;

  // ぽかぽかの湯気（ゆげ）とハート
  if (showSteam && w > 0.35) {
    const so = clamp((w - 0.35) / 0.5);
    [-82, 82, -52, 54].forEach((sx, k) => {
      const ph = (t * 0.7 + k * 0.27) % 1;
      const sy = -18 - ph * 78;
      const op = Math.sin(ph * Math.PI) * so * 0.85;
      const sway = Math.sin(t * 4 + k * 1.5) * 6;
      out += `<path d="M ${(sx + sway).toFixed(1)} ${(sy + 26).toFixed(1)} Q ${(sx - 10 + sway).toFixed(1)} ${(sy + 12).toFixed(1)} ${(sx + sway).toFixed(1)} ${sy.toFixed(1)} Q ${(sx + 10 + sway).toFixed(1)} ${(sy - 12).toFixed(1)} ${(sx + sway).toFixed(1)} ${(sy - 24).toFixed(1)}" fill="none" stroke="#f08243" stroke-width="5.5" stroke-linecap="round" opacity="${op.toFixed(2)}"/>`;
    });
    if (w > 0.72) {
      const ho = clamp((w - 0.72) / 0.28);
      const hy1 = -132 + Math.sin(t * 3.5) * 5;
      const hy2 = -118 + Math.cos(t * 3.2) * 5;
      out += heartSvg(-58, hy1, 0.78, '#ee6c6c', ho);
      out += heartSvg(64, hy2, 0.65, '#f29f4b', ho);
    }
  }

  // まわりに咲くかわいいお花
  if (showFlowers > 0.01) {
    const fs = Math.max(back(clamp(showFlowers)), 0.001);
    const fl = (fx, fy, col, sc) => `<g transform="translate(${fx} ${fy}) scale(${(sc * fs).toFixed(3)})">
      <line x1="0" y1="0" x2="0" y2="26" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="-10" cy="18" rx="9" ry="5" fill="#4fa874" transform="rotate(-25 -10 18)"/>
      <ellipse cx="10" cy="18" rx="9" ry="5" fill="#4fa874" transform="rotate(25 10 18)"/>
      ${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 10).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * 10).toFixed(1)}" r="8" fill="${col}"/>`).join('')}
      <circle cx="0" cy="0" r="6" fill="${C.gold}"/>
    </g>`;
    out += fl(-126, 40, '#f48fa1', 0.95);
    out += fl(-98, 52, '#ffcf5c', 0.72);
    out += fl(124, 38, '#f48fa1', 0.92);
    out += fl(96, 52, '#ffffff', 0.74);
  }

  out += `</g>`;
  return out;
}

// ハートアイコン
function heartSvg(x, y, s = 1, col = '#ee6c6c', o = 1) {
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})" opacity="${clamp(o).toFixed(2)}">
    <path d="M 0 14 C -18 2 -22 -14 -10 -18 C -3 -20 0 -12 0 -10 C 0 -12 3 -20 10 -18 C 22 -14 18 2 0 14 Z" fill="${col}"/>
  </g>`;
}

// クイズ1番アイコン：ぐんぐん背が伸びるメジャー
function iconGrowTall(cx, cy, t, s = 1) {
  const pulse = Math.sin(t * 3.5) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 身長計バー -->
    <rect x="-56" y="-58" width="38" height="116" rx="10" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="4.5"/>
    ${[-42, -24, -6, 12, 30, 46].map((yy, i) => `<line x1="-54" y1="${yy}" x2="${i % 2 === 0 ? -32 : -40}" y2="${yy}" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round"/>`).join('')}
    <!-- 上向き矢印 -->
    <path d="M 18 46 L 18 ${(-42 - pulse).toFixed(1)}" stroke="${C.accent}" stroke-width="11" stroke-linecap="round"/>
    <path d="M -2 ${(-22 - pulse).toFixed(1)} L 18 ${(-46 - pulse).toFixed(1)} L 38 ${(-22 - pulse).toFixed(1)}" fill="none" stroke="${C.accent}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 小さな石 -->
    <ellipse cx="42" cy="48" rx="34" ry="16" fill="#9fb2c2" stroke="#4a3529" stroke-width="4"/>
    <!-- キラキラ -->
    <circle cx="56" cy="${(-28 - pulse).toFixed(1)}" r="7" fill="${C.gold}"/>
  </g>`;
}

// クイズ2番＆正解アイコン：つめたい青い石 → ぽかぽかオレンジの石＋ハート
function iconWarmStone(cx, cy, t, s = 1) {
  const glow = 0.35 + Math.sin(t * 3.5) * 0.1;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 左：冷たい青い石 -->
    <path d="M -92 26 C -94 -2 -74 -20 -46 -20 C -20 -20 -4 -2 -4 26 C -4 40 -22 44 -48 44 C -74 44 -90 40 -92 26 Z" fill="#88adc9" stroke="#4a3529" stroke-width="4"/>
    <path d="M -82 -26 L -70 -26 M -76 -32 L -76 -20" stroke="#5fa6d1" stroke-width="3.5" stroke-linecap="round"/>
    <!-- 真ん中：矢印 -->
    <path d="M -10 -2 Q 8 -14 24 -2" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
    <path d="M 14 -12 L 26 -1 L 12 8" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 右：ぽかぽかオレンジの石 -->
    <circle cx="58" cy="10" r="52" fill="#ffc45c" opacity="${glow.toFixed(2)}" filter="url(#soft)"/>
    <path d="M 14 28 C 12 -4 34 -24 62 -24 C 90 -24 108 -4 108 28 C 108 42 88 46 60 46 C 32 46 16 42 14 28 Z" fill="#f29944" stroke="#4a3529" stroke-width="4"/>
    <path d="M 46 14 Q 52 8 58 14 M 66 14 Q 72 8 78 14" fill="none" stroke="#4a3529" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M 55 24 Q 62 31 69 24" fill="none" stroke="#4a3529" stroke-width="3.2" stroke-linecap="round"/>
    ${heartSvg(42, -38 + Math.sin(t * 3) * 3, 0.72, '#ee6c6c', 1)}
    ${heartSvg(78, -42 + Math.cos(t * 3) * 3, 0.58, '#f29f4b', 1)}
  </g>`;
}

// クイズ3番アイコン：石がふかふかクッションに変わる
function iconFluffyCushion(cx, cy, t, s = 1) {
  const sq = 1 + Math.sin(t * 3.5) * 0.04;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 左：小さい石 -->
    <path d="M -94 26 C -94 6 -78 -8 -58 -8 C -38 -8 -24 6 -24 26 C -24 38 -38 42 -58 42 C -78 42 -94 38 -94 26 Z" fill="#9fb2c2" stroke="#4a3529" stroke-width="4"/>
    <!-- 矢印 -->
    <path d="M -18 12 L 4 12" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round"/>
    <path d="M -4 2 L 8 12 L -4 22" fill="none" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 右：ふかふかクッション -->
    <g transform="translate(56 12) scale(${sq.toFixed(3)} ${(2 - sq).toFixed(3)})">
      <path d="M -44 -34 Q 0 -46 44 -34 Q 56 0 44 34 Q 0 46 -44 34 Q -56 0 -44 -34 Z" fill="#f9c2cc" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <path d="M -28 -22 Q 0 -30 28 -22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
      <circle cx="0" cy="0" r="10" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    </g>
    <circle cx="104" cy="-34" r="7" fill="${C.gold}"/>
    <circle cx="24" cy="-36" r="5" fill="#f48fa1"/>
  </g>`;
}

// 温度計パーツ（temp_graph 左パネル用）
function thermometerSvg(x, y, warmth) {
  const w = clamp(warmth);
  const col = w < 0.45 ? mix('#549fd1', '#e8a43a', w / 0.45) : mix('#e8a43a', '#e0583c', (w - 0.45) / 0.55);
  const fillH = lerp(34, 195, w);
  return `<g transform="translate(${x} ${y})">
    <rect x="-18" y="-128" width="36" height="224" rx="18" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="112" r="32" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <!-- 液体 -->
    <rect x="-9" y="${(96 - fillH).toFixed(1)}" width="18" height="${(fillH + 14).toFixed(1)}" rx="9" fill="${col}"/>
    <circle cx="0" cy="112" r="22" fill="${col}"/>
    <circle cx="-7" cy="105" r="6" fill="#fff" opacity="0.55"/>
    <!-- 目盛り -->
    ${[-90, -50, -10, 30, 70].map(yy => `<line x1="18" y1="${yy}" x2="30" y2="${yy}" stroke="${C.muted}" stroke-width="3.5" stroke-linecap="round"/>`).join('')}
  </g>`;
}

// 豆知識アイコン：もも・くり・かき（桃栗三年 柿八年）
function iconPeach(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M 0 -46 Q 24 -64 42 -44 Q 24 -32 0 -46 Z" fill="#4fa874" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 0 -44 C -44 -42 -54 8 -22 38 C -8 50 0 54 0 54 C 0 54 8 50 22 38 C 54 8 44 -42 0 -44 Z" fill="#f9a7b8" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 0 -38 C -6 -10 -4 20 0 46" fill="none" stroke="#e27a92" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="-18" cy="-12" rx="10" ry="14" fill="#ffd9e2" opacity="0.7" transform="rotate(-18 -18 -12)"/>
  </g>`;
}
function iconChestnut(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M 0 -52 C 12 -32 46 -12 44 24 C 42 46 22 52 0 52 C -22 52 -42 46 -44 24 C -46 -12 -12 -32 0 -52 Z" fill="#8b4d2b" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -38 28 Q 0 18 38 28 C 34 46 18 50 0 50 C -18 50 -34 46 -38 28 Z" fill="#ead6b5" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <ellipse cx="-14" cy="-6" rx="8" ry="14" fill="#b36d46" opacity="0.7" transform="rotate(16 -14 -6)"/>
  </g>`;
}
function iconPersimmon(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="8" rx="46" ry="38" fill="#f07c2e" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="-16" cy="-4" rx="12" ry="8" fill="#ffad6b" opacity="0.7" transform="rotate(-22 -16 -4)"/>
    <!-- ヘタ -->
    <path d="M -26 -24 Q 0 -36 26 -24 L 18 -14 Q 0 -22 -18 -14 Z" fill="#4f8a4b" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="0" y1="-30" x2="0" y2="-44" stroke="#5c3a1e" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

// チャレンジアイコン1：かわいいなわとび
function iconJumpRope(cx, cy, t, s = 1) {
  const sw = Math.sin(t * 4) * 6;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- ロープのアーチ -->
    <path d="M -68 24 C -76 -58 76 -58 68 24" fill="none" stroke="${C.gold}" stroke-width="10" stroke-linecap="round"/>
    <path d="M -52 24 C -54 -36 54 -36 52 24" fill="none" stroke="${C.accent}" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 10"/>
    <!-- 左右のグリップ -->
    <g transform="translate(-68 24) rotate(-18)">
      <rect x="-10" y="-8" width="20" height="44" rx="10" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    </g>
    <g transform="translate(68 24) rotate(18)">
      <rect x="-10" y="-8" width="20" height="44" rx="10" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
    </g>
    <!-- ぴょんぴょん星 -->
    <circle cx="0" cy="${(-48 + sw).toFixed(1)}" r="8" fill="${C.gold}"/>
    <circle cx="-36" cy="${(-34 - sw * 0.6).toFixed(1)}" r="5" fill="${C.redUi}"/>
    <circle cx="38" cy="${(-32 - sw * 0.6).toFixed(1)}" r="5" fill="${C.accent}"/>
  </g>`;
}

// チャレンジアイコン2：にっこりえんぴつ＋きらきら線
function iconSmilingPencil(cx, cy, t, s = 1) {
  const tilt = -24 + Math.sin(t * 3.5) * 5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 描いたカラフルな波線 -->
    <path d="M -88 38 Q -58 18 -30 36 T 28 34" fill="none" stroke="${C.accent}" stroke-width="7" stroke-linecap="round"/>
    <path d="M -78 14 Q -52 -4 -26 12" fill="none" stroke="${C.redUi}" stroke-width="5.5" stroke-linecap="round"/>
    <!-- にっこりえんぴつ -->
    <g transform="translate(26 -4) rotate(${tilt.toFixed(1)})">
      <rect x="-18" y="-52" width="36" height="86" rx="6" fill="${C.gold}" stroke="#4a3529" stroke-width="4"/>
      <rect x="-18" y="-66" width="36" height="18" rx="6" fill="#f497a3" stroke="#4a3529" stroke-width="4"/>
      <rect x="-18" y="-52" width="36" height="9" fill="#d9dfe6" stroke="#4a3529" stroke-width="3"/>
      <path d="M -18 34 L 0 64 L 18 34 Z" fill="#f6d8b5" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <path d="M -6 54 L 0 64 L 6 54 Z" fill="#4a3529"/>
      <!-- 顔 -->
      <circle cx="-6" cy="-14" r="3" fill="#4a3529"/><circle cx="6" cy="-14" r="3" fill="#4a3529"/>
      <path d="M -5 -4 Q 0 2 5 -4" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
    </g>
    <circle cx="80" cy="-34" r="7" fill="${C.gold}"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const mainCard = card(1420, 355, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 30, pad: 26 }), { x: -175, y: -124 }) +
      rubyText(-175, 16, '「石の上にも三年」', 'いしのうえにもさんねん', { size: 86, rubySize: 30, fill: C.accent }) +
      text(-175, 118, 'ほんとうに 3ねんも いしに すわるのかな？', { size: 38, w: 900, fill: C.redUi }) +
      sittingKidOnStone(465, 58, t, { warmth: 0, s: 0.92, shiver: true, showSteam: false }) +
      text(465, 142, 'ひんやり つめたい…', { size: 24, w: 700, fill: C.blueUi });
    out += pop(mainCard, t, cue(0), 960, 358);

    // しばいぬのまめが登場して質問！
    out += kidShow('B', t, 375, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 760, 678, 435, 678, 44);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1715, 225);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「いしの うえにも さんねん」の いみは？', { fill: C.accent, size: 38, pad: 36 }), t, 0.2, 960, 155);
    const cur = curLine();
    const cards = [
      ['1', iconGrowTall(0, -56, t, 1.0), 'いしの うえに すわると', 'せが ぐんぐん のびるから', ''],
      ['2', iconWarmStone(0, -56, t, 1.05), 'つめたい いしも あたたまるように', 'がまんして つづけると', 'うまく いくよ！'],
      ['3', iconFluffyCushion(0, -56, t, 1.0), 'いしは 3ねん たつと', 'ふかふかの クッションに', 'かわるから'],
    ];
    cards.forEach(([num, ic, l1, l2, l3], i) => {
      const active = cur === i + 1;
      const cx = 365 + i * 595, cy = 468;
      const inner = card(535, 435, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-204" cy="-156" r="36" fill="${active ? C.redUi : C.accent}"/>` +
        text(-204, -154, num, { size: 42, w: 900, fill: '#fff' }) +
        ic +
        (l3
          ? text(0, 68, l1, { size: 28, w: 900, fill: C.ink }) +
            text(0, 114, l2, { size: 30, w: 900, fill: C.ink }) +
            text(0, 160, l3, { size: 30, w: 900, fill: C.muted })
          : text(0, 82, l1, { size: 32, w: 900, fill: C.ink }) +
            text(0, 134, l2, { size: 30, w: 700, fill: C.muted }));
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

// ---------- 3. いしの あたたまり グラフ図解 ----------
SCENES.push({
  id: 'temp_graph',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('いしの あたたまり グラフ！', { fill: C.accent, size: 36, pad: 34 }), t, 0.15, 960, 142);

    // 温度・あたたかさのアニメーション進行度（cue(2)でじわじわ、cue(3)でぽかぽか完成！）
    const warmStep1 = eio(prog(t, cue(2), Math.max(1.5, cue(3) - cue(2)))) * 0.58;
    const warmStep2 = eio(prog(t, cue(3), 1.8)) * 0.42;
    const warmth = clamp(warmStep1 + warmStep2);
    const giveUpProg = eo(prog(t, cue(1) + 0.2, 1.8));
    const keepGoingProg = clamp(warmStep1 / 0.58 * 0.58 + warmStep2 / 0.42 * 0.42);
    const flowerProg = eo(prog(t, cue(3) + 0.5, 1.1));

    // 左パネル：石と子ども＋おんどけい
    const statusLabel = warmth < 0.25 ? 'ひんやり つめたい！' : warmth < 0.72 ? 'すこしずつ あたたかく…' : 'ぽかぽか あたたかい！';
    const statusCol = warmth < 0.25 ? C.blueUi : warmth < 0.72 ? C.gold : C.redUi;
    const leftBg = warmth < 0.5 ? mix('#f3f9fc', '#fff9ee', warmth * 2) : mix('#fff9ee', '#fff3e2', (warmth - 0.5) * 2);

    const leftPanel = card(760, 610, { fill: leftBg, stroke: warmth > 0.65 ? C.gold : C.blueSoft, sw: 6 }) +
      g(badge(statusLabel, { fill: statusCol, size: 30, pad: 26 }), { x: -45, y: -242 }) +
      sittingKidOnStone(-58, 92, t, { warmth, s: 1.48, shiver: warmth < 0.22, showSteam: warmth > 0.3, showFlowers: flowerProg }) +
      thermometerSvg(268, 22, warmth) +
      text(268, -142, 'おんど', { size: 24, w: 900, fill: C.muted }) +
      text(-58, 248, warmth > 0.7 ? 'ずっと すわると ぽかぽかに！' : 'さいしょは ひんやり つめたい いし', { size: 28, w: 900, fill: warmth > 0.7 ? C.redUi : C.blueUi });
    out += pop(leftPanel, t, cue(0) - 0.1, 470, 506);

    // 右パネル：あたたまりかた比較グラフ（下を空けてみみの耳と重ならないようにする）
    const gx0 = -325, gy0 = 132, gx1 = 385, gy1 = -114;
    const quitPts = [[-325, 118], [-255, 108], [-195, 98], [-135, 98]];
    const keepPts = [[-325, 118], [-210, 104], [-95, 72], [20, 22], [135, -28], [250, -64], [340, -76]];

    let graphInner = card(940, 428, { stroke: C.accentSoft, sw: 6 }) +
      text(0, -176, 'あたたまりかたを くらべてみよう', { size: 32, w: 900, fill: C.ink }) +
      // 目盛り背景帯
      `<rect x="${gx0}" y="${gy1}" width="${gx1 - gx0}" height="72" rx="10" fill="#ffefd6" opacity="0.65"/>` +
      `<line x1="${gx0}" y1="-76" x2="${gx1}" y2="-76" stroke="${C.gold}" stroke-width="3.5" stroke-dasharray="10 8"/>` +
      text(gx0 + 14, -96, 'ぽかぽか ライン', { size: 20, w: 900, fill: C.ochre, anchor: 'start' }) +
      // 軸
      `<line x1="${gx0}" y1="${gy0}" x2="${gx1 + 12}" y2="${gy0}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>` +
      `<line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy1 - 12}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>` +
      text(gx0 - 16, gy1 + 12, 'あたたかい', { size: 22, w: 900, fill: C.redUi, anchor: 'end' }) +
      text(gx0 - 16, gy0 - 10, 'つめたい', { size: 22, w: 900, fill: C.blueUi, anchor: 'end' }) +
      text(30, gy0 + 34, 'つづけた じかん →', { size: 24, w: 700, fill: C.muted, anchor: 'middle' });

    // 曲線1：すぐ やめちゃう（青点線）
    if (giveUpProg > 0.01) {
      graphInner += routeLine(quitPts, giveUpProg, { color: C.blueUi, width: 9, dashed: '14 12', dot: true, dotR: 11 });
      if (giveUpProg > 0.85) {
        const lo = prog(t, cue(1) + 1.5, 0.4);
        graphInner += g(
          `<line x1="25" y1="34" x2="40" y2="86" stroke="${C.blueUi}" stroke-width="3.5" stroke-dasharray="6 6"/>` +
          `<rect x="-112" y="-34" width="224" height="68" rx="16" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>` +
          text(0, -11, 'すぐ やめちゃう', { size: 22, w: 900, fill: C.blueUi }) +
          text(0, 16, 'まだ つめたいまま…', { size: 20, w: 700, fill: C.ink }),
          { x: -178, y: -4, o: lo }
        );
      }
    }

    // 曲線2：じっくり つづける（オレンジ・赤のあたたかい曲線）
    if (keepGoingProg > 0.01) {
      graphInner += routeLine(keepPts, keepGoingProg, { color: C.redUi, width: 11, dot: true, dotR: 13 });
      if (keepGoingProg > 0.35) {
        const ko = prog(t, cue(2) + 1.2, 0.45);
        graphInner += g(badge('じっくり つづける', { fill: C.redUi, size: 24, pad: 18 }), { x: 185, y: 58, o: ko });
      }
      if (keepGoingProg > 0.92) {
        const so = prog(t, cue(3) + 1.2, 0.45);
        graphInner += g(
          `<circle cx="340" cy="-76" r="24" fill="${C.gold}" opacity="0.4" filter="url(#soft)"/>` +
          badge('ぽかぽか せいこう！', { fill: C.gold, color: C.ink, size: 24, pad: 18 }),
          { x: 240, y: -124, o: so }
        );
      }
    }

    out += pop(graphInner, t, cue(0) + 0.15, 1365, 412);

    // うさぎのみみが登場！（グラフカード底 y=626 の下に耳が収まる位置）
    out += kidShow('S', t, 1735, 848, { s: 0.47, start: cue(3) + 0.5, n: 0, bubble: false });
    out += talkBubble('S', 1320, 745, 1680, 712, 38);
    return out;
  },
});

// ---------- 4. ふくろうのはかせの まめちしき（親も「へえ！」） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしきコーナー', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 146);

    // 左カード：「三年（さんねん）」の ひみつ！
    const calStep = prog(t, cue(1), 0.5);
    const leftCard = card(830, 580, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('「三年（さんねん）」の ひみつ！', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -226 }) +
      // かわいいカレンダーアイコン
      `<g transform="translate(-220 -82)">
        <rect x="-78" y="-66" width="156" height="132" rx="18" fill="#fff" stroke="${C.ochre}" stroke-width="5"/>
        <rect x="-78" y="-66" width="156" height="36" rx="14" fill="${C.redUi}"/>
        <circle cx="-40" cy="-48" r="6" fill="#fff"/><circle cx="40" cy="-48" r="6" fill="#fff"/>
        ${text(0, 20, '3ねん', { size: 42, w: 900, fill: C.ink })}
        ${calStep > 0 ? `<path d="M -52 -16 L 52 52 M 52 -16 L -52 52" stroke="${C.redUi}" stroke-width="9" stroke-linecap="round" opacity="${(calStep * 0.75).toFixed(2)}"/>` : ''}
      </g>` +
      text(115, -104, 'ちょうど 3ねん ぴったり', { size: 36, w: 900, fill: C.ink }) +
      text(115, -52, 'じゃなくても いいんだよ！', { size: 34, w: 900, fill: C.redUi }) +
      // 下のハイライトボックス
      arrow(0, 4, 0, 54, { color: C.ochre, width: 8, head: 18, progress: prog(t, cue(2) - 0.1, 0.5) }) +
      `<rect x="-365" y="72" width="730" height="126" rx="24" fill="#fff" stroke="${C.accent}" stroke-width="5"/>` +
      text(0, 114, '「じっくり つづける ながい じかん」', { size: 35, w: 900, fill: C.accent }) +
      text(0, 164, 'を あらわす ことわざの いいかた！', { size: 30, w: 700, fill: C.ink }) +
      text(0, 236, '※ 日本のことわざでは ながい月日を「三年」と よくいうよ', { size: 24, w: 700, fill: C.muted });
    out += pop(leftCard, t, cue(0), 515, 502);

    // 右カード：にた ことわざ「桃栗三年 柿八年」
    const fruitBounce = Math.sin(t * 3.2) * 4;
    const rightCard = card(850, 440, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('にた ことわざも あるよ！', { fill: C.accent, size: 26, pad: 24 }), { x: 0, y: -168 }) +
      rubyText(0, -54, '桃栗三年　柿八年', 'ももくりさんねん　かきはちねん', { size: 54, rubySize: 22, fill: C.accent }) +
      text(0, 14, 'おいしい みが なるまでには じかんが かかるよ！', { size: 28, w: 700, fill: C.muted }) +
      g(iconPeach(-245, 102, 0.92) + text(-245, 178, 'もも（3ねん）', { size: 26, w: 900, fill: '#d96b85' }), { y: fruitBounce }) +
      g(iconChestnut(0, 102, 0.92) + text(0, 178, 'くり（3ねん）', { size: 26, w: 900, fill: '#8b4d2b' }), { y: -fruitBounce }) +
      g(iconPersimmon(245, 102, 0.92) + text(245, 178, 'かき（8ねん）', { size: 26, w: 900, fill: '#d96b1f' }), { y: fruitBounce });
    out += pop(rightCard, t, cue(2) - 0.1, 1405, 432);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1745, 845, { s: 0.62, start: cue(3) + 0.5, n: 0, bubble: false });
    out += talkBubble('K', 1320, 748, 1680, 725, 38);
    return out;
  },
});

// ---------- 5. 正解と「きょうのチャレンジ」 ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const aO = 1 - prog(t, cue(1) - 0.5, 0.45);
    if (aO > 0) {
      let a = pop(card(1420, 210) +
        `<circle cx="-608" cy="0" r="52" fill="${C.accent}"/>` +
        text(-608, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        iconWarmStone(-445, 0, t, 0.88) +
        text(-305, -28, 'つめたい いしも あたたまるように、', { size: 42, w: 900, anchor: 'start' }) +
        text(-305, 34, 'がまんして つづけると うまく いくよ！', { size: 44, w: 900, fill: C.accent, anchor: 'start' }),
        t, 0.2, 960, 360);
      const ring = prog(t, 0.7, 0.5);
      // 番号2の円の中心 = 960 - 608 = 352, y = 360
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -134, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 352, y: 360, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['つめたい いしも ぽかぽかに', C.redUi],
        ['すぐ あきらめない', C.blueUi],
        ['つづけると じょうずに なる', C.accent],
      ], t, 960, 625, { size: 34, gap: 28, start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 162);
      // チャレンジカード1：じてんしゃ・なわとび
      b += pop(card(680, 336, { stroke: C.blueSoft, sw: 6 }) +
        iconJumpRope(0, -68, t, 1.0) +
        text(0, 42, '① じてんしゃ や なわとび', { size: 36, w: 900, fill: C.ink }) +
        text(0, 102, 'すこしずつ れんしゅう してみよう！', { size: 28, w: 700, fill: C.muted }),
        t, cue(2), 570, 422);
      // チャレンジカード2：ひらがな・おえかき
      b += pop(card(680, 336, { stroke: C.accentSoft, sw: 6 }) +
        iconSmilingPencil(0, -68, t, 1.0) +
        text(0, 42, '② ひらがな や おえかき', { size: 36, w: 900, fill: C.ink }) +
        text(0, 102, '「きのうより できた！」を みつけよう！', { size: 27, w: 700, fill: C.muted }),
        t, cue(3), 1335, 422);
      // しばいぬのまめが登場！
      b += kidShow('B', t, 1730, 840, { s: 0.54, start: cue(3) + 0.4, n: 0, bubble: false });
      b += talkBubble('B', 1315, 722, 1675, 698, 38);
      out += g(b, { o: bO });
    }
    return out;
  },
});

// ---------- 6. おわり ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge(EPISODE_NO + ' ｜ いしのうえにもさんねん', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
