// みぢかなことば図鑑 第14話：「覆水盆に返らず」って、こぼれた水はどうして戻らないの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第14話 専用のSVGパーツ ----------

// かわいい木の「おぼん」と、こぼれて飛び散る水しぶきアイコン
function splashedTrayIcon(cx, cy, t, s = 1) {
  const bob = Math.sin(t * 4.5) * 4;
  const wv = Math.sin(t * 5.2) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 木のおぼん -->
    <ellipse cx="0" cy="48" rx="132" ry="38" fill="#8f5d29" opacity="0.22"/>
    <ellipse cx="0" cy="40" rx="126" ry="35" fill="#c78a42" stroke="#6e471b" stroke-width="5"/>
    <ellipse cx="0" cy="36" rx="112" ry="28" fill="#e5b978" stroke="#9a6429" stroke-width="3"/>
    <!-- 広がった水たまり -->
    <path d="M -52 38 C -64 22 -24 14 14 16 C 58 18 92 28 84 44 C 74 58 18 62 -24 56 C -46 53 -44 48 -52 38 Z"
          fill="#7ec8ec" stroke="${C.blueUi}" stroke-width="4" opacity="0.92"/>
    <path d="M -16 32 Q ${8 + wv} 26 32 32" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity="0.85"/>
    <path d="M 10 44 Q ${28 - wv} 40 46 44" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.75"/>
    <!-- かたむいたコップ -->
    <g transform="translate(-54 14) rotate(68)">
      <path d="M -26 -38 L 26 -38 L 20 32 Q 0 38 -20 32 Z" fill="#fffaf0" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <ellipse cx="0" cy="-38" rx="26" ry="8" fill="#bfe4f7" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M -16 -6 L 16 -6" stroke="${C.accent}" stroke-width="6" stroke-linecap="round"/>
      <path d="M -14 8 L 14 8" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
    </g>
    <!-- 飛び散る水しぶき -->
    <g transform="translate(0 ${bob.toFixed(1)})">
      <path d="M 16 -24 C 24 -10 24 0 16 0 C 8 0 8 -10 16 -24 Z" fill="#63b8e3" stroke="${C.blueUi}" stroke-width="3"/>
      <path d="M 62 -36 C 72 -20 72 -6 62 -6 C 52 -6 52 -20 62 -36 Z" fill="#7ec8ec" stroke="${C.blueUi}" stroke-width="3"/>
      <path d="M 102 -8 C 110 4 110 14 102 14 C 94 14 94 4 102 -8 Z" fill="#63b8e3" stroke="${C.blueUi}" stroke-width="3"/>
      <circle cx="42" cy="-54" r="7" fill="#7ec8ec"/>
      <circle cx="88" cy="-34" r="6" fill="#63b8e3"/>
      <circle cx="118" cy="18" r="5.5" fill="#7ec8ec"/>
    </g>
  </g>`;
}

// クイズ1番：まほうの杖とコップ
function iconMagicWandCup(cx, cy, t, s = 1) {
  const twk = 0.75 + 0.25 * Math.sin(t * 6);
  const rot = Math.sin(t * 3.2) * 7;
  const star = (x, y, r, col) => `<path d="M ${x} ${y - r} L ${x + r * 0.32} ${y - r * 0.32} L ${x + r} ${y} L ${x + r * 0.32} ${y + r * 0.32} L ${x} ${y + r} L ${x - r * 0.32} ${y + r * 0.32} L ${x - r} ${y} L ${x - r * 0.32} ${y - r * 0.32} Z" fill="${col}"/>`;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- コップ -->
    <path d="M -46 -6 L 20 -6 L 12 62 Q -13 70 -38 62 Z" fill="#fffaf0" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -42 18 Q -13 10 16 18 L 12 62 Q -13 70 -38 62 Z" fill="#7ec8ec"/>
    <ellipse cx="-13" cy="-6" rx="33" ry="9" fill="#dff3fc" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- 魔法の杖 -->
    <g transform="translate(42 -26) rotate(${(-24 + rot).toFixed(1)})">
      <line x1="-18" y1="68" x2="18" y2="-24" stroke="#8a5a32" stroke-width="10" stroke-linecap="round"/>
      <line x1="-18" y1="68" x2="18" y2="-24" stroke="${C.gold}" stroke-width="4" stroke-dasharray="10 10" stroke-linecap="round"/>
      <g transform="translate(22 -32)">
        <path d="M 0 -28 L 8 -9 L 28 -8 L 12 5 L 18 24 L 0 13 L -18 24 L -12 5 L -28 -8 L -8 -9 Z"
              fill="${C.gold}" stroke="#9a6429" stroke-width="3.5" stroke-linejoin="round"/>
      </g>
    </g>
    <!-- きらきら -->
    <g opacity="${twk.toFixed(2)}">
      ${star(-48, -46, 15, C.gold)}
      ${star(6, -54, 11, C.blueUi)}
      ${star(-70, 6, 10, '#f28ca6')}
    </g>
  </g>`;
}

// クイズ2番：3びょうタイマーとしずく
function iconTimerDrop(cx, cy, t, s = 1) {
  const ang = ((t * 110) % 360);
  const hop = Math.abs(Math.sin(t * 5)) * 7;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- ストップウォッチ -->
    <g transform="translate(-26 4)">
      <rect x="-14" y="-68" width="28" height="14" rx="6" fill="${C.ochre}" stroke="${C.ink}" stroke-width="4"/>
      <line x1="0" y1="-54" x2="0" y2="-44" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="0" cy="4" r="52" fill="#fffaf0" stroke="${C.accent}" stroke-width="9"/>
      <circle cx="0" cy="4" r="42" fill="#fff" stroke="${C.line}" stroke-width="3"/>
      <path d="M 0 4 L 0 -28 A 32 32 0 0 1 28 -12 Z" fill="${C.goldSoft}"/>
      <line x1="0" y1="4" x2="0" y2="-24" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round" transform="rotate(${ang.toFixed(1)} 0 4)"/>
      <circle cx="0" cy="4" r="6" fill="${C.ink}"/>
      ${text(0, 26, '3びょう', { size: 20, w: 900, fill: C.accent })}
    </g>
    <!-- はねる水滴 -->
    <g transform="translate(62 ${(6 - hop).toFixed(1)})">
      <path d="M 0 -36 C 24 -4 26 24 0 28 C -26 24 -24 -4 0 -36 Z" fill="#7ec8ec" stroke="${C.blueUi}" stroke-width="4.5"/>
      <ellipse cx="-7" cy="2" rx="4.5" ry="9" fill="#fff" opacity="0.7" transform="rotate(-18 -7 2)"/>
    </g>
  </g>`;
}

// クイズ3番：こぼれた水たまり＋点線のもどる矢印に×
function iconPuddleUndo(cx, cy, t, s = 1) {
  const wob = Math.sin(t * 5) * 2.5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 水たまり -->
    <ellipse cx="14" cy="48" rx="88" ry="24" fill="#7ec8ec" stroke="${C.blueUi}" stroke-width="4.5"/>
    <path d="M -22 46 Q 8 40 38 46" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <!-- かたむいたコップ -->
    <g transform="translate(-56 26) rotate(72)">
      <path d="M -20 -28 L 20 -28 L 15 24 Q 0 29 -15 24 Z" fill="#fffaf0" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="0" cy="-28" rx="20" ry="6.5" fill="#d9f0fc" stroke="${C.ink}" stroke-width="4"/>
    </g>
    <!-- もどる点線矢印 -->
    <path d="M 62 24 C 66 -38 -20 -58 -52 -16" fill="none" stroke="${C.muted}" stroke-width="7" stroke-dasharray="12 10" stroke-linecap="round"/>
    <path d="M -56 -34 L -54 -12 L -32 -18" fill="none" stroke="${C.muted}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- × マーク -->
    <g transform="translate(8 ${(-32 + wob).toFixed(1)})">
      <circle cx="0" cy="0" r="26" fill="${C.redUi}" stroke="#fff" stroke-width="4"/>
      <path d="M -11 -11 L 11 11 M 11 -11 L -11 11" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/>
    </g>
  </g>`;
}

// 豆知識（英語ことわざ）：こぼれたミルクのグラス
function iconMilkGlass(cx, cy, t, s = 1) {
  const dropY = Math.sin(t * 4) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- ミルクたまり -->
    <path d="M -20 34 C -28 16 14 10 56 14 C 98 18 118 32 100 46 C 80 58 14 58 -12 46 Z"
          fill="#ffffff" stroke="#b9d6e8" stroke-width="5"/>
    <ellipse cx="44" cy="30" rx="24" ry="7" fill="#f3f9fc"/>
    <!-- 倒れたミルクグラス -->
    <g transform="translate(-44 16) rotate(76)">
      <path d="M -24 -36 L 24 -36 L 19 30 Q 0 36 -19 30 Z" fill="#eef7fc" stroke="${C.blueUi}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M -20 -12 L 20 -12 L 17 28 Q 0 34 -17 28 Z" fill="#ffffff"/>
      <ellipse cx="0" cy="-36" rx="24" ry="7" fill="#fff" stroke="${C.blueUi}" stroke-width="4.5"/>
    </g>
    <!-- しずく -->
    <g transform="translate(0 ${dropY.toFixed(1)})">
      <path d="M 38 -20 C 46 -6 46 4 38 4 C 30 4 30 -6 38 -20 Z" fill="#fff" stroke="#b9d6e8" stroke-width="3.5"/>
      <circle cx="72" cy="-8" r="6" fill="#fff" stroke="#b9d6e8" stroke-width="3"/>
    </g>
  </g>`;
}

// チャレンジ①：りょうてで そっと コップをもつアイコン
function iconTwoHandsCup(cx, cy, t, s = 1) {
  const bob = Math.sin(t * 3.4) * 4;
  return `<g transform="translate(${cx} ${(cy + bob).toFixed(1)}) scale(${s})">
    <!-- あたたかい背景円 -->
    <circle cx="0" cy="4" r="78" fill="${C.blueSoft}" opacity="0.8"/>
    <!-- コップ（にっこり顔） -->
    <path d="M -42 -42 L 42 -42 L 34 46 Q 0 56 -34 46 Z" fill="#fffaf0" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M -38 -14 Q 0 -22 38 -14 L 34 46 Q 0 56 -34 46 Z" fill="#8fd0ef"/>
    <ellipse cx="0" cy="-42" rx="42" ry="11" fill="#dff3fc" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="-13" cy="10" r="4" fill="${C.ink}"/>
    <circle cx="13" cy="10" r="4" fill="${C.ink}"/>
    <path d="M -9 22 Q 0 30 9 22" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
    <!-- ひだり手・みぎ手（両手で包む） -->
    <g fill="#f9d5b8" stroke="#8a5a3c" stroke-width="4.5" stroke-linejoin="round">
      <path d="M -86 16 C -86 -8 -58 -16 -38 -4 L -32 34 C -52 48 -84 40 -86 16 Z"/>
      <path d="M 86 16 C 86 -8 58 -16 38 -4 L 32 34 C 52 48 84 40 86 16 Z"/>
    </g>
    <!-- きらきら -->
    <path d="M -60 -52 L -56 -42 L -46 -38 L -56 -34 L -60 -24 L -64 -34 L -74 -38 L -64 -42 Z" fill="${C.gold}"/>
    <path d="M 60 -56 L 63 -48 L 71 -45 L 63 -42 L 60 -34 L 57 -42 L 49 -45 L 57 -48 Z" fill="${C.gold}"/>
  </g>`;
}

// チャレンジ②：ひとこきゅうクラウド（1・2・3）アイコン
function iconBreathCloud(cx, cy, t, s = 1) {
  const pulse = 1 + 0.045 * Math.sin(t * 2.4);
  const breeze = Math.sin(t * 2.4) * 8;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="4" r="78" fill="${C.accentSoft}" opacity="0.8"/>
    <!-- ふわふわ雲 -->
    <g transform="scale(${pulse.toFixed(3)})">
      <ellipse cx="0" cy="22" rx="68" ry="30" fill="#fff" stroke="${C.accent}" stroke-width="5"/>
      <circle cx="-34" cy="2" r="28" fill="#fff" stroke="${C.accent}" stroke-width="5"/>
      <circle cx="10" cy="-10" r="36" fill="#fff" stroke="${C.accent}" stroke-width="5"/>
      <circle cx="44" cy="8" r="24" fill="#fff" stroke="${C.accent}" stroke-width="5"/>
      <!-- 継ぎ目カバー -->
      <ellipse cx="0" cy="20" rx="64" ry="26" fill="#fff"/>
      <circle cx="-34" cy="4" r="25" fill="#fff"/>
      <circle cx="10" cy="-8" r="33" fill="#fff"/>
      <circle cx="44" cy="10" r="21" fill="#fff"/>
      <!-- やさしい顔 -->
      <path d="M -22 10 Q -15 3 -8 10" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <path d="M 8 10 Q 15 3 22 10" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="-26" cy="20" rx="7" ry="4" fill="#f7b2c4" opacity="0.7"/>
      <ellipse cx="26" cy="20" rx="7" ry="4" fill="#f7b2c4" opacity="0.7"/>
      <circle cx="0" cy="24" r="5" fill="${C.redUi}" opacity="0.75"/>
    </g>
    <!-- 1・2・3 ふわふわバッジ -->
    <g transform="translate(0 ${(-64 + breeze * 0.35).toFixed(1)})">
      <circle cx="-48" cy="6" r="17" fill="${C.gold}"/><text x="-48" y="8" font-size="22" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">1</text>
      <circle cx="0" cy="-4" r="18" fill="${C.blueUi}"/><text x="0" y="-2" font-size="22" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">2</text>
      <circle cx="48" cy="6" r="17" fill="${C.accent}"/><text x="48" y="8" font-size="22" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">3</text>
    </g>
  </g>`;
}

// 18個の水しぶきパーティクル用パラメータ（決定論的）
const SPILL_DROPS = Array.from({ length: 18 }, (_, i) => {
  const ang = -0.78 + (i / 17) * 1.65 + ((i % 3) - 1) * 0.08;
  const dist = 125 + ((i * 53) % 195);
  const peak = 55 + ((i * 37) % 95);
  const r = 7 + (i % 4) * 2.5;
  const col = i % 3 === 0 ? '#5bb3e0' : i % 3 === 1 ? '#7ec8ec' : '#9ed9f5';
  const delay = (i % 6) * 0.055;
  return { dx: Math.cos(ang) * dist + 70, dy: Math.sin(ang) * dist * 0.36 + 22, peak, r, col, delay };
});

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(card(1360, 345, { stroke: C.blueSoft, sw: 7 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -128 }) +
      rubyText(0, 12, '「覆水盆に返らず」', 'ふくすいぼんにかえらず', { size: 88, rubySize: 32, fill: C.accent }) +
      text(0, 118, 'こぼれた みずは、どうしたら もとに もどるかな？', { size: 40, w: 900, fill: C.redUi }),
      t, cue(0), 960, 325);
    // 右下：おぼん＋こぼれた水のイラスト
    out += pop(splashedTrayIcon(0, 0, t, 1.38), t, cue(0) + 0.35, 1380, 675);
    out += pop(g(bubble(125, 105, '？', { size: 68, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.25, 1605, 550);
    // 左下：うさぎのみみが登場して質問！
    out += kidShow('S', t, 320, 835, { s: 0.54, start: cue(1), n: 0, bubble: false });
    out += talkBubble('S', 665, 665, 382, 665, 42);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：どんな いみの ことわざかな？', { fill: C.accent, size: 42, pad: 38 }), t, 0.2, 960, 158);
    const cur = curLine();
    const cards = [
      ['1', 'まほうの ことばで', 'みずが とびもどる', 'コップに ぴょん？', iconMagicWandCup(0, -56, t, 0.94)],
      ['2', '3びょういないなら', 'ぜんぶ もどる', 'すぐなら だいじょうぶ？', iconTimerDrop(0, -56, t, 0.94)],
      ['3', 'いちど やったことは', 'もとに もどせない', 'ことばも おなじ？', iconPuddleUndo(0, -56, t, 0.94)],
    ];
    cards.forEach(([num, l1, l2, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 385 + i * 575, cy = 468;
      const inner = card(515, 435, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-192" cy="-154" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-192, -152, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 74, l1, { size: 36, w: 900, fill: C.ink }) +
        text(0, 122, l2, { size: 36, w: 900, fill: C.ink }) +
        text(0, 174, sub, { size: 26, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 744, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 792, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. アニメ実験：こぼれた みずの じっけん！ ----------
SCENES.push({
  id: 'sim_spill',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

    // 左ステージ（x: 90..1110, y: 155..820）
    out += `<rect x="90" y="155" width="1020" height="665" rx="32" fill="#f7f1e3" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    out += pop(badge('こぼれた みずの じっけん！', { fill: C.blueUi, size: 32, pad: 28 }), t, cue(0), 600, 212);

    // タイムライン進行
    const tipP = eo(prog(t, cue(1) + 0.3, 0.85));
    const splashP = eo(prog(t, cue(1) + 0.95, 1.35));
    const btnIn = prog(t, cue(2) + 0.1, 0.45);
    const failP = prog(t, cue(2) + 1.25, 0.55);

    // おぼん（テーブルの上）
    const tx = 595, ty = 520;
    out += `<ellipse cx="${tx}" cy="${ty + 18}" rx="370" ry="102" fill="#8f5d29" opacity="0.16"/>`;
    out += `<ellipse cx="${tx}" cy="${ty}" rx="360" ry="96" fill="#c78a42" stroke="#6e471b" stroke-width="6"/>`;
    out += `<ellipse cx="${tx}" cy="${ty - 8}" rx="330" ry="80" fill="#e8be80" stroke="#9a6429" stroke-width="3.5"/>`;
    // 木目アクセント
    out += `<path d="M ${tx - 240} ${ty - 20} Q ${tx} ${ty - 34} ${tx + 240} ${ty - 14}" fill="none" stroke="#d5a360" stroke-width="4" opacity="0.6"/>`;
    out += `<path d="M ${tx - 210} ${ty + 18} Q ${tx + 10} ${ty + 32} ${tx + 220} ${ty + 12}" fill="none" stroke="#d5a360" stroke-width="4" opacity="0.6"/>`;

    // 広がる水たまり（こぼれて広がる＆戻らない！）
    if (splashP > 0.01) {
      const rx = 250 * splashP, ry = 62 * splashP;
      const jig = failP > 0 && failP < 1 ? Math.sin(t * 36) * 3 : 0;
      const wv = Math.sin(t * 4.2) * 5;
      out += `<g transform="translate(${(tx + 55 + jig).toFixed(1)} ${(ty - 4).toFixed(1)})" opacity="${clamp(splashP * 1.4).toFixed(2)}">
        <ellipse cx="0" cy="0" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="#7ec8ec" stroke="${C.blueUi}" stroke-width="5" opacity="0.92"/>
        <ellipse cx="${(-40 * splashP).toFixed(1)}" cy="${(12 * splashP).toFixed(1)}" rx="${(rx * 0.62).toFixed(1)}" ry="${(ry * 0.56).toFixed(1)}" fill="#9bd8f5" opacity="0.55"/>
        <path d="M ${(-rx * 0.45 + wv).toFixed(1)} -12 Q ${wv.toFixed(1)} -22 ${(rx * 0.4 + wv).toFixed(1)} -12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
        <path d="M ${(-rx * 0.25 - wv).toFixed(1)} 16 Q ${(15 - wv).toFixed(1)} 8 ${(rx * 0.35 - wv).toFixed(1)} 16" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity="0.7"/>
      </g>`;
    }

    // 18個のかわいい水しぶきパーティクル（飛び散って広がったまま！）
    const originX = 435, originY = 472;
    SPILL_DROPS.forEach((d, idx) => {
      const p = clamp((prog(t, cue(1) + 0.85 + d.delay, 1.05)));
      if (p <= 0.01) return;
      const ep = eo(p);
      const px = originX + d.dx * ep + (failP > 0 && failP < 1 ? Math.sin(t * 34 + idx) * 2.5 : 0);
      const arc = Math.sin(p * Math.PI) * d.peak;
      const py = originY + d.dy * ep - arc;
      const sc = 0.6 + 0.4 * Math.sin(Math.min(1, p * 1.5) * Math.PI / 2);
      out += `<g transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(${sc.toFixed(2)})">
        <path d="M 0 ${-d.r * 1.45} C ${d.r * 1.05} ${-d.r * 0.1} ${d.r * 1.05} ${d.r} 0 ${d.r} C ${-d.r * 1.05} ${d.r} ${-d.r * 1.05} ${-d.r * 0.1} 0 ${-d.r * 1.45} Z"
              fill="${d.col}" stroke="${C.blueUi}" stroke-width="2.5"/>
        <circle cx="${(-d.r * 0.25).toFixed(1)}" cy="${(d.r * 0.15).toFixed(1)}" r="${(d.r * 0.24).toFixed(1)}" fill="#fff" opacity="0.75"/>
      </g>`;
    });

    // アニメーションするコップ（傾いて水がこぼれる）
    const cupRot = lerp(0, 82, tipP);
    const waterRemain = clamp(1 - splashP * 1.25);
    out += `<g transform="translate(385 492) rotate(${cupRot.toFixed(1)})">
      <path d="M -42 -84 L 42 -84 L 32 10 Q 0 18 -32 10 Z" fill="#fffaf0" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      ${waterRemain > 0.05 ? `<path d="M ${(-36 - 4 * waterRemain).toFixed(1)} ${(10 - 76 * waterRemain).toFixed(1)} L ${(36 + 4 * waterRemain).toFixed(1)} ${(10 - 76 * waterRemain).toFixed(1)} L 32 10 Q 0 18 -32 10 Z" fill="#7ec8ec" opacity="0.9"/>` : ''}
      <ellipse cx="0" cy="-84" rx="42" ry="12" fill="#dff3fc" stroke="${C.ink}" stroke-width="5"/>
      <path d="M -26 -38 L 26 -38" stroke="${C.accent}" stroke-width="7" stroke-linecap="round"/>
      <path d="M -22 -20 L 22 -20" stroke="${C.gold}" stroke-width="6" stroke-linecap="round"/>
    </g>`;

    // びしゃーん！バッジ
    if (splashP > 0.25) {
      out += pop(badge('びしゃーん！', { fill: C.blueUi, size: 34, pad: 26 }), t, cue(1) + 1.15, 765, 330);
    }

    // 巻き戻し失敗の点線矢印＋×
    if (failP > 0.01) {
      out += arrow(745, 455, 455, 435, { color: C.redUi, width: 8, head: 22, dashed: '14 12', curve: 75, progress: eo(failP), o: failP });
      out += pop(`<circle cx="0" cy="0" r="30" fill="${C.redUi}" stroke="#fff" stroke-width="4.5"/><path d="M -13 -13 L 13 13 M 13 -13 L -13 13" stroke="#fff" stroke-width="7.5" stroke-linecap="round"/>`,
        t, cue(2) + 1.5, 600, 385);
    }

    // 「もどる？」ボタン（押してもブルブル震えて戻らない！）
    if (btnIn > 0.01) {
      const shaking = failP > 0.05;
      const shakeX = shaking ? Math.sin(t * 46) * 11 * Math.max(0.25, 1 - prog(t, cue(2) + 1.25, 2.2)) : 0;
      const btnFill = shaking ? C.redUi : C.accent;
      const btnLabel = shaking ? 'ブルブル… × もどらない！' : '⏪ もどる？';
      const btnW = shaking ? 500 : 300;
      const btnH = 82;
      const k = Math.max(back(btnIn), 0.001);
      out += g(
        `<rect x="${-btnW / 2}" y="${-btnH / 2}" width="${btnW}" height="${btnH}" rx="41" fill="${btnFill}" stroke="#fff" stroke-width="5" filter="url(#shadow)"/>` +
        text(0, 2, btnLabel, { size: 34, w: 900, fill: '#fff' }),
        { x: 600 + shakeX, y: 735, s: k, o: clamp(btnIn * 2) }
      );
    }

    // 右パネル：ポイント解説カード＋しばいぬのまめ
    out += pop(badge('こぼれた みずの しくみ', { fill: C.gold, color: C.ink, size: 32, pad: 26 }), t, 0.2, 1500, 198);
    out += pop(card(650, 260, { stroke: C.blueSoft, sw: 7 }) +
      text(0, -72, 'いちど こぼれると…', { size: 34, w: 700, fill: C.muted }) +
      text(0, 0, 'ひろがって もとに もどらない！', { size: 38, w: 900, fill: C.redUi }) +
      text(0, 74, 'だから、こぼす まえが だいじ', { size: 32, w: 900, fill: C.accent }),
      t, cue(1) + 1.1, 1500, 385);
    // しばいぬのまめ（B）が登場！
    out += kidShow('B', t, 1715, 835, { s: 0.55, start: cue(2) + 0.4, n: 0, bubble: false });
    out += talkBubble('B', 1365, 682, 1662, 683, 38);
    return out;
  },
});

// ---------- 4. アニメ比喩：ことばも みずと おなじ！ ----------
SCENES.push({
  id: 'sim_words',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばも みずと おなじ！', { fill: C.accent, size: 42, pad: 38 }), t, 0.2, 960, 155);

    // 左カード：つよい ことば（とげとげ吹き出しが飛び出して戻せない）
    const flyP = eo(prog(t, cue(1) + 0.25, 1.05));
    const backFail = prog(t, cue(1) + 1.35, 0.55);
    const spX = lerp(-155, 68, flyP);
    const spY = lerp(24, -46, flyP) + Math.sin(t * 5) * 4 * flyP;
    const spiky = `<g transform="translate(${spX.toFixed(1)} ${spY.toFixed(1)}) scale(${Math.max(0.01, flyP).toFixed(2)})">
      <polygon points="0,-74 28,-50 74,-68 68,-26 116,-22 86,8 112,44 64,42 54,78 14,52 -24,78 -36,42 -84,48 -62,10 -106,-16 -56,-28 -68,-68 -22,-48"
               fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="6" stroke-linejoin="round"/>
      ${text(4, 2, 'ぷんぷん！', { size: 34, w: 900, fill: C.redUi })}
    </g>`;
    // 話す口のシルエット（左端）
    const mouthLeft = `<g transform="translate(-245 20)">
      <circle cx="0" cy="0" r="38" fill="#f9d5b8" stroke="#8a5a3c" stroke-width="4.5"/>
      <path d="M 6 -14 L 18 -8" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="10" cy="-2" r="4" fill="${C.ink}"/>
      <ellipse cx="18" cy="14" rx="9" ry="7" fill="${C.redUi}"/>
    </g>`;
    let undoOverlay = '';
    if (backFail > 0.01) {
      undoOverlay += arrow(45, 22, -165, 36, { color: C.redUi, width: 7, head: 20, dashed: '12 10', curve: -45, progress: eo(backFail), o: backFail });
      undoOverlay += g(`<circle cx="0" cy="0" r="24" fill="${C.redUi}" stroke="#fff" stroke-width="4"/><path d="M -10 -10 L 10 10 M 10 -10 L -10 10" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
        { x: -65, y: 50, s: Math.max(back(backFail), 0.001), o: backFail });
    }
    const leftCard = card(730, 445, { fill: '#fffaf8', stroke: C.redSoft, sw: 8 }) +
      g(badge('つよい ことば', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -172 }) +
      mouthLeft + spiky + undoOverlay +
      text(0, 120, 'いちど いうと もどせない', { size: 38, w: 900, fill: C.redUi }) +
      text(0, 174, 'あいての こころが いたくなっちゃう', { size: 26, w: 700, fill: C.muted });
    out += pop(leftCard, t, cue(1) - 0.1, 485, 455);

    // 右カード：やさしい ことば（ハート吹き出し＋きらきら）
    const kindP = eo(prog(t, cue(2) + 0.2, 0.9));
    const float1 = Math.sin(t * 3.0) * 7;
    const float2 = Math.cos(t * 2.8) * 7;
    const heart = (hx, hy, hs, col) => `<g transform="translate(${hx} ${hy}) scale(${hs})"><path d="M 0 14 C -24 -4 -26 -24 -10 -24 C -2 -24 0 -16 0 -12 C 0 -16 2 -24 10 -24 C 26 -24 24 -4 0 14 Z" fill="${col}"/></g>`;
    const star = (sx, sy, sr, col) => `<path d="M ${sx} ${sy - sr} L ${sx + sr * 0.3} ${sy - sr * 0.3} L ${sx + sr} ${sy} L ${sx + sr * 0.3} ${sy + sr * 0.3} L ${sx} ${sy + sr} L ${sx - sr * 0.3} ${sy + sr * 0.3} L ${sx - sr} ${sy} L ${sx - sr * 0.3} ${sy - sr * 0.3} Z" fill="${col}"/>`;
    const kindGroup = g(`
      <g transform="translate(-115 ${(-52 + float1).toFixed(1)})">
        <rect x="-135" y="-42" width="270" height="84" rx="42" fill="#fff0f4" stroke="#e87a98" stroke-width="5"/>
        ${text(0, 2, 'ありがとう！', { size: 34, w: 900, fill: '#d14d72' })}
      </g>
      <g transform="translate(115 ${(22 + float2).toFixed(1)})">
        <rect x="-120" y="-40" width="240" height="80" rx="40" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="5"/>
        ${text(0, 2, 'ごめんね', { size: 34, w: 900, fill: C.accent })}
      </g>
      ${heart(85, -72 - float1 * 0.4, 0.85, '#f28ca6')}
      ${heart(-185, 36 + float2 * 0.4, 0.72, '#f28ca6')}
      ${star(-245, -78, 15, C.gold)}
      ${star(235, -42, 13, C.gold)}
      ${star(20, 62, 11, C.gold)}
    `, { s: Math.max(0.01, kindP), o: kindP });

    const rightCard = card(730, 445, { fill: '#f7fcf9', stroke: C.accentSoft, sw: 8 }) +
      g(badge('やさしい ことば', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -172 }) +
      kindGroup +
      text(0, 120, 'やさしい ことばを えらぼう！', { size: 38, w: 900, fill: C.accent }) +
      text(0, 174, 'こころが ぽかぽか あたたかくなるよ', { size: 26, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(2) - 0.1, 1270, 455);

    // うさぎのみみ（S）が登場！
    out += kidShow('S', t, 1765, 835, { s: 0.52, start: cue(2) + 0.4, n: 0, bubble: false });
    out += talkBubble('S', 1320, 750, 1705, 675, 38);
    return out;
  },
});

// ---------- 5. はかせの まめちしき！（親も「へえ！」） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき！（おとなも へえ！）', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 155);

    // 左：中国のむかしばなし（太公望／姜子牙の故事）
    const scrollIcon = `<g transform="translate(0 -92)">
      <rect x="-92" y="-34" width="184" height="68" rx="12" fill="#fffaf0" stroke="${C.ochre}" stroke-width="5"/>
      <rect x="-108" y="-42" width="22" height="84" rx="10" fill="${C.ochre}"/>
      <rect x="86" y="-42" width="22" height="84" rx="10" fill="${C.ochre}"/>
      <path d="M -56 -8 Q -28 -22 0 -8 T 56 -8" fill="none" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
      <path d="M -46 14 Q -22 2 2 14 T 48 14" fill="none" stroke="#7ec8ec" stroke-width="5" stroke-linecap="round"/>
    </g>`;
    const leftCard = card(820, 495, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('ちゅうごくの むかしばなし', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -192 }) +
      scrollIcon +
      rubyText(-145, 22, '太公望', 'たいこうぼう', { size: 46, rubySize: 21, fill: C.accent }) +
      text(5, 22, '／', { size: 36, w: 700, fill: C.muted }) +
      rubyText(152, 22, '姜子牙', 'きょうしが', { size: 46, rubySize: 21, fill: C.ochre }) +
      text(0, 102, 'こぼした みずで たいせつな ことを つたえた', { size: 30, w: 900, fill: C.ink }) +
      text(0, 168, 'むかしの おはなしが もとに なったよ！', { size: 30, w: 900, fill: C.accent });
    out += pop(leftCard, t, cue(0), 520, 480);

    // 右：英語にも似たことわざ！
    const rightCard = card(770, 415, { fill: '#fff', stroke: C.blueSoft, sw: 8 }) +
      g(badge('えいごにも にた ことわざ！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -156 }) +
      iconMilkGlass(0, -68, t, 0.90) +
      text(0, 26, '"Don\'t cry over spilt milk"', { size: 35, w: 900, fill: C.blueUi, ls: 0.01 }) +
      text(0, 88, 'こぼれた ミルクを ないても しかたない', { size: 29, w: 900, fill: C.ink }) +
      text(0, 140, '＝ くよくよせず、つぎに いかそう！', { size: 29, w: 900, fill: C.accent });
    out += pop(rightCard, t, cue(2) - 0.1, 1400, 435);

    // ふくろうのはかせ（K）登場！
    out += kidShow('K', t, 1730, 845, { s: 0.62, start: cue(0) + 0.3, n: 0, bubble: false });
    out += talkBubble('K', 1300, 745, 1660, 728, 38);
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
      let a = pop(card(1400, 200, { stroke: C.accentSoft, sw: 6 }) +
        `<circle cx="-590" cy="0" r="52" fill="${C.accent}"/>` +
        text(-590, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        splashedTrayIcon(-425, 4, t, 0.56) +
        text(-292, -26, 'いちど やった ことや いった ことばは、', { size: 42, w: 900, anchor: 'start', fill: C.ink }) +
        text(-292, 34, 'もとに もどせないよ！', { size: 48, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 360);
      const ring = prog(t, 0.7, 0.5);
      // 3番の丸（960 - 590 = 370, 360）の中心にぴったり合わせる
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -124, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 370, y: 360, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['こぼれた みずは もどらない', C.blueUi],
        ['いう まえに ひとこきゅう', C.accent],
        ['しっぱいしたら つぎに いかそう', C.gold],
      ], t, 960, 620, { size: 32, gap: 26, start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'まいにちの なかで、ふたつ ためしてみよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 226, o: prog(t, cue(1) + 0.35, 0.4) });
      // チャレンジ①：りょうてで そっと コップをもつ
      b += pop(card(760, 425, { stroke: C.blueSoft, sw: 7 }) +
        iconTwoHandsCup(0, -68, t, 1.04) +
        text(0, 62, '① コップを はこぶときは', { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, 'りょうてで そっと もとう', { size: 38, w: 900, fill: C.blueUi }) +
        text(0, 168, 'こぼす まえに ひとくふう！', { size: 27, w: 700, fill: C.muted }),
        t, cue(2), 535, 495);
      // チャレンジ②：いうまえに「1・2・3」と ひとこきゅう！
      b += pop(card(760, 425, { stroke: C.accentSoft, sw: 7 }) +
        iconBreathCloud(0, -68, t, 1.04) +
        text(0, 62, '② イライラしたとき、いう まえに', { size: 34, w: 900, fill: C.ink }) +
        text(0, 114, '「1・2・3」と ひとこきゅう！', { size: 38, w: 900, fill: C.accent }) +
        text(0, 168, 'やさしい ことばを えらべるよ', { size: 27, w: 700, fill: C.muted }),
        t, cue(3), 1385, 495);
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
    out += g(badge(EPISODE_NO + ' ｜ ふくすいぼんにかえらず', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
