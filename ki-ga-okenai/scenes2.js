// みぢかなことば図鑑 第21話：「気が置けない」って、なかがいいこと？こわいこと？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第21話 専用のSVGパーツ ----------

// ぷっくりかわいいハート
function heartSvg(cx, cy, s = 1, fill = '#eb728c', o = 1) {
  if (o <= 0.01) return '';
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${s.toFixed(3)})" opacity="${clamp(o).toFixed(2)}">
    <path d="M 0 18 C -4 14 -26 -2 -26 -16 C -26 -27 -17 -34 -8 -34 C -2 -34 0 -29 0 -26 C 0 -29 2 -34 8 -34 C 17 -34 26 -27 26 -16 C 26 -2 4 14 0 18 Z" fill="${fill}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}

// 4つ星きらきら
function sparkleStar(cx, cy, r = 14, fill = C.gold, o = 1) {
  if (o <= 0.01 || r <= 0.5) return '';
  const k = r * 0.28;
  return `<path d="M ${cx} ${cy - r} Q ${cx + k} ${cy - k} ${cx + r} ${cy} Q ${cx + k} ${cy + k} ${cx} ${cy + r} Q ${cx - k} ${cy + k} ${cx - r} ${cy} Q ${cx - k} ${cy - k} ${cx} ${cy - r} Z" fill="${fill}" opacity="${clamp(o).toFixed(2)}"/>`;
}

// 絵本タッチのかわいいともだちキャラ（style: 'girl' | 'boy', mood: 'smile' | 'laugh' | 'shy' | 'nervous', arm: 'down' | 'shy' | 'highfiveL' | 'highfiveR' | 'cheer'）
function friendSvg(cx, cy, t, { style = 'girl', shirt = '#e5877b', hair = '#5a3d2e', mood = 'smile', arm = 'down', s = 1, hop = 0 } = {}) {
  const bob = Math.sin(t * 3.2 + (style === 'girl' ? 0 : 1.7)) * 2.5;
  // 腕（shy の手は胴体の前に描く）
  let arms = '';
  let frontHands = '';
  if (arm === 'shy') {
    arms = `<path d="M -25 14 Q -24 30 -10 30" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <path d="M 25 14 Q 24 30 10 30" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>`;
    frontHands = `<circle cx="-8" cy="30" r="7.5" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>
      <circle cx="8" cy="30" r="7.5" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>`;
  } else if (arm === 'highfiveR') {
    arms = `<path d="M -26 14 Q -36 30 -32 42" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="-32" cy="44" r="7" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>
      <path d="M 24 12 Q 40 -8 48 -28" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="50" cy="-32" r="8" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>`;
  } else if (arm === 'highfiveL') {
    arms = `<path d="M 26 14 Q 36 30 32 42" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="32" cy="44" r="7" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>
      <path d="M -24 12 Q -40 -8 -48 -28" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="-50" cy="-32" r="8" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>`;
  } else if (arm === 'cheer') {
    arms = `<path d="M -24 12 Q -42 -6 -44 -24" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="-44" cy="-27" r="7.5" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>
      <path d="M 24 12 Q 42 -6 44 -24" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="44" cy="-27" r="7.5" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>`;
  } else {
    arms = `<path d="M -26 14 Q -36 28 -32 42" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="-32" cy="44" r="7" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>
      <path d="M 26 14 Q 36 28 32 42" fill="none" stroke="${shirt}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="32" cy="44" r="7" fill="#fde0c8" stroke="#4a3529" stroke-width="3"/>`;
  }

  // 後ろ髪（ボブ）
  const backHair = style === 'girl'
    ? `<path d="M -38 -40 C -44 -14 -42 6 -28 12 L 28 12 C 42 6 44 -14 38 -40 C 34 -68 -34 -68 -38 -40 Z" fill="${hair}" stroke="#4a3529" stroke-width="4"/>`
    : '';
  // 前髪＋頭頂部
  const frontHair = style === 'girl'
    ? `<path d="M -35 -36 C -35 -68 35 -68 35 -36 C 24 -48 12 -46 4 -38 C -4 -48 -18 -48 -35 -36 Z" fill="${hair}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
       <circle cx="24" cy="-56" r="7" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>`
    : `<path d="M -35 -36 C -36 -70 36 -70 35 -36 C 22 -52 10 -44 0 -49 C -10 -44 -22 -52 -35 -36 Z" fill="${hair}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>`;

  // 目と口
  let face = '';
  if (mood === 'laugh') {
    face = `<path d="M -18 -30 Q -12 -39 -6 -30" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
      <path d="M 6 -30 Q 12 -39 18 -30" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
      <path d="M -10 -16 Q 0 -4 10 -16 Z" fill="#e06f78" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>`;
  } else if (mood === 'shy') {
    face = `<circle cx="-12" cy="-30" r="4.2" fill="#4a3529"/><circle cx="12" cy="-30" r="4.2" fill="#4a3529"/>
      <path d="M -17 -40 L -8 -37 M 17 -40 L 8 -37" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
      <path d="M -7 -15 Q 0 -18 7 -15" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 28 -44 C 24 -36 26 -30 30 -30 C 34 -30 35 -36 28 -44 Z" fill="#6cc2ef" stroke="#3c82ad" stroke-width="2"/>`;
  } else if (mood === 'nervous') {
    face = `<circle cx="-12" cy="-30" r="5" fill="#fff" stroke="#4a3529" stroke-width="3"/>
      <circle cx="-12" cy="-30" r="2.2" fill="#4a3529"/>
      <circle cx="12" cy="-30" r="5" fill="#fff" stroke="#4a3529" stroke-width="3"/>
      <circle cx="12" cy="-30" r="2.2" fill="#4a3529"/>
      <path d="M -18 -41 L -6 -38 M 18 -41 L 6 -38" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
      <path d="M -9 -14 Q -4 -19 0 -14 Q 4 -9 9 -14" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>`;
  } else {
    face = `<circle cx="-12" cy="-30" r="4.8" fill="#4a3529"/><circle cx="-13.5" cy="-32" r="1.6" fill="#fff"/>
      <circle cx="12" cy="-30" r="4.8" fill="#4a3529"/><circle cx="10.5" cy="-32" r="1.6" fill="#fff"/>
      <path d="M -8 -16 Q 0 -8 8 -16" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>`;
  }

  return `<g transform="translate(${cx.toFixed(1)} ${(cy - hop + bob).toFixed(1)}) scale(${s})">
    ${backHair}
    ${arms}
    <path d="M -27 6 Q -30 48 -18 52 L 18 52 Q 30 48 27 6 Q 0 -4 -27 6 Z" fill="${shirt}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -11 3 Q 0 13 11 3" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"/>
    ${frontHands}
    <circle cx="0" cy="-32" r="34" fill="#fde0c8" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="-20" cy="-22" rx="6.5" ry="4" fill="#f5a2ad" opacity="0.72"/>
    <ellipse cx="20" cy="-22" rx="6.5" ry="4" fill="#f5a2ad" opacity="0.72"/>
    ${face}
    ${frontHair}
  </g>`;
}

// アイコン1：なかよしハイタッチ＋ハート（クイズ1番・せいかいカード用）
function iconFriendsHighFive(cx, cy, t, s = 1) {
  const pulse = 1 + Math.sin(t * 5) * 0.08;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="54" rx="110" ry="18" fill="${C.accentSoft}" opacity="0.85"/>
    ${friendSvg(-56, 4, t, { style: 'girl', shirt: '#eb8378', hair: '#6b4531', mood: 'laugh', arm: 'highfiveR', s: 0.92 })}
    ${friendSvg(56, 4, t, { style: 'boy', shirt: C.accent, hair: '#4a3529', mood: 'laugh', arm: 'highfiveL', s: 0.92 })}
    ${sparkleStar(0, -34, 18 * pulse, C.gold, 0.95)}
    ${heartSvg(0, -64 + Math.sin(t * 4) * 4, 0.62, '#eb728c', 0.95)}
    ${heartSvg(-96, -52 + Math.cos(t * 3.5) * 4, 0.42, '#f29cb0', 0.85)}
    ${heartSvg(96, -50 + Math.sin(t * 3.8) * 4, 0.42, '#f29cb0', 0.85)}
  </g>`;
}

// アイコン2：ゆだんできない・ドキドキ（クイズ2番用）
function iconNervousAlert(cx, cy, t, s = 1) {
  const sh = Math.sin(t * 14) * 2.5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="56" rx="88" ry="16" fill="${C.redSoft}" opacity="0.8"/>
    <g transform="translate(${sh.toFixed(1)} 0)">
      ${friendSvg(-12, 8, t, { style: 'boy', shirt: C.blueUi, hair: '#4a3529', mood: 'nervous', arm: 'shy', s: 0.96 })}
      <path d="M -64 -42 C -69 -32 -66 -24 -61 -24 C -56 -24 -55 -32 -64 -42 Z" fill="#6cc2ef" stroke="#3c82ad" stroke-width="2.5"/>
      <path d="M 38 -36 C 34 -28 36 -22 40 -22 C 44 -22 45 -28 38 -36 Z" fill="#6cc2ef" stroke="#3c82ad" stroke-width="2.5"/>
    </g>
    <g transform="translate(64 -34) rotate(${(Math.sin(t * 6) * 5).toFixed(1)})">
      <circle cx="0" cy="0" r="32" fill="${C.redUi}" stroke="#fff" stroke-width="5"/>
      ${text(0, 3, '！', { size: 42, w: 900, fill: '#fff', ls: 0 })}
    </g>
  </g>`;
}

// アイコン3：にもつがあふれるおへや（クイズ3番用）
function iconOverflowRoom(cx, cy, t, s = 1) {
  const wob = Math.sin(t * 3.6) * 3;
  const box = (x, y, w, h, rot = 0, col = '#d9a466') =>
    `<g transform="translate(${x} ${y}) rotate(${rot})">
      <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="7" fill="${col}" stroke="#7a5124" stroke-width="4"/>
      <line x1="${-w / 2 + 4}" y1="0" x2="${w / 2 - 4}" y2="0" stroke="#f1d3a8" stroke-width="5"/>
      <line x1="0" y1="${-h / 2 + 4}" x2="0" y2="${h / 2 - 4}" stroke="#f1d3a8" stroke-width="5"/>
    </g>`;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-98" y="-58" width="196" height="122" rx="16" fill="#f7efe2" stroke="${C.ochre}" stroke-width="6"/>
    <line x1="-98" y1="42" x2="98" y2="42" stroke="${C.ochreSoft}" stroke-width="6"/>
    <rect x="44" y="-42" width="38" height="34" rx="6" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    ${box(-48, 22, 66, 48, 0, '#d8a160')}
    ${box(24, 24, 72, 46, 0, '#e3b479')}
    ${box(-18, -20, 62, 42, -5, '#cfa062')}
    ${box(44, -18, 54, 40, 8, '#e0ac6d')}
    ${box(-64, -22, 44, 38, -12, '#e6bd88')}
    ${box(4, -56, 56, 38, wob + 6, '#d99a52')}
    <path d="M -88 -58 L -76 -72 M -72 -62 L -64 -76 M 78 -56 L 92 -68" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

// アイコン4：ほっとするなかよし（チャレンジ①用）
function iconCozyFriends(cx, cy, t, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="48" rx="116" ry="24" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4"/>
    ${friendSvg(-44, 4, t, { style: 'girl', shirt: '#eb8378', hair: '#6b4531', mood: 'laugh', arm: 'down', s: 0.88 })}
    ${friendSvg(44, 4, t, { style: 'boy', shirt: C.accent, hair: '#4a3529', mood: 'smile', arm: 'down', s: 0.88 })}
    ${heartSvg(0, -56 + Math.sin(t * 3.5) * 4, 0.65, '#eb728c', 0.95)}
    <g transform="translate(96 -34)">
      <rect x="-38" y="-22" width="76" height="44" rx="22" fill="#fff" stroke="${C.gold}" stroke-width="4"/>
      ${text(0, 2, 'ほっ', { size: 26, w: 900, fill: C.ochre })}
    </g>
  </g>`;
}

// アイコン5：おうちのひとにクイズ（チャレンジ②用）
function iconFamilyQuiz(cx, cy, t, s = 1) {
  const pulse = Math.sin(t * 4) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="52" rx="118" ry="20" fill="${C.blueSoft}" opacity="0.8"/>
    ${friendSvg(-62, -2, t, { style: 'girl', shirt: C.blueUi, hair: '#5a3d2e', mood: 'smile', arm: 'down', s: 1.00 })}
    ${friendSvg(62, 12, t, { style: 'girl', shirt: '#eb8378', hair: '#6b4531', mood: 'laugh', arm: 'cheer', s: 0.78 })}
    <g transform="translate(10 ${(-64 + pulse).toFixed(1)})">
      <rect x="-34" y="-24" width="68" height="46" rx="20" fill="${C.gold}" stroke="#fff" stroke-width="4"/>
      <path d="M 10 20 L 22 33 L 24 16 Z" fill="${C.gold}"/>
      ${text(0, 1, '？', { size: 34, w: 900, fill: '#fff', ls: 0 })}
    </g>
  </g>`;
}

// 点線のこころのカベ（えんりょバリア）＋ふわっと消えるエフェクト
function heartBarrierSvg(cx, cy, t, { appear = 1, dissolve = 0 } = {}) {
  if (appear <= 0.01) return '';
  const vis = appear * (1 - dissolve);
  let out = '';
  // バリア本体（消えるときに少し縮んでうすくなる）
  if (vis > 0.02) {
    const scY = lerp(0.2, 1.0, appear) * lerp(1.0, 0.86, dissolve);
    const scX = lerp(0.85, 1.0, appear) * lerp(1.0, 1.08, dissolve);
    const w = 176, h = 276;
    out += `<g transform="translate(${cx} ${cy}) scale(${scX.toFixed(3)} ${scY.toFixed(3)})" opacity="${clamp(vis).toFixed(2)}">
      <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="28" fill="rgba(130, 178, 212, 0.24)" stroke="${C.blueUi}" stroke-width="7" stroke-dasharray="16 12"/>
      <line x1="${-w / 2 + 16}" y1="-60" x2="${w / 2 - 16}" y2="-60" stroke="${C.blueUi}" stroke-width="3" stroke-dasharray="10 10" opacity="0.55"/>
      <line x1="${-w / 2 + 16}" y1="60" x2="${w / 2 - 16}" y2="60" stroke="${C.blueUi}" stroke-width="3" stroke-dasharray="10 10" opacity="0.55"/>
      <rect x="-78" y="-44" width="156" height="88" rx="18" fill="rgba(255,250,240,0.92)" stroke="${C.blueSoft}" stroke-width="3"/>
      ${text(0, -14, 'こころの カベ', { size: 22, w: 900, fill: C.blueUi, ls: 0.02 })}
      ${text(0, 20, '（えんりょ）', { size: 22, w: 700, fill: C.muted, ls: 0.02 })}
    </g>`;
  }
  // 消える瞬間のきらきら粒＋ふわっと泡
  if (dissolve > 0.02 && dissolve < 0.98) {
    const sp = Math.sin(dissolve * Math.PI);
    const pts = [
      [-82, -98], [84, -92], [-96, -18], [94, -12],
      [-74, 82], [78, 86], [0, -112], [0, 110],
      [-42, -48], [44, 44], [-38, 48], [46, -50],
    ];
    pts.forEach(([px, py], i) => {
      const spread = 1 + dissolve * 1.1;
      const sx = cx + px * spread;
      const sy = cy + py * spread - dissolve * 24;
      const col = i % 3 === 0 ? C.gold : i % 3 === 1 ? '#eb728c' : '#7fc8eb';
      if (i % 2 === 0) {
        out += sparkleStar(sx, sy, (10 + (i % 3) * 5) * sp, col, sp);
      } else {
        out += `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${(7 + (i % 3) * 4) * sp}" fill="${col}" opacity="${(sp * 0.85).toFixed(2)}"/>`;
      }
    });
  }
  return out;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const qRot = Math.sin(t * 3.2) * 5;
    // メインの大きなカード：ことば＋ふたり＋ハート＋？のたて
    const miniScene = `<g transform="translate(0 70)">
      ${friendSvg(-185, 16, t, { style: 'girl', shirt: '#eb8378', hair: '#6b4531', mood: 'smile', arm: 'down', s: 0.90 })}
      ${friendSvg(185, 16, t, { style: 'boy', shirt: C.accent, hair: '#4a3529', mood: 'smile', arm: 'down', s: 0.90 })}
      ${heartSvg(-102, -52 + Math.sin(t * 3.5) * 4, 0.52, '#eb728c', 0.92)}
      ${heartSvg(102, -52 + Math.cos(t * 3.5) * 4, 0.52, '#eb728c', 0.92)}
      <g transform="translate(0 2) rotate(${(Math.sin(t * 2.8) * 3).toFixed(1)})">
        <path d="M 0 -56 L 50 -36 L 44 14 C 40 44 18 62 0 70 C -18 62 -40 44 -44 14 L -50 -36 Z" fill="${C.goldSoft}" stroke="${C.redUi}" stroke-width="6" stroke-dasharray="12 8" stroke-linejoin="round"/>
        ${text(0, 6, '？', { size: 56, w: 900, fill: C.redUi, ls: 0 })}
      </g>
    </g>`;
    out += pop(
      card(1360, 470, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの いいまわし', { fill: C.gold, color: C.ink, size: 30, pad: 26 }), { x: 0, y: -194 }) +
      rubyText(0, -60, '「気が置けない」', 'きがおけない', { size: 86, rubySize: 28, fill: C.accent }) +
      miniScene +
      text(0, 190, 'なかがいい いみ？ それとも こわい いみ？', { size: 40, w: 900, fill: C.redUi }),
      t, cue(0), 960, 395);

    // うさぎのみみ(S)が登場して質問！
    out += kidShow('S', t, 330, 845, { s: 0.50, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 665, 730, 392, 705, 42);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: qRot }),
      t, cue(1) + 0.3, 1565, 275);
    return out;
  },
});

// ---------- 2. 3たくクイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「気が置けない」は どんな いみ？', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 160);
    const cur = curLine();
    const cards = [
      ['1', 'とっても なかよしな あいて', 'えんりょ しなくて いい', iconFriendsHighFive(0, -36, t, 0.94)],
      ['2', 'ちょっと こわい あいて', 'ゆだん できない', iconNervousAlert(0, -34, t, 0.98)],
      ['3', 'おく ばしょが ない おへや', 'にもつが いっぱい！', iconOverflowRoom(0, -34, t, 0.96)],
    ];
    cards.forEach(([num, label, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 360 + i * 600, cy = 480;
      const inner = card(535, 435, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-204" cy="-160" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-204, -158, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 96, label, { size: 35, w: 900, fill: C.ink }) +
        text(0, 152, sub, { size: 28, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 754, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 798, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. こころのカベ（えんりょバリア）が きえる 図解！ ----------
SCENES.push({
  id: 'barrier_sim',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const appear = eo(prog(t, cue(1), 0.9));
    const dissolve = eio(prog(t, cue(3) + 0.35, 1.35));
    const approach = eo(prog(t, cue(4) - 0.15, 1.35));
    const p2 = prog(t, cue(3) + 0.1, 0.55);

    // 左：図解ステージ（x: 75..1145, y: 165..820, 中心 610, 492）
    const stageBg = mix('#f3f6fa', '#fff8ea', p2);
    const stageStroke = mix(C.blueSoft, C.accentSoft, p2);
    let stage = `<rect x="75" y="165" width="1070" height="655" rx="34" fill="${stageBg}" stroke="${stageStroke}" stroke-width="6" filter="url(#shadow)"/>`;

    // ステージ上部の見出し（Phase 1 → Phase 2）
    if (p2 < 0.99) {
      stage += g(
        `<rect x="-410" y="-48" width="820" height="96" rx="48" fill="#fff" stroke="${C.blueSoft}" stroke-width="4"/>` +
        rubyText(-205, 14, '「気を置く」', 'きを おく', { size: 40, rubySize: 16, fill: C.blueUi }) +
        text(135, 10, '＝ えんりょの カベを おく', { size: 32, w: 900, fill: C.ink }),
        { x: 610, y: 236, o: 1 - p2 });
    }
    if (p2 > 0.01) {
      stage += g(
        `<rect x="-445" y="-48" width="890" height="96" rx="48" fill="#fff" stroke="${C.accentSoft}" stroke-width="4"/>` +
        rubyText(-225, 14, '「気が置けない」', 'きが おけない', { size: 40, rubySize: 16, fill: C.accent }) +
        text(155, 10, '＝ カベが きえて ゼロ！', { size: 32, w: 900, fill: C.accent }),
        { x: 610, y: 236, o: p2 });
    }

    // やわらかい足元のカーペット
    stage += `<ellipse cx="610" cy="692" rx="430" ry="50" fill="${mix('#e4edf5', '#f9ebd2', p2)}"/>`;

    // 状態メッセージ（y = 336：キャラの頭より上）
    const shyMsgO = appear * (1 - prog(t, cue(3), 0.45));
    if (shyMsgO > 0.01) {
      stage += g(badge('ちょっと きんちょう…', { fill: '#eef4f9', color: C.blueUi, size: 30, pad: 26 }), { x: 610, y: 336, o: shyMsgO });
    }
    const zeroMsgO = win(t, cue(3) + 0.7, cue(4) + 1.1, 0.35);
    if (zeroMsgO > 0.01) {
      stage += g(badge('ふわっ… ゼロ！', { fill: C.gold, color: C.ink, size: 34, pad: 30 }), { x: 610, y: 336, o: zeroMsgO });
    }
    const happyMsgO = prog(t, cue(4) + 0.8, 0.5);
    if (happyMsgO > 0.01) {
      stage += g(badge('リラックス！ なんでも はなせる なかよし！', { fill: '#eb728c', color: '#fff', size: 30, pad: 28 }), { x: 610, y: 336, o: happyMsgO });
    }

    // ふたりの友だち（離れて緊張 → カベが消えてぴょんと近づく！）
    const xL = lerp(320, 488, approach);
    const xR = lerp(900, 732, approach);
    const hopL = approach > 0.05 ? Math.abs(Math.sin(t * 7.5)) * (approach < 0.98 ? 28 : 10) : 0;
    const hopR = approach > 0.05 ? Math.abs(Math.sin(t * 7.5 + 1.1)) * (approach < 0.98 ? 28 : 10) : 0;
    const fMood = dissolve > 0.45 ? 'laugh' : appear > 0.3 ? 'shy' : 'smile';
    const armL = approach > 0.65 ? 'highfiveR' : appear > 0.3 && dissolve < 0.5 ? 'shy' : 'down';
    const armR = approach > 0.65 ? 'highfiveL' : appear > 0.3 && dissolve < 0.5 ? 'shy' : 'down';
    stage += friendSvg(xL, 612, t, { style: 'girl', shirt: '#eb8378', hair: '#6b4531', mood: fMood, arm: armL, s: 1.38, hop: hopL });
    stage += friendSvg(xR, 612, t, { style: 'boy', shirt: C.accent, hair: '#4a3529', mood: fMood, arm: armR, s: 1.38, hop: hopR });

    // こころのカベ（えんりょバリア）
    stage += heartBarrierSvg(610, 550, t, { appear, dissolve });

    // なかよしになったときの浮かぶピンクのハート
    const heartO = prog(t, cue(4) + 0.2, 0.6);
    if (heartO > 0.01) {
      const float1 = Math.sin(t * 3.4) * 10;
      const float2 = Math.cos(t * 3.8) * 10;
      stage += heartSvg(610, 452 + float1, 0.92, '#eb728c', heartO);
      stage += heartSvg(542, 490 + float2, 0.56, '#f295aa', heartO * 0.92);
      stage += heartSvg(678, 486 - float1, 0.56, '#f295aa', heartO * 0.92);
      stage += sparkleStar(610, 524, 18 * (0.9 + 0.15 * Math.sin(t * 6)), C.gold, heartO);
    }

    // ステージ下部のまとめ一言
    if (p2 < 0.99) {
      stage += g(text(610, 774, 'えんりょ して こころの あいだに カベを つくるよ', { size: 28, w: 700, fill: C.muted }), { o: appear * (1 - p2) });
    }
    if (p2 > 0.01) {
      stage += g(text(610, 774, 'カベを おかなくて いいから、ほっ と できる なかよし！', { size: 28, w: 900, fill: C.accent }), { o: p2 });
    }
    out += stage;

    // 右パネル（中心 x = 1525）
    if (p2 < 0.99) {
      out += g(
        pop(badge('① きを おく ＝ えんりょ する', { fill: C.blueUi, size: 30, pad: 24 }), t, cue(0), 1525, 200) +
        pop(card(630, 245, { stroke: C.blueSoft, sw: 6 }) +
          text(0, -68, 'はじめまして の とき…', { size: 30, w: 700, fill: C.muted }) +
          text(0, -4, 'こころの カベを おく', { size: 42, w: 900, fill: C.blueUi }) +
          text(0, 62, 'すこし きんちょう しちゃうよね', { size: 28, w: 700, fill: C.ink }),
          t, cue(1), 1525, 385),
        { o: 1 - p2 });
    }
    if (p2 > 0.01) {
      out += g(
        pop(badge('② きが おけない ＝ カベなし！', { fill: C.accent, size: 30, pad: 24 }), t, cue(3), 1525, 200) +
        pop(card(630, 245, { stroke: C.accentSoft, sw: 6 }) +
          text(0, -68, 'カベが ふわっと きえて…', { size: 30, w: 700, fill: C.muted }) +
          text(0, -4, 'えんりょ ゼロの なかよし！', { size: 40, w: 900, fill: C.accent }) +
          text(0, 62, 'なんでも はなせて ほっ と するよ', { size: 28, w: 700, fill: C.ink }),
          t, cue(3) + 0.15, 1525, 385),
        { o: p2 });
    }

    // しばいぬのまめ(B)が登場してリアクション！
    out += kidShow('B', t, 1745, 835, { s: 0.54, start: cue(4) + 0.25, n: 0, bubble: false });
    out += talkBubble('B', 1425, 665, 1685, 685, 34);
    return out;
  },
});

// ---------- 4. はかせの まめちしき（親も「へえ！」） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おとなも「へえ！」の ひみつ）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.2, 960, 152);

    // 左カード：ことばのしくみ（「気を置く」→ だから「気が置けない」）
    const hiLeft = prog(t, cue(3), 0.45);
    const leftCard = card(830, 535, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ことばの しくみ', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -214 }) +
      `<rect x="-370" y="-160" width="740" height="150" rx="22" fill="#fff" stroke="${C.blueSoft}" stroke-width="5"/>` +
      rubyText(0, -98, '「気を置く」', 'きを おく', { size: 46, rubySize: 18, fill: C.blueUi }) +
      text(0, -38, '＝ えんりょ して カベを つくる こと', { size: 30, w: 900, fill: C.ink }) +
      arrow(0, -4, 0, 46, { color: C.ochre, width: 10, head: 22, progress: eo(prog(t, cue(0) + 0.6, 0.7)) }) +
      g(badge('だから！', { fill: C.gold, color: C.ink, size: 24, pad: 18 }), { x: 112, y: 20 }) +
      `<rect x="-370" y="54" width="740" height="170" rx="22" fill="#fff" stroke="${hiLeft > 0.2 ? C.accent : C.accentSoft}" stroke-width="${hiLeft > 0.2 ? 7 : 5}"/>` +
      rubyText(0, 122, '「気が置けない」', 'きが おけない', { size: 48, rubySize: 19, fill: C.accent }) +
      text(0, 188, '＝ カベを おかなくて いい！（なかよし）', { size: 30, w: 900, fill: C.accent });
    out += pop(leftCard, t, cue(0), 515, 495);

    // 右カード：おとなもよく逆に覚えている！（文化庁の調査・本当はほめことば）
    const rightCard = card(770, 395, { fill: '#fff', stroke: C.redSoft, sw: 6 }) +
      g(badge('おとなも よく ぎゃくに おぼえている！', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -144 }) +
      `<rect x="-345" y="-92" width="690" height="78" rx="18" fill="#fdf2ef" stroke="${C.redSoft}" stroke-width="4"/>` +
      `<circle cx="-298" cy="-53" r="24" fill="${C.redUi}"/>` +
      text(-298, -51, '×', { size: 34, w: 900, fill: '#fff', ls: 0 }) +
      text(18, -51, '「ゆだん できない（こわい）」じゃない！', { size: 29, w: 900, fill: C.redUi }) +
      `<rect x="-345" y="4" width="690" height="84" rx="18" fill="#eef8f4" stroke="${C.accentSoft}" stroke-width="5"/>` +
      `<circle cx="-298" cy="46" r="24" fill="${C.accent}"/>` +
      text(-298, 48, '◎', { size: 30, w: 900, fill: '#fff', ls: 0 }) +
      text(20, 48, 'ほんとうは ほめことば（いい いみ）！', { size: 31, w: 900, fill: C.accent }) +
      text(0, 138, 'ぶんかちょうの ちょうさでも まちがえやすい だいひょう！', { size: 23, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(1) - 0.1, 1415, 430);

    // ふくろうのはかせ(K)登場！
    out += kidShow('K', t, 1735, 845, { s: 0.60, start: cue(3), n: 0, bubble: false });
    out += talkBubble('K', 1345, 735, 1672, 725, 35);
    return out;
  },
});

// ---------- 5. 正解と「きょうのチャレンジ」 ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const aO = 1 - prog(t, cue(2) - 0.5, 0.45);
    if (aO > 0) {
      let a = pop(card(1360, 198, { stroke: C.accentSoft, sw: 6 }) +
        `<circle cx="-580" cy="0" r="52" fill="${C.accent}"/>` +
        text(-580, 3, '1', { size: 58, w: 900, fill: '#fff' }) +
        iconFriendsHighFive(-425, 4, t, 0.58) +
        text(-295, -20, 'とっても なかよしな あいて', { size: 54, w: 900, anchor: 'start', fill: C.ink }) +
        text(-295, 44, 'えんりょ しなくて いい あいて', { size: 34, w: 700, anchor: 'start', fill: C.muted }),
        t, 0.2, 960, 355);
      // 「せいかい！」の赤丸は 1 の丸（960 - 580 = 380, 355）にぴったり中心を合わせる
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="68" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -126, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 380, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['こころの カベが ない', C.blueUi],
        ['ほっ と できる なかよし', C.accent],
        ['ほんとうは いい いみ！', C.gold],
      ], t, 960, 625, { size: 36, gap: 32, start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(2) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(2), 960, 154);
      // チャレンジカード1：ほっとするひとを思い浮かべよう
      b += pop(card(760, 330, { stroke: C.accentSoft, sw: 6 }) +
        iconCozyFriends(0, -58, t, 0.84) +
        text(0, 38, '① いっしょにいると「ほっ」とする ひとを', { size: 30, w: 900, fill: C.ink }) +
        text(0, 88, 'おもいうかべてみよう！', { size: 34, w: 900, fill: C.accent }) +
        text(0, 134, 'かぞくや おともだち、だれが うかんだかな？', { size: 24, w: 700, fill: C.muted }),
        t, cue(3), 535, 408);
      // チャレンジカード2：おうちのひとにクイズを出そう
      b += pop(card(760, 330, { stroke: C.redSoft, sw: 6 }) +
        iconFamilyQuiz(0, -56, t, 0.82) +
        text(0, 38, '② おうちのひとに クイズを だそう！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 88, '「気が置けないって いい いみ？ わるい いみ？」', { size: 27, w: 900, fill: C.redUi }) +
        text(0, 134, 'おうちのひとが「へえ！」って おどろくよ', { size: 24, w: 700, fill: C.muted }),
        t, cue(4), 1385, 408);
      // うさぎのみみ(S)が登場！（耳の先がカード下端 573 にかぶらない位置）
      b += kidShow('S', t, 1775, 845, { s: 0.50, start: cue(4) + 0.2, n: 0, bubble: false });
      b += talkBubble('S', 1365, 725, 1715, 705, 38);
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
    out += g(badge(EPISODE_NO + ' ｜ きがおけない', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
