// みぢかなことば図鑑 第17話：「負うた子に教えられて浅瀬を渡る」って、どうして子どもが気づいたの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第17話 専用のSVGパーツ ----------

// 親がおんぶした子ども（原点 = 親の足元, dir: 1=右向き, -1=左向き）
// s=1, dir=1 のとき：親の目 ≈ (+14, -104), 子どもの目 ≈ (-4, -168)
function piggybackPair(x, y, t, { dir = 1, walking = false, pointing = false, wading = false, happy = false, s = 1 } = {}) {
  const step = walking ? Math.sin(t * 10) * 10 : 0;
  const bob = walking ? Math.abs(Math.sin(t * 10)) * 5 : Math.sin(t * 2.4) * 1.5;
  const pointAng = pointing ? -14 + Math.sin(t * 7) * 5 : 10;
  let splash = '';
  if (wading) {
    const r1 = 22 + ((t * 36) % 24);
    const o1 = Math.max(0, 1 - (r1 - 22) / 24) * 0.85;
    splash = `<ellipse cx="0" cy="-2" rx="${r1.toFixed(1)}" ry="${(r1 * 0.32).toFixed(1)}" fill="none" stroke="#fff" stroke-width="4" opacity="${o1.toFixed(2)}"/>
      <circle cx="${(-24 + Math.sin(t * 12) * 5).toFixed(1)}" cy="${(-12 - Math.abs(Math.sin(t * 10)) * 10).toFixed(1)}" r="4.5" fill="#fff" opacity="0.85"/>
      <circle cx="${(26 + Math.cos(t * 11) * 5).toFixed(1)}" cy="${(-10 - Math.abs(Math.cos(t * 10)) * 10).toFixed(1)}" r="4" fill="#fff" opacity="0.85"/>`;
  }
  const parentEye = happy
    ? `<path d="M 8 -105 Q 14 -111 20 -105" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`
    : `<circle cx="14" cy="-104" r="3.6" fill="${C.ink}"/>`;
  const kidEye = happy
    ? `<path d="M 3 -43 Q 8 -49 13 -43" fill="none" stroke="${C.ink}" stroke-width="3.2" stroke-linecap="round"/>`
    : `<circle cx="8" cy="-43" r="3.4" fill="${C.ink}"/>`;

  return `<g transform="translate(${x.toFixed(1)} ${(y - bob).toFixed(1)}) scale(${(dir * s).toFixed(3)} ${s.toFixed(3)})">
    ${splash}
    <!-- 親の足 -->
    <line x1="-8" y1="-28" x2="${(-10 - step).toFixed(1)}" y2="0" stroke="#5b4331" stroke-width="11" stroke-linecap="round"/>
    <line x1="10" y1="-28" x2="${(12 + step).toFixed(1)}" y2="0" stroke="#5b4331" stroke-width="11" stroke-linecap="round"/>
    <!-- 子ども（親の背中に乗って高い位置にいる！） -->
    <g transform="translate(-14 -118)">
      <!-- 子どもの小さな足（親の腰にちょこん） -->
      <path d="M -4 26 Q 10 34 18 28" fill="none" stroke="#d96b4e" stroke-width="9" stroke-linecap="round"/>
      <!-- 子どもの体（あたたかい朱・山吹の着物ベスト） -->
      <path d="M -18 -14 Q -22 24 -12 30 L 14 28 Q 20 12 16 -14 Z" fill="#e87d5a" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M -14 8 L 15 6" stroke="${C.gold}" stroke-width="6" stroke-linecap="round"/>
      <!-- 子どもの頭 -->
      <circle cx="2" cy="-42" r="22" fill="#f7d7be" stroke="#4a3529" stroke-width="3.5"/>
      <!-- 髪の毛＆かわいい赤いリボン -->
      <path d="M -20 -44 C -22 -68 20 -70 22 -46 C 14 -56 -4 -58 -14 -44 Z" fill="#4a3529"/>
      <circle cx="-15" cy="-58" r="7.5" fill="#4a3529"/>
      <circle cx="-10" cy="-61" r="4.5" fill="${C.redUi}"/>
      <!-- 表情 -->
      <circle cx="9" cy="-38" r="4" fill="#f3a69b" opacity="0.65"/>
      ${kidEye}
      <path d="M 5 -32 Q 11 -27 16 -32" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
      <!-- 子どもの腕（指さしアニメ） -->
      <g transform="translate(8 -10) rotate(${pointAng.toFixed(1)})">
        <path d="M 0 0 L ${pointing ? 38 : 22} ${pointing ? -6 : 6}" stroke="#e87d5a" stroke-width="9" stroke-linecap="round"/>
        <circle cx="${pointing ? 41 : 24}" cy="${pointing ? -7 : 7}" r="5.5" fill="#f7d7be" stroke="#4a3529" stroke-width="2.5"/>
      </g>
    </g>
    <!-- 親の体（松葉グリーンの和モダン羽織） -->
    <path d="M -22 -84 Q -26 -42 -22 -24 L 24 -24 Q 28 -48 20 -84 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -22 -46 L 24 -46" stroke="${C.gold}" stroke-width="8" stroke-linecap="round"/>
    <!-- おんぶひも -->
    <path d="M -16 -82 Q 0 -64 16 -46" fill="none" stroke="${C.goldSoft}" stroke-width="7" stroke-linecap="round"/>
    <!-- 親の頭 -->
    <circle cx="4" cy="-106" r="24" fill="#f6d6bd" stroke="#4a3529" stroke-width="3.8"/>
    <path d="M -20 -108 C -22 -135 26 -136 27 -110 C 16 -122 -2 -122 -14 -106 Z" fill="#4a3529"/>
    <circle cx="-18" cy="-118" r="9" fill="#4a3529"/>
    <!-- 親の表情 -->
    <circle cx="17" cy="-97" r="4.5" fill="#f3a69b" opacity="0.55"/>
    ${parentEye}
    <path d="M 10 -91 Q 16 -87 21 -91" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
    <!-- 親の腕（背中を支える） -->
    <path d="M 6 -72 Q -10 -66 -18 -76" fill="none" stroke="${C.accent}" stroke-width="11" stroke-linecap="round"/>
    <circle cx="-19" cy="-77" r="6" fill="#f6d6bd" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

// hookカード右側のかわいい川辺ミニ絵
function hookRiverVignette(cx, cy, t, s = 1) {
  const wv = Math.sin(t * 3.5) * 6;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <clipPath id="hookvig"><rect x="-185" y="-145" width="370" height="290" rx="28"/></clipPath>
    <rect x="-185" y="-145" width="370" height="290" rx="28" fill="#eaf6fc" stroke="${C.blueSoft}" stroke-width="6"/>
    <g clip-path="url(#hookvig)">
      <!-- やさしい太陽と雲 -->
      <circle cx="122" cy="-92" r="28" fill="${C.gold}" opacity="0.85"/>
      <ellipse cx="-65" cy="-95" rx="46" ry="18" fill="#fff" opacity="0.9"/>
      <circle cx="-48" cy="-104" r="18" fill="#fff" opacity="0.9"/>
      <!-- 遠くの緑の山 -->
      <path d="M -195 15 Q -90 -42 15 15 Q 110 -38 200 18 L 200 60 L -195 60 Z" fill="#b7d9b0"/>
      <!-- 川（浅瀬の石がきらきら） -->
      <rect x="-190" y="18" width="380" height="135" fill="#7fc8e6"/>
      <ellipse cx="65" cy="78" rx="95" ry="26" fill="#bde7f4" opacity="0.85"/>
      <ellipse cx="30" cy="82" rx="18" ry="8" fill="#e6cfa0"/>
      <ellipse cx="75" cy="74" rx="22" ry="9" fill="#dfc490"/>
      <ellipse cx="115" cy="86" rx="15" ry="7" fill="#e6cfa0"/>
      <path d="M -40 48 Q ${-22 + wv} 42 -4 48 T 32 48" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
      <path d="M 45 112 Q ${65 - wv} 106 85 112 T 125 112" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.75"/>
      <!-- 手前の草の岸 -->
      <path d="M -195 10 L -18 10 Q 8 28 -12 155 L -195 155 Z" fill="#7ec074"/>
      <!-- 親とおんぶの子 -->
      ${piggybackPair(-78, 128, t, { dir: 1, pointing: true, happy: true, s: 0.92 })}
      <!-- きらきら -->
      <path d="M 68 38 L 72 48 L 82 52 L 72 56 L 68 66 L 64 56 L 54 52 L 64 48 Z" fill="${C.gold}" opacity="${(0.65 + 0.35 * Math.sin(t * 5)).toFixed(2)}"/>
    </g>
  </g>`;
}

// クイズ1番アイコン：子どもが川をぴょーんとスーパージャンプ！
function iconSuperJump(cx, cy, t, s = 1) {
  const jumpY = -36 - Math.abs(Math.sin(t * 4)) * 18;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-135" y="18" width="270" height="58" rx="16" fill="#7cc6e8"/>
    <path d="M -135 28 L -72 28 L -64 76 L -135 76 Z" fill="#7bc072"/>
    <path d="M 72 28 L 135 28 L 135 76 L 64 76 Z" fill="#7bc072"/>
    <!-- ジャンプの点線アーチ -->
    <path d="M -92 22 Q 0 -92 92 22" fill="none" stroke="${C.gold}" stroke-width="6" stroke-dasharray="10 10" stroke-linecap="round"/>
    <!-- ぴょーんと飛ぶ子ども -->
    <g transform="translate(0 ${jumpY.toFixed(1)}) rotate(-12)">
      <path d="M -16 -8 L 14 -8 L 18 18 L -14 18 Z" fill="#e87d5a" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="0" cy="-26" r="18" fill="#f7d7be" stroke="#4a3529" stroke-width="3.5"/>
      <path d="M -18 -28 C -18 -48 18 -48 18 -28 C 10 -36 -8 -36 -18 -28 Z" fill="#4a3529"/>
      <circle cx="6" cy="-26" r="3" fill="${C.ink}"/>
      <path d="M -16 -4 L -32 -16 M 14 -4 L 30 -18" stroke="#e87d5a" stroke-width="7" stroke-linecap="round"/>
      <path d="M -8 18 L -18 32 M 10 18 L 22 30" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
    </g>
    <path d="M 52 -54 L 56 -44 L 66 -40 L 56 -36 L 52 -26 L 48 -36 L 38 -40 L 48 -44 Z" fill="${C.gold}"/>
  </g>`;
}

// クイズ2番アイコン：水の中で息を止めて泳ぐ子ども
function iconUnderwater(cx, cy, t, s = 1) {
  const sw = Math.sin(t * 3.5) * 7;
  const b1 = ((t * 28) % 52);
  const b2 = (((t + 0.8) * 28) % 52);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-135" y="-58" width="270" height="134" rx="22" fill="#6abbe2" stroke="${C.blueUi}" stroke-width="5"/>
    <path d="M -120 -36 Q -90 -44 -60 -36 T 0 -36 T 60 -36 T 120 -36" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
    <!-- ぷくぷく泡 -->
    <circle cx="48" cy="${(8 - b1).toFixed(1)}" r="7" fill="none" stroke="#fff" stroke-width="3.5" opacity="${(1 - b1 / 52).toFixed(2)}"/>
    <circle cx="68" cy="${(16 - b2).toFixed(1)}" r="5" fill="none" stroke="#fff" stroke-width="3" opacity="${(1 - b2 / 52).toFixed(2)}"/>
    <!-- 泳ぐ子ども -->
    <g transform="translate(${sw.toFixed(1)} 16)">
      <ellipse cx="-26" cy="4" rx="28" ry="15" fill="#e87d5a" stroke="#4a3529" stroke-width="3.5"/>
      <circle cx="14" cy="-2" r="20" fill="#f7d7be" stroke="#4a3529" stroke-width="3.5"/>
      <path d="M -4 -8 C -4 -26 28 -26 30 -8 C 20 -16 6 -16 -4 -8 Z" fill="#4a3529"/>
      <!-- ゴーグル＆ぷくーっとほっぺ -->
      <rect x="10" y="-10" width="22" height="12" rx="6" fill="#fff" stroke="${C.gold}" stroke-width="3.5"/>
      <circle cx="21" cy="-4" r="3" fill="${C.ink}"/>
      <circle cx="22" cy="8" r="6" fill="#f49d90" opacity="0.8"/>
      <path d="M -52 0 L -72 -10 M -52 10 L -72 18" stroke="#f7d7be" stroke-width="7" stroke-linecap="round"/>
    </g>
  </g>`;
}

// クイズ3番アイコン：おんぶの高い場所から浅瀬を見つけて指さす！
function iconPiggybackSpot(cx, cy, t, s = 1) {
  const pulse = 0.65 + 0.35 * Math.sin(t * 5);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-135" y="18" width="270" height="58" rx="16" fill="#82cbe8"/>
    <path d="M -135 16 L -40 16 L -30 76 L -135 76 Z" fill="#7bc072"/>
    <!-- 浅瀬の石（金色に光る） -->
    <ellipse cx="64" cy="48" rx="52" ry="18" fill="#f3dfa7" opacity="0.9"/>
    <ellipse cx="42" cy="50" rx="14" ry="7" fill="#d9b97e"/>
    <ellipse cx="76" cy="44" rx="16" ry="8" fill="#d9b97e"/>
    <!-- 金色の視線コーン -->
    ${fovCone(-68, -42, 30, 26, 175, { color: C.gold, o: 0.34 * pulse, stroke: true })}
    <!-- 親と子ども（おんぶ） -->
    ${piggybackPair(-76, 52, t, { dir: 1, pointing: true, happy: true, s: 0.56 })}
    <path d="M 68 8 L 72 18 L 82 22 L 72 26 L 68 36 L 64 26 L 54 22 L 64 18 Z" fill="${C.gold}" opacity="${pulse.toFixed(2)}"/>
  </g>`;
}

// 豆知識（右カード）：大人も子どものひらめきにハッとする図解
function iconListenSparkle(cx, cy, t, s = 1) {
  const gl = 0.7 + 0.3 * Math.sin(t * 4.5);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 左：子ども（ひらめきを伝える） -->
    <g transform="translate(-145 36)">
      <path d="M -22 -22 L 22 -22 L 26 24 L -26 24 Z" fill="#e87d5a" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="0" cy="-48" r="26" fill="#f7d7be" stroke="#4a3529" stroke-width="4"/>
      <path d="M -26 -50 C -26 -78 26 -78 26 -50 C 14 -60 -12 -60 -26 -50 Z" fill="#4a3529"/>
      <circle cx="-18" cy="-68" r="9" fill="#4a3529"/>
      <circle cx="-13" cy="-71" r="5" fill="${C.redUi}"/>
      <circle cx="8" cy="-48" r="3.6" fill="${C.ink}"/>
      <path d="M 4 -37 Q 10 -31 16 -37" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    </g>
    <!-- 中央：きらめく電球／ひらめき -->
    <g transform="translate(0 -32)">
      <circle cx="0" cy="0" r="40" fill="${C.goldSoft}" opacity="${gl.toFixed(2)}"/>
      <circle cx="0" cy="-4" r="24" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
      <rect x="-11" y="18" width="22" height="10" rx="4" fill="#9a8b78" stroke="#4a3529" stroke-width="3"/>
      ${[0, 45, 90, 135, 180, 225, 270, 315].map(a =>
        `<line x1="0" y1="-34" x2="0" y2="-45" stroke="${C.gold}" stroke-width="4.5" stroke-linecap="round" transform="rotate(${a})"/>`
      ).join('')}
      <path d="M -7 -4 L 0 -14 L 7 -4 L 0 6 Z" fill="#fff"/>
    </g>
    <!-- つなぐやさしい点線矢印 -->
    ${arrow(-100, -10, -48, -26, { color: C.gold, width: 7, head: 16, dashed: '8 8' })}
    ${arrow(48, -26, 100, -10, { color: C.accent, width: 7, head: 16, dashed: '8 8' })}
    <!-- 右：大人（にっこりうなずいて聞く） -->
    <g transform="translate(145 42)">
      <path d="M -28 -44 L 28 -44 L 34 20 L -34 20 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="0" cy="-76" r="30" fill="#f6d6bd" stroke="#4a3529" stroke-width="4"/>
      <path d="M -30 -78 C -30 -110 30 -110 30 -78 C 16 -90 -14 -90 -30 -78 Z" fill="#4a3529"/>
      <circle cx="24" cy="-92" r="11" fill="#4a3529"/>
      <path d="M -14 -76 Q -8 -82 -2 -76" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M -14 -63 Q -7 -57 0 -63" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    </g>
  </g>`;
}

// チャレンジ1アイコン：みつけたことをおうちのひとに教える
function iconTellParent(cx, cy, t) {
  const sp = 0.65 + 0.35 * Math.sin(t * 5);
  return `<g transform="translate(${cx} ${cy})">
    <!-- きらきら見つけた四つ葉のクローバー -->
    <g transform="translate(0 18)">
      <circle cx="0" cy="0" r="28" fill="${C.goldSoft}" opacity="${sp.toFixed(2)}"/>
      <circle cx="-8" cy="-8" r="9" fill="${C.accent}"/>
      <circle cx="8" cy="-8" r="9" fill="${C.accent}"/>
      <circle cx="-8" cy="8" r="9" fill="${C.accent}"/>
      <circle cx="8" cy="8" r="9" fill="${C.accent}"/>
      <line x1="0" y1="14" x2="0" y2="30" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- 左：子どもが指さし -->
    <g transform="translate(-105 34) scale(0.85)">
      <path d="M -18 -20 L 18 -20 L 22 22 L -22 22 Z" fill="#e87d5a" stroke="#4a3529" stroke-width="4"/>
      <circle cx="0" cy="-42" r="22" fill="#f7d7be" stroke="#4a3529" stroke-width="4"/>
      <path d="M -22 -44 C -22 -68 22 -68 22 -44 C 12 -52 -10 -52 -22 -44 Z" fill="#4a3529"/>
      <circle cx="7" cy="-42" r="3.4" fill="${C.ink}"/>
      <path d="M 4 -32 Q 10 -27 15 -32" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M 18 -8 L 54 -14" stroke="#e87d5a" stroke-width="9" stroke-linecap="round"/>
    </g>
    <!-- 右：おうちのひとがにっこり -->
    <g transform="translate(105 36) scale(0.85)">
      <path d="M -24 -36 L 24 -36 L 28 20 L -28 20 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
      <circle cx="0" cy="-64" r="26" fill="#f6d6bd" stroke="#4a3529" stroke-width="4"/>
      <path d="M -26 -66 C -26 -94 26 -94 26 -66 C 14 -76 -12 -76 -26 -66 Z" fill="#4a3529"/>
      <path d="M -12 -64 Q -7 -70 -2 -64" fill="none" stroke="${C.ink}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M -12 -52 Q -6 -47 0 -52" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M -46 -60 C -46 -68 -36 -68 -36 -60 C -36 -68 -26 -68 -26 -60 C -26 -50 -36 -44 -36 -44 C -36 -44 -46 -50 -46 -60 Z" fill="${C.redUi}" opacity="0.85"/>
    </g>
  </g>`;
}

// チャレンジ2アイコン：親子で目線をくらべてみる
function iconCompareView(cx, cy, t) {
  const sw = Math.sin(t * 3) * 4;
  return `<g transform="translate(${cx} ${cy})">
    <!-- 2つの高さの視線コーン -->
    ${fovCone(-82, -26, 2 + sw * 0.4, 18, 220, { color: C.blueUi, o: 0.24, stroke: true })}
    ${fovCone(-18, 12, -2 - sw * 0.4, 18, 180, { color: C.gold, o: 0.28, stroke: true })}
    <!-- 親（高い目線） -->
    <g transform="translate(-95 40) scale(0.8)">
      <path d="M -24 -42 L 24 -42 L 28 18 L -28 18 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
      <circle cx="0" cy="-70" r="25" fill="#f6d6bd" stroke="#4a3529" stroke-width="4"/>
      <path d="M -25 -72 C -25 -98 25 -98 25 -72 C 12 -82 -12 -82 -25 -72 Z" fill="#4a3529"/>
      <circle cx="9" cy="-70" r="3.4" fill="${C.ink}"/>
    </g>
    <!-- 子ども（低い目線） -->
    <g transform="translate(-28 42) scale(0.76)">
      <path d="M -18 -20 L 18 -20 L 22 20 L -22 20 Z" fill="#e87d5a" stroke="#4a3529" stroke-width="4"/>
      <circle cx="0" cy="-42" r="22" fill="#f7d7be" stroke="#4a3529" stroke-width="4"/>
      <path d="M -22 -44 C -22 -66 22 -66 22 -44 C 12 -52 -10 -52 -22 -44 Z" fill="#4a3529"/>
      <circle cx="8" cy="-42" r="3.4" fill="${C.ink}"/>
    </g>
    <!-- 右：見える星とお花 -->
    <path d="M 118 -28 L 123 -16 L 135 -12 L 123 -8 L 118 4 L 113 -8 L 101 -12 L 113 -16 Z" fill="${C.gold}"/>
    <circle cx="118" cy="24" r="10" fill="#f3a69b"/>
    <circle cx="118" cy="24" r="4.5" fill="${C.gold}"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const mainCard = card(1480, 410, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 30, pad: 26 }), { x: -210, y: -158 }) +
      rubyText(-210, -48, '「負うた子に教えられて', 'おうたこに おしえられて', { size: 58, rubySize: 22, fill: C.accent }) +
      rubyText(-210, 62, '浅瀬を渡る」', 'あさせを わたる', { size: 64, rubySize: 24, fill: C.accent }) +
      text(-210, 148, 'おとなより ちいさな こどもが きづいた りゆうは？', { size: 32, w: 900, fill: C.redUi }) +
      hookRiverVignette(495, 4, t, 1.02);
    out += pop(mainCard, t, cue(0), 960, 340);

    // うさぎのみみ（S）が登場して質問！
    out += kidShow('S', t, 345, 845, { s: 0.54, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 735, 685, 410, 675, 42);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1540, 680);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：こどもが きづいた りゆうは？', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 158);
    const cur = curLine();
    const cards = [
      ['1', 'かわを ぴょーんと', 'とびこえたから', 'スーパー ジャンプ！？', iconSuperJump(0, -48, t, 1.0)],
      ['2', 'みずの なかで', 'いきが ながいから', 'もぐって さがした！？', iconUnderwater(0, -48, t, 0.96)],
      ['3', 'たかい ばしょから', 'よく みえたから', 'おんぶの めせん！', iconPiggybackSpot(0, -48, t, 1.0)],
    ];
    cards.forEach(([num, l1, l2, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 468;
      const inner = card(500, 430, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-152" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -150, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 88, l1, { size: 35, w: 900, fill: C.ink }) +
        text(0, 134, l2, { size: 35, w: 900, fill: C.ink }) +
        text(0, 180, sub, { size: 25, w: 700, fill: C.muted });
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

// ---------- 3. たかい してん 視野角（しやかく）図解 ----------
SCENES.push({
  id: 'sim_view',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

    // フェーズ進行
    // cue(0): 川のまえに親とおんぶの子
    // cue(1): 浅い場所と深い場所の説明
    // cue(2): Phase 1 大人の低い視野角（青・反射で見えにくい）
    // cue(3): Phase 2 子どもの高い視野角（金・よく見える！）
    // cue(4): まめ吹き出し「たかいと よく みえるね！」
    // cue(5): 浅瀬がくっきり光る！「あっちが あさいよ！」
    // cue(6): Phase 3 浅瀬をちゃぷちゃぷ安全に渡る！
    const p1In = eio(prog(t, cue(2), 0.7));
    const p2In = eio(prog(t, cue(3), 0.8));
    const p1Vis = p1In * (1 - p2In);
    const reveal = eio(prog(t, cue(5) - 0.2, 1.0));
    const wade = eio(prog(t, cue(6), 3.5));

    // 左：川の断面＋3/4 視野角ステージ (x:75..1140, y:148..830)
    out += `<g>`;
    out += `<rect x="75" y="148" width="1065" height="682" rx="32" fill="#edf7fb" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    out += `<clipPath id="riverclip"><rect x="79" y="152" width="1057" height="674" rx="28"/></clipPath>`;
    out += `<g clip-path="url(#riverclip)">`;

    // 空と太陽・雲・遠くの丘
    out += `<rect x="75" y="148" width="1065" height="360" fill="#eef8fc"/>`;
    out += `<circle cx="1010" cy="230" r="46" fill="${C.gold}" opacity="0.28" filter="url(#soft)"/>`;
    out += `<circle cx="1010" cy="230" r="34" fill="${C.gold}" opacity="0.92"/>`;
    out += cloud(710, 225, 0.52, '#fff', 0.9);
    out += cloud(460, 205, 0.36, '#fff', 0.82);
    out += `<path d="M 75 495 Q 320 405 580 475 Q 840 398 1145 485 L 1145 530 L 75 530 Z" fill="#cce2c3"/>`;

    // 川の水面ベース（奥＝浅瀬ゾーン、手前＝深いゾーン）
    const riverBase = mix('#5c9ec4', '#4d8cb3', reveal);
    out += `<rect x="295" y="490" width="675" height="345" fill="${riverBase}"/>`;

    // 手前の深いゾーン（濃い青＋うねり）
    const deepOp = lerp(0.32, 0.92, Math.max(prog(t, cue(1), 0.7) * 0.45, reveal));
    out += `<path d="M 295 628 Q 520 612 720 632 Q 860 645 965 622 L 965 835 L 295 835 Z" fill="#2d648c" opacity="${deepOp.toFixed(2)}"/>`;
    [[445, 700], [635, 730], [810, 695], [535, 775], [755, 778]].forEach(([wx, wy], i) => {
      const dx = Math.sin(t * 2.8 + i * 1.3) * 8;
      out += `<path d="M ${wx - 34 + dx} ${wy} Q ${wx - 17 + dx} ${wy - 7} ${wx + dx} ${wy} T ${wx + 34 + dx} ${wy}" fill="none" stroke="#8ec7e6" stroke-width="4" stroke-linecap="round" opacity="${(0.45 * deepOp).toFixed(2)}"/>`;
    });

    // 奥〜中央の「浅瀬（あさせ）」砂州＆石の道（reveal でくっきり明るく浮かび上がる！）
    const shallowOp = lerp(0.25, 1.0, reveal);
    out += `<g opacity="${shallowOp.toFixed(2)}">
      <path d="M 300 530 Q 470 518 635 532 Q 800 546 965 526 L 965 604 Q 800 622 635 608 Q 470 594 300 606 Z" fill="#8fd6eb"/>
      <path d="M 315 544 Q 480 534 635 546 Q 795 558 955 540 L 955 592 Q 795 608 635 596 Q 480 584 315 594 Z" fill="#efdca8" opacity="${lerp(0.35, 0.92, reveal).toFixed(2)}"/>
      <!-- 透けて見える浅瀬の丸い石 -->
      <ellipse cx="410" cy="568" rx="22" ry="9" fill="#d9be82"/>
      <ellipse cx="495" cy="560" rx="26" ry="10" fill="#cfb274"/>
      <ellipse cx="585" cy="572" rx="24" ry="9" fill="#d9be82"/>
      <ellipse cx="675" cy="564" rx="28" ry="10" fill="#cfb274"/>
      <ellipse cx="770" cy="572" rx="24" ry="9" fill="#d9be82"/>
      <ellipse cx="860" cy="562" rx="25" ry="10" fill="#cfb274"/>
    </g>`;

    // Phase 1：水面のきらきら反射グレア（大人の低い目線では浅瀬も深みも同じに見える！）
    const glare = p1Vis;
    if (glare > 0.02) {
      out += `<rect x="300" y="505" width="660" height="295" fill="#d9f0fa" opacity="${(0.55 * glare).toFixed(2)}"/>`;
      for (let k = 0; k < 7; k++) {
        const gx = 370 + k * 88 + Math.sin(t * 4 + k) * 14;
        const gy = 538 + (k % 3) * 72;
        out += `<line x1="${gx - 38}" y1="${gy}" x2="${gx + 38}" y2="${gy}" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="${(0.82 * glare).toFixed(2)}"/>`;
      }
    }

    // 左岸と右岸（緑の草＋断面）
    out += `<path d="M 75 480 L 312 480 Q 338 500 322 570 L 315 835 L 75 835 Z" fill="#7bc072"/>`;
    out += `<path d="M 75 565 L 320 565 L 315 835 L 75 835 Z" fill="#c9ad82" opacity="0.55"/>`;
    out += `<path d="M 948 480 L 1145 480 L 1145 835 L 945 835 Q 934 555 948 480 Z" fill="#7bc072"/>`;
    out += `<path d="M 946 565 L 1145 565 L 1145 835 L 945 835 Z" fill="#c9ad82" opacity="0.55"/>`;
    // 右岸のゴール目印（かわいい花と木の杭）
    out += `<circle cx="1075" cy="498" r="8" fill="${C.gold}"/><circle cx="1098" cy="512" r="7" fill="#f3a69b"/>`;

    // 浅瀬ルート点線（reveal > 0.25 で光る道筋を表示！）
    if (reveal > 0.25) {
      const rp = clamp((reveal - 0.25) / 0.75);
      out += routeLine([[325, 568], [500, 564], [645, 570], [790, 570], [945, 564]], rp, { color: C.gold, width: 9, dashed: '16 14', dot: false, o: 0.95 });
    }

    // 浅瀬・深い場所のラベル（水面上の見やすい位置）
    if (glare > 0.35) {
      out += g(badge('きらきら はんしゃして みえにくい！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 635, y: 655, o: glare });
    }
    if (reveal > 0.3) {
      out += g(badge('あさせ（みずが あさい！）', { fill: C.gold, color: C.ink, size: 25, pad: 20 }), { x: 635, y: 446, o: reveal * (1 - clamp((wade - 0.2) * 2.5) * 0.65) });
      out += g(badge('ふかい ばしょ（あぶない）', { fill: '#27577a', size: 24, pad: 20 }), { x: 635, y: 745, o: reveal });
    }

    // 親＆おんぶの子ども位置（待機 → cue(6) で浅瀬をちゃぷちゃぷ渡る！）
    const px = lerp(225, 1025, wade);
    const py = wade <= 0.01 ? 525
      : wade < 0.16 ? lerp(525, 572, wade / 0.16)
      : wade < 0.84 ? 572 + Math.sin(((wade - 0.16) / 0.68) * Math.PI) * 4
      : lerp(572, 525, (wade - 0.84) / 0.16);
    const isWalking = wade > 0.01 && wade < 0.99;
    const isWading = px > 320 && px < 945;

    // 視野角コーン（渡り始める前にフェードアウト）
    const coneFade = 1 - clamp(wade * 4);
    if (p1Vis * coneFade > 0.02) {
      // 大人の低い視点（水面ぎりぎりの浅い角度）
      out += fovCone(px + 18, py - 118, 13, 18, 630, { color: C.blueUi, o: 0.28 * p1Vis * coneFade, stroke: true });
      out += g(text(0, 0, 'おとなの めせん（ひくい）', { size: 24, w: 900, fill: C.blueUi }), { x: 455, y: 400, o: p1Vis * coneFade });
    }
    if (p2In * coneFade > 0.02) {
      // 子どもの高い視点（上から見下ろす急な角度で水底まで透けて見える！）
      out += fovCone(px - 2, py - 190, 24, 28, 690, { color: C.gold, o: 0.30 * p2In * coneFade, stroke: true });
      out += g(text(0, 0, 'こどもの めせん（たかい！）', { size: 25, w: 900, fill: C.ochre }), { x: 485, y: 318, o: p2In * coneFade });
    }

    // 親とおんぶの子ども本体（右向き dir=1 で進行方向と一致！）
    out += piggybackPair(px, py, t, {
      dir: 1,
      walking: isWalking,
      wading: isWading,
      pointing: p2In > 0.3 && wade < 0.85,
      happy: reveal > 0.4 || wade > 0.8,
      s: 1.14,
    });

    // ステージ内ミニ吹き出し（親の困り声 → 子どもの発見声 → 安全ゴール）
    if (p1Vis * coneFade > 0.2) {
      out += g(bubble(420, 74, 'どこが あさいか わからないな…', { size: 25, tail: 'left', fill: '#fff', color: C.blueUi }),
        { x: 435, y: 278, o: p1Vis * coneFade });
    }
    if (reveal * coneFade > 0.2) {
      out += g(bubble(310, 76, 'あっちが あさいよ！', { size: 28, tail: 'left', fill: C.goldSoft, color: C.ink }),
        { x: 415, y: 235, o: reveal * coneFade });
    }
    if (wade > 0.88) {
      const fin = prog(t, cue(6) + 3.0, 0.5);
      out += pop(badge('あんぜんに わたれた！', { fill: C.accent, size: 30, pad: 24 }), t, cue(6) + 3.0, 765, 290);
      out += g(`<path d="M 968 275 L 974 289 L 988 295 L 974 301 L 968 315 L 962 301 L 948 295 L 962 289 Z" fill="${C.gold}"/>`, { o: fin });
    }

    out += `</g></g>`;

    // 右パネル（x:1175..1875, center 1525）
    out += pop(badge('おんぶで たかい ばしょ！', { fill: C.accent, size: 32, pad: 26 }), t, 0.2, 1525, 190);

    // 比較ミニカード①：大人のめせん
    out += pop(card(660, 165, { stroke: C.blueSoft, sw: 6 }) +
      g(badge('おとなの めせん（ひくい）', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -46 }) +
      text(0, 12, 'みずが きらきら はんしゃして', { size: 30, w: 900, fill: C.ink }) +
      text(0, 52, 'あさい ばしょが みえにくい', { size: 28, w: 700, fill: C.muted }),
      t, cue(2), 1525, 332);

    // 比較ミニカード②：子どものめせん＋まとめ
    out += pop(card(660, 185, { fill: '#fffdf5', stroke: C.gold, sw: 6 }) +
      g(badge('こどもの めせん（たかい！）', { fill: C.gold, color: C.ink, size: 24, pad: 20 }), { x: 0, y: -56 }) +
      text(0, 4, 'うえから みると あさせが くっきり！', { size: 31, w: 900, fill: C.redUi }) +
      text(0, 52, 'ちがう みかたを すると、みえる ものが かわる！', { size: 24, w: 700, fill: C.ink }),
      t, cue(3), 1525, 528);

    // しばいぬのまめ（B）が登場！
    out += kidShow('B', t, 1735, 835, { s: 0.54, start: cue(3) + 0.4, n: 0, bubble: false });
    out += talkBubble('B', 1425, 715, 1680, 692, 36);
    return out;
  },
});

// ---------- 4. はかせの豆知識（親も「へえ！」） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの ことばの ひみつ（むかしから つたわる ことわざ）', { fill: C.ochre, size: 32, pad: 30 }), t, 0.2, 960, 152);

    // 左カード：ことばの ひみつ（負うた・浅瀬のやさしい解説）
    const leftCard = card(830, 500, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ことばの ひみつ', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -188 }) +
      // ボックス1：負うた＝おんぶした
      `<rect x="-365" y="-128" width="730" height="142" rx="22" fill="#fff" stroke="${C.goldSoft}" stroke-width="4"/>` +
      rubyText(-205, -42, '負うた', 'おうた', { size: 52, rubySize: 22, fill: C.accent }) +
      text(-68, -55, '＝', { size: 46, w: 900, fill: C.ochre }) +
      text(155, -72, 'おんぶした', { size: 44, w: 900, fill: C.ink }) +
      text(155, -24, 'むかしの いいかた だよ', { size: 25, w: 700, fill: C.muted }) +
      // ボックス2：浅瀬＝みずがあさくてわたりやすいばしょ
      `<rect x="-365" y="42" width="730" height="156" rx="22" fill="#fff" stroke="${C.blueSoft}" stroke-width="4"/>` +
      rubyText(-205, 134, '浅瀬', 'あさせ', { size: 52, rubySize: 22, fill: C.blueUi }) +
      text(-68, 120, '＝', { size: 46, w: 900, fill: C.ochre }) +
      text(155, 96, 'みずが あさくて', { size: 36, w: 900, fill: C.ink }) +
      text(155, 146, 'わたりやすい ばしょ', { size: 36, w: 900, fill: C.ink });
    out += pop(leftCard, t, cue(1) - 0.1, 520, 478);

    // 右カード：おとなも こどもから おそわる！
    const rightCard = card(775, 405, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('おとなも こどもから おそわる！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -148 }) +
      iconListenSparkle(0, -16, t, 0.94) +
      text(0, 96, 'じぶんより ちいさい ひとや しらない ひとの', { size: 28, w: 900, fill: C.ink }) +
      text(0, 142, 'ひとことにも、だいじな ヒントが あるんだよ！', { size: 30, w: 900, fill: C.redUi });
    out += pop(rightCard, t, cue(3) - 0.1, 1410, 428);

    // ふくろうのはかせ（K）登場！
    out += kidShow('K', t, 1735, 845, { s: 0.62, start: cue(1) + 0.5, n: 0, bubble: false });
    out += talkBubble('K', 1320, 735, 1665, 725, 36);
    return out;
  },
});

// ---------- 5. 正解と「きょうのチャレンジ」 ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

    // Part A：正解発表（3番）
    const aO = 1 - prog(t, cue(1) - 0.5, 0.45);
    if (aO > 0) {
      let a = pop(card(1420, 210) +
        `<circle cx="-610" cy="0" r="52" fill="${C.accent}"/>` +
        text(-610, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        iconPiggybackSpot(-445, 0, t, 0.68) +
        text(-310, -28, 'おんぶで たかい ばしょから みて、', { size: 46, w: 900, anchor: 'start', fill: C.ink }) +
        text(-310, 36, 'あさい ばしょに きづいたから', { size: 48, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 365);
      // せいかい！の赤い丸を「3」の丸の中心（960 - 610 = 350, y = 365）にぴったり合わせる
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -138, 'せいかい！', { size: 52, w: 900, fill: C.redUi }),
        { x: 350, y: 365, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['ちがう めせん で みえる', C.blueUi],
        ['ちいさな ひとの ひらめき', C.gold],
        ['みんなの いけんを きこう', C.accent],
      ], t, 960, 628, { size: 35, gap: 30, start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }

    // Part B：きょうの チャレンジ！（6歳向け）
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 44, pad: 38 }), t, cue(1), 960, 160);
      // チャレンジカード1
      b += pop(card(680, 345, { stroke: C.goldSoft, sw: 6 }) +
        iconTellParent(0, -68, t) +
        text(0, 34, '① おうちで きづいた ことを', { size: 33, w: 900, fill: C.ink }) +
        text(0, 80, 'おうちのひとに おしえてあげよう！', { size: 31, w: 900, fill: C.accent }) +
        text(0, 128, '「あっ、これ みつけたよ！」って いってみよう', { size: 23, w: 700, fill: C.muted }),
        t, cue(2), 560, 415);
      // チャレンジカード2
      b += pop(card(680, 345, { stroke: C.blueSoft, sw: 6 }) +
        iconCompareView(0, -68, t) +
        text(0, 34, '② おうちのひとと「どんな ふうに', { size: 32, w: 900, fill: C.ink }) +
        text(0, 80, 'みえる？」って くらべてみよう！', { size: 32, w: 900, fill: C.blueUi }) +
        text(0, 128, 'たかさが ちがうと、あたらしい はっけんが あるよ', { size: 23, w: 700, fill: C.muted }),
        t, cue(2) + 1.2, 1320, 415);
      // うさぎのみみ（S）が登場！
      b += kidShow('S', t, 1720, 835, { s: 0.54, start: cue(2) + 0.4, n: 0, bubble: false });
      b += talkBubble('S', 1315, 705, 1665, 668, 36);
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
    out += g(badge(EPISODE_NO + ' ｜ おうたこにおしえられて', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
