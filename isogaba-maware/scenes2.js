// いいまわし図鑑 第1話：「急がば回れ」は、もともと何を回ること？
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第1話 専用のSVGパーツ ----------

// 富士山アイコン（クイズ1番用）
function iconFuji(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M -88 54 L -26 -46 Q 0 -58 26 -46 L 88 54 Z" fill="${C.blueUi}"/>
    <path d="M -26 -46 Q 0 -58 26 -46 L 44 -14 L 22 -24 L 6 -8 L -10 -24 L -28 -10 L -44 -14 Z" fill="#fff"/>
    <circle cx="54" cy="-36" r="18" fill="${C.gold}" opacity="0.9"/>
  </g>`;
}

// 琵琶湖アイコン（クイズ2番用・さざなみアニメ）
function iconBiwa(cx, cy, t, s = 1) {
  const wv = Math.sin(t * 4) * 5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M 10 -62 C 42 -60 60 -26 42 4 C 28 24 22 44 10 62 C -4 68 -24 58 -24 36 C -24 14 -44 -2 -34 -30 C -26 -54 -8 -64 10 -62 Z" fill="#7fc4e8" stroke="${C.blueUi}" stroke-width="6"/>
    <path d="M -14 -16 Q ${-2 + wv} -22 10 -16 Q ${22 + wv} -10 30 -16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <path d="M -12 18 Q ${0 - wv} 12 12 18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

// お城とお堀アイコン（クイズ3番用）
function iconCastle(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="50" rx="88" ry="18" fill="#8cc8e6"/>
    <path d="M -52 46 L -40 16 L 40 16 L 52 46 Z" fill="#a8a092"/>
    <rect x="-32" y="-12" width="64" height="30" fill="#fff"/>
    <path d="M -46 -10 Q 0 -22 46 -10 L 36 -26 L -36 -26 Z" fill="${C.ink}"/>
    <rect x="-20" y="-42" width="40" height="18" fill="#fff"/>
    <path d="M -32 -40 Q 0 -52 32 -40 L 18 -58 L -18 -58 Z" fill="${C.ink}"/>
    <circle cx="-14" cy="-60" r="5" fill="${C.gold}"/><circle cx="14" cy="-60" r="5" fill="${C.gold}"/>
  </g>`;
}

// 帆かけ舟（左向きが正面＝矢橋→大津の進行方向）
function boatSvg(x, y, { rot = 0, s = 1, sailColor = '#fffaf0' } = {}) {
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s})">
    <path d="M -48 4 Q -32 24 28 24 L 46 6 L -34 6 Z" fill="#8b5a2b" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <line x1="2" y1="6" x2="2" y2="-56" stroke="#5c3a1e" stroke-width="6" stroke-linecap="round"/>
    <path d="M 2 -52 Q -36 -28 -28 -2 L 4 -2 Q -4 -26 2 -52 Z" fill="${sailColor}" stroke="${C.redUi}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 2 -54 L -18 -48 L 2 -42 Z" fill="${C.redUi}"/>
  </g>`;
}

// 笠をかぶった旅人（dir: 1=右向き, -1=左向き）
function travelerSvg(x, y, t, { dir = 1, walking = true, s = 1 } = {}) {
  const step = walking ? Math.sin(t * 11) * 8 : 0;
  const bob = walking ? Math.abs(Math.sin(t * 11)) * 4 : 0;
  return `<g transform="translate(${x.toFixed(1)} ${(y - bob).toFixed(1)}) scale(${dir * s} ${s})">
    <line x1="-6" y1="6" x2="${(-6 - step).toFixed(1)}" y2="26" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <line x1="6" y1="6" x2="${(6 + step).toFixed(1)}" y2="26" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <path d="M -14 -16 L 14 -16 L 18 10 L -18 10 Z" fill="${C.accent}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="0" cy="-26" r="12" fill="#f6d6bd" stroke="${C.ink}" stroke-width="3"/>
    <path d="M -28 -28 Q 0 -48 28 -28 Z" fill="${C.gold}" stroke="#8a621c" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="14" y1="-8" x2="22" y2="24" stroke="#7a522a" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

// ゴール旗
function goalFlag(x, y, label, col, k = 1) {
  if (k <= 0.01) return '';
  const w = tw(label, 28, 900, 0.04) + 38;
  return g(`
    <line x1="0" y1="0" x2="0" y2="-78" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <rect x="0" y="-82" width="${w}" height="46" rx="12" fill="${col}"/>
    ${text(w / 2, -59, label, { size: 28, w: 900, fill: '#fff' })}
  `, { x, y, s: Math.max(back(k), 0.001), o: clamp(k * 2) });
}

// 折れ線上の位置と向き（progress 0..1）
function pathPos(pts, progress) {
  const p = clamp(progress);
  const segs = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segs.push(d); total += d;
  }
  let rem = total * p;
  for (let i = 0; i < segs.length; i++) {
    if (rem <= segs[i] || i === segs.length - 1) {
      const u = segs[i] > 0 ? clamp(rem / segs[i]) : 0;
      const x = lerp(pts[i][0], pts[i + 1][0], u), y = lerp(pts[i][1], pts[i + 1][1], u);
      const dx = pts[i + 1][0] - pts[i][0];
      return { x, y, dir: dx < -2 ? -1 : dx > 2 ? 1 : -1 };
    }
    rem -= segs[i];
  }
  return { x: pts[0][0], y: pts[0][1], dir: -1 };
}

// 琵琶湖南部の共通ルート座標（地図カード内 x:90..1120, y:155..825）
const ROUTE_BOAT = [[925, 465], [815, 455], [640, 475], [470, 505]];
const ROUTE_WALK = [[925, 465], [920, 595], [825, 700], [675, 725], [535, 725], [445, 635], [470, 505]];

// 琵琶湖南部マップの描画（晴れ・嵐のどちらでも使える）
function biwaMap(t, { stormy = 0, boatProg = 1, walkProg = 1, showLabels = 1 } = {}) {
  const landBg = mix('#f4eedc', '#dde3e6', stormy);
  const waterCol = mix('#9ed5ef', '#547f9e', stormy);
  const waterStroke = mix('#68afd4', '#3b5f7a', stormy);
  let out = `<g>`;
  // マップ枠
  out += `<rect x="90" y="155" width="1030" height="670" rx="32" fill="${landBg}" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
  out += `<clipPath id="mapclip"><rect x="94" y="159" width="1022" height="662" rx="28"/></clipPath><g clip-path="url(#mapclip)">`;
  // うすい等高線・地形アクセント
  out += `<ellipse cx="265" cy="295" rx="170" ry="120" fill="${mix('#e3ebd5', '#c8d2cf', stormy)}" opacity="0.7"/>`;
  out += `<ellipse cx="970" cy="610" rx="150" ry="150" fill="${mix('#e6edd8', '#ccd5d3', stormy)}" opacity="0.6"/>`;
  // 琵琶湖南部＋瀬田川
  out += `<path d="M 480 140 C 560 150 760 150 860 140 L 875 340 C 860 440 835 535 765 615 C 700 688 650 708 632 760 L 628 840 L 580 840 L 578 758 C 560 705 495 660 462 575 C 435 505 445 380 480 140 Z" fill="${waterCol}" stroke="${waterStroke}" stroke-width="6"/>`;
  // さざなみ／荒波
  const waveAmp = lerp(5, 16, stormy);
  const waveSpd = lerp(3.2, 9.5, stormy);
  [[570, 310], [720, 340], [600, 440], [730, 505], [560, 560], [665, 615]].forEach(([wx, wy], i) => {
    const dx = Math.sin(t * waveSpd + i * 1.4) * waveAmp;
    const h = lerp(5, 14, stormy);
    out += `<path d="M ${wx - 32 + dx} ${wy} Q ${wx - 16 + dx} ${wy - h} ${wx + dx} ${wy} T ${wx + 32 + dx} ${wy}" fill="none" stroke="#fff" stroke-width="${lerp(4, 6, stormy)}" stroke-linecap="round" opacity="${lerp(0.65, 0.9, stormy)}"/>`;
  });
  // 比叡山（北西）
  out += `<g transform="translate(245 295)">
    <path d="M -115 58 L -38 -62 Q -28 -74 -16 -62 L 42 58 Z" fill="${mix('#679b6f', '#4b6b62', stormy)}"/>
    <path d="M -30 58 L 32 -44 Q 42 -54 52 -44 L 118 58 Z" fill="${mix('#4e825a', '#3d5852', stormy)}"/>
    ${rubyText(0, 92, '比叡山', 'ひえいざん', { size: 32, rubySize: 18, fill: C.ink })}
  </g>`;
  // 瀬田の長橋（南）
  out += `<g transform="translate(605 718)">
    <rect x="-78" y="-12" width="156" height="24" rx="8" fill="#c78a42" stroke="#6e471b" stroke-width="4"/>
    <line x1="-54" y1="12" x2="-54" y2="26" stroke="#6e471b" stroke-width="6"/>
    <line x1="0" y1="12" x2="0" y2="26" stroke="#6e471b" stroke-width="6"/>
    <line x1="54" y1="12" x2="54" y2="26" stroke="#6e471b" stroke-width="6"/>
    <rect x="-112" y="34" width="224" height="58" rx="16" fill="rgba(255,250,240,0.92)"/>
    ${rubyText(0, 72, '瀬田の長橋', 'せたのながはし', { size: 28, rubySize: 16, fill: C.accent })}
  </g>`;
  // 2つのルート線
  if (boatProg > 0) out += routeLine(ROUTE_BOAT, boatProg, { color: C.redUi, width: 10, dashed: '16 14', dot: false });
  if (walkProg > 0) out += routeLine(ROUTE_WALK, walkProg, { color: C.accent, width: 10, dashed: '16 14', dot: false });
  // 各地点ピン
  if (showLabels > 0) {
    const pin = (x, y, name, ruby, sub, col, align = 'middle', ox = 0, oy = -36) =>
      `<g opacity="${showLabels}">
        <circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="${col}" stroke-width="6"/>
        ${rubyText(x + ox, y + oy, name, ruby, { size: 32, rubySize: 18, fill: C.ink })}
        ${sub ? text(x + ox, y + oy + 32, sub, { size: 22, w: 700, fill: col }) : ''}
      </g>`;
    out += pin(925, 465, '草津', 'くさつ', 'スタート', C.ink, 'middle', 76, -12);
    out += pin(815, 455, '矢橋', 'やばせ', '船のりば', C.redUi, 'middle', 20, -68);
    out += pin(470, 505, '大津', 'おおつ', 'ゴール', C.blueUi, 'middle', -100, -10);
  }
  // 晴れアイコン or 比叡おろし風ライン
  if (stormy < 0.5) {
    const rot = t * 18;
    out += g(`<circle r="38" fill="${C.gold}" opacity="0.25" filter="url(#soft)"/>
      <g transform="rotate(${rot})">${[0,45,90,135,180,225,270,315].map(a => `<line x1="0" y1="-44" x2="0" y2="-56" stroke="${C.gold}" stroke-width="7" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}</g>
      <circle r="32" fill="${C.gold}"/>
      <circle cx="-10" cy="-4" r="3.5" fill="${C.ink}"/><circle cx="10" cy="-4" r="3.5" fill="${C.ink}"/>
      <path d="M -10 8 Q 0 18 10 8" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`, { x: 1005, y: 240, o: 1 - stormy * 2 });
  }
  if (stormy > 0.05) {
    // 比叡おろし（北西→南東へ吹き下ろす白い風の渦ライン）
    for (let k = 0; k < 5; k++) {
      const ph = ((t * 1.15 + k * 0.22) % 1);
      const sx = lerp(290, 740, ph) + (k % 2) * 35;
      const sy = lerp(280, 560, ph) + (k - 2) * 38;
      const op = Math.sin(ph * Math.PI) * stormy * 0.92;
      out += `<g transform="translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(28)" opacity="${op.toFixed(2)}">
        <path d="M -95 0 L 45 0 C 74 0 74 -34 48 -34 C 30 -34 24 -18 36 -10" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
      </g>`;
    }
    out += g(badge('比叡おろし！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 425, y: 235, o: stormy });
  }
  out += `</g></g>`;
  return out;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(card(1320, 310, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうのことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -110 }) +
      rubyText(0, 12, '「急がば回れ」', 'いそがばまわれ', { size: 96, rubySize: 30, fill: C.accent }) +
      text(0, 108, 'もともと「何を」回ることだったの？', { size: 42, w: 900, fill: C.redUi }),
      t, cue(0), 960, 355);
    out += kidShow('S', t, 360, 825, { s: 0.54, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 730, 665, 422, 650, 44);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1520, 295);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：もともと回っていたのは？', { fill: C.accent, size: 44, pad: 40 }), t, 0.2, 960, 160);
    const cur = curLine();
    const cards = [
      ['1', '大きな山', 'ふじさん', iconFuji(0, -30, 1.0)],
      ['2', '大きな湖', 'びわこ', iconBiwa(0, -30, t, 1.05)],
      ['3', '大きなお城のほり', 'おしろのほり', iconCastle(0, -30, 0.96)],
    ];
    cards.forEach(([num, label, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 475;
      const inner = card(490, 410, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-185" cy="-145" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-185, -143, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 105, label, { size: 44, w: 900, fill: C.ink }) +
        text(0, 156, sub, { size: 28, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 750, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 792, 'どれかな？ かんがえてみよう！', { size: 30, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. 琵琶湖マップ＆2つのルート ----------
SCENES.push({
  id: 'map',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const bProg = eo(prog(t, cue(2), 1.8));
    const wProg = eo(prog(t, cue(3), 2.2));
    out += biwaMap(t, { stormy: 0, boatProg: bProg, walkProg: wProg, showLabels: prog(t, cue(0), 0.6) });

    // 右側：2ルートの比較カード
    out += pop(badge('むかしの琵琶湖（滋賀県）', { fill: C.blueUi, size: 36, pad: 30 }), t, cue(0), 1500, 210);
    out += pop(compareCard(650, 248, {
      tag: '近道：矢橋の渡し船', tagColor: C.redUi, title: '湖をまっすぐ 約5km', sub: '船で横切る短いルート', border: C.redSoft,
    }), t, cue(2), 1500, 412);
    out += pop(compareCard(650, 248, {
      tag: '回り道：瀬田の長橋', tagColor: C.accent, title: '南をぐるっと 約10km', sub: '橋を歩いて渡るルート', border: C.accentSoft,
    }), t, cue(3), 1500, 692);
    return out;
  },
});

// ---------- 4. じっけん① 晴れ・無風 ----------
SCENES.push({
  id: 'sim_calm',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const race = prog(t, cue(1), 3.6);
    const bp = eo(clamp(race * 1.15));
    const wp = clamp(race * 0.56);
    out += biwaMap(t, { stormy: 0, boatProg: 1, walkProg: 1, showLabels: 1 });

    // 船と旅人の現在位置
    const bPos = pathPos(ROUTE_BOAT, lerp(0.28, 1.0, bp));
    const wPos = pathPos(ROUTE_WALK, wp);
    out += boatSvg(bPos.x, bPos.y - 10, { rot: Math.sin(t * 3) * 3, s: 0.92 });
    out += travelerSvg(wPos.x, wPos.y - 8, t, { dir: wPos.dir, walking: race > 0 && race < 1, s: 0.95 });
    // 船がゴール旗
    if (bp > 0.95) out += goalFlag(465, 470, '船がゴール！', C.redUi, prog(t, cue(1) + 3.0, 0.5));

    // 右パネル
    out += pop(badge('じっけん① 晴れ・風おだやか', { fill: C.gold, color: C.ink, size: 34, pad: 28 }), t, 0.2, 1500, 195);
    out += pop(card(650, 220, { stroke: C.redSoft, sw: 6 }) +
      text(0, -56, 'おだやかな日は…', { size: 34, w: 700, fill: C.muted }) +
      text(0, 8, '船が スイスイ先着！', { size: 48, w: 900, fill: C.redUi }) +
      text(0, 68, '距離が半分だから 圧倒的に早い', { size: 28, w: 700, fill: C.ink }),
      t, cue(1) + 0.8, 1500, 365);
    out += kidShow('B', t, 1715, 825, { s: 0.52, start: cue(1) + 0.3, n: 0, bubble: false });
    out += talkBubble('B', 1390, 675, 1660, 685, 38);
    return out;
  },
});

// ---------- 5. じっけん② 比叡おろし！ ----------
SCENES.push({
  id: 'sim_wind',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const storm = eio(prog(t, cue(0) + 0.5, 1.4));
    const boatMove = prog(t, cue(1), 2.2);
    const walkMove = prog(t, cue(1), 6.2);
    out += biwaMap(t, { stormy: storm, boatProg: 1, walkProg: 1, showLabels: 1 });

    // 渡し船：途中で強風に阻まれて足止め＆ぐらぐら揺れる
    const bp = lerp(0.28, 0.54, eo(boatMove));
    const bPos = pathPos(ROUTE_BOAT, bp);
    const shake = storm * Math.sin(t * 14) * 18;
    const bobY = storm * Math.sin(t * 10) * 8;
    out += boatSvg(bPos.x, bPos.y - 10 + bobY, { rot: shake, s: 0.92 });
    if (boatMove > 0.75) {
      out += pop(badge('欠航・おくれ！', { fill: C.redUi, size: 24, pad: 18 }), t, cue(1) + 1.6, 742, 348);
    }

    // 旅人：橋をトコトコ止まらず進んで大津へゴール！
    const wPos = pathPos(ROUTE_WALK, eo(walkMove));
    out += travelerSvg(wPos.x, wPos.y - 8, t, { dir: wPos.dir, walking: walkMove > 0 && walkMove < 0.99, s: 0.95 });
    if (walkMove > 0.92) out += goalFlag(435, 470, '回り道がゴール！', C.accent, prog(t, cue(2) + 1.2, 0.5));

    // 右パネル
    out += pop(badge('じっけん② 比叡おろしが吹いた日', { fill: C.blueUi, size: 32, pad: 26 }), t, 0.2, 1500, 195);
    out += pop(card(650, 224, { stroke: C.accentSoft, sw: 6 }) +
      text(0, -60, '急な強風で 船がストップ！', { size: 34, w: 900, fill: C.redUi }) +
      text(0, 6, '橋を歩く旅人が 逆転ゴール', { size: 40, w: 900, fill: C.accent }) +
      text(0, 70, '止まらない道が、けっきょく早い', { size: 28, w: 700, fill: C.ink }),
      t, cue(2), 1500, 365);
    out += kidShow('S', t, 1715, 825, { s: 0.50, start: cue(2) + 0.2, n: 0, bubble: false });
    out += talkBubble('S', 1405, 650, 1660, 650, 38);
    return out;
  },
});

// ---------- 6. 語源の歌とゲージ比較 ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばのルーツ（室町時代）', { fill: C.ochre, size: 40, pad: 36 }), t, 0.2, 960, 155);

    // 左：和紙風カードに宗長の歌（ふりがな付き）
    const poem = card(830, 520, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('連歌師・宗長（そうちょう）の歌', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -195 }) +
      rubyText(0, -78, 'もののふの　矢橋の船は　速けれど', 'もののふの　やばせのふねは　はやけれど', { size: 42, rubySize: 20, fill: C.ink }) +
      rubyText(0, 48, '急がば回れ　瀬田の長橋', 'いそがばまわれ　せたのながはし', { size: 52, rubySize: 22, fill: C.accent }) +
      text(0, 168, '「速い船より、急ぐときこそ橋を回ろう」', { size: 30, w: 700, fill: C.muted });
    out += pop(poem, t, cue(0), 530, 510);

    // 右：近道 vs 回り道 ゲージ比較
    const gProg = eo(prog(t, cue(2), 1.6));
    const rightCard = card(760, 520, { stroke: C.accentSoft, sw: 6 }) +
      text(0, -195, '近道 vs 回り道 くらべてみると', { size: 36, w: 900, fill: C.ink }) +
      gaugeCompare(-320, -110, 640, [
        { label: '近道（渡し船）：晴れの速さ', value: 0.95, color: C.gold, note: 'とても速い' },
        { label: '近道（渡し船）：止まるリスク', value: 0.85, color: C.redUi, note: '強風で欠航' },
        { label: '回り道（長橋）：確実さ', value: 0.96, color: C.accent, note: 'いつでも着く！' },
      ], gProg, { rowH: 108, barH: 26 });
    out += pop(rightCard, t, cue(2) - 0.2, 1410, 510);
    return out;
  },
});

// ---------- 7. 正解と「きょうのチャレンジ」 ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const aO = 1 - prog(t, cue(1) - 0.5, 0.45);
    if (aO > 0) {
      let a = pop(card(1260, 180) +
        `<circle cx="-540" cy="0" r="52" fill="${C.accent}"/>` +
        text(-540, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        iconBiwa(-390, 0, t, 0.72) +
        text(-295, 2, '大きな湖（琵琶湖）', { size: 64, w: 900, anchor: 'start' }),
        t, 0.2, 960, 360);
      const ring = prog(t, 0.8, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -125, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 420, y: 360, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['琵琶湖をぐるっと回る', C.blueUi], ['あぶない近道より確実さ', C.accent], ['あわてないほうが早い', C.gold]], t, 960, 620, { start: 1.5, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうのチャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 165);
      // チャレンジカード1：靴ひも
      const shoeIc = `<g transform="translate(0 -50)">
        <path d="M -78 24 Q -68 -18 -20 -14 L 58 4 Q 82 14 78 34 L -78 34 Z" fill="${C.blueUi}"/>
        <path d="M -20 -14 Q -42 -42 -14 -40 Q 2 -38 -4 -14 Q 18 -42 36 -32 Q 46 -22 10 -6" fill="none" stroke="${C.gold}" stroke-width="8" stroke-linecap="round"/>
      </g>`;
      b += pop(card(640, 330, { stroke: C.blueSoft, sw: 6 }) + shoeIc +
        text(0, 44, '① ほどけた靴ひもを結び直す', { size: 38, w: 900, fill: C.ink }) +
        text(0, 102, '転んでケガするより、結局はやい！', { size: 28, w: 700, fill: C.muted }),
        t, cue(2), 590, 425);
      // チャレンジカード2：テストの見直し
      const testIc = `<g transform="translate(0 -50)">
        <rect x="-48" y="-44" width="96" height="92" rx="12" fill="#fff" stroke="${C.accent}" stroke-width="6"/>
        <path d="M -26 -14 H 26 M -26 6 H 26 M -26 26 H 8" stroke="${C.muted}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="30" cy="24" r="24" fill="none" stroke="${C.redUi}" stroke-width="7"/>
      </g>`;
      b += pop(card(640, 330, { stroke: C.accentSoft, sw: 6 }) + testIc +
        text(0, 44, '② テストの見直しをする', { size: 38, w: 900, fill: C.ink }) +
        text(0, 102, 'うっかりミスを防いで しっかり得点！', { size: 28, w: 700, fill: C.muted }),
        t, cue(2) + 1.2, 1310, 425);
      b += kidShow('B', t, 1720, 830, { s: 0.50, start: cue(2) + 0.4, n: 0, bubble: false });
      b += talkBubble('B', 1320, 705, 1665, 695, 40);
      out += g(b, { o: bO });
    }
    return out;
  },
});

// ---------- 8. おわり ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(text(0, 0, 'いいまわし図鑑', { size: 120, w: 900, fill: '#fff' }), t, 0.3, 960, 355);
    out += g(badge(EPISODE_NO + ' ｜ 急がば回れ', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
    out += g(text(0, 0, '知ってるつもりの ことばを、目で見て くわしく。', { size: 44, w: 700, fill: '#e8f5ef' }), { x: 960, y: 550, o: prog(t, 0.9, 0.5) });
    out += g(text(0, 0, '参考資料・出典は 概要欄にまとめています', { size: 34, w: 700, fill: '#cce7dc' }), { x: 960, y: 685, o: prog(t, 1.6, 0.5) });
    const [kL, kR] = END_SWAP ? ['B', 'S'] : ['S', 'B'];
    out += kidShow(kL, t, 150, 1060, { s: 0.52, start: 0.8, n: 0, bubble: false });
    out += kidShow(kR, t, 310, 1060, { s: 0.52, start: 1.0, n: 1, bubble: false });
    out += pop(chameleon(NOW.t, { holdLens: true }), t, 1.2, 1660, 1040, { s: 0.7 });
    const headTop = w => 1060 - KID_HEAD[w][0] * 0.52, face = w => 1060 - KID_HEAD[w][2] * 0.52;
    out += talkBubble(kL, 185, headTop(kL) - 140, 165, headTop(kL) - 12) + talkBubble(kR, 575, face(kR), 372, face(kR));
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
