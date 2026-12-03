// みぢかなことば図鑑 第8話：「猫の手も借りたい」って、本当に猫に手伝ってもらえるの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 845 より上に置く（下は字幕エリア）。

// ---------- 第8話 専用のSVGパーツ ----------

// かわいいネコの肉球（正面：ぷにぷにピンクのにくきゅう）
function catPawSvg(cx, cy, { s = 1, rot = 0 } = {}) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">
    <!-- ふわふわのうで＆手のひら -->
    <path d="M -46 92 L -56 14 C -64 -26 -42 -68 0 -70 C 42 -68 64 -26 56 14 L 46 92 Z"
      fill="#fff5e4" stroke="#4a3529" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- しまもよう（うで） -->
    <path d="M -48 48 Q -24 42 -12 52 M 48 48 Q 24 42 12 52 M -46 72 Q -22 66 -10 75 M 46 72 Q 22 66 10 75"
      fill="none" stroke="#e2a765" stroke-width="7" stroke-linecap="round"/>
    <!-- てっぺんのふっくら丸み -->
    <circle cx="-38" cy="-34" r="24" fill="#fff5e4" stroke="#4a3529" stroke-width="5"/>
    <circle cx="-14" cy="-54" r="24" fill="#fff5e4" stroke="#4a3529" stroke-width="5"/>
    <circle cx="14" cy="-54" r="24" fill="#fff5e4" stroke="#4a3529" stroke-width="5"/>
    <circle cx="38" cy="-34" r="24" fill="#fff5e4" stroke="#4a3529" stroke-width="5"/>
    <ellipse cx="0" cy="-4" rx="54" ry="44" fill="#fff5e4"/>
    <!-- ぷにぷにピンクの肉球（4つの小さい指球＋おおきな掌球） -->
    <ellipse cx="-37" cy="-32" rx="11" ry="14" transform="rotate(-18 -37 -32)" fill="#f398a0"/>
    <ellipse cx="-14" cy="-50" rx="11" ry="14" transform="rotate(-6 -14 -50)" fill="#f398a0"/>
    <ellipse cx="14" cy="-50" rx="11" ry="14" transform="rotate(6 14 -50)" fill="#f398a0"/>
    <ellipse cx="37" cy="-32" rx="11" ry="14" transform="rotate(18 37 -32)" fill="#f398a0"/>
    <path d="M -26 6 C -30 -10 -14 -24 0 -20 C 14 -24 30 -10 26 6 C 24 22 12 24 0 18 C -12 24 -24 22 -26 6 Z" fill="#f398a0"/>
    <!-- つやハイライト -->
    <ellipse cx="-10" cy="-6" rx="6" ry="4" fill="#ffd6da" opacity="0.85"/>
    <circle cx="-15" cy="-54" r="3" fill="#ffd6da" opacity="0.85"/>
    <circle cx="13" cy="-54" r="3" fill="#ffd6da" opacity="0.85"/>
  </g>`;
}

// ほうきSVG（中心が持ち手のまん中あたり）
function broomSvg(cx, cy, { rot = 0, s = 1 } = {}) {
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s})">
    <!-- 木のえ -->
    <rect x="-7" y="-115" width="14" height="168" rx="7" fill="#c98e4b" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="-112" r="7" fill="#a87033" stroke="#4a3529" stroke-width="3.5"/>
    <!-- わら部分 -->
    <path d="M -14 48 L 14 48 L 40 112 Q 0 124 -40 112 Z" fill="#f0c85a" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="-14" y1="68" x2="-22" y2="112" stroke="#c7952c" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="0" y1="66" x2="0" y2="116" stroke="#c7952c" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="14" y1="68" x2="22" y2="112" stroke="#c7952c" stroke-width="3.5" stroke-linecap="round"/>
    <!-- 赤い帯 -->
    <rect x="-18" y="42" width="36" height="16" rx="5" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

// クレヨンSVG
function crayonSvg(cx, cy, { rot = 0, s = 1, col = C.redUi } = {}) {
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s})">
    <path d="M -14 -42 L 0 -68 L 14 -42 Z" fill="${col}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-14" y="-42" width="28" height="96" rx="5" fill="${col}" stroke="#4a3529" stroke-width="4"/>
    <rect x="-14" y="-22" width="28" height="54" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-14" y="-12" width="28" height="8" fill="${col}"/>
    <rect x="-14" y="14" width="28" height="8" fill="${col}"/>
  </g>`;
}

// ぐっすりお昼寝ネコSVG（丸くなってスヤスヤ）
function catSleepingSvg(cx, cy, t, { s = 1, showZ = true, zCol = C.blueUi } = {}) {
  const breath = 1 + Math.sin(t * 2.5) * 0.025;
  let zOut = '';
  if (showZ) {
    for (let k = 0; k < 3; k++) {
      const ph = ((t * 0.55 + k * 0.33) % 1);
      const zx = 48 + ph * 34 + Math.sin(ph * 6) * 5;
      const zy = -36 - ph * 58;
      const op = Math.sin(ph * Math.PI) * 0.9;
      zOut += text(zx, zy, k === 2 ? 'z' : 'Z', { size: 24 + k * 5, w: 900, fill: zCol, extra: `opacity="${op.toFixed(2)}"` });
    }
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- やわらかい影 -->
    <ellipse cx="0" cy="36" rx="92" ry="16" fill="rgba(74,53,41,0.12)"/>
    <g transform="scale(1 ${breath.toFixed(3)})">
      <!-- まるまった体（茶トラ＆白） -->
      <ellipse cx="-6" cy="4" rx="76" ry="44" fill="#f3be7a" stroke="#4a3529" stroke-width="5"/>
      <!-- しまもよう -->
      <path d="M -32 -34 Q -24 -16 -32 -2 M -6 -38 Q 2 -18 -6 -4 M 18 -34 Q 26 -18 18 -6"
        fill="none" stroke="#cf8a3c" stroke-width="7" stroke-linecap="round"/>
      <!-- くるんとしたしっぽ -->
      <path d="M -78 12 C -94 34 -46 46 8 40 C 32 38 46 28 38 18"
        fill="none" stroke="#f3be7a" stroke-width="18" stroke-linecap="round"/>
      <path d="M -78 12 C -94 34 -46 46 8 40 C 32 38 46 28 38 18"
        fill="none" stroke="#4a3529" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 0"/>
      <!-- 頭（ちょこんと前足の上） -->
      <g transform="translate(46 4)">
        <path d="M -28 -26 L -34 -54 L -8 -36 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M 28 -26 L 34 -54 L 8 -36 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M -24 -30 L -28 -46 L -14 -36 Z" fill="#f7b9b2"/>
        <path d="M 24 -30 L 28 -46 L 14 -36 Z" fill="#f7b9b2"/>
        <ellipse cx="0" cy="0" rx="40" ry="32" fill="#fff5e4" stroke="#4a3529" stroke-width="4.5"/>
        <!-- おでこのしま -->
        <path d="M -10 -28 L -6 -16 M 0 -30 L 0 -16 M 10 -28 L 6 -16" stroke="#cf8a3c" stroke-width="4" stroke-linecap="round"/>
        <!-- すやすや目 -->
        <path d="M -22 0 Q -14 8 -6 0 M 6 0 Q 14 8 22 0" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="-24" cy="10" rx="7" ry="4.5" fill="#f4a298" opacity="0.65"/>
        <ellipse cx="24" cy="10" rx="7" ry="4.5" fill="#f4a298" opacity="0.65"/>
        <path d="M -4 8 L 4 8 L 0 13 Z" fill="#f08c84"/>
        <!-- ひげ -->
        <path d="M -34 6 L -50 4 M -34 14 L -48 16 M 34 6 L 50 4 M 34 14 L 48 16" stroke="#4a3529" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <!-- ちいさな前足 -->
      <ellipse cx="32" cy="36" rx="18" ry="11" fill="#fff5e4" stroke="#4a3529" stroke-width="4"/>
    </g>
    ${zOut}
  </g>`;
}

// 毛づくろいするマイペースな猫（hook用）
function catLickingSvg(cx, cy, t, s = 1) {
  const pawLift = Math.sin(t * 4.5) * 8;
  const tailWag = Math.sin(t * 2.2) * 14;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="84" rx="78" ry="16" fill="rgba(74,53,41,0.12)"/>
    <!-- しっぽ -->
    <g transform="translate(46 56) rotate(${tailWag.toFixed(1)})">
      <path d="M 0 0 C 44 -4 58 -42 36 -66 C 24 -78 8 -66 14 -50" fill="none" stroke="#f3be7a" stroke-width="18" stroke-linecap="round"/>
      <path d="M 0 0 C 44 -4 58 -42 36 -66" fill="none" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    </g>
    <!-- 座った体 -->
    <ellipse cx="0" cy="30" rx="54" ry="56" fill="#f3be7a" stroke="#4a3529" stroke-width="5"/>
    <ellipse cx="0" cy="40" rx="34" ry="40" fill="#fff5e4"/>
    <!-- 左足 -->
    <ellipse cx="26" cy="76" rx="22" ry="13" fill="#fff5e4" stroke="#4a3529" stroke-width="4.5"/>
    <!-- 頭 -->
    <g transform="translate(-4 -44)">
      <path d="M -42 -16 L -48 -60 L -12 -36 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 42 -16 L 48 -60 L 12 -36 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
      <path d="M -36 -22 L -40 -48 L -18 -34 Z" fill="#f7b9b2"/>
      <path d="M 36 -22 L 40 -48 L 18 -34 Z" fill="#f7b9b2"/>
      <ellipse cx="0" cy="0" rx="54" ry="44" fill="#fff5e4" stroke="#4a3529" stroke-width="5"/>
      <!-- おでこのしま -->
      <path d="M -12 -40 L -8 -24 M 0 -42 L 0 -24 M 12 -40 L 8 -24" stroke="#cf8a3c" stroke-width="5" stroke-linecap="round"/>
      <!-- うっとり閉じ目 -->
      <path d="M -28 -4 Q -18 -14 -8 -4 M 8 -4 Q 18 -14 28 -4" fill="none" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="-32" cy="10" rx="10" ry="6" fill="#f4a298" opacity="0.65"/>
      <ellipse cx="32" cy="10" rx="10" ry="6" fill="#f4a298" opacity="0.65"/>
      <path d="M -6 6 L 6 6 L 0 13 Z" fill="#f08c84"/>
      <!-- ペロッと小さなピンクの舌 -->
      <ellipse cx="-8" cy="22" rx="7" ry="9" fill="#f27d88" stroke="#4a3529" stroke-width="3"/>
      <path d="M -14 14 Q -7 22 0 14 Q 7 22 14 14" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
      <!-- ひげ -->
      <path d="M -44 6 L -64 2 M -44 16 L -62 18 M 44 6 L 64 2 M 44 16 L 62 18" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    </g>
    <!-- 上げてなめている前足 -->
    <g transform="translate(-32 ${(4 + pawLift).toFixed(1)}) rotate(-26)">
      <rect x="-14" y="-34" width="28" height="48" rx="14" fill="#fff5e4" stroke="#4a3529" stroke-width="4.5"/>
      <circle cx="0" cy="-22" r="6" fill="#f398a0"/>
    </g>
    <!-- ぺろぺろマーク -->
    <text x="-114" y="-42" font-size="22" font-weight="900" fill="${C.redUi}" opacity="${(0.55 + 0.45 * Math.sin(t * 4.5)).toFixed(2)}">ぺろ</text>
  </g>`;
}

// 山積みの家事・おもちゃ（お皿＋せんたくかご＋おもちゃ）hook用
function busyPileSvg(cx, cy, t, s = 1) {
  const wob = Math.sin(t * 6.5) * 3.5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="84" rx="126" ry="18" fill="rgba(74,53,41,0.10)"/>
    <!-- 左：ぐらぐら積み上がったお皿 -->
    <g transform="translate(-62 72) rotate(${wob.toFixed(1)})">
      ${[0, 1, 2, 3, 4].map(i => {
        const yy = -12 - i * 20;
        const col = ['#fff', C.blueSoft, '#fff', C.goldSoft, '#fff'][i];
        return `<ellipse cx="${(i % 2 === 0 ? -3 : 3)}" cy="${yy}" rx="44" ry="12" fill="${col}" stroke="#4a3529" stroke-width="3.5"/>`;
      }).join('')}
      <!-- てっぺんにマグカップ -->
      <rect x="-18" y="-128" width="36" height="32" rx="8" fill="${C.redSoft}" stroke="#4a3529" stroke-width="3.5"/>
      <path d="M 18 -120 Q 30 -116 18 -104" fill="none" stroke="#4a3529" stroke-width="3.5"/>
    </g>
    <!-- 中央：せんたくものカゴ -->
    <g transform="translate(38 42)">
      <!-- もりもり洗濯物 -->
      <ellipse cx="-14" cy="-38" rx="34" ry="24" fill="${C.accentSoft}" stroke="#4a3529" stroke-width="4"/>
      <ellipse cx="20" cy="-42" rx="30" ry="22" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
      <ellipse cx="2" cy="-58" rx="28" ry="18" fill="#f9d8d2" stroke="#4a3529" stroke-width="4"/>
      <!-- カゴ本体 -->
      <path d="M -54 -22 L 54 -22 L 42 40 L -42 40 Z" fill="#d9a566" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
      <line x1="-46" y1="-2" x2="46" y2="-2" stroke="#9e6d34" stroke-width="4"/>
      <line x1="-42" y1="18" x2="42" y2="18" stroke="#9e6d34" stroke-width="4"/>
    </g>
    <!-- 手前：おもちゃ（ボール＆つみき） -->
    <circle cx="-12" cy="68" r="20" fill="${C.gold}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -28 60 Q -12 72 4 60" fill="none" stroke="#fff" stroke-width="4"/>
    <rect x="64" y="54" width="30" height="30" rx="5" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
    <polygon points="88,54 108,24 128,54" fill="${C.redUi}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <!-- わちゃわちゃ汗マーク -->
    <path d="M -112 -64 L -126 -76 M -114 -44 L -132 -46" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

// クイズ1番アイコン：エプロン姿でキラキラ掃除するネコ
function iconQuiz1(cx, cy, t, s = 1) {
  const sw = Math.sin(t * 5) * 10;
  const sp = 0.7 + 0.3 * Math.sin(t * 6);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- ほうき（動く） -->
    <g transform="translate(52 14) rotate(${(16 + sw).toFixed(1)})">${broomSvg(0, 0, { s: 0.62 })}</g>
    <!-- ネコ体＋ミント色エプロン -->
    <ellipse cx="-16" cy="36" rx="44" ry="44" fill="#f3be7a" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -44 12 L 12 12 L 20 72 Q -16 84 -52 72 Z" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="-30" y="34" width="28" height="20" rx="6" fill="#fff" stroke="${C.accent}" stroke-width="3"/>
    <!-- ネコ頭 -->
    <g transform="translate(-16 -24)">
      <path d="M -32 -14 L -38 -48 L -10 -28 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 32 -14 L 38 -48 L 10 -28 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="0" cy="0" rx="42" ry="34" fill="#fff5e4" stroke="#4a3529" stroke-width="4.5"/>
      <circle cx="-14" cy="-4" r="5" fill="#4a3529"/><circle cx="14" cy="-4" r="5" fill="#4a3529"/>
      <path d="M -10 10 Q -5 16 0 10 Q 5 16 10 10" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <!-- キラキラ -->
    <g opacity="${sp.toFixed(2)}" fill="${C.gold}">
      <path d="M -86 -42 L -80 -28 L -66 -22 L -80 -16 L -86 -2 L -92 -16 L -106 -22 L -92 -28 Z"/>
      <path d="M 88 -48 L 92 -38 L 102 -34 L 92 -30 L 88 -20 L 84 -30 L 74 -34 L 84 -38 Z"/>
    </g>
  </g>`;
}

// クイズ2番アイコン：ネコをなでてハートが出る
function iconQuiz2(cx, cy, t, s = 1) {
  const petX = Math.sin(t * 4) * 10;
  const hY = Math.sin(t * 3.2) * 6;
  const heart = (x, y, sc) => `<path d="M 0 12 C -16 0 -22 -14 -10 -20 C -2 -24 0 -14 0 -12 C 0 -14 2 -24 10 -20 C 22 -14 16 0 0 12 Z" fill="#f0788c" transform="translate(${x} ${y}) scale(${sc})"/>`;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 丸くなって喜ぶネコ -->
    <ellipse cx="0" cy="36" rx="68" ry="38" fill="#f3be7a" stroke="#4a3529" stroke-width="4.5"/>
    <g transform="translate(-30 16)">
      <path d="M -26 -18 L -32 -46 L -8 -28 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 26 -18 L 32 -46 L 8 -28 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="0" cy="0" rx="36" ry="28" fill="#fff5e4" stroke="#4a3529" stroke-width="4"/>
      <path d="M -18 -2 Q -11 -10 -4 -2 M 4 -2 Q 11 -10 18 -2" fill="none" stroke="#4a3529" stroke-width="3.8" stroke-linecap="round"/>
      <ellipse cx="-20" cy="8" rx="6" ry="4" fill="#f4a298" opacity="0.7"/>
      <ellipse cx="20" cy="8" rx="6" ry="4" fill="#f4a298" opacity="0.7"/>
    </g>
    <!-- なでなでするやさしい手 -->
    <g transform="translate(${(16 + petX).toFixed(1)} -22)">
      <path d="M 74 -20 L 14 -6 C -14 0 -20 18 4 22 L 42 18 L 78 6 Z" fill="#fbd7ba" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    </g>
    <!-- ハート -->
    ${heart(-72, -38 + hY, 0.95)}
    ${heart(66, -46 - hY, 0.72)}
    ${heart(-14, -58 + hY * 0.6, 0.62)}
  </g>`;
}

// クイズ3番アイコン：渦巻き目の超忙しい人＋首をかしげる猫「ニャー」
function iconQuiz3(cx, cy, t, s = 1) {
  const wave = Math.sin(t * 10) * 14;
  const tilt = Math.sin(t * 2.5) * 7 + 8;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 左：渦巻き目のいそがしい人 -->
    <g transform="translate(-52 14)">
      <path d="M -28 60 L -22 8 Q 0 0 22 8 L 28 60 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
      <!-- ばたばた腕 -->
      <path d="M -22 18 L -52 ${(-12 + wave).toFixed(1)}" stroke="#fbd7ba" stroke-width="14" stroke-linecap="round"/>
      <path d="M -22 18 L -52 ${(-12 + wave).toFixed(1)}" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
      <path d="M 22 18 L 50 ${(-12 - wave).toFixed(1)}" stroke="#fbd7ba" stroke-width="14" stroke-linecap="round"/>
      <path d="M 22 18 L 50 ${(-12 - wave).toFixed(1)}" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
      <!-- 頭 -->
      <circle cx="0" cy="-24" r="32" fill="#fbd7ba" stroke="#4a3529" stroke-width="4"/>
      <path d="M -32 -28 Q 0 -64 32 -28 Q 16 -40 0 -38 Q -16 -40 -32 -28 Z" fill="#4a3529"/>
      <!-- 渦巻き目 -->
      <g fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round">
        <path d="M -12 -24 m -6 0 a 6 6 0 1 1 12 0 a 3.5 3.5 0 1 1 -7 0"/>
        <path d="M 12 -24 m -6 0 a 6 6 0 1 1 12 0 a 3.5 3.5 0 1 1 -7 0"/>
      </g>
      <ellipse cx="0" cy="-8" rx="8" ry="6" fill="${C.redUi}"/>
      <!-- あわてマーク -->
      <path d="M -42 -58 L -34 -46 M 42 -58 L 34 -46" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
    </g>
    <!-- 右：首をかしげるネコ＋「ニャー」 -->
    <g transform="translate(62 28)">
      <ellipse cx="0" cy="24" rx="28" ry="30" fill="#f3be7a" stroke="#4a3529" stroke-width="4"/>
      <g transform="translate(0 -16) rotate(${tilt.toFixed(1)})">
        <path d="M -24 -12 L -28 -38 L -8 -22 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="3.8" stroke-linejoin="round"/>
        <path d="M 24 -12 L 28 -38 L 8 -22 Z" fill="#f3be7a" stroke="#4a3529" stroke-width="3.8" stroke-linejoin="round"/>
        <ellipse cx="0" cy="0" rx="30" ry="24" fill="#fff5e4" stroke="#4a3529" stroke-width="3.8"/>
        <circle cx="-10" cy="-2" r="4" fill="#4a3529"/><circle cx="10" cy="-2" r="4" fill="#4a3529"/>
        <path d="M -6 8 Q 0 14 6 8" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
      </g>
      <!-- ちいさな「ニャー」吹き出し -->
      <rect x="-8" y="-92" width="76" height="36" rx="18" fill="#fff" stroke="${C.gold}" stroke-width="3.5"/>
      ${text(30, -73, 'ニャー', { size: 20, w: 900, fill: C.ink })}
    </g>
  </g>`;
}

// 人間の手の図解SVG（おやゆび対向ハイライト → ほうきをギュッと握る！）
function humanHandDemoSvg(cx, cy, t, { highlight = 0, grip = 0 } = {}) {
  const pulse = 1 + Math.sin(t * 5) * 0.06;
  let out = `<g transform="translate(${cx} ${cy})">`;

  if (grip < 0.5) {
    // 開いた手：親指と4本の指が向かい合う構造を見せる
    const op = 1 - grip * 2;
    out += `<g opacity="${clamp(op).toFixed(2)}">
      <!-- 手のひら＆4本の指（右側） -->
      <path d="M -40 120 L -44 20 C -44 -26 60 -26 68 18 L 60 120 Z" fill="#fbd7ba" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
      <!-- 4本の指 -->
      <rect x="-34" y="-82" width="24" height="94" rx="12" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="-8" y="-98" width="24" height="106" rx="12" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="18" y="-90" width="24" height="98" rx="12" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="44" y="-68" width="22" height="82" rx="11" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <!-- 親指（左側から向かい合う！強調ハイライト付き） -->
      ${highlight > 0.05 ? `<ellipse cx="-82" cy="10" rx="${(52 * pulse).toFixed(1)}" ry="${(52 * pulse).toFixed(1)}" fill="${C.gold}" opacity="${(0.32 * highlight).toFixed(2)}"/>` : ''}
      <g transform="translate(-50 40) rotate(-38)">
        <rect x="-15" y="-86" width="30" height="92" rx="15" fill="${mix('#fbd7ba', '#ffe3a8', highlight * 0.65)}" stroke="${highlight > 0.2 ? C.redUi : '#4a3529'}" stroke-width="${lerp(4.5, 6.5, highlight).toFixed(1)}"/>
      </g>
      <!-- 向かい合う矢印 -->
      ${highlight > 0.05 ? arrow(-84, -42, -32, -56, { color: C.redUi, width: 8, head: 18, progress: highlight, curve: -24 }) : ''}
      ${highlight > 0.05 ? arrow(-28, -28, -72, -14, { color: C.accent, width: 8, head: 18, progress: highlight, curve: -18 }) : ''}
      <!-- ラベル -->
      ${highlight > 0.1 ? g(badge('おやゆび', { fill: C.redUi, size: 26, pad: 18 }), { x: -194, y: 16, o: highlight }) : ''}
      ${highlight > 0.1 ? g(badge('4ほんの ゆび', { fill: C.accent, size: 24, pad: 16 }), { x: 172, y: -46, o: highlight }) : ''}
      ${highlight > 0.2 ? g(text(0, 0, 'むかいあう！', { size: 30, w: 900, fill: C.redUi }), { x: -182, y: -56, o: highlight }) : ''}
    </g>`;
  }

  if (grip > 0.05) {
    // ギュッと握る状態：ほうき＋クレヨンをしっかりキャッチ！
    const k = clamp((grip - 0.15) / 0.85);
    const sq = 1 + Math.sin(k * Math.PI) * 0.06;
    out += `<g opacity="${clamp(grip * 1.6).toFixed(2)}" transform="scale(${sq.toFixed(3)})">
      <!-- ほうき（しっかり握られている） -->
      ${broomSvg(0, 2, { rot: -14, s: 0.92 })}
      <!-- 後ろの手のひら -->
      <ellipse cx="14" cy="-16" rx="44" ry="48" fill="#f3c5a2" stroke="#4a3529" stroke-width="4.5"/>
      <!-- 前からギュッと包む4本の指 -->
      <rect x="-24" y="-56" width="66" height="22" rx="11" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="-26" y="-32" width="70" height="22" rx="11" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="-24" y="-8" width="66" height="22" rx="11" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="-18" y="16" width="58" height="20" rx="10" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
      <!-- 反対側からガッチリ押さえる親指！ -->
      <g transform="translate(-32 -44) rotate(24)">
        <rect x="-14" y="-12" width="62" height="26" rx="13" fill="#ffe3a8" stroke="${C.redUi}" stroke-width="5.5"/>
      </g>
      <!-- となりにクレヨンも -->
      ${crayonSvg(168, 22, { rot: 14, s: 0.72, col: C.blueUi })}
      <!-- ギュッ！アクション -->
      ${g(`<path d="M -78 -72 L -60 -58 M -90 -42 L -68 -40 M -82 -10 L -62 -20" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/>` +
        badge('ギュッ！', { fill: C.gold, color: C.ink, size: 30, pad: 22 }), { x: -162, y: -42, o: k })}
      ${g(badge('しっかり つかめる！', { fill: C.accent, size: 28, pad: 22 }), { x: 145, y: -90, o: k })}
    </g>`;
  }

  out += `</g>`;
  return out;
}

// チャレンジ①用：おやゆびを手のひらにかくす手イラスト
function handTuckThumbSvg(cx, cy, t, s = 1) {
  // 親指がゆっくり手のひら側へ折りたたまれるループアニメ
  const fold = 0.5 + 0.5 * Math.sin(t * 2.2 - 0.6);
  const thumbAng = lerp(-36, 46, eio(fold));
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 手のひら -->
    <path d="M -44 86 L -48 6 C -48 -32 54 -32 62 6 L 54 86 Z" fill="#fbd7ba" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <!-- まっすぐ伸ばした4本の指 -->
    <rect x="-38" y="-82" width="22" height="88" rx="11" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-13" y="-96" width="22" height="100" rx="11" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="12" y="-88" width="22" height="92" rx="11" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="37" y="-68" width="20" height="76" rx="10" fill="#fbd7ba" stroke="#4a3529" stroke-width="4.5"/>
    <!-- 折りたたまれる親指 -->
    <g transform="translate(-44 36) rotate(${thumbAng.toFixed(1)})">
      <rect x="-14" y="-76" width="28" height="82" rx="14" fill="#ffe3a8" stroke="${C.redUi}" stroke-width="5"/>
    </g>
    <!-- 折りたたむ方向の矢印 -->
    ${arrow(-104, -18, -10, 26, { color: C.redUi, width: 8, head: 18, curve: -36, dashed: '10 8' })}
    ${text(-124, -48, 'かくす！', { size: 28, w: 900, fill: C.redUi })}
  </g>`;
}

// チャレンジ②用：4本指だけでコップとクレヨンを持とうとしてグラグラ！
function fourFingerChallengeSvg(cx, cy, t, s = 1) {
  const wob = Math.sin(t * 7) * 9;
  const cupDrop = Math.abs(Math.sin(t * 3.5)) * 10;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- カラフルコップ（グラグラ） -->
    <g transform="translate(-52 ${(22 + cupDrop).toFixed(1)}) rotate(${wob.toFixed(1)})">
      <path d="M -36 -38 L 36 -38 L 28 42 L -28 42 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 32 -24 Q 58 -16 48 12 Q 42 26 28 24" fill="none" stroke="${C.blueUi}" stroke-width="11" stroke-linecap="round"/>
      <path d="M 32 -24 Q 58 -16 48 12 Q 42 26 28 24" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
      <circle cx="0" cy="2" r="14" fill="${C.gold}"/>
    </g>
    <!-- 親指を隠した4本指の手が上からつまもうとしている -->
    <g transform="translate(-52 -46) rotate(${(-wob * 0.4).toFixed(1)})">
      <rect x="-36" y="-26" width="72" height="36" rx="16" fill="#fbd7ba" stroke="#4a3529" stroke-width="4"/>
      <rect x="-32" y="2" width="14" height="38" rx="7" fill="#fbd7ba" stroke="#4a3529" stroke-width="3.5"/>
      <rect x="-14" y="4" width="14" height="40" rx="7" fill="#fbd7ba" stroke="#4a3529" stroke-width="3.5"/>
      <rect x="4" y="4" width="14" height="40" rx="7" fill="#fbd7ba" stroke="#4a3529" stroke-width="3.5"/>
      <rect x="22" y="2" width="14" height="36" rx="7" fill="#fbd7ba" stroke="#4a3529" stroke-width="3.5"/>
    </g>
    <!-- クレヨン（コロコロ） -->
    ${crayonSvg(96, 36, { rot: 68 + wob, s: 0.85, col: C.redUi })}
    <!-- 汗＆むずかしいラベル -->
    <path d="M 28 -44 Q 36 -56 38 -38 Q 38 -28 28 -30 Q 20 -34 28 -44 Z" fill="${C.blueUi}"/>
    ${badge('むずかしい〜！', { fill: C.redSoft, color: C.redUi, size: 24, pad: 16 }).replace('<rect', '<g transform="translate(115 -48)"><rect') + '</g>'}
  </g>`;
}

// 親指ピンチ図解（meaning右カード用：えんぴつ＆おはし）
function thumbPinchMiniSvg(cx, cy, t) {
  const s = 1 + Math.sin(t * 3.5) * 0.03;
  return `<g transform="translate(${cx} ${cy}) scale(${s.toFixed(3)})">
    <!-- 左：えんぴつをピンチ -->
    <g transform="translate(-165 0)">
      <rect x="-142" y="-36" width="284" height="72" rx="18" fill="${C.accentSoft}" opacity="0.65"/>
      <g transform="translate(-68 2) rotate(-24)">
        <rect x="-38" y="-7" width="68" height="14" rx="3" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
        <polygon points="30,-7 48,0 30,7" fill="#fbd7ba" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="41,-2.5 48,0 41,2.5" fill="#4a3529"/>
      </g>
      <circle cx="-64" cy="9" r="11" fill="#ffe3a8" stroke="${C.redUi}" stroke-width="3"/>
      <circle cx="-48" cy="-8" r="9.5" fill="#fbd7ba" stroke="#4a3529" stroke-width="2.8"/>
      ${text(58, 2, 'えんぴつ', { size: 25, w: 900, fill: C.ink })}
    </g>
    <!-- 右：おはしをピンチ -->
    <g transform="translate(165 0)">
      <rect x="-142" y="-36" width="284" height="72" rx="18" fill="${C.goldSoft}" opacity="0.75"/>
      <g transform="translate(-72 0)">
        <line x1="-44" y1="-14" x2="30" y2="1" stroke="#9a5c2a" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="-44" y1="14" x2="30" y2="7" stroke="#9a5c2a" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="40" cy="4" r="8" fill="${C.accent}"/>
      </g>
      <circle cx="-78" cy="4" r="10.5" fill="#ffe3a8" stroke="${C.redUi}" stroke-width="3"/>
      ${text(56, 2, 'おはし', { size: 25, w: 900, fill: C.ink })}
    </g>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    // メインのタイトルカード（大きめふりがな付き）
    out += pop(card(1260, 305, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの いいまわし', { fill: C.gold, color: C.ink, size: 30, pad: 26 }), { x: 0, y: -112 }) +
      rubyText(0, 24, '「猫の手も借りたい」', 'ねこのてもかりたい', { size: 86, rubySize: 32, fill: C.accent }) +
      text(0, 114, 'ほんとうに ネコが おてつだい できるのかな？', { size: 38, w: 900, fill: C.redUi }),
      t, cue(0), 920, 298);

    // 右上の「？」吹き出し
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.2, 1650, 232);

    // 右下エリア：山積みのお皿・洗濯物・おもちゃ＋毛づくろいするマイペース猫
    out += pop(
      card(680, 310, { fill: '#fff7e8', stroke: C.goldSoft, sw: 6 }) +
      busyPileSvg(-132, 32, t, 0.92) +
      catLickingSvg(184, 30, t, 0.92),
      t, cue(0) + 0.5, 1460, 650);

    // 左下エリア：うさぎのみみ（S）が登場して質問！
    out += kidShow('S', t, 285, 835, { s: 0.54, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 700, 645, 355, 655, 42);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：ほんとうの いみは どれかな？', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 155);
    const cur = curLine();
    const cards = [
      ['1', 'ネコは きようだから', 'てつだうと すぐ おわる', 'おてつだい めいじん？', iconQuiz1(0, -56, t, 0.96)],
      ['2', 'いそがしい ときは', 'ネコを なでて やすむ', 'ふわふわ きゅうけい？', iconQuiz2(0, -56, t, 0.96)],
      ['3', 'やくに たたないけど', 'かりたいくらい いそがしい', 'おおげさな たとえ？', iconQuiz3(0, -56, t, 0.94)],
    ];
    cards.forEach(([num, line1, line2, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 370 + i * 590, cy = 468;
      const inner = card(530, 442, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-202" cy="-162" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-202, -160, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 74, line1, { size: 34, w: 900, fill: C.ink }) +
        text(0, 124, line2, { size: 34, w: 900, fill: active ? C.redUi : C.ink }) +
        text(0, 178, sub, { size: 26, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 748, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 796, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. にんげんの て vs ネコの て 比較図解 ----------
SCENES.push({
  id: 'hand_compare',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('にんげんの て  vs  ネコの て', { fill: C.blueUi, size: 38, pad: 34 }), t, 0.2, 960, 146);

    // 左カード：人間の手（親指の対向 → ギュッと握る）
    const hlThumb = eo(prog(t, cue(1) + 0.3, 1.0));
    const doGrip = eio(prog(t, cue(2) + 0.2, 1.0));
    const leftInner = card(740, 490, { fill: '#fff', stroke: C.accentSoft, sw: 7 }) +
      g(badge('にんげんの て', { fill: C.accent, size: 30, pad: 26 }), { x: 0, y: -195 }) +
      humanHandDemoSvg(0, 16, t, { highlight: hlThumb, grip: doGrip }) +
      text(0, 200, doGrip > 0.5 ? 'ほうきも クレヨンも ギュッと つかめる！' : 'おやゆびが ほかの ゆびと むかいあうよ', { size: 28, w: 900, fill: C.accent });
    out += pop(leftInner, t, cue(1) - 0.2, 500, 442);

    // 右カード：猫の手（ぷにぷに肉球 → ほうきツルッ！ → ゴロンと昼寝）
    const showPaw = prog(t, cue(3) - 0.1, 0.5);
    const slipP = prog(t, cue(4) + 0.8, 1.6);
    const napP = eio(prog(t, cue(5) + 0.3, 0.9));

    let rightVisual = '';
    // ぷにぷに肉球フェーズ〜ほうきがすべるフェーズ
    const pawOp = 1 - napP;
    if (pawOp > 0.02) {
      let pv = '';
      // 猫の肉球（すべる直前にちょっと傾く）
      const pawRot = slipP > 0 && slipP < 0.7 ? Math.sin(slipP * Math.PI * 3) * 8 : 0;
      pv += catPawSvg(-20, 24, { s: 1.25, rot: pawRot });
      if (slipP <= 0.05) {
        // 肉球ぷにぷにキラキラ
        pv += g(badge('ぷにぷに にくきゅう', { fill: '#f398a0', color: '#fff', size: 26, pad: 20 }), { x: 168, y: -96, o: showPaw });
        pv += `<circle cx="-126" cy="-54" r="9" fill="${C.gold}" opacity="0.8"/>
               <circle cx="102" cy="-34" r="7" fill="${C.gold}" opacity="0.8"/>`;
      }
      // ほうきが近づいてツルッと床にすべり落ちる！
      const broomEnter = eo(prog(t, cue(4), 0.7));
      if (broomEnter > 0.01) {
        const bx = lerp(240, 20, broomEnter) + eo(slipP) * 95;
        const by = lerp(-40, 12, broomEnter) + Math.pow(slipP, 1.7) * 145;
        const brot = lerp(-18, -10, broomEnter) + eo(slipP) * 96;
        pv += broomSvg(bx, by, { rot: brot, s: 0.84 });
      }
      if (slipP > 0.18) {
        const sOp = clamp((slipP - 0.18) / 0.25);
        pv += g(
          `<path d="M 65 -28 Q 112 -8 124 44" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-dasharray="10 8" stroke-linecap="round"/>` +
          g(badge('ツルッ！', { fill: C.redUi, size: 32, pad: 22 }), { x: 178, y: -92 }),
          { o: sOp }
        );
      }
      rightVisual += `<g opacity="${pawOp.toFixed(2)}">${pv}</g>`;
    }
    // お昼寝フェーズ（落ちたほうき＋ゴロンと眠る猫）
    if (napP > 0.02) {
      let nv = '';
      nv += broomSvg(-125, 118, { rot: 82, s: 0.80 });
      nv += catSleepingSvg(58, 42, t, { s: 1.32, showZ: true, zCol: C.blueUi });
      nv += g(badge('ゴロンと おひるね…', { fill: C.blueUi, size: 26, pad: 20 }), { x: -158, y: -74, o: napP });
      rightVisual += `<g opacity="${napP.toFixed(2)}">${nv}</g>`;
    }

    const rightCaption = napP > 0.5
      ? 'おてつだいは むずかしいね！'
      : slipP > 0.2
        ? 'ツルッと すべって おちちゃった！'
        : 'ピンクの にくきゅうが とっても かわいい';

    const rightInner = card(740, 490, { fill: '#fff', stroke: C.redSoft, sw: 7 }) +
      g(badge('ネコの て', { fill: C.redUi, size: 30, pad: 26 }), { x: 0, y: -195 }) +
      rightVisual +
      text(0, 200, rightCaption, { size: 28, w: 900, fill: C.redUi });
    out += pop(rightInner, t, cue(3) - 0.2, 1345, 442);

    // しばいぬのまめ（B）が右下から登場！
    out += kidShow('B', t, 1795, 838, { s: 0.50, start: cue(5) + 0.4, n: 0, bubble: false });
    out += talkBubble('B', 1390, 762, 1735, 725, 36);
    return out;
  },
});

// ---------- 4. ことばのひみつ＆親も「へえ！」（S→K登場） ----------
SCENES.push({
  id: 'meaning',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばの ひみつ ＆ おとなも「へえ！」', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 140);

    // 左カード：ユーモアたっぷりの大げさなたとえ（下端 y=612 にして下のキャラと完全に分離）
    const leftCard = card(780, 418, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ユーモア たっぷりの たとえ', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -160 }) +
      // かわいいミニ図解（大忙しマーク → ネコのて）
      `<g transform="translate(0 -66)">
        <rect x="-272" y="-34" width="248" height="68" rx="18" fill="${C.redSoft}"/>
        ${text(-148, 2, 'ちょう いそがしい！', { size: 24, w: 900, fill: C.redUi })}
        ${arrow(-8, 0, 62, 0, { color: C.ochre, width: 8, head: 18, progress: eo(prog(t, cue(1), 0.8)) })}
        <g transform="translate(136 2)">${catPawSvg(0, 0, { s: 0.46 })}</g>
        ${text(234, 2, 'ネコの て', { size: 26, w: 900, fill: C.ink })}
      </g>` +
      text(0, 20, 'ふだんなら たのまない ネコの て まで', { size: 31, w: 700, fill: C.ink }) +
      text(0, 66, 'かりたいくらい', { size: 31, w: 700, fill: C.ink }) +
      text(0, 122, '「とっても いそがしい！」', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 174, 'えどじだいから つかわれている ことばだよ', { size: 25, w: 700, fill: C.muted });
    out += pop(leftCard, t, cue(0), 510, 403);

    // 右カード：親も「へえ！」豆知識（対向性母指）
    const rightCard = card(780, 418, { fill: '#fff', stroke: C.accentSoft, sw: 8 }) +
      g(badge('おやゆびの ひみつ', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -160 }) +
      rubyText(0, -60, '対向性母指', 'たいこうせいぼし', { size: 52, rubySize: 22, fill: C.accent }) +
      thumbPinchMiniSvg(0, 30, t) +
      text(0, 114, 'にんげんの おやゆびは ほかの ゆびと むかいあうよ', { size: 27, w: 700, fill: C.ink }) +
      text(0, 162, 'だから えんぴつも おはしも ギュッと にぎれる！', { size: 28, w: 900, fill: C.ochre });
    out += pop(rightCard, t, cue(2) - 0.1, 1410, 403);

    // うさぎのみみ（S）が左下に登場（耳の先端 y=858-508*0.43=640 > カード下端 612！）
    out += kidShow('S', t, 200, 858, { s: 0.43, start: cue(2) + 0.5, n: 0, bubble: false });
    out += talkBubble('S', 595, 756, 262, 732, 38);

    // ふくろうのはかせ（K）が右下に登場！
    out += kidShow('K', t, 1715, 848, { s: 0.58, start: cue(4) + 0.3, n: 1, bubble: false });
    out += talkBubble('K', 1305, 745, 1650, 732, 38);
    return out;
  },
});

// ---------- 5. せいかい と「きょうのチャレンジ」 ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    // Part A：せいかい発表（3番！）
    const aO = 1 - prog(t, cue(1) - 0.5, 0.45);
    if (aO > 0) {
      let a = pop(card(1440, 210, { stroke: C.accentSoft, sw: 6 }) +
        `<circle cx="-620" cy="0" r="54" fill="${C.accent}"/>` +
        text(-620, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        catPawSvg(-470, 8, { s: 0.82 }) +
        text(-370, -26, 'ネコの ては やくに たたないけど、', { size: 42, w: 900, anchor: 'start', fill: C.ink }) +
        text(-370, 34, 'それでも かりたいくらい ちょう いそがしい！', { size: 42, w: 900, anchor: 'start', fill: C.redUi }),
        t, 0.2, 960, 355);
      // 3番の丸（960 - 620 = 340, 355）の中心にぴったり合わせて「せいかい！」の赤丸
      const ring = prog(t, 0.65, 0.5);
      a += g(`<circle r="68" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -130, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 340, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['ネコのては ぷにぷに', C.redUi],
        ['それでも かりたいくらい いそがしい', C.accent],
        ['おやゆびは すごい！', C.gold],
      ], t, 960, 625, { size: 34, gap: 30, start: 1.35, step: 0.5 });
      out += g(a, { o: aO });
    }

    // Part B：きょうのチャレンジ！
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 160);
      // チャレンジ①：おやゆびを手のひらにかくす
      b += pop(card(740, 440, { stroke: C.blueSoft, sw: 7 }) +
        handTuckThumbSvg(18, -44, t, 1.18) +
        text(0, 96, '① おやゆびを てのひらに', { size: 36, w: 900, fill: C.ink }) +
        text(0, 150, 'かくしてみよう！', { size: 38, w: 900, fill: C.accent }),
        t, cue(2), 535, 475);
      // チャレンジ②：のこりの4本でコップやクレヨンを持てるか試そう
      b += pop(card(740, 440, { stroke: C.redSoft, sw: 7 }) +
        fourFingerChallengeSvg(0, -44, t, 1.12) +
        text(0, 96, '② のこりの 4ほんで コップや', { size: 34, w: 900, fill: C.ink }) +
        text(0, 150, 'クレヨンを もてるか ためそう！', { size: 34, w: 900, fill: C.redUi }),
        t, cue(3), 1385, 475);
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
      t, 0.3, 960, 345);
    out += g(badge(EPISODE_NO + ' ｜ ねこのてもかりたい', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 448, o: prog(t, 0.7, 0.4) });
    out += g(text(0, 0, 'ことばの ふしぎ、いっしょに のぞこう！', { size: 44, w: 700, fill: '#e8f5ef' }), { x: 960, y: 542, o: prog(t, 0.9, 0.5) });
    out += g(text(0, 0, 'さんこうしりょう・しゅってんは がいようらんに まとめています', { size: 30, w: 700, fill: '#cce7dc' }), { x: 960, y: 668, o: prog(t, 1.5, 0.5) });

    // 下の中央にちょこんとお昼寝する小さなネコ
    out += pop(catSleepingSvg(0, 0, t, { s: 1.0, showZ: true, zCol: '#e8f5ef' }), t, 1.3, 1020, 945);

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
