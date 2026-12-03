// みぢかなことば図鑑 第2話：「情けは人の為ならず」って、親切にしちゃダメってこと？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第2話 専用のSVGパーツ ----------

// ぷっくりした絵本風ハート
function heartSvg(x, y, { s = 1, fill = '#e85a71', stroke = '#b8324a', glow = false, rot = 0, o = 1 } = {}) {
  if (o <= 0.001) return '';
  const path = 'M 0 30 C -4 26 -42 -2 -42 -22 C -42 -38 -28 -48 -14 -48 C -4 -48 0 -40 0 -34 C 0 -40 4 -48 14 -48 C 28 -48 42 -38 42 -22 C 42 -2 4 26 0 30 Z';
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})" opacity="${clamp(o).toFixed(3)}">
    ${glow ? `<circle cx="0" cy="-8" r="54" fill="#ff8fa3" opacity="0.45" filter="url(#glow)"/>` : ''}
    <path d="${path}" fill="${fill}" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="-16" cy="-28" rx="9" ry="5" transform="rotate(-28 -16 -28)" fill="#fff" opacity="0.65"/>
  </g>`;
}

// きらきらスター（4角の星がふわっと光る）
function sparkleBurst(cx, cy, t, { r = 74, col = C.gold, count = 8, s = 1, o = 1 } = {}) {
  if (o <= 0.01) return '';
  let out = '';
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + t * 0.6;
    const rr = r * (0.85 + 0.18 * Math.sin(t * 5 + i * 1.3));
    const px = cx + Math.cos(a) * rr;
    const py = cy + Math.sin(a) * rr;
    const sc = s * (0.7 + 0.35 * Math.sin(t * 6 + i * 2.1));
    out += `<g transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(${sc.toFixed(2)})" opacity="${clamp(o).toFixed(2)}">
      <path d="M 0 -16 Q 3 -3 16 0 Q 3 3 0 16 Q -3 3 -16 0 Q -3 -3 0 -16 Z" fill="${i % 2 === 0 ? col : '#ff8fa3'}"/>
    </g>`;
  }
  return out;
}

// クイズ1番＆正解アイコン：めぐり戻るハート
function iconHeartLoop(cx, cy, t, s = 1) {
  const pulse = 1 + Math.sin(t * 4.5) * 0.06;
  const rot = (t * 28) % 360;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <g transform="rotate(${rot.toFixed(1)})">
      ${loopArrow(0, 0, 68, 68, { progress: 1, color: C.accent, width: 10, segments: 2, gapDeg: 44, cw: true })}
    </g>
    ${heartSvg(0, 8, { s: 0.85 * pulse, fill: '#e85a71', stroke: '#b8324a' })}
  </g>`;
}

// クイズ2番アイコン：ムッとした顔＋バツ印
function iconGrumpyX(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="-12" cy="4" r="54" fill="#f6e3c5" stroke="${C.ink}" stroke-width="5"/>
    <path d="M -36 -14 L -18 -6 M 12 -14 L -6 -6" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="-26" cy="2" r="5.5" fill="${C.ink}"/><circle cx="2" cy="2" r="5.5" fill="${C.ink}"/>
    <path d="M -26 26 Q -12 16 2 26" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
    <g transform="translate(46 -32) scale(0.45)">
      <circle cx="0" cy="0" r="68" fill="${C.redUi}" stroke="#fff" stroke-width="10"/>
      <path d="M -28 -28 L 28 28 M 28 -28 L -28 28" stroke="#fff" stroke-width="16" stroke-linecap="round"/>
    </g>
  </g>`;
}

// クイズ3番アイコン：プレゼント交換だけ
function iconGiftTrade(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-46" y="-12" width="92" height="66" rx="12" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="5"/>
    <rect x="-52" y="-26" width="104" height="22" rx="8" fill="${C.gold}" stroke="${C.ochre}" stroke-width="5"/>
    <rect x="-10" y="-26" width="20" height="80" fill="${C.redUi}"/>
    <path d="M 0 -26 C -26 -54 -44 -34 -14 -26 M 0 -26 C 26 -54 44 -34 14 -26" fill="none" stroke="${C.redUi}" stroke-width="7" stroke-linecap="round"/>
    <path d="M -78 -48 H -40 M -50 -58 L -40 -48 L -50 -38" fill="none" stroke="${C.blueUi}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 78 -48 H 40 M 50 -58 L 40 -48 L 50 -38" fill="none" stroke="${C.blueUi}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

// 循環図の4人のかわいい人物メダリオン（role: 'me' | 'friend' | 'shop' | 'neighbor'）
function personNode(x, y, role, { label = '', labelPos = 'bottom', happy = 0, s = 1, t = 0 } = {}) {
  const bgMap = { me: '#fde7eb', friend: '#e0f2fb', shop: '#e2f3ea', neighbor: '#faecd0' };
  const rimMap = { me: '#e85a71', friend: C.blueUi, shop: C.accent, neighbor: C.gold };
  const shirtMap = { me: '#e85a71', friend: '#4f9dc7', shop: '#2e8b6e', neighbor: '#d9953b' };
  const bg = bgMap[role] || '#fff';
  const rim = rimMap[role] || C.accent;
  const shirt = shirtMap[role] || C.accent;
  const bob = happy > 0.2 ? Math.abs(Math.sin(t * 7)) * 5 * happy : 0;
  const scalePop = 1 + happy * 0.08;

  // 髪・帽子・小物
  let hair = '';
  if (role === 'me') {
    // 6さいの女の子（おかっぱ＋ピンクのリボン）
    hair = `<path d="M -30 -8 C -32 -38 32 -38 30 -8 L 32 10 L 20 8 L 20 -12 C 8 -20 -8 -20 -20 -12 L -20 8 L -32 10 Z" fill="#4a3529"/>
      <path d="M 16 -28 L 34 -38 L 30 -20 Z M 16 -28 L 2 -40 L 18 -40 Z" fill="#e85a71" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="17" cy="-29" r="4.5" fill="#fff"/>`;
  } else if (role === 'friend') {
    // おともだち（元気なキャップ）
    hair = `<path d="M -28 -10 C -26 -36 26 -36 28 -10 Z" fill="#5c4033"/>
      <path d="M -29 -16 C -25 -42 25 -42 29 -16 Z" fill="${C.gold}" stroke="${C.ochre}" stroke-width="3"/>
      <path d="M -26 -16 Q 4 -24 38 -14 Q 20 -10 -26 -16 Z" fill="${C.ochre}"/>`;
  } else if (role === 'shop') {
    // おみせのひと（やさしい店員さん＋サンバイザー＆エプロン）
    hair = `<path d="M -28 -8 C -28 -36 28 -36 28 -8 Z" fill="#4a3529"/>
      <path d="M -30 -16 Q 0 -30 30 -16 L 26 -28 Q 0 -38 -26 -28 Z" fill="${C.accent}"/>
      <path d="M -16 26 L -12 46 L 12 46 L 16 26 Z" fill="#fffaf0"/>`;
  } else {
    // きんじょのひと（やさしい丸メガネ＆ふんわり髪）
    hair = `<path d="M -30 -6 C -34 -38 34 -38 30 -6 C 24 -22 -24 -22 -30 -6 Z" fill="#8b7d72"/>
      <circle cx="-11" cy="-2" r="9.5" fill="none" stroke="${C.ochre}" stroke-width="3"/>
      <circle cx="11" cy="-2" r="9.5" fill="none" stroke="${C.ochre}" stroke-width="3"/>
      <line x1="-1.5" y1="-2" x2="1.5" y2="-2" stroke="${C.ochre}" stroke-width="3"/>`;
  }

  // 目・口（ハートが届くとにっこり笑顔に！）
  const eyes = happy > 0.45
    ? `<path d="M -17 -2 Q -11 -10 -5 -2 M 5 -2 Q 11 -10 17 -2" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`
    : `<circle cx="-11" cy="-2" r="4" fill="${C.ink}"/><circle cx="11" cy="-2" r="4" fill="${C.ink}"/>`;
  const mouth = happy > 0.45
    ? `<path d="M -10 10 Q 0 22 10 10 Z" fill="#e85a71"/>`
    : `<path d="M -9 10 Q 0 18 9 10" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`;

  const lw = tw(label, 26, 900, 0.04) + 36;
  const ly = labelPos === 'top' ? -78 : 78;
  const labelSvg = label
    ? `<rect x="${-lw / 2}" y="${ly - 22}" width="${lw}" height="44" rx="22" fill="${happy > 0.45 ? rim : 'rgba(255,250,240,0.96)'}" stroke="${rim}" stroke-width="3.5"/>
       ${text(0, ly + 1, label, { size: 26, w: 900, fill: happy > 0.45 ? '#fff' : C.ink })}`
    : '';

  return `<g transform="translate(${x.toFixed(1)} ${(y - bob).toFixed(1)}) scale(${s})">
    <g transform="scale(${scalePop.toFixed(3)})">
      ${happy > 0.45 ? `<circle cx="0" cy="0" r="64" fill="${rim}" opacity="0.22" filter="url(#soft)"/>` : ''}
      <circle cx="0" cy="0" r="54" fill="${bg}" stroke="${rim}" stroke-width="${happy > 0.45 ? 7 : 5}" filter="url(#shadow)"/>
      <clipPath id="pc_${role}"><circle cx="0" cy="0" r="50"/></clipPath>
      <g clip-path="url(#pc_${role})">
        <path d="M -36 52 C -34 24 34 24 36 52 Z" fill="${shirt}"/>
        <circle cx="0" cy="-2" r="24" fill="#fde0c6"/>
        <ellipse cx="-18" cy="7" rx="6" ry="3.5" fill="#f398a6" opacity="${(0.4 + happy * 0.45).toFixed(2)}"/>
        <ellipse cx="18" cy="7" rx="6" ry="3.5" fill="#f398a6" opacity="${(0.4 + happy * 0.45).toFixed(2)}"/>
        ${eyes}
        ${mouth}
        ${hair}
      </g>
    </g>
    ${labelSvg}
  </g>`;
}

// チャレンジ1アイコン：ドアをそっと押さえる
function iconDoorHold(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-54" y="-58" width="94" height="116" rx="10" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="5"/>
    <path d="M -50 -54 L 16 -44 L 16 48 L -50 54 Z" fill="#d99d55" stroke="#7a4e1e" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="2" cy="4" r="6" fill="${C.gold}" stroke="#7a4e1e" stroke-width="3"/>
    <path d="M 18 14 C 34 10 46 18 42 30 C 38 38 22 36 14 26 Z" fill="#fde0c6" stroke="${C.ink}" stroke-width="3.5"/>
    ${heartSvg(46, -24, { s: 0.44, fill: '#e85a71', stroke: '#b8324a' })}
  </g>`;
}

// チャレンジ2アイコン：おとしものを拾ってわたす（かわいいハンカチ＋キラキラ）
function iconPickUp(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M -46 -12 L 4 -40 L 48 -4 L -2 24 Z" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -32 -10 L 2 -28 L 32 -4 L -2 14 Z" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-dasharray="6 5"/>
    <path d="M -62 36 Q -28 24 -4 34 Q 14 40 24 28 Q 36 36 14 50 Q -20 56 -62 48 Z" fill="#fde0c6" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
    ${heartSvg(46, -34, { s: 0.42, fill: '#e85a71', stroke: '#b8324a' })}
    <path d="M -44 -42 Q -42 -32 -32 -30 Q -42 -28 -44 -18 Q -46 -28 -56 -30 Q -46 -32 -44 -42 Z" fill="${C.gold}"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(card(1420, 330, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -122 }) +
      rubyText(0, 14, '「情けは人の為ならず」', 'なさけはひとのためならず', { size: 84, rubySize: 30, fill: C.accent }) +
      text(0, 112, 'しんせつに しちゃ ダメって こと？', { size: 42, w: 900, fill: C.redUi }),
      t, cue(0), 960, 355);
    // しばいぬのまめが登場して質問！
    out += kidShow('B', t, 360, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 765, 670, 425, 678, 42);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1580, 285);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：ほんとうの いみは どれ？', { fill: C.accent, size: 42, pad: 38 }), t, 0.2, 960, 160);
    const cur = curLine();
    const cards = [
      ['1', 'めぐりめぐって', 'じぶんに かえってくる', iconHeartLoop(0, -48, t, 0.90)],
      ['2', 'あいてが ダメになる', 'しんせつは やめよう', iconGrumpyX(0, -48, 0.92)],
      ['3', 'おれいが もらえる', 'あいてだけ しんせつに', iconGiftTrade(0, -48, 0.92)],
    ];
    cards.forEach(([num, label, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 475;
      const inner = card(510, 420, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-192" cy="-152" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-192, -150, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 96, label, { size: 38, w: 900, fill: C.ink }) +
        text(0, 150, sub, { size: 30, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 748, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 792, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. ことばを分解：「人の為」＋「ならず」 ----------
SCENES.push({
  id: 'split',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const sep = eo(prog(t, cue(1), 0.7)) * 52;
    const hl = eo(prog(t, cue(1) + 0.3, 0.5));

    // 上段：言葉を2つに分けるアニメーション
    const leftPill = card(420, 148, { fill: '#fff', stroke: C.blueUi, sw: 6 }) +
      rubyText(0, 22, '人の為', 'ひとのため', { size: 62, rubySize: 24, fill: C.ink });
    const rightPill = card(440, 148, { fill: mix('#ffffff', '#fff7e0', hl), stroke: C.gold, sw: 7 }) +
      rubyText(0, 22, 'ならず', hl > 0.4 ? 'ここが ポイント！' : 'ならず', { size: 62, rubySize: 24, fill: C.redUi, rubyFill: C.ochre });

    out += pop(leftPill, t, cue(0), 960 - 225 - sep, 218);
    out += pop(rightPill, t, cue(0) + 0.15, 960 + 235 + sep, 218);
    out += g(text(0, 4, '＋', { size: 58, w: 900, fill: C.ochre }), { x: 960, y: 218, o: prog(t, cue(1) + 0.1, 0.4) });

    // 下段：誤解 vs 本来の意味 compareCard 2枚
    out += pop(compareCard(740, 256, {
      tag: '× よくある ごかい', tagColor: C.redUi,
      title: 'ひとの ために ならない', sub: '「しんせつにしちゃ ダメ？」',
      border: C.redSoft,
    }), t, cue(2), 480, 478);

    out += pop(compareCard(810, 256, {
      tag: '◎ ほんとうの いみ', tagColor: C.accent,
      title: 'ひとの ため「だけではない」', sub: '→ じぶんの ためにも なる！',
      fill: '#f7fcf9', border: C.accentSoft,
    }), t, cue(3), 1300, 478);

    // 右上にきらきら演出（ほんとうの意味が出たとき）
    const spO = prog(t, cue(3) + 0.25, 0.4);
    if (spO > 0) {
      out += sparkleBurst(1670, 368, t, { r: 36, col: C.gold, count: 5, s: 0.72, o: spO * 0.9 });
    }

    // うさぎのみみが登場！
    out += kidShow('S', t, 1730, 845, { s: 0.50, start: cue(3) + 0.2, n: 0, bubble: false });
    out += talkBubble('S', 1360, 718, 1672, 696, 42);
    return out;
  },
});

// ---------- 4. やさしさがめぐるループ図解 ----------
SCENES.push({
  id: 'loop',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const cx = 600, cy = 480, rx = 285, ry = 195;

    // 左：循環ループの大きなステージカード
    out += `<rect x="85" y="150" width="1030" height="670" rx="34" fill="#fffdf8" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;

    // 4段階の進行（0→1→2→3→4）
    const s1 = eo(prog(t, cue(1), 1.6));
    const s2 = eo(prog(t, cue(2), 1.6));
    const s3 = eo(prog(t, cue(3), 1.6));
    const s4 = eo(prog(t, cue(4), 1.5));
    const loopProg = (s1 + s2 + s3 + s4) / 4;

    // 中央のあたたかい円バッジ（文字にゆとりをもたせる）
    const complete = prog(t, cue(4) + 1.0, 0.6);
    out += `<circle cx="${cx}" cy="${cy}" r="112" fill="${mix('#f6efe0', '#fde7eb', complete)}" stroke="${mix(C.line, '#e85a71', complete)}" stroke-width="4" stroke-dasharray="10 8"/>`;
    out += text(cx, cy - 16, complete > 0.5 ? 'やさしい わ が' : 'しんせつの', { size: 25, w: 900, fill: complete > 0.5 ? '#c73a53' : C.accent });
    out += text(cx, cy + 20, complete > 0.5 ? 'つながった！' : 'ぐるっと わ', { size: 27, w: 900, fill: complete > 0.5 ? '#c73a53' : C.ink });

    // ループ矢印（4区間が順番に伸びる・人物ラベルにぶつからない余白）
    out += loopArrow(cx, cy, rx - 10, ry - 4, { progress: loopProg, color: C.accent, width: 12, segments: 4, gapDeg: 40, cw: true });

    // 4人のキャラクター（ハートが到着すると笑顔＆輝きが増す）
    const hMe = Math.max(prog(t, cue(1), 0.3) * 0.45, prog(t, cue(4) + 1.0, 0.5));
    const hFriend = prog(t, cue(1) + 1.1, 0.5);
    const hShop = prog(t, cue(2) + 1.1, 0.5);
    const hNeighbor = prog(t, cue(3) + 1.1, 0.5);

    out += personNode(cx, cy - ry, 'me', { label: 'じぶん', labelPos: 'top', happy: hMe, t });
    out += personNode(cx + rx, cy, 'friend', { label: 'ともだち', labelPos: 'bottom', happy: hFriend, t });
    out += personNode(cx, cy + ry, 'shop', { label: 'おみせの ひと', labelPos: 'bottom', happy: hShop, t });
    out += personNode(cx - rx, cy, 'neighbor', { label: 'きんじょの ひと', labelPos: 'bottom', happy: hNeighbor, t });

    // 旅する光るピンクのハート（楕円上をなめらかに移動し、戻ったらじぶんの横で輝く）
    const heartVisible = prog(t, cue(1) - 0.1, 0.35);
    if (heartVisible > 0) {
      const angDeg = -90 + (s1 + s2 + s3 + s4) * 90;
      const rad = angDeg * Math.PI / 180;
      const hx = cx + Math.cos(rad) * (rx - 10) + complete * 74;
      const hy = cy + Math.sin(rad) * (ry - 4) - 8 - complete * 24;
      const pulse = 0.80 + Math.sin(t * 7) * 0.07 + complete * 0.10;
      out += heartSvg(hx, hy, { s: pulse, fill: '#e85a71', stroke: '#b8324a', glow: true, rot: Math.sin(t * 5) * 6, o: heartVisible });
    }
    // じぶんに戻ったときのキラキラ！
    if (complete > 0.05) {
      out += sparkleBurst(cx + 22, cy - ry - 6, t, { r: 92, col: C.gold, count: 8, s: 0.92, o: complete });
    }

    // 右パネル：4ステップ解説カード
    out += pop(badge('しんせつの わ が めぐるよ！', { fill: C.accent, size: 32, pad: 26 }), t, 0.2, 1495, 192);
    const steps = [
      ['① じぶん → ともだち', s1 > 0.05],
      ['② ともだち → おみせの ひと', s2 > 0.05],
      ['③ おみせの ひと → きんじょの ひと', s3 > 0.05],
      ['④ きんじょの ひと → じぶんへ！', s4 > 0.2],
    ];
    let list = card(660, 355, { stroke: C.accentSoft, sw: 6 });
    steps.forEach(([txt, on], idx) => {
      const yy = -114 + idx * 76;
      const isLast = idx === 3 && on;
      list += `<rect x="-295" y="${yy - 28}" width="590" height="56" rx="16" fill="${isLast ? '#fde7eb' : on ? C.accentSoft : '#f7f3ea'}"/>`;
      list += text(-268, yy + 2, txt, { size: 29, w: 900, anchor: 'start', fill: isLast ? '#c73a53' : on ? C.accent : C.muted });
    });
    out += pop(list, t, cue(0) + 0.3, 1495, 415);

    // しばいぬのまめが登場！
    out += kidShow('B', t, 1720, 835, { s: 0.54, start: cue(4) + 0.3, n: 0, bubble: false });
    out += talkBubble('B', 1370, 695, 1664, 688, 38);
    return out;
  },
});

// ---------- 5. はかせのまめちしき（親も「へえ！」） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おとなも「へえ！」）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.2, 960, 155);

    // 左：文化庁の調査トリビアカード（確認済みの事実のみ、未確認の％は書かない）
    const leftCard = card(830, 500, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ぶんかちょうの ちょうさでも…', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -186 }) +
      text(0, -82, 'おとなでも ぎゃくの いみに', { size: 46, w: 900, fill: C.ink }) +
      text(0, -14, 'おもっている ひとが おおいんだよ！', { size: 46, w: 900, fill: C.redUi }) +
      `<line x1="-330" y1="54" x2="330" y2="54" stroke="${C.ochreSoft}" stroke-width="4" stroke-dasharray="10 8"/>` +
      text(0, 114, '「為（ため）ならず」を「ためにならない」と', { size: 31, w: 700, fill: C.muted }) +
      text(0, 162, 'よみまちがえやすい ていばんの ことわざ！', { size: 32, w: 900, fill: C.accent }) +
      text(0, 212, '※ 文化庁「国語に関する世論調査」でも取り上げられています', { size: 22, w: 700, fill: C.muted });
    out += pop(leftCard, t, cue(1), 525, 480);

    // 右：一方通行 vs 循環ループのくらべ図
    const miniRot = (t * 36) % 360;
    const miniFace = (fx, fy, bg, happy) => `<g transform="translate(${fx} ${fy})">
      <circle cx="0" cy="0" r="24" fill="${bg}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="-7" cy="-3" r="2.8" fill="${C.ink}"/><circle cx="7" cy="-3" r="2.8" fill="${C.ink}"/>
      ${happy ? `<path d="M -6 6 Q 0 12 6 6" fill="none" stroke="${C.ink}" stroke-width="2.8" stroke-linecap="round"/>`
              : `<line x1="-6" y1="8" x2="6" y2="8" stroke="${C.ink}" stroke-width="2.8" stroke-linecap="round"/>`}
    </g>`;
    const rightCard = card(760, 390, { stroke: C.accentSoft, sw: 6 }) +
      text(0, -150, 'やさしい きもちの ひろがりかた', { size: 34, w: 900, fill: C.ink }) +
      // 上段：× 1回だけのおれい
      `<rect x="-330" y="-108" width="660" height="106" rx="20" fill="#fbf2ee" stroke="${C.redSoft}" stroke-width="4"/>` +
      g(badge('× すぐ おれいを まつ', { fill: C.redUi, size: 24, pad: 18 }), { x: -165, y: -55 }) +
      miniFace(48, -55, '#fde0c6', true) +
      arrow(80, -55, 166, -55, { color: C.redUi, width: 7, head: 16, dashed: '8 8' }) +
      miniFace(198, -55, '#dceef7', false) +
      text(268, -53, '？', { size: 42, w: 900, fill: C.redUi }) +
      // 下段：◎ ぐるっとめぐるやさしさ
      `<rect x="-330" y="18" width="660" height="148" rx="20" fill="#eff9f4" stroke="${C.accentSoft}" stroke-width="4"/>` +
      g(badge('◎ ぐるっと めぐる！', { fill: C.accent, size: 24, pad: 18 }), { x: -175, y: 66 }) +
      text(-175, 124, 'まちじゅうが あたたかい', { size: 26, w: 900, fill: C.accent }) +
      `<g transform="translate(155 92)">
        <g transform="rotate(${miniRot.toFixed(1)})">
          ${loopArrow(0, 0, 52, 52, { progress: 1, color: C.accent, width: 7, segments: 3, gapDeg: 38, cw: true })}
        </g>
        ${heartSvg(0, 6, { s: 0.56, fill: '#e85a71', stroke: '#b8324a' })}
      </g>`;
    out += pop(rightCard, t, cue(2), 1410, 425);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1730, 845, { s: 0.60, start: cue(3) - 0.2, n: 0, bubble: false });
    out += talkBubble('K', 1310, 738, 1662, 725, 38);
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
      let a = pop(card(1380, 190) +
        `<circle cx="-590" cy="0" r="52" fill="${C.accent}"/>` +
        text(-590, 3, '1', { size: 58, w: 900, fill: '#fff' }) +
        iconHeartLoop(-450, 0, t, 0.72) +
        text(-348, 2, 'めぐりめぐって じぶんに かえってくる', { size: 50, w: 900, anchor: 'start' }),
        t, 0.2, 960, 355);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 370, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['ひとのため「だけではない」', C.accent], ['やさしさは めぐる', C.redUi], ['じぶんも うれしい', C.gold]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 150);
      b += g(text(0, 0, 'まいにちの なかで、ちいさな しんせつを ひとつ してみよう！', { size: 36, w: 700, fill: C.muted }),
        { x: 960, y: 232, o: prog(t, cue(1) + 0.35, 0.4) });
      // チャレンジカード1：ドアをそっと押さえてあげる
      b += pop(card(650, 350, { stroke: C.blueSoft, sw: 6 }) +
        iconDoorHold(0, -56, 1.08) +
        text(0, 56, '① ドアを そっと おさえてあげる', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, 'つぎの ひとも にっこり うれしいよ！', { size: 28, w: 700, fill: C.muted }),
        t, cue(2), 590, 465);
      // チャレンジカード2：おとしものを拾ってわたす
      b += pop(card(650, 350, { stroke: C.accentSoft, sw: 6 }) +
        iconPickUp(0, -56, 1.08) +
        text(0, 56, '② おとしものを ひろって わたす', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, '「ありがとう」の ハートが うまれるよ！', { size: 28, w: 700, fill: C.muted }),
        t, cue(2) + 1.3, 1310, 465);
      // 下のあたたかいまとめリボン＋ハート
      b += pop(
        badge('ちいさな しんせつで、やさしい わ を まわそう！', { fill: C.redUi, size: 34, pad: 34 }) +
        heartSvg(-485, 6 + Math.sin(t * 4) * 5, { s: 0.62, fill: '#e85a71', stroke: '#b8324a' }) +
        heartSvg(485, 6 - Math.sin(t * 4) * 5, { s: 0.62, fill: '#e85a71', stroke: '#b8324a' }),
        t, cue(3), 960, 735);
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
    out += g(badge(EPISODE_NO + ' ｜ なさけはひとのためならず', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
