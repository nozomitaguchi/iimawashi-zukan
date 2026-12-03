// みぢかなことば図鑑 第3話：「井の中の蛙」が見ている空って、どれくらい狭い？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第3話 専用のSVGパーツ ----------

// かわいい絵本風カエル（足もと 0,0 基準）
function frogSvg(x, y, t, { s = 1, lookUp = false, jump = 0, happy = false, dir = 1 } = {}) {
  const breathe = Math.sin(t * 3.4) * 1.6;
  const eyeDy = lookUp ? -4.5 : 0;
  const stretch = 1 + jump * 0.16;
  const squish = 1 - jump * 0.08;
  const legAng = jump * 36;
  const blink = ((t + 1.3) % 5.5) > 5.34;
  return `<g transform="translate(${x.toFixed(1)} ${(y - breathe).toFixed(1)}) scale(${(dir * s * squish).toFixed(3)} ${(s * stretch).toFixed(3)})">
    <!-- うしろ足 -->
    <g transform="translate(-34 -12) rotate(${-legAng.toFixed(1)})">
      <ellipse cx="-8" cy="4" rx="18" ry="11" fill="#4aa64e" stroke="#2f5e31" stroke-width="4"/>
      <path d="M -22 10 L -32 14 M -18 12 L -24 18 M -10 12 L -12 18" stroke="#2f5e31" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <g transform="translate(34 -12) rotate(${legAng.toFixed(1)})">
      <ellipse cx="8" cy="4" rx="18" ry="11" fill="#4aa64e" stroke="#2f5e31" stroke-width="4"/>
      <path d="M 22 10 L 32 14 M 18 12 L 24 18 M 10 12 L 12 18" stroke="#2f5e31" stroke-width="3.5" stroke-linecap="round"/>
    </g>
    <!-- まるい体 -->
    <ellipse cx="0" cy="-26" rx="44" ry="32" fill="#63bd67" stroke="#2f5e31" stroke-width="4.5"/>
    <!-- おなか -->
    <ellipse cx="0" cy="-16" rx="28" ry="19" fill="#dff5d1"/>
    <!-- まえ足 -->
    <path d="M -20 -18 L -24 -2 M 20 -18 L 24 -2" stroke="#2f5e31" stroke-width="5" stroke-linecap="round"/>
    <!-- ほっぺ -->
    <ellipse cx="-26" cy="-32" rx="7" ry="4.5" fill="#f4a298" opacity="0.85"/>
    <ellipse cx="26" cy="-32" rx="7" ry="4.5" fill="#f4a298" opacity="0.85"/>
    <!-- 目（まあるいカエル目） -->
    <g transform="translate(-20 -55)">
      <circle cx="0" cy="0" r="15" fill="#63bd67" stroke="#2f5e31" stroke-width="4"/>
      <circle cx="0" cy="0" r="10.5" fill="#fff"/>
      ${blink
        ? `<path d="M -6 0 Q 0 4 6 0" fill="none" stroke="#2f5e31" stroke-width="3.5" stroke-linecap="round"/>`
        : `<circle cx="1" cy="${eyeDy}" r="5.5" fill="#233025"/><circle cx="3" cy="${eyeDy - 2}" r="2.2" fill="#fff"/>`}
    </g>
    <g transform="translate(20 -55)">
      <circle cx="0" cy="0" r="15" fill="#63bd67" stroke="#2f5e31" stroke-width="4"/>
      <circle cx="0" cy="0" r="10.5" fill="#fff"/>
      ${blink
        ? `<path d="M -6 0 Q 0 4 6 0" fill="none" stroke="#2f5e31" stroke-width="3.5" stroke-linecap="round"/>`
        : `<circle cx="-1" cy="${eyeDy}" r="5.5" fill="#233025"/><circle cx="1" cy="${eyeDy - 2}" r="2.2" fill="#fff"/>`}
    </g>
    <!-- 口 -->
    ${happy
      ? `<path d="M -15 -34 Q 0 -18 15 -34 Z" fill="#d9655b" stroke="#2f5e31" stroke-width="3.5" stroke-linejoin="round"/>`
      : `<path d="M -16 -34 Q 0 ${lookUp ? -28 : -25} 16 -34" fill="none" stroke="#2f5e31" stroke-width="4" stroke-linecap="round"/>`}
  </g>`;
}

// 石づくりのミニ井戸（導入・ズームアウト・サムネ共通）
function stoneWellSvg(x, y, s = 1) {
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">
    <!-- 地面の草 -->
    <ellipse cx="0" cy="24" rx="88" ry="18" fill="#78b86a" opacity="0.7"/>
    <!-- 井戸の外かべ（石づみ） -->
    <path d="M -62 -36 L -66 20 Q 0 36 66 20 L 62 -36 Z" fill="#9da5ab" stroke="#474f56" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M -63 -10 Q 0 4 63 -10 M -65 8 Q 0 22 65 8" fill="none" stroke="#626b73" stroke-width="3.5"/>
    <line x1="-22" y1="-34" x2="-24" y2="-10" stroke="#626b73" stroke-width="3"/>
    <line x1="24" y1="-34" x2="26" y2="-10" stroke="#626b73" stroke-width="3"/>
    <line x1="0" y1="-8" x2="0" y2="10" stroke="#626b73" stroke-width="3"/>
    <line x1="-38" y1="8" x2="-40" y2="24" stroke="#626b73" stroke-width="3"/>
    <line x1="36" y1="8" x2="38" y2="24" stroke="#626b73" stroke-width="3"/>
    <!-- 上ぶちの石リング -->
    <ellipse cx="0" cy="-36" rx="70" ry="20" fill="#b7bfc5" stroke="#474f56" stroke-width="4.5"/>
    <ellipse cx="0" cy="-36" rx="52" ry="12" fill="#25323f" stroke="#474f56" stroke-width="3"/>
  </g>`;
}

// クイズ1番アイコン：すごく高くジャンプするカエル
function iconJumpFrog(cx, cy, t, s = 1) {
  const hop = Math.abs(Math.sin(t * 4.2)) * 18;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="54" rx="58" ry="12" fill="${C.accentSoft}"/>
    ${cloud(-46, 26, 0.32, '#e4f3fc', 0.9)}
    ${cloud(52, 20, 0.28, '#e4f3fc', 0.9)}
    <path d="M -44 48 Q 0 -38 44 48" fill="none" stroke="${C.gold}" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>
    ${frogSvg(0, 6 - hop, t, { s: 0.72, jump: 0.9, happy: true })}
    <path d="M -52 -32 L -46 -44 L -40 -32 L -28 -26 L -40 -20 L -46 -8 L -52 -20 L -64 -26 Z" fill="${C.gold}" opacity="0.9"/>
    <path d="M 48 -40 L 52 -48 L 56 -40 L 64 -36 L 56 -32 L 52 -24 L 48 -32 L 40 -36 Z" fill="${C.gold}" opacity="0.85"/>
  </g>`;
}

// クイズ2番アイコン：井戸の水が海につながっている
function iconWellOcean(cx, cy, t, s = 1) {
  const wv = Math.sin(t * 4.5) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 地下の水道パイプ -->
    <path d="M -52 14 L -52 46 Q -52 58 -36 58 L 36 58 Q 52 58 52 42 L 52 18" fill="none" stroke="#5fb3e0" stroke-width="20" stroke-linecap="round"/>
    <path d="M -52 14 L -52 46 Q -52 58 -36 58 L 36 58 Q 52 58 52 42 L 52 18" fill="none" stroke="#bce4f7" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round"/>
    <!-- 左：ミニ井戸 -->
    ${stoneWellSvg(-52, 4, 0.56)}
    <!-- 右：海と波 -->
    <rect x="12" y="-12" width="76" height="44" rx="14" fill="${C.blueUi}"/>
    <path d="M 18 4 Q ${30 + wv} -4 42 4 Q ${54 + wv} 12 66 4 Q ${76 + wv} -2 84 4" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 22 20 Q ${34 - wv} 14 46 20 Q ${58 - wv} 26 74 20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

// クイズ3番＆正解アイコン：暗い枠の中の小さな丸い青空
function iconRoundSky(cx, cy, t, s = 1) {
  const drift = Math.sin(t * 1.8) * 6;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="0" r="68" fill="#24303c" stroke="#5c6873" stroke-width="6"/>
    <circle cx="0" cy="0" r="54" fill="none" stroke="#394857" stroke-width="3" stroke-dasharray="10 8"/>
    <clipPath id="rsclip_${Math.round(cx)}_${Math.round(cy)}"><circle cx="0" cy="0" r="36"/></clipPath>
    <circle cx="0" cy="0" r="36" fill="#7ecbf5"/>
    <g clip-path="url(#rsclip_${Math.round(cx)}_${Math.round(cy)})">
      ${cloud(drift, 8, 0.22, '#fff', 0.96)}
    </g>
    <circle cx="0" cy="0" r="36" fill="none" stroke="#fff" stroke-width="3" opacity="0.65"/>
  </g>`;
}

// チャレンジ①アイコン：手で丸をつくってのぞく（望遠鏡ポーズ）
function iconHandsTelescope(cx, cy, t, s = 1) {
  const drift = Math.sin(t * 2.2) * 5;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 左手の輪 -->
    <g transform="translate(-44 6)">
      <circle cx="0" cy="0" r="46" fill="#f7cfb0" stroke="#7d5840" stroke-width="4.5"/>
      <circle cx="0" cy="0" r="24" fill="#7ecbf5" stroke="#7d5840" stroke-width="3.5"/>
      <ellipse cx="${drift * 0.5}" cy="4" rx="12" ry="6" fill="#fff"/>
      <path d="M -38 -14 Q -46 0 -38 16 M -30 34 Q -10 46 14 38" fill="none" stroke="#c99573" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- 右手の輪 -->
    <g transform="translate(44 6)">
      <circle cx="0" cy="0" r="46" fill="#f7cfb0" stroke="#7d5840" stroke-width="4.5"/>
      <circle cx="0" cy="0" r="24" fill="#7ecbf5" stroke="#7d5840" stroke-width="3.5"/>
      <ellipse cx="${-drift * 0.5}" cy="-2" rx="11" ry="5.5" fill="#fff"/>
      <path d="M 38 -14 Q 46 0 38 16 M 30 34 Q 10 46 -14 38" fill="none" stroke="#c99573" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- きらっマーク -->
    <path d="M 0 -58 L 4 -48 L 14 -44 L 4 -40 L 0 -30 L -4 -40 L -14 -44 L -4 -48 Z" fill="${C.gold}"/>
  </g>`;
}

// チャレンジ②アイコン：手をはずして広い世界がパッと開ける
function iconWideWorld(cx, cy, t, s = 1) {
  const pulse = 1 + Math.sin(t * 3.5) * 0.04;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-112" y="-56" width="224" height="112" rx="24" fill="#8ad0f5" stroke="${C.accent}" stroke-width="5"/>
    <!-- 虹 -->
    <path d="M -78 24 A 78 64 0 0 1 78 24" fill="none" stroke="#f58a7a" stroke-width="9" stroke-linecap="round"/>
    <path d="M -68 24 A 68 54 0 0 1 68 24" fill="none" stroke="${C.gold}" stroke-width="9" stroke-linecap="round"/>
    <path d="M -58 24 A 58 44 0 0 1 58 24" fill="none" stroke="#6ec797" stroke-width="9" stroke-linecap="round"/>
    <!-- 海 -->
    <path d="M -109 22 L 109 22 L 109 34 Q 109 53 90 53 L -90 53 Q -109 53 -109 34 Z" fill="${C.blueUi}"/>
    <path d="M -70 36 Q -54 30 -38 36 M 18 38 Q 34 32 50 38" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <!-- 太陽 -->
    <g transform="translate(66 -26) scale(${pulse.toFixed(3)})">
      <circle cx="0" cy="0" r="18" fill="${C.gold}"/>
    </g>
    <!-- 広がる矢印 -->
    <path d="M -126 0 L -148 0 M -140 -10 L -150 0 L -140 10" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 126 0 L 148 0 M 140 -10 L 150 0 L 140 10" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(card(1260, 330, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -120 }) +
      rubyText(0, 14, '「井の中の蛙」', 'いのなかのかわず', { size: 94, rubySize: 32, fill: C.accent }) +
      text(0, 114, 'いどの そこの かえるには、そらが どう みえてる？', { size: 40, w: 900, fill: C.redUi }),
      t, cue(0), 960, 345);
    // 右下：井戸からひょっこり空を見あげるカエル
    out += pop(
      stoneWellSvg(0, 36, 1.35) +
      frogSvg(0, 2, t, { s: 1.08, lookUp: true }),
      t, cue(1) - 0.1, 1485, 705);
    // 大きな「？」吹き出し
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(1) + 0.3, 1710, 290);
    // しばいぬのまめが登場して質問！
    out += kidShow('B', t, 355, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 735, 665, 420, 675, 44);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：いどの カエルは どう おもっていた？', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 155);
    const cur = curLine();
    const cards = [
      ['1', 'せかいで いちばん', 'たかく ジャンプできる', 'ジャンプ じまん？', iconJumpFrog(0, -68, t, 0.94)],
      ['2', 'いどの みずが', 'うみに つながっている', 'ちかの みちが ある？', iconWellOcean(0, -68, t, 0.94)],
      ['3', 'みえる まるい そらが', '「せかいの ぜんぶ」', 'これしか ないのかな？', iconRoundSky(0, -68, t, 0.96)],
    ];
    cards.forEach(([num, l1, l2, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 365 + i * 595, cy = 470;
      const inner = card(535, 435, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-204" cy="-156" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-204, -154, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 64, l1, { size: 36, w: 900, fill: C.ink }) +
        text(0, 114, l2, { size: 36, w: 900, fill: active ? C.redUi : C.ink }) +
        text(0, 168, sub, { size: 26, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 752, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 796, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. 井戸の断面図＆カエルの視点（視野角約25度） ----------
SCENES.push({
  id: 'well_view',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const coneK = eo(prog(t, cue(1), 1.0));
    const povK = prog(t, cue(1), 0.7);
    const dripPhase = (t * 0.52) % 1;
    const dripY = lerp(310, 728, dripPhase * dripPhase);
    const rippleR = dripPhase > 0.92 ? lerp(4, 34, (dripPhase - 0.92) / 0.08) : 0;

    // 左パネル：深い井戸の断面図（x: 95..1015, y: 155..825）
    let well = `<rect x="95" y="155" width="920" height="670" rx="32" fill="#8e6c4b" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    well += `<clipPath id="wellclip"><rect x="99" y="159" width="912" height="662" rx="28"/></clipPath><g clip-path="url(#wellclip)">`;
    // 上の青空と草の地面
    well += `<rect x="95" y="155" width="920" height="130" fill="#82cdf5"/>`;
    well += cloud(240, 212, 0.36, '#fff', 0.92) + cloud(860, 205, 0.34, '#fff', 0.92) + cloud(555, 200, 0.28, '#fff', 0.96);
    well += `<rect x="95" y="274" width="920" height="32" fill="#68b05c"/>`;
    // 地層のやさしいしま模様
    well += `<rect x="95" y="306" width="920" height="520" fill="#8b6b4d"/>`;
    well += `<rect x="95" y="455" width="920" height="170" fill="#7b5c41" opacity="0.55"/>`;
    well += `<rect x="95" y="625" width="920" height="205" fill="#6a4e36" opacity="0.7"/>`;
    // 井戸の暗い縦穴（x: 455..655、幅200、深さ485）
    well += `<rect x="455" y="268" width="200" height="505" fill="#212d39"/>`;
    // 視野角コーン（約25°：カエルの目から上の開口へ）
    if (coneK > 0.01) {
      well += fovCone(555, 675, -90, 25, 520 * coneK, { color: C.gold, o: 0.36 * coneK, stroke: true });
    }
    // 左右の石かべレンガ
    for (let row = 0; row < 12; row++) {
      const yy = 278 + row * 41;
      const shadeL = row % 2 === 0 ? '#97a0a8' : '#858f97';
      const shadeR = row % 2 === 0 ? '#858f97' : '#97a0a8';
      well += `<rect x="415" y="${yy}" width="42" height="37" rx="6" fill="${shadeL}" stroke="#464f57" stroke-width="3"/>`;
      well += `<rect x="653" y="${yy}" width="42" height="37" rx="6" fill="${shadeR}" stroke="#464f57" stroke-width="3"/>`;
    }
    // 地上に出ている井戸のフチ石
    well += `<rect x="405" y="242" width="56" height="38" rx="8" fill="#b4bcc2" stroke="#464f57" stroke-width="4"/>`;
    well += `<rect x="649" y="242" width="56" height="38" rx="8" fill="#b4bcc2" stroke="#464f57" stroke-width="4"/>`;
    // 井戸の底の水面と波紋
    well += `<rect x="457" y="720" width="196" height="60" fill="#4aa0d1"/>`;
    well += `<path d="M 465 732 Q 510 726 555 732 Q 600 738 645 732" fill="none" stroke="#bce6fa" stroke-width="4" stroke-linecap="round"/>`;
    if (rippleR > 0) {
      well += `<ellipse cx="496" cy="730" rx="${rippleR.toFixed(1)}" ry="${(rippleR * 0.28).toFixed(1)}" fill="none" stroke="#fff" stroke-width="3" opacity="${(1 - rippleR / 36).toFixed(2)}"/>`;
    }
    // ぽたっと落ちる水滴
    if (dripPhase < 0.92) {
      well += `<path d="M 496 ${(dripY - 12).toFixed(1)} Q 504 ${dripY.toFixed(1)} 496 ${(dripY + 7).toFixed(1)} Q 488 ${dripY.toFixed(1)} 496 ${(dripY - 12).toFixed(1)} Z" fill="#9cdbf8" opacity="0.9"/>`;
    }
    // 井戸の底の石の上で空を見あげるカエル
    well += `<ellipse cx="555" cy="728" rx="48" ry="13" fill="#7c878f" stroke="#464f57" stroke-width="3"/>`;
    well += frogSvg(555, 725, t, { s: 0.92, lookUp: true });
    // 左側ラベル：「ふかい いど」＋縦矢印
    well += `<g opacity="${prog(t, cue(0), 0.6)}">
      <line x1="255" y1="318" x2="255" y2="735" stroke="#fffaf0" stroke-width="5" stroke-dasharray="10 8" opacity="0.8"/>
      <path d="M 242 332 L 255 312 L 268 332 M 242 721 L 255 741 L 268 721" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
      ${g(badge('ふかい いど', { fill: '#4a3a2c', color: '#fffaf0', size: 28, pad: 22 }), { x: 255, y: 525 })}
    </g>`;
    // 視野角コールアウト（cue 3 で強調）
    well += pop(
      `<line x1="-225" y1="30" x2="-122" y2="0" stroke="${C.gold}" stroke-width="5" stroke-dasharray="8 6"/>` +
      `<circle cx="-225" cy="30" r="8" fill="${C.gold}"/>` +
      `<rect x="-124" y="-44" width="248" height="88" rx="22" fill="${C.gold}" stroke="#fffaf0" stroke-width="4"/>` +
      text(0, -16, 'みえる はんい', { size: 24, w: 700, fill: C.ink }) +
      text(0, 18, 'やく 25ど', { size: 32, w: 900, fill: C.ink }),
      t, cue(3), 852, 438);
    well += `</g>`;
    out += well;

    // 右パネル：カエル視点の丸いビューポート
    out += pop(badge('カエルから みえる けしき', { fill: C.blueUi, size: 34, pad: 28 }), t, cue(0) + 0.3, 1455, 192);
    const drift = Math.sin(t * 1.4) * 14;
    const povInner =
      `<circle cx="0" cy="0" r="192" fill="#1d2630" stroke="#53606e" stroke-width="10" filter="url(#shadow)"/>` +
      `<circle cx="0" cy="0" r="158" fill="none" stroke="#303d4b" stroke-width="4" stroke-dasharray="14 12"/>` +
      `<circle cx="0" cy="0" r="118" fill="none" stroke="#303d4b" stroke-width="3" stroke-dasharray="10 10"/>` +
      `<clipPath id="povsky"><circle cx="0" cy="0" r="76"/></clipPath>` +
      `<circle cx="0" cy="0" r="76" fill="#7ecbf5"/>` +
      `<g clip-path="url(#povsky)">${cloud(drift, 14, 0.38, '#fff', 0.96)}</g>` +
      `<circle cx="0" cy="0" r="76" fill="none" stroke="#fff" stroke-width="4" opacity="0.7"/>` +
      text(0, 128, 'くらい いしの かべ', { size: 24, w: 700, fill: '#9aa8b8' });
    out += pop(povInner, t, cue(1), 1455, 428);

    // うさぎのみみが登場してリアクション！
    out += kidShow('S', t, 1745, 835, { s: 0.54, start: cue(1) + 0.4, n: 0, bubble: false });
    out += talkBubble('S', 1355, 705, 1690, 665, 38);
    return out;
  },
});

// ---------- 4. 外の世界へジャンプ＆ズームアウト（大海原の出現！） ----------
SCENES.push({
  id: 'zoom_out',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    // ジャンプ進行 (0..1) と ズームアウト進行 (0..1)
    const jmp = prog(t, cue(0) + 0.85, 1.15);
    const z = eio(prog(t, cue(1) - 0.15, 2.35));

    // パノラマ枠（x: 95..1825, y: 145..825）
    out += `<rect x="95" y="145" width="1730" height="680" rx="32" fill="#82cdf5" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
    out += `<clipPath id="zoomclip"><rect x="99" y="149" width="1722" height="672" rx="28"/></clipPath>`;

    // 世界座標での井戸位置（ズームアウト時は左下の丘の上にちいさく見える）
    const wellX = 340, wellY = 672;
    const sc = lerp(2.55, 1.0, z);
    const focusX = lerp(wellX + 42, 960, z);
    const focusY = lerp(wellY - 48, 485, z);

    let world = `<g clip-path="url(#zoomclip)">`;
    world += `<g transform="translate(960 485) scale(${sc.toFixed(4)}) translate(${(-focusX).toFixed(1)} ${(-focusY).toFixed(1)})">`;
    // 広大な青空グラデーション（ズーム中でも余白が出ないよう広めに）
    world += `<defs><linearGradient id="skygrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5bb8ed"/><stop offset="68%" stop-color="#b8e6fc"/><stop offset="100%" stop-color="#fff8e6"/>
    </linearGradient><linearGradient id="seagrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3e9bd1"/><stop offset="100%" stop-color="#226ca1"/>
    </linearGradient></defs>`;
    world += `<rect x="-300" y="-120" width="2500" height="680" fill="url(#skygrad)"/>`;
    // 太陽とやさしい光線
    const sunRot = t * 14;
    world += `<g transform="translate(1545 255)">
      <circle r="68" fill="${C.gold}" opacity="0.24" filter="url(#soft)"/>
      <g transform="rotate(${sunRot.toFixed(1)})">${[0,36,72,108,144,180,216,252,288,324].map(a =>
        `<line x1="0" y1="-58" x2="0" y2="-80" stroke="${C.gold}" stroke-width="8" stroke-linecap="round" transform="rotate(${a})"/>`
      ).join('')}</g>
      <circle r="46" fill="${C.gold}"/>
    </g>`;
    // ふわふわ流れる白い雲
    const cd1 = Math.sin(t * 0.45) * 28;
    world += cloud(435 + cd1, 260, 0.70, '#fff', 0.94);
    world += cloud(1065 - cd1 * 0.8, 224, 0.86, '#fff', 0.96);
    world += cloud(1345 + cd1 * 0.6, 318, 0.60, '#fff', 0.90);
    // かもめ
    [[780, 320], [835, 302], [1220, 248]].forEach(([bx, by], i) => {
      const flap = Math.sin(t * 6 + i * 1.6) * 5;
      world += `<path d="M ${bx - 16} ${by + flap} Q ${bx - 8} ${by - 10} ${bx} ${by} Q ${bx + 8} ${by - 10} ${bx + 16} ${by + flap}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
    });
    // 水平線の向こうまで広がる大海原（大海）
    world += `<rect x="-300" y="486" width="2500" height="440" fill="url(#seagrad)"/>`;
    // きらきら光る波
    [[640, 535], [890, 560], [1160, 530], [1420, 565], [1640, 535], [760, 625], [1040, 650], [1310, 620], [1560, 655], [900, 730], [1220, 745]].forEach(([wx, wy], i) => {
      const dx = Math.sin(t * 3.2 + i * 1.1) * 14;
      world += `<path d="M ${wx - 36 + dx} ${wy} Q ${wx - 18 + dx} ${wy - 8} ${wx + dx} ${wy} T ${wx + 36 + dx} ${wy}" fill="none" stroke="#dff4ff" stroke-width="5" stroke-linecap="round" opacity="0.72"/>`;
    });
    // 左下の緑の丘（ここに井戸がある）
    world += `<path d="M -200 620 Q 120 555 390 595 Q 615 628 730 880 L -200 880 Z" fill="#7cc26c" stroke="#539448" stroke-width="5"/>`;
    world += `<path d="M -120 710 Q 180 655 470 700 Q 590 725 650 880 L -120 880 Z" fill="#68b058" opacity="0.6"/>`;
    // 石づくりの井戸
    world += stoneWellSvg(wellX, wellY, 0.78);
    // カエルのジャンプ軌跡：井戸の中 → ぴょーん！ → 井戸のとなりの草むらへ着地
    const jx = lerp(wellX, wellX + 104, eo(jmp));
    const jy = lerp(wellY - 26, wellY + 18, jmp) - Math.sin(jmp * Math.PI) * 112;
    const isAir = jmp > 0.02 && jmp < 0.98 ? Math.sin(jmp * Math.PI) : 0;
    if (jmp > 0.05 && jmp < 0.95) {
      world += `<path d="M ${wellX} ${wellY - 30} Q ${wellX + 52} ${wellY - 148} ${jx.toFixed(1)} ${jy.toFixed(1)}" fill="none" stroke="${C.gold}" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round" opacity="0.85"/>`;
    }
    world += frogSvg(jx, jy, t, { s: 0.68, jump: isAir, happy: jmp > 0.85, lookUp: jmp < 0.05 });
    // ジャンプした瞬間のきらきら
    if (jmp > 0.08 && jmp < 0.85) {
      const sp = (jmp - 0.08) / 0.77;
      for (let k = 0; k < 6; k++) {
        const a = (-150 + k * 24) * Math.PI / 180;
        const r = 36 + sp * 42;
        world += `<circle cx="${(wellX + Math.cos(a) * r).toFixed(1)}" cy="${(wellY - 40 + Math.sin(a) * r).toFixed(1)}" r="${(6 * (1 - sp)).toFixed(1)}" fill="${C.gold}"/>`;
      }
    }
    world += `</g>`;

    // ズームアウト後にふわっと出るラベル類（スクリーン座標）
    world += pop(
      card(336, 68, { fill: 'rgba(255,250,240,0.95)', stroke: C.blueUi, sw: 4, rx: 34 }) +
      text(0, 2, 'ひろーい あおぞら', { size: 30, w: 900, fill: C.blueUi }),
      t, cue(1) + 1.4, 725, 222);
    world += pop(
      card(320, 128, { fill: 'rgba(255,250,240,0.94)', stroke: C.blueSoft, sw: 5, rx: 24 }) +
      rubyText(0, 22, '大海', 'たいかい', { size: 54, rubySize: 22, fill: C.blueUi }),
      t, cue(1) + 1.8, 1140, 565);
    world += pop(
      badge('ちいさな いど', { fill: C.ochre, color: '#fff', size: 26, pad: 20 }) +
      arrow(0, 26, -6, 84, { color: '#fff', width: 7, head: 18 }),
      t, cue(3) - 0.2, 344, 515);
    world += `</g>`;
    out += world;

    // しばいぬのまめが登場してびっくり！
    out += kidShow('B', t, 1720, 835, { s: 0.55, start: cue(1) + 0.9, n: 0, bubble: false });
    out += talkBubble('B', 1350, 705, 1665, 695, 40);
    return out;
  },
});

// ---------- 5. ふくろうのはかせの豆知識（荘子 ＆ されど空の青さを知る） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ふくろうの はかせの まめちしき', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 152);

    // 左カード：たいかいを しらず（『荘子』）
    const seaMini = `<g transform="translate(0 -98)">
      <rect x="-86" y="-26" width="172" height="58" rx="18" fill="${C.blueSoft}"/>
      <path d="M -68 12 Q -46 0 -24 12 T 20 12 T 64 12" fill="none" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="46" cy="-12" r="12" fill="${C.gold}"/>
    </g>`;
    const leftCard = compareCard(790, 434, {
      tag: 'たいかいを しらず', tagColor: C.blueUi, border: C.blueSoft,
    }) +
      seaMini +
      text(0, -18, 'もっと ひろい せかいを', { size: 36, w: 900, fill: C.ink }) +
      text(0, 30, 'みてみよう！', { size: 36, w: 900, fill: C.blueUi }) +
      `<line x1="-310" y1="68" x2="310" y2="68" stroke="${C.line}" stroke-width="3"/>` +
      text(0, 98, 'ちゅうごくの むかしの ほん', { size: 24, w: 700, fill: C.muted }) +
      rubyText(-96, 170, '『荘子』', 'そうじ', { size: 38, rubySize: 20, fill: C.ochre }) +
      text(88, 170, '（しゅうすいへん）', { size: 24, w: 700, fill: C.muted });
    out += pop(leftCard, t, cue(0), 520, 436);

    // 右カード：されど そらの あおさを しる（日本のすてきな続き）
    const skyMini = `<g transform="translate(0 -98)">
      <circle cx="0" cy="4" r="32" fill="#7ecbf5" stroke="${C.accent}" stroke-width="5"/>
      <ellipse cx="-4" cy="10" rx="16" ry="7" fill="#fff"/>
      <path d="M 38 -20 L 42 -10 L 52 -6 L 42 -2 L 38 8 L 34 -2 L 24 -6 L 34 -10 Z" fill="${C.gold}"/>
      <path d="M -44 -14 L -41 -6 L -33 -3 L -41 0 L -44 8 L -47 0 L -55 -3 L -47 -6 Z" fill="${C.gold}" opacity="0.8"/>
    </g>`;
    const rightCard = compareCard(790, 434, {
      tag: 'されど そらの あおさを しる', tagColor: C.accent, border: C.accentSoft,
    }) +
      skyMini +
      text(0, -18, 'ひとつの ことを じっくり', { size: 36, w: 900, fill: C.ink }) +
      text(0, 30, 'みつめる よさも あるよ！', { size: 36, w: 900, fill: C.accent }) +
      `<line x1="-310" y1="68" x2="310" y2="68" stroke="${C.line}" stroke-width="3"/>` +
      text(0, 114, 'にほんの すてきな つづき', { size: 30, w: 900, fill: C.ochre }) +
      text(0, 162, '（あとから ついた あたたかい ことば）', { size: 24, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(2), 1380, 436);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1720, 845, { s: 0.62, start: cue(2) + 0.4, n: 0, bubble: false });
    out += talkBubble('K', 1350, 735, 1658, 725, 38);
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
      let a = pop(card(1380, 210) +
        `<circle cx="-590" cy="0" r="52" fill="${C.accent}"/>` +
        text(-590, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        iconRoundSky(-440, 0, t, 0.72) +
        text(-342, -24, 'いどから みえる まるい そらが', { size: 46, w: 900, anchor: 'start', fill: C.ink }) +
        text(-342, 36, '「せかいの ぜんぶ」だと おもっていた', { size: 46, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 365);
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="68" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -134, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 370, y: 365, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['みえる はんいが せまい', C.blueUi], ['そとは ひろい たいかい！', C.accent], ['そらの あおさも すてき', C.gold]], t, 960, 635, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 165);
      // チャレンジ①：手で丸を作ってのぞく
      b += pop(card(730, 430, { stroke: C.blueSoft, sw: 6 }) +
        iconHandsTelescope(0, -68, t, 1.05) +
        text(0, 56, '① てで まるを つくって', { size: 38, w: 900, fill: C.ink }) +
        text(0, 108, 'のぞいてみよう', { size: 38, w: 900, fill: C.blueUi }) +
        text(0, 162, 'カエルみたいに せまく みえるよ！', { size: 26, w: 700, fill: C.muted }),
        t, cue(2), 535, 475);
      // ステップ矢印
      b += arrow(912, 475, 1006, 475, { color: C.gold, width: 12, head: 24, progress: prog(t, cue(3) - 0.15, 0.45) });
      // チャレンジ②：手をはずして世界が広がるのをたしかめる
      b += pop(card(730, 430, { stroke: C.accentSoft, sw: 6 }) +
        iconWideWorld(0, -68, t, 1.02) +
        text(0, 56, '② てを はずして せかいが', { size: 38, w: 900, fill: C.ink }) +
        text(0, 108, 'ひろがるのを たしかめよう', { size: 38, w: 900, fill: C.accent }) +
        text(0, 162, 'あたらしい はっけんが あるかも！', { size: 26, w: 700, fill: C.muted }),
        t, cue(3), 1385, 475);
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
    out += g(badge(EPISODE_NO + ' ｜ いのなかのかわず', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
