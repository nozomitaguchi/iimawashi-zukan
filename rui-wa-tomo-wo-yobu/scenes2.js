// みぢかなことば図鑑 第16話：「類は友を呼ぶ」って、どうしてにたものどうしが集まるの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第16話 専用のSVGパーツ ----------

// かわいい笑顔パーツ（図形のおともだち共通）
function cuteFace(cy = 2, { s = 1, happy = false } = {}) {
  const eyeL = happy
    ? `<path d="M -11 ${cy - 4} Q -7 ${cy - 10} -3 ${cy - 4}" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>`
    : `<circle cx="-7.5" cy="${cy - 4}" r="3.4" fill="#4a3529"/><circle cx="-6.3" cy="${cy - 5.2}" r="1.2" fill="#fff"/>`;
  const eyeR = happy
    ? `<path d="M 3 ${cy - 4} Q 7 ${cy - 10} 11 ${cy - 4}" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>`
    : `<circle cx="7.5" cy="${cy - 4}" r="3.4" fill="#4a3529"/><circle cx="8.7" cy="${cy - 5.2}" r="1.2" fill="#fff"/>`;
  return `<g transform="scale(${s})">
    <ellipse cx="-13" cy="${cy + 2}" rx="4.2" ry="2.6" fill="#f49b90" opacity="0.72"/>
    <ellipse cx="13" cy="${cy + 2}" rx="4.2" ry="2.6" fill="#f49b90" opacity="0.72"/>
    ${eyeL}${eyeR}
    <path d="M -5 ${cy + 4} Q 0 ${cy + 10} 5 ${cy + 4}" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
  </g>`;
}

// テーマ別・笑顔のなかまパーティクル（'music' | 'star' | 'leaf' | 'circle' | 'heart'）
function shapeFriend(type, x, y, { s = 1, t = 0, phase = 0, happy = false } = {}) {
  const bob = Math.sin(t * 3.1 + phase) * 4.5;
  const rot = Math.sin(t * 2.1 + phase * 1.3) * 5;
  let body = '';
  if (type === 'music') {
    // ゴールドの音符なかま（まるい笑顔＋かわいい音符のぼうし）
    body = `
      <path d="M 10 -22 L 10 -46 Q 24 -44 30 -32 Q 20 -34 14 -28" fill="none" stroke="#b57614" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="27" fill="${C.gold}" stroke="#7c5210" stroke-width="3.8"/>
      <circle cx="-8" cy="-12" r="5" fill="#fff6d8" opacity="0.55"/>
      ${cuteFace(2, { s: 0.96, happy })}
    `;
  } else if (type === 'star') {
    // コーラルのおほしさまなかま（おえかきチーム）
    body = `
      <path d="M 0 -33 L 10 -11 L 33 -8 L 16 8 L 21 31 L 0 19 L -21 31 L -16 8 L -33 -8 L -10 -11 Z"
            fill="#e87354" stroke="#8a3822" stroke-width="3.8" stroke-linejoin="round"/>
      ${cuteFace(3, { s: 0.88, happy })}
    `;
  } else if (type === 'leaf') {
    // みどりのはっぱなかま（しぜんチーム）
    body = `
      <path d="M 0 -33 C 22 -24 31 -4 26 14 C 21 27 10 31 0 30 C -10 31 -21 27 -26 14 C -31 -4 -22 -24 0 -33 Z"
            fill="#43a884" stroke="#1e614b" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M 0 30 Q 4 38 11 40" fill="none" stroke="#1e614b" stroke-width="4" stroke-linecap="round"/>
      <path d="M 0 -25 L 0 -14" stroke="#d9eee6" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
      ${cuteFace(4, { s: 0.92, happy })}
    `;
  } else if (type === 'heart') {
    // やさしいピンクのハートなかま
    body = `
      <path d="M 0 28 C -30 10 -36 -14 -20 -26 C -10 -33 0 -22 0 -14 C 0 -22 10 -33 20 -26 C 36 -14 30 10 0 28 Z"
            fill="#f0857c" stroke="#9b3e36" stroke-width="3.8" stroke-linejoin="round"/>
      ${cuteFace(1, { s: 0.88, happy })}
    `;
  } else {
    // そらいろのまるなかま
    body = `
      <circle cx="0" cy="0" r="27" fill="#6ab5dc" stroke="#2c698c" stroke-width="3.8"/>
      <circle cx="-9" cy="-11" r="5" fill="#fff" opacity="0.55"/>
      ${cuteFace(2, { s: 0.96, happy })}
    `;
  }
  return `<g transform="translate(${x.toFixed(1)} ${(y + bob).toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s})">${body}</g>`;
}

// クイズ1番アイコン：おなじ なまえの ふだ（名札）
function iconNameTags(cx, cy, s = 1) {
  const tag = (tx, ty, rot, label, col, soft) => `<g transform="translate(${tx} ${ty}) rotate(${rot})">
    <path d="M -22 -42 Q 0 -64 22 -42" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>
    <rect x="-56" y="-42" width="112" height="74" rx="16" fill="${soft}" stroke="${col}" stroke-width="5"/>
    <circle cx="0" cy="-26" r="6" fill="#fff" stroke="${col}" stroke-width="3"/>
    ${text(0, 6, label, { size: 28, w: 900, fill: C.ink })}
  </g>`;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    ${tag(-54, 6, -8, 'あおい', C.blueUi, C.blueSoft)}
    ${tag(56, 12, 8, 'あお', C.gold, C.goldSoft)}
  </g>`;
}

// クイズ2番＆正解アイコン：すきな ことで あつまる 3つのチーム
function iconClusterMini(cx, cy, t, s = 1) {
  const b = Math.sin(t * 3.5) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="-62" cy="-20" r="44" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4.5"/>
    <circle cx="62" cy="-20" r="44" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="4.5"/>
    <circle cx="0" cy="40" r="44" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="4.5"/>
    ${shapeFriend('music', -76, -24 + b, { s: 0.50, t, phase: 0, happy: true })}
    ${shapeFriend('music', -46, -12 - b, { s: 0.46, t, phase: 1.5, happy: true })}
    ${shapeFriend('star', 48, -24 - b, { s: 0.48, t, phase: 0.7, happy: true })}
    ${shapeFriend('star', 78, -12 + b, { s: 0.46, t, phase: 2.1, happy: true })}
    ${shapeFriend('leaf', -14, 38 + b, { s: 0.48, t, phase: 1.1, happy: true })}
    ${shapeFriend('leaf', 16, 46 - b, { s: 0.46, t, phase: 2.6, happy: true })}
  </g>`;
}

// クイズ3番アイコン：おおきな こえで よぶ メガホン
function iconMegaphone(cx, cy, t, s = 1) {
  const pulse = 0.65 + 0.35 * Math.sin(t * 6);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <g transform="translate(-26 4) rotate(-14)">
      <rect x="-46" y="14" width="22" height="36" rx="9" fill="#8b5a2b" stroke="#4a3529" stroke-width="4"/>
      <path d="M -56 -12 L 26 -42 L 26 42 L -56 12 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="26" cy="0" rx="12" ry="42" fill="${C.gold}" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="-66" y="-15" width="18" height="30" rx="8" fill="${C.gold}" stroke="#4a3529" stroke-width="4"/>
    </g>
    <g opacity="${pulse.toFixed(2)}">
      <path d="M 38 -26 Q 56 -8 46 14" fill="none" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 58 -42 Q 86 -12 70 28" fill="none" stroke="${C.redUi}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 80 -52 Q 114 -14 94 40" fill="none" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
    </g>
  </g>`;
}

// むかしの中国の本（和綴じ・巻物風）アイコン
function iconAncientBook(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-56" y="-72" width="112" height="144" rx="14" fill="#d8b574" stroke="#6e4b1c" stroke-width="5"/>
    <rect x="-56" y="-72" width="22" height="144" rx="6" fill="#9a7438" stroke="#6e4b1c" stroke-width="4"/>
    <line x1="-34" y1="-44" x2="-56" y2="-44" stroke="#fdf6e4" stroke-width="4"/>
    <line x1="-34" y1="0" x2="-56" y2="0" stroke="#fdf6e4" stroke-width="4"/>
    <line x1="-34" y1="44" x2="-56" y2="44" stroke="#fdf6e4" stroke-width="4"/>
    <rect x="-12" y="-50" width="46" height="96" rx="8" fill="#fffaf0" stroke="#9a7438" stroke-width="3.5"/>
    ${text(11, -18, '易', { size: 32, w: 900, fill: C.ink })}
    ${text(11, 22, '経', { size: 32, w: 900, fill: C.ink })}
  </g>`;
}

// おそろいの青い小鳥（羽ばたきアニメ付き）
function blueBirdSvg(x, y, t, { s = 1, phase = 0 } = {}) {
  const flap = Math.sin(t * 9.5 + phase) * 18;
  const bob = Math.sin(t * 3.4 + phase) * 5;
  return `<g transform="translate(${x.toFixed(1)} ${(y + bob).toFixed(1)}) scale(${s})">
    <!-- しっぽ -->
    <path d="M -26 2 L -46 -8 L -42 10 Z" fill="#3a86b2" stroke="#235470" stroke-width="3" stroke-linejoin="round"/>
    <!-- うしろ羽 -->
    <g transform="translate(-4 -8) rotate(${(-24 - flap).toFixed(1)})">
      <ellipse cx="0" cy="-14" rx="10" ry="20" fill="#7ec4e8" stroke="#235470" stroke-width="3"/>
    </g>
    <!-- からだ -->
    <ellipse cx="0" cy="4" rx="28" ry="20" fill="#4f9dc7" stroke="#235470" stroke-width="3.5"/>
    <ellipse cx="6" cy="11" rx="16" ry="10" fill="#dceef7"/>
    <!-- まえ羽 -->
    <g transform="translate(-2 2) rotate(${(16 + flap).toFixed(1)})">
      <ellipse cx="-2" cy="-10" rx="11" ry="18" fill="#6ab5dc" stroke="#235470" stroke-width="3"/>
    </g>
    <!-- くちばし -->
    <path d="M 26 -2 L 40 3 L 26 9 Z" fill="${C.gold}" stroke="#7c5210" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- 目・ほっぺ -->
    <circle cx="14" cy="-3" r="3.6" fill="#1e1d19"/><circle cx="15.2" cy="-4.2" r="1.2" fill="#fff"/>
    <ellipse cx="10" cy="4" rx="4" ry="2.4" fill="#f49b90" opacity="0.8"/>
  </g>`;
}

// クラスター図解の15人のデータ（おんがく5・おえかき5・しぜん5）
const TEAMS = [
  { id: 'music', name: 'おんがくチーム', cx: 345, cy: 360, fill: C.goldSoft, stroke: C.gold, badgeBg: C.gold, badgeTxt: C.ink },
  { id: 'star',  name: 'おえかきチーム', cx: 865, cy: 360, fill: C.redSoft,  stroke: C.redUi, badgeBg: C.redUi, badgeTxt: '#fff' },
  { id: 'leaf',  name: 'しぜんチーム',   cx: 605, cy: 625, fill: C.accentSoft, stroke: C.accent, badgeBg: C.accent, badgeTxt: '#fff' },
];

// 15人の初期バラバラ座標（ひろば全体 x:155..1055, y:245..760 にしっかり混ざるよう配置）
const PARTICLES = [
  // music (team 0)
  { team: 0, slot: 0, sx: 815, sy: 675, bow: -55, phase: 0.2 },
  { team: 0, slot: 1, sx: 530, sy: 315, bow: 45,  phase: 1.4 },
  { team: 0, slot: 2, sx: 955, sy: 430, bow: -70, phase: 2.7 },
  { team: 0, slot: 3, sx: 215, sy: 645, bow: 50,  phase: 3.9 },
  { team: 0, slot: 4, sx: 680, sy: 510, bow: -40, phase: 5.1 },
  // star (team 1)
  { team: 1, slot: 0, sx: 255, sy: 295, bow: -65, phase: 0.8 },
  { team: 1, slot: 1, sx: 465, sy: 690, bow: 60,  phase: 2.0 },
  { team: 1, slot: 2, sx: 630, sy: 265, bow: -45, phase: 3.2 },
  { team: 1, slot: 3, sx: 365, sy: 495, bow: 55,  phase: 4.5 },
  { team: 1, slot: 4, sx: 965, sy: 650, bow: -50, phase: 5.6 },
  // leaf (team 2)
  { team: 2, slot: 0, sx: 185, sy: 425, bow: -55, phase: 0.5 },
  { team: 2, slot: 1, sx: 785, sy: 275, bow: 65,  phase: 1.8 },
  { team: 2, slot: 2, sx: 410, sy: 270, bow: -50, phase: 3.0 },
  { team: 2, slot: 3, sx: 1015, sy: 285, bow: 60, phase: 4.2 },
  { team: 2, slot: 4, sx: 935, sy: 545, bow: -45, phase: 5.3 },
];

// 各チームの五角形スロット座標
function teamTarget(teamIdx, slot) {
  const tm = TEAMS[teamIdx];
  const ang = (-90 + slot * 72) * Math.PI / 180;
  const r = 74;
  return { x: tm.cx + Math.cos(ang) * r, y: tm.cy + Math.sin(ang) * r };
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    // 大きなことわざカード
    out += pop(card(1340, 355, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -130 }) +
      rubyText(0, 14, '「類は友を呼ぶ」', 'るいはともをよぶ', { size: 96, rubySize: 34, fill: C.accent }) +
      text(0, 120, 'どうして にたもの どうしが しぜんに あつまるの？', { size: 40, w: 900, fill: C.redUi }),
      t, cue(0), 960, 355);

    // まわりで仲よくぷかぷか寄ってくる笑顔の図形のおともだち（丸・星・ハート・音符・はっぱ）
    const pull = eio(prog(t, cue(1), 1.8));
    const friends = [
      ['star',   lerp(135, 195, pull),  lerp(245, 295, pull), 1.12, 0.2],
      ['heart',  lerp(155, 210, pull),  lerp(510, 455, pull), 1.08, 1.5],
      ['music',  lerp(1785, 1720, pull), lerp(255, 305, pull), 1.12, 0.9],
      ['circle', lerp(1765, 1705, pull), lerp(520, 465, pull), 1.06, 2.3],
      ['leaf',   lerp(1750, 1690, pull), lerp(675, 625, pull), 1.04, 3.1],
    ];
    friends.forEach(([tp, fx, fy, sc, ph], i) => {
      out += pop(shapeFriend(tp, 0, 0, { s: sc, t, phase: ph, happy: pull > 0.6 }), t, cue(0) + 0.25 + i * 0.12, fx, fy);
    });
    // じしゃくみたいに引きあう点線ハートアクセント
    if (pull > 0.2) {
      const ao = clamp((pull - 0.2) * 1.4);
      out += `<path d="M 205 345 Q 240 375 212 408" fill="none" stroke="${C.gold}" stroke-width="5" stroke-dasharray="9 9" stroke-linecap="round" opacity="${ao.toFixed(2)}"/>`;
      out += `<path d="M 1712 355 Q 1675 385 1702 418" fill="none" stroke="${C.accent}" stroke-width="5" stroke-dasharray="9 9" stroke-linecap="round" opacity="${ao.toFixed(2)}"/>`;
    }

    // うさぎのみみ（S）が登場して「じしゃく みたい？」
    out += kidShow('S', t, 375, 838, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 750, 678, 442, 672, 44);
    // はてな吹き出し
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1525, 225);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「類は友を呼ぶ」って どんな いみ？', { fill: C.accent, size: 38, pad: 34 }), t, 0.2, 960, 152);
    const cur = curLine();
    const cards = [
      ['1', ['なまえが にている', 'ひと しか', 'ともだちに なれない'], iconNameTags(0, -76, 1.05)],
      ['2', ['すきな ことや せいかくが', 'にている ひと どうしは', 'しぜんに あつまりやすい'], iconClusterMini(0, -78, t, 0.96)],
      ['3', ['おおきな こえで よぶと', 'みんな ぞろぞろ', 'あつまって くる'], iconMegaphone(0, -76, t, 1.02)],
    ];
    cards.forEach(([num, lines, ic], i) => {
      const active = cur === i + 1;
      const cx = 365 + i * 595, cy = 468;
      const fsize = i === 1 ? 31 : 33;
      const inner = card(530, 435, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-206" cy="-158" r="36" fill="${active ? C.redUi : C.accent}"/>` +
        text(-206, -156, num, { size: 42, w: 900, fill: '#fff' }) +
        ic +
        text(0, 62, lines[0], { size: fsize, w: 900, fill: C.ink }) +
        text(0, 110, lines[1], { size: fsize, w: 900, fill: C.ink }) +
        text(0, 158, lines[2], { size: fsize, w: 900, fill: i === 1 && active ? C.accent : C.ink });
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

// ---------- 3. なかま あつまり クラスター図解！ ----------
SCENES.push({
  id: 'sim_cluster',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

    // 左：ひろばステージ（x:85..1125, y:148..824）
    out += `<rect x="85" y="148" width="1040" height="676" rx="32" fill="#f7f5e8" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    out += `<clipPath id="parkclip"><rect x="89" y="152" width="1032" height="668" rx="28"/></clipPath><g clip-path="url(#parkclip)">`;
    // やさしい公園の丘・芝生アクセント
    out += `<ellipse cx="260" cy="790" rx="340" ry="120" fill="#e6f0de" opacity="0.75"/>`;
    out += `<ellipse cx="910" cy="795" rx="320" ry="115" fill="#e9f2df" opacity="0.75"/>`;
    out += `<ellipse cx="605" cy="210" rx="460" ry="90" fill="#fffdf3" opacity="0.65"/>`;
    // ステージ上部ラベル
    out += g(badge('みんなで あそぶ ひろば', { fill: '#fff', color: C.muted, size: 24, pad: 22 }), { x: 605, y: 188, o: prog(t, cue(0), 0.5) });

    // 3つのチームが光って浮かび上がる（cue(2) の途中から）
    const haloK = eo(prog(t, cue(2) + 0.85, 1.3));
    if (haloK > 0.01) {
      TEAMS.forEach((tm, idx) => {
        const pulse = 1 + Math.sin(t * 2.8 + idx * 1.4) * 0.025;
        const r = 138 * haloK * pulse;
        out += `<circle cx="${tm.cx}" cy="${tm.cy}" r="${(r + 14).toFixed(1)}" fill="${tm.fill}" opacity="${(haloK * 0.45).toFixed(2)}" filter="url(#soft)"/>`;
        out += `<circle cx="${tm.cx}" cy="${tm.cy}" r="${r.toFixed(1)}" fill="${tm.fill}" stroke="${tm.stroke}" stroke-width="5.5" stroke-dasharray="16 10" opacity="${(haloK * 0.92).toFixed(2)}"/>`;
      });
    }

    // 15人の笑顔パーティクル：バラバラ → やさしい磁石のように3つのチームへすーっと集合！
    const gatherBase = cue(2) + 0.25;
    PARTICLES.forEach((p, idx) => {
      const popK = back(prog(t, cue(0) + 0.15 + idx * 0.055, 0.5));
      if (popK <= 0.01) return;
      const stag = (idx % 5) * 0.14 + p.team * 0.16;
      const gProg = eio(prog(t, gatherBase + stag, 2.05));
      const tgt = teamTarget(p.team, p.slot);
      // 二次ベジェ曲線でふわっと弧を描いて集合
      const mx = (p.sx + tgt.x) / 2;
      const my = (p.sy + tgt.y) / 2 + p.bow;
      const u = gProg;
      const bx = (1 - u) * (1 - u) * p.sx + 2 * (1 - u) * u * mx + u * u * tgt.x;
      const by = (1 - u) * (1 - u) * p.sy + 2 * (1 - u) * u * my + u * u * tgt.y;
      // バラバラ期はゆったりお散歩ゆらぎ
      const wanderX = Math.sin(t * 1.4 + p.phase) * 14 * (1 - gProg);
      const wanderY = Math.cos(t * 1.2 + p.phase * 1.3) * 10 * (1 - gProg);
      const px = bx + wanderX, py = by + wanderY;

      // 移動中にやさしい引きあう光のライン
      if (gProg > 0.04 && gProg < 0.92) {
        const lo = Math.sin(gProg * Math.PI) * 0.55;
        const tm = TEAMS[p.team];
        out += `<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${tm.cx}" y2="${tm.cy}" stroke="${tm.stroke}" stroke-width="3.5" stroke-dasharray="8 8" opacity="${lo.toFixed(2)}"/>`;
      }

      // cue(1) の読み上げ中にチーム別ほのかなハイライト
      let hiScale = 1;
      if (t >= cue(1) && t < cue(2)) {
        const sub = (t - cue(1)) / Math.max(0.5, cueE(1) - cue(1));
        if ((p.team === 0 && sub < 0.36) || (p.team === 1 && sub >= 0.30 && sub < 0.68) || (p.team === 2 && sub >= 0.62)) {
          hiScale = 1.14;
        }
      }

      out += shapeFriend(TEAMS[p.team].id, px, py, {
        s: 0.86 * Math.max(popK, 0.001) * hiScale,
        t,
        phase: p.phase,
        happy: gProg > 0.85,
      });
    });

    // 集合完了時のきらきらエフェクト
    const spK = prog(t, cue(2) + 2.55, 0.9);
    if (spK > 0 && spK < 1) {
      TEAMS.forEach((tm, ti) => {
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2 + ti * 0.4;
          const r = 135 + 48 * eo(spK);
          out += `<circle cx="${(tm.cx + Math.cos(a) * r).toFixed(1)}" cy="${(tm.cy + Math.sin(a) * r).toFixed(1)}" r="${(7 * (1 - spK)).toFixed(1)}" fill="${tm.stroke}"/>`;
        }
      });
    }

    // チーム名バッジ（3つがまとまったタイミングでぽんっ！）
    TEAMS.forEach((tm, ti) => {
      out += pop(badge(tm.name, { fill: tm.badgeBg, color: tm.badgeTxt, size: 24, pad: 18 }),
        t, cue(2) + 2.25 + ti * 0.16, tm.cx, tm.cy + 162);
    });
    out += `</g>`;

    // 右パネル（x:1165..1855, center 1510）
    out += pop(badge('なかま あつまり クラスター図解！', { fill: C.accent, size: 30, pad: 24 }), t, 0.2, 1510, 192);
    const meaningO = prog(t, cue(5), 0.5);
    const gatheredO = prog(t, cue(2) + 2.1, 0.5);
    let rCard = card(660, 340, { stroke: C.accentSoft, sw: 6 }) +
      text(0, -112, 'バラバラだった のに…', { size: 32, w: 700, fill: C.muted });
    rCard += g(
      text(0, -40, 'すきな ことが おなじ なかまが', { size: 34, w: 900, fill: C.redUi }) +
      text(0, 12, 'しぜんに あつまった！', { size: 42, w: 900, fill: C.redUi }),
      { o: gatheredO }
    );
    rCard += g(
      `<rect x="-300" y="64" width="600" height="72" rx="22" fill="${C.accentSoft}"/>` +
      text(0, 102, '「類（るい）」＝ おなじ なかま の こと', { size: 28, w: 900, fill: C.accent }),
      { o: meaningO }
    );
    out += pop(rCard, t, cue(0) + 0.3, 1510, 412);

    // しばいぬのまめ（B）登場！「ほんとだ 3つに あつまった！」
    out += kidShow('B', t, 1730, 835, { s: 0.55, start: cue(2) + 1.4, n: 0, bubble: false });
    out += talkBubble('B', 1405, 690, 1678, 686, 32);
    return out;
  },
});

// ---------- 4. おとなも「へえ！」ことばのひみつ（ふくろうのはかせ） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばの ひみつ（おとなも「へえ！」）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.2, 960, 148);

    // 左カード：中国の古い本『易経（えききょう）』
    const leftCard = card(810, 435, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ちゅうごくの むかしの ほん', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -162 }) +
      iconAncientBook(-265, -20, 0.96) +
      rubyText(70, -48, '『易経』', 'えききょう', { size: 62, rubySize: 24, fill: C.accent }) +
      text(70, 22, 'のことば が もとに なっているよ！', { size: 30, w: 900, fill: C.ink }) +
      `<rect x="-355" y="88" width="710" height="78" rx="22" fill="#fff" stroke="${C.ochreSoft}" stroke-width="4"/>` +
      text(0, 129, '「おなじ ような ものが しぜんに あつまる」', { size: 28, w: 900, fill: C.ochre });
    out += pop(leftCard, t, cue(1) - 0.15, 515, 422);

    // 右カード：英語にもそっくりなことわざ！＋3羽のおそろいの青い鳥
    const fly = eo(prog(t, cue(3), 2.4));
    const bx = lerp(-240, 0, fly);
    const rightCard = card(830, 435, { fill: '#fff', stroke: C.blueSoft, sw: 8 }) +
      g(badge('えいごにも そっくりな ことわざ！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -162 }) +
      // 空色の帯の中で3羽のおそろいの青い鳥がいっしょに飛ぶ！
      `<rect x="-365" y="-114" width="730" height="122" rx="24" fill="#edf7fc"/>` +
      `<g opacity="${clamp(prog(t, cue(3), 0.4)).toFixed(2)}">` +
      blueBirdSvg(bx - 125, -48, t, { s: 0.96, phase: 0.0 }) +
      blueBirdSvg(bx + 10, -68, t, { s: 1.04, phase: 1.1 }) +
      blueBirdSvg(bx + 145, -44, t, { s: 0.96, phase: 2.2 }) +
      `</g>` +
      text(0, 54, '"Birds of a feather flock together"', { size: 35, w: 900, fill: C.blueUi, ls: 0.01 }) +
      text(0, 114, '（おなじ はねの とりは いっしょに とぶよ！）', { size: 30, w: 900, fill: C.ink }) +
      text(0, 164, 'せかい どこでも おなじ ことに きづいていたんだね', { size: 25, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(3) - 0.15, 1395, 422);

    // ふくろうのはかせ（K）登場！「にこにこ していると いい なかまが あつまるんじゃ」
    out += kidShow('K', t, 1715, 842, { s: 0.62, start: cue(3) + 0.3, n: 0, bubble: false });
    out += talkBubble('K', 1135, 742, 1642, 730, 34);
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
      let a = pop(card(1420, 210) +
        `<circle cx="-595" cy="0" r="52" fill="${C.accent}"/>` +
        text(-595, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        iconClusterMini(-445, 0, t, 0.68) +
        text(-342, -24, 'すきな ことや せいかくが にている ひと どうしは', { size: 38, w: 900, anchor: 'start', fill: C.ink }) +
        text(-342, 34, 'しぜんに あつまりやすい！', { size: 46, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -124, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 365, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['すきな ことで つながる', C.redUi],
        ['じぶんが やさしく いると…', C.blueUi],
        ['やさしい ともだちが あつまる！', C.accent],
      ], t, 960, 615, { size: 35, gap: 28, start: 1.4, step: 0.65 });
      out += g(a, { o: aO });
    }

    const bO = prog(t, cue(2) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(2), 960, 148);
      b += g(text(0, 0, 'すてきな おともだちを よぶために、おうちや えんで ためしてみよう！', { size: 33, w: 700, fill: C.muted }),
        { x: 960, y: 226, o: prog(t, cue(2) + 0.35, 0.4) });

      // チャレンジ1アイコン：ハート＆おしゃべり吹き出し
      const heartSpeechIc = `<g transform="translate(0 -76)">
        <rect x="-118" y="-36" width="112" height="62" rx="30" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4.5"/>
        <path d="M -86 24 L -102 44 L -64 25 Z" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="-78" cy="-5" r="7" fill="${C.gold}"/><circle cx="-54" cy="-5" r="7" fill="${C.gold}"/>
        <rect x="6" y="-26" width="112" height="62" rx="30" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4.5"/>
        <path d="M 86 34 L 102 54 L 64 35 Z" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="50" cy="5" r="7" fill="${C.blueUi}"/><circle cx="74" cy="5" r="7" fill="${C.blueUi}"/>
        <path d="M 0 12 C -26 -4 -30 -24 -16 -34 C -8 -39 0 -30 0 -22 C 0 -30 8 -39 16 -34 C 30 -24 26 -4 0 12 Z"
              fill="#f0786c" stroke="#9b3e36" stroke-width="4" stroke-linejoin="round"/>
      </g>`;
      b += pop(card(680, 345, { stroke: C.goldSoft, sw: 7 }) + heartSpeechIc +
        text(0, 26, '① おともだちと おはなししよう', { size: 35, w: 900, fill: C.ink }) +
        text(0, 80, '「すきな あそび・すきな いろ」を はなしてみよう', { size: 26, w: 900, fill: C.redUi }) +
        text(0, 126, 'おなじ「すき！」が みつかるかも', { size: 25, w: 700, fill: C.muted }),
        t, cue(3), 545, 455);

      // チャレンジ2アイコン：にこにこひろば＆ごあいさつ
      const playgroundIc = `<g transform="translate(0 -76)">
        <ellipse cx="0" cy="36" rx="124" ry="20" fill="${C.accentSoft}"/>
        <!-- かわいいすべり台 -->
        <line x1="-84" y1="-22" x2="-84" y2="32" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
        <line x1="-62" y1="-22" x2="-62" y2="32" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
        <line x1="-84" y1="-4" x2="-62" y2="-4" stroke="${C.ochre}" stroke-width="5"/>
        <line x1="-84" y1="14" x2="-62" y2="14" stroke="${C.ochre}" stroke-width="5"/>
        <path d="M -62 -22 Q -20 -16 14 32" fill="none" stroke="${C.gold}" stroke-width="11" stroke-linecap="round"/>
        <!-- いっしょにあそぶ笑顔のなかま -->
        ${shapeFriend('star', 52, 4, { s: 0.72, t, phase: 0.4, happy: true })}
        ${shapeFriend('leaf', 96, 8, { s: 0.70, t, phase: 1.8, happy: true })}
        <circle cx="-106" cy="-34" r="13" fill="${C.gold}" opacity="0.85"/>
      </g>`;
      b += pop(card(680, 345, { stroke: C.accentSoft, sw: 7 }) + playgroundIc +
        text(0, 26, '② じぶんから こえを かけよう！', { size: 35, w: 900, fill: C.ink }) +
        text(0, 80, '「ありがとう」「いっしょに あそぼう」', { size: 28, w: 900, fill: C.accent }) +
        text(0, 126, 'にこにこ していると やさしい なかまが あつまるよ', { size: 24, w: 700, fill: C.muted }),
        t, cue(4), 1315, 455);

      // うさぎのみみ（S）登場！「いっしょに あそぼう！」
      b += kidShow('S', t, 1725, 838, { s: 0.54, start: cue(4) + 0.4, n: 0, bubble: false });
      b += talkBubble('S', 1350, 712, 1665, 692, 38);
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
    out += g(badge(EPISODE_NO + ' ｜ るいはともをよぶ', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
