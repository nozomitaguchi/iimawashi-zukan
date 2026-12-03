// みぢかなことば図鑑のオリジナルキャラクター
// うさぎの「みみ」(S)・しばいぬの「まめ」(B)・ふくろうの「はかせ」(K)
// どれも足もと（0,0）を基準に描く。t は秒（まばたき・ゆれ・口パク用）。

const CH = {
  line: '#4a3529',
  // うさぎのみみ
  rabFur: '#fffaf2', rabShade: '#f3e7d5', rabEar: '#f7b9b2', cheek: '#f4a298',
  rabDress: '#e2725b', rabDressDark: '#c95c46', rabCollar: '#fffaf0', ribbon: '#e5a42a',
  // しばいぬのまめ
  shibaFur: '#df9b52', shibaDark: '#c47e39', shibaCream: '#fff4e0',
  scarf: '#2e8b6e', scarfDark: '#236e56', nose: '#3f2a1f',
  // ふくろうのはかせ
  owlBody: '#8d6341', owlDark: '#704c30', owlBelly: '#f7ebd4', owlScallop: '#d8be98',
  beak: '#e5a42a', glasses: '#d48d1f', bow: '#2e8b6e',
};

// 目：mode = 'open' | 'smile' | 'wide' | 'closed'
function chEyes(cx, cy, gap, t, mode = 'open', look = [0, 0], blinkSeed = 0) {
  const blink = [1.4, 4.1, 7.0, 10.2, 13.5, 16.7].some(
    b => ((t + blinkSeed) % 18) > b && ((t + blinkSeed) % 18) < b + 0.13
  );
  const m = blink ? 'closed' : mode;
  let o = '';
  [-1, 1].forEach(sd => {
    const x = cx + sd * gap, y = cy;
    if (m === 'closed') {
      o += `<path d="M ${x - 11} ${y} Q ${x} ${y + 6} ${x + 11} ${y}" fill="none" stroke="${CH.line}" stroke-width="5" stroke-linecap="round"/>`;
    } else if (m === 'smile') {
      o += `<path d="M ${x - 13} ${y + 4} Q ${x} ${y - 11} ${x + 13} ${y + 4}" fill="none" stroke="${CH.line}" stroke-width="5.5" stroke-linecap="round"/>`;
    } else {
      const r = m === 'wide' ? 14 : 11.5;
      o += `<ellipse cx="${x + look[0]}" cy="${y + look[1]}" rx="${r * 0.86}" ry="${r * 1.08}" fill="${CH.line}"/>`;
      o += `<circle cx="${x + look[0] + 3.5}" cy="${y + look[1] - 4.5}" r="${r * 0.34}" fill="#fff"/>`;
      o += `<circle cx="${x + look[0] - 3}" cy="${y + look[1] + 4}" r="${r * 0.16}" fill="#fff" opacity="0.8"/>`;
    }
  });
  return o;
}

// 動物キャラの口：mode = 'smile' | 'open' | 'o' | 'flat'、talk > 0 で口パク
function chAnimalMouth(cx, cy, t, mode = 'smile', talk = 0) {
  if (talk > 0) {
    const k = 0.5 + 0.5 * Math.sin(t * 21) * Math.sin(t * 8.9);
    const h = 6 + 14 * Math.abs(k) * talk;
    return `<ellipse cx="${cx}" cy="${cy + 7}" rx="12" ry="${h / 2 + 2}" fill="#9c423a"/>`
      + `<path d="M ${cx - 14} ${cy} Q ${cx - 7} ${cy + 7} ${cx} ${cy} Q ${cx + 7} ${cy + 7} ${cx + 14} ${cy}" fill="none" stroke="${CH.line}" stroke-width="4.5" stroke-linecap="round"/>`;
  }
  if (mode === 'open') {
    return `<path d="M ${cx - 14} ${cy + 2} Q ${cx} ${cy + 26} ${cx + 14} ${cy + 2} Z" fill="#9c423a"/>`
      + `<path d="M ${cx - 7} ${cy + 13} Q ${cx} ${cy + 8} ${cx + 7} ${cy + 13}" fill="#f09286"/>`
      + `<path d="M ${cx - 15} ${cy} Q ${cx - 7} ${cy + 8} ${cx} ${cy} Q ${cx + 7} ${cy + 8} ${cx + 15} ${cy}" fill="none" stroke="${CH.line}" stroke-width="4.5" stroke-linecap="round"/>`;
  }
  if (mode === 'o') {
    return `<ellipse cx="${cx}" cy="${cy + 7}" rx="8" ry="10" fill="#9c423a"/>`;
  }
  if (mode === 'flat') {
    return `<path d="M ${cx - 10} ${cy + 4} L ${cx + 10} ${cy + 4}" stroke="${CH.line}" stroke-width="4.5" stroke-linecap="round"/>`;
  }
  return `<path d="M ${cx - 15} ${cy + 1} Q ${cx - 7} ${cy + 10} ${cx} ${cy + 1} Q ${cx + 7} ${cy + 10} ${cx + 15} ${cy + 1}" fill="none" stroke="${CH.line}" stroke-width="4.5" stroke-linecap="round"/>`;
}

// ---------- うさぎの「みみ」(S) ----------
// pose = 'stand' | 'point' | 'think' | 'wave' | 'cheer' | 'pointL' | 'shrug' | 'jump'
function rabbit(t, { pose = 'stand', eyes = 'open', mouth = 'smile', talk = 0, look = [0, 0], hop = 0 } = {}) {
  const bob = Math.sin(t * 2.4) * 3 - hop;
  const earSway = Math.sin(t * 2.6) * 5 + (pose === 'cheer' || pose === 'jump' ? 6 : 0);
  const armL = { stand: 22, point: 22, think: 22, wave: 22, cheer: 148, pointL: 112, shrug: 74, jump: 136 }[pose] ?? 22;
  const armR = { stand: -22, point: -112, think: -138, wave: -148 + Math.sin(t * 9) * 18, cheer: -148, pointL: -22, shrug: -74, jump: -136 }[pose] ?? -22;
  const arm = (x, y, ang) => `<g transform="translate(${x} ${y}) rotate(${ang})">
    <rect x="-15" y="-6" width="30" height="76" rx="15" fill="${CH.rabFur}" stroke="${CH.line}" stroke-width="4.5"/>
    <rect x="-18" y="-10" width="36" height="32" rx="14" fill="${CH.rabDress}" stroke="${CH.line}" stroke-width="4.5"/>
  </g>`;

  return `<g transform="translate(0 ${bob.toFixed(1)})">
    <!-- まるいしっぽ -->
    <circle cx="-64" cy="-102" r="24" fill="${CH.rabFur}" stroke="${CH.line}" stroke-width="4.5"/>
    <!-- 足 -->
    <ellipse cx="-26" cy="-18" rx="22" ry="16" fill="${CH.rabFur}" stroke="${CH.line}" stroke-width="4.5"/>
    <ellipse cx="26" cy="-18" rx="22" ry="16" fill="${CH.rabFur}" stroke="${CH.line}" stroke-width="4.5"/>
    <rect x="-38" y="-82" width="26" height="62" rx="13" fill="${CH.rabFur}" stroke="${CH.line}" stroke-width="4.5"/>
    <rect x="12" y="-82" width="26" height="62" rx="13" fill="${CH.rabFur}" stroke="${CH.line}" stroke-width="4.5"/>
    <!-- 腕（うしろ） -->
    ${arm(-50, -212, armL)}
    <!-- ワンピース -->
    <path d="M -46 -228 Q 0 -240 46 -228 L 80 -82 Q 0 -64 -80 -82 Z" fill="${CH.rabDress}" stroke="${CH.line}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M -78 -86 Q 0 -68 78 -86 L 75 -98 Q 0 -82 -75 -98 Z" fill="${CH.rabDressDark}"/>
    <!-- えりとボタン -->
    <path d="M -40 -226 Q -20 -200 0 -216 Q 20 -200 40 -226 Q 0 -240 -40 -226 Z" fill="${CH.rabCollar}" stroke="${CH.line}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="0" cy="-192" r="7" fill="${CH.ribbon}" stroke="${CH.line}" stroke-width="3"/>
    <circle cx="0" cy="-162" r="7" fill="${CH.ribbon}" stroke="${CH.line}" stroke-width="3"/>
    <!-- 腕（まえ） -->
    ${arm(50, -212, armR)}
    <!-- 頭 -->
    <g transform="translate(0 -318)">
      <!-- みみ（左） -->
      <g transform="translate(-36 -62) rotate(${(-10 - earSway).toFixed(1)})">
        <ellipse cx="0" cy="-58" rx="24" ry="70" fill="${CH.rabFur}" stroke="${CH.line}" stroke-width="4.5"/>
        <ellipse cx="0" cy="-54" rx="12" ry="48" fill="${CH.rabEar}"/>
      </g>
      <!-- みみ（右） -->
      <g transform="translate(36 -62) rotate(${(10 + earSway).toFixed(1)})">
        <ellipse cx="0" cy="-58" rx="24" ry="70" fill="${CH.rabFur}" stroke="${CH.line}" stroke-width="4.5"/>
        <ellipse cx="0" cy="-54" rx="12" ry="48" fill="${CH.rabEar}"/>
      </g>
      <!-- やまぶき色のリボン -->
      <g transform="translate(46 -68) rotate(18)">
        <path d="M 0 0 L -24 -14 Q -30 0 -24 14 Z" fill="${CH.ribbon}" stroke="${CH.line}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M 0 0 L 24 -14 Q 30 0 24 14 Z" fill="${CH.ribbon}" stroke="${CH.line}" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="0" cy="0" r="8" fill="#f5c956" stroke="${CH.line}" stroke-width="3.5"/>
      </g>
      <!-- 顔 -->
      <ellipse cx="0" cy="0" rx="92" ry="80" fill="${CH.rabFur}" stroke="${CH.line}" stroke-width="4.5"/>
      <!-- ほっぺ -->
      <ellipse cx="-54" cy="22" rx="16" ry="11" fill="${CH.cheek}" opacity="0.65"/>
      <ellipse cx="54" cy="22" rx="16" ry="11" fill="${CH.cheek}" opacity="0.65"/>
      ${chEyes(0, -2, 34, t, eyes, look, 0)}
      <!-- はな -->
      <path d="M -8 10 L 8 10 L 0 19 Z" fill="#ec8d84" stroke="${CH.line}" stroke-width="2.5" stroke-linejoin="round"/>
      ${chAnimalMouth(0, 21, t, mouth, talk)}
    </g>
  </g>`;
}

// ---------- しばいぬの「まめ」(B) ----------
// pose = 'stand' | 'point' | 'jump' | 'cheer' | 'wave' | 'think' | 'pointL' | 'shrug'
function shiba(t, { pose = 'stand', eyes = 'open', mouth = 'smile', talk = 0, look = [0, 0], hop = 0 } = {}) {
  const bob = Math.sin(t * 2.8 + 1) * 3 - hop;
  const wag = Math.sin(t * (talk > 0 || pose === 'cheer' || pose === 'jump' ? 11 : 4.2)) * 14;
  const armL = { stand: 24, point: 24, jump: 140, cheer: 150, wave: 24, think: 24, pointL: 114, shrug: 74 }[pose] ?? 24;
  const armR = { stand: -24, point: -114, jump: -140, cheer: -150, wave: -148 + Math.sin(t * 9) * 18, think: -136, pointL: -24, shrug: -74 }[pose] ?? -24;
  const arm = (x, y, ang) => `<g transform="translate(${x} ${y}) rotate(${ang})">
    <rect x="-15" y="-6" width="30" height="66" rx="15" fill="${CH.shibaFur}" stroke="${CH.line}" stroke-width="4.5"/>
    <ellipse cx="0" cy="54" rx="13" ry="10" fill="${CH.shibaCream}"/>
  </g>`;

  return `<g transform="translate(0 ${bob.toFixed(1)})">
    <!-- くるんとしっぽ -->
    <g transform="translate(56 -92) rotate(${wag.toFixed(1)})">
      <path d="M 0 0 C 34 -4 52 -32 34 -56 C 18 -74 -10 -56 -2 -34 C 4 -20 20 -26 16 -40" fill="${CH.shibaFur}" stroke="${CH.line}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <!-- 足 -->
    <ellipse cx="-26" cy="-16" rx="22" ry="15" fill="${CH.shibaCream}" stroke="${CH.line}" stroke-width="4.5"/>
    <ellipse cx="26" cy="-16" rx="22" ry="15" fill="${CH.shibaCream}" stroke="${CH.line}" stroke-width="4.5"/>
    <rect x="-38" y="-76" width="26" height="58" rx="13" fill="${CH.shibaFur}" stroke="${CH.line}" stroke-width="4.5"/>
    <rect x="12" y="-76" width="26" height="58" rx="13" fill="${CH.shibaFur}" stroke="${CH.line}" stroke-width="4.5"/>
    <!-- 腕（うしろ） -->
    ${arm(-52, -182, armL)}
    <!-- 胴体 -->
    <ellipse cx="0" cy="-130" rx="64" ry="74" fill="${CH.shibaFur}" stroke="${CH.line}" stroke-width="4.5"/>
    <ellipse cx="0" cy="-120" rx="42" ry="52" fill="${CH.shibaCream}"/>
    <!-- 腕（まえ） -->
    ${arm(52, -182, armR)}
    <!-- 松葉グリーンのスカーフ（バンダナ） -->
    <path d="M -52 -198 Q 0 -178 52 -198 L 44 -176 Q 0 -142 -44 -176 Z" fill="${CH.scarf}" stroke="${CH.line}" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="0" cy="-174" r="7" fill="#fffaf0" opacity="0.85"/>
    <circle cx="-22" cy="-182" r="5" fill="#fffaf0" opacity="0.7"/>
    <circle cx="22" cy="-182" r="5" fill="#fffaf0" opacity="0.7"/>
    <!-- 頭 -->
    <g transform="translate(0 -276)">
      <!-- さんかく耳（左） -->
      <path d="M -72 -32 L -78 -98 L -22 -64 Z" fill="${CH.shibaFur}" stroke="${CH.line}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M -64 -42 L -68 -82 L -34 -60 Z" fill="${CH.shibaCream}"/>
      <!-- さんかく耳（右） -->
      <path d="M 72 -32 L 78 -98 L 22 -64 Z" fill="${CH.shibaFur}" stroke="${CH.line}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 64 -42 L 68 -82 L 34 -60 Z" fill="${CH.shibaCream}"/>
      <!-- 顔ベース -->
      <ellipse cx="0" cy="0" rx="90" ry="76" fill="${CH.shibaFur}" stroke="${CH.line}" stroke-width="4.5"/>
      <!-- 柴犬の白いほっぺ＆くちもと -->
      <path d="M -86 10 Q -68 -10 -34 2 Q 0 14 34 2 Q 68 -10 86 10 Q 82 54 44 68 Q 0 78 -44 68 Q -82 54 -86 10 Z" fill="${CH.shibaCream}"/>
      <!-- まろ眉 -->
      <ellipse cx="-32" cy="-30" rx="12" ry="7.5" fill="${CH.shibaCream}" transform="rotate(-8 -32 -30)"/>
      <ellipse cx="32" cy="-30" rx="12" ry="7.5" fill="${CH.shibaCream}" transform="rotate(8 32 -30)"/>
      <!-- ほっぺ -->
      <ellipse cx="-56" cy="24" rx="14" ry="9" fill="${CH.cheek}" opacity="0.55"/>
      <ellipse cx="56" cy="24" rx="14" ry="9" fill="${CH.cheek}" opacity="0.55"/>
      ${chEyes(0, -4, 34, t, eyes, look, 2.3)}
      <!-- はな -->
      <ellipse cx="0" cy="12" rx="11" ry="8" fill="${CH.nose}"/>
      <ellipse cx="-3" cy="9" rx="3" ry="2" fill="#fff" opacity="0.6"/>
      ${chAnimalMouth(0, 24, t, mouth, talk)}
    </g>
  </g>`;
}

// ---------- ふくろうの「はかせ」(K) ----------
// holdBook: true で小さな「ことばの絵本」を持つ
function owl(t, { holdBook = true, eyes = 'open', mouth = 'smile', talk = 0, look = [0, 0], hop = 0 } = {}) {
  const bob = Math.sin(t * 2.0 + 0.5) * 3 - hop;
  const wingFlap = Math.sin(t * (talk > 0 ? 7.5 : 2.3)) * (talk > 0 ? 10 : 4);
  const beakOpen = talk > 0 ? 5 + Math.abs(Math.sin(t * 18)) * 9 : (mouth === 'open' ? 10 : 0);

  const book = holdBook ? `<g transform="translate(88 -118) rotate(-12)">
    <rect x="-40" y="-30" width="80" height="60" rx="10" fill="${CH.bow}" stroke="${CH.line}" stroke-width="4"/>
    <rect x="-32" y="-23" width="29" height="46" rx="4" fill="#fffaf0"/>
    <rect x="3" y="-23" width="29" height="46" rx="4" fill="#fffaf0"/>
    <path d="M -25 -10 H -9 M -25 2 H -9 M -25 14 H -13 M 10 -10 H 26 M 10 2 H 26 M 10 14 H 20" stroke="${CH.bow}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 16 -23 L 16 -4 L 22 -10 L 28 -4 L 28 -23 Z" fill="#e2725b"/>
  </g>` : '';

  return `<g transform="translate(0 ${bob.toFixed(1)})">
    <!-- 足（ちょこんと3本ゆび） -->
    <g stroke="${CH.line}" stroke-width="4" stroke-linecap="round" fill="none">
      <path d="M -32 -18 L -42 -2 M -32 -18 L -32 -2 M -32 -18 L -22 -2" stroke="${CH.beak}" stroke-width="8"/>
      <path d="M 32 -18 L 22 -2 M 32 -18 L 32 -2 M 32 -18 L 42 -2" stroke="${CH.beak}" stroke-width="8"/>
    </g>
    <!-- はね（左・右） -->
    <g transform="translate(-82 -142) rotate(${(12 + wingFlap).toFixed(1)})">
      <ellipse cx="-14" cy="24" rx="28" ry="62" fill="${CH.owlDark}" stroke="${CH.line}" stroke-width="4.5"/>
    </g>
    <g transform="translate(82 -142) rotate(${(-12 - wingFlap).toFixed(1)})">
      <ellipse cx="14" cy="24" rx="28" ry="62" fill="${CH.owlDark}" stroke="${CH.line}" stroke-width="4.5"/>
    </g>
    <!-- まるい体 -->
    <ellipse cx="0" cy="-140" rx="92" ry="120" fill="${CH.owlBody}" stroke="${CH.line}" stroke-width="4.5"/>
    <!-- みみばね -->
    <path d="M -72 -224 L -88 -276 L -34 -244 Z" fill="${CH.owlDark}" stroke="${CH.line}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M 72 -224 L 88 -276 L 34 -244 Z" fill="${CH.owlDark}" stroke="${CH.line}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- おなかのクリーム羽＆もよう -->
    <ellipse cx="0" cy="-108" rx="64" ry="74" fill="${CH.owlBelly}"/>
    <g fill="none" stroke="${CH.owlScallop}" stroke-width="4.5" stroke-linecap="round">
      <path d="M -34 -128 Q -22 -116 -10 -128 M 10 -128 Q 22 -116 34 -128"/>
      <path d="M -44 -98 Q -32 -86 -20 -98 M -12 -98 Q 0 -86 12 -98 M 20 -98 Q 32 -86 44 -98"/>
      <path d="M -28 -68 Q -16 -56 -4 -68 M 4 -68 Q 16 -56 28 -68"/>
    </g>
    <!-- ちょうネクタイ -->
    <g transform="translate(0 -150)">
      <path d="M 0 0 L -24 -12 L -24 12 Z" fill="${CH.bow}" stroke="${CH.line}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M 0 0 L 24 -12 L 24 12 Z" fill="${CH.bow}" stroke="${CH.line}" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="7" fill="#3da584" stroke="${CH.line}" stroke-width="3.5"/>
    </g>
    <!-- 顔の羽まわりの丸 -->
    <circle cx="-36" cy="-196" r="36" fill="${CH.owlBelly}"/>
    <circle cx="36" cy="-196" r="36" fill="${CH.owlBelly}"/>
    <!-- 目 -->
    ${chEyes(0, -196, 36, t, eyes, look, 4.1)}
    <!-- まるメガネ -->
    <g fill="none" stroke="${CH.glasses}" stroke-width="5.5">
      <circle cx="-36" cy="-196" r="31"/>
      <circle cx="36" cy="-196" r="31"/>
      <line x1="-5" y1="-196" x2="5" y2="-196"/>
    </g>
    <!-- くちばし -->
    <path d="M -13 -180 L 13 -180 L 0 -164 Z" fill="${CH.beak}" stroke="${CH.line}" stroke-width="3.5" stroke-linejoin="round"/>
    ${beakOpen > 1 ? `<path d="M -9 -171 L 9 -171 L 0 ${(-162 + beakOpen).toFixed(1)} Z" fill="#c96b2c" stroke="${CH.line}" stroke-width="3" stroke-linejoin="round"/>` : ''}
    ${book}
  </g>`;
}
