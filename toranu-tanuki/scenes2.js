// みぢかなことば図鑑 第34話：「取らぬ狸の皮算用」って、どうしてまだ数えちゃダメなの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第34話 専用のSVGパーツ ----------

// かわいいタヌキ（中心=おなか辺り、dir: 1=右向き, -1=左向き, ghost: 点線のまぼろしモード）
function tanukiSvg(cx, cy, t, { s = 1, dir = 1, ghost = false, run = false, leaf = false, seed = 0 } = {}) {
  const fur = ghost ? '#efe4d2' : '#9c7853';
  const mask = ghost ? '#c8bca8' : '#4f3a29';
  const belly = ghost ? '#faf5ec' : '#efe2cc';
  const line = ghost ? '#8c7e6a' : '#4a3529';
  const dash = ghost ? ' stroke-dasharray="7 5"' : '';
  const bob = run ? -Math.abs(Math.sin(t * 10 + seed)) * 12 : Math.sin(t * 2.6 + seed) * 2.5;
  const tailWag = Math.sin(t * (run ? 11 : 4) + seed) * 12;

  return `<g transform="translate(${cx.toFixed(1)} ${(cy + bob).toFixed(1)}) scale(${dir * s} ${s})"${ghost ? ' opacity="0.72"' : ''}>
    <!-- しましまの大きなしっぽ -->
    <g transform="translate(-32 22) rotate(${tailWag.toFixed(1)})">
      <ellipse cx="-24" cy="-6" rx="28" ry="15" fill="${fur}" stroke="${line}" stroke-width="4"${dash} transform="rotate(-18 -24 -6)"/>
      <path d="M -30 -16 L -22 6 M -16 -18 L -10 4" stroke="${mask}" stroke-width="6" stroke-linecap="round"/>
    </g>
    <!-- 足 -->
    <ellipse cx="-16" cy="54" rx="14" ry="9" fill="${mask}" stroke="${line}" stroke-width="3.5"${dash}/>
    <ellipse cx="18" cy="54" rx="14" ry="9" fill="${mask}" stroke="${line}" stroke-width="3.5"${dash}/>
    <!-- まるいからだ＆ぽんぽこおなか -->
    <ellipse cx="0" cy="24" rx="34" ry="34" fill="${fur}" stroke="${line}" stroke-width="4.5"${dash}/>
    <ellipse cx="4" cy="28" rx="22" ry="24" fill="${belly}"/>
    <!-- 小さな手 -->
    <ellipse cx="-28" cy="18" rx="10" ry="8" fill="${mask}" stroke="${line}" stroke-width="3"${dash}/>
    <ellipse cx="28" cy="18" rx="10" ry="8" fill="${mask}" stroke="${line}" stroke-width="3"${dash}/>
    <!-- まるいみみ -->
    <circle cx="-30" cy="-46" r="14" fill="${mask}" stroke="${line}" stroke-width="4"${dash}/>
    <circle cx="30" cy="-46" r="14" fill="${mask}" stroke="${line}" stroke-width="4"${dash}/>
    <!-- あたま -->
    <ellipse cx="0" cy="-22" rx="40" ry="34" fill="${fur}" stroke="${line}" stroke-width="4.5"${dash}/>
    <!-- たぬき模様のアイマスク -->
    <ellipse cx="-15" cy="-24" rx="15" ry="12" fill="${mask}"/>
    <ellipse cx="17" cy="-24" rx="15" ry="12" fill="${mask}"/>
    <!-- ほっぺ・鼻先 -->
    <ellipse cx="2" cy="-10" rx="16" ry="12" fill="${belly}"/>
    <ellipse cx="4" cy="-15" rx="6" ry="4.2" fill="${line}"/>
    <path d="M -5 -7 Q 4 -1 13 -7" fill="none" stroke="${line}" stroke-width="3.2" stroke-linecap="round"/>
    <!-- 目 -->
    <circle cx="-13" cy="-24" r="5" fill="#fff"/>
    <circle cx="-12" cy="-24" r="2.8" fill="#1e1d19"/>
    <circle cx="19" cy="-24" r="5" fill="#fff"/>
    <circle cx="20" cy="-24" r="2.8" fill="#1e1d19"/>
    <!-- あたまのはっぱ（お好みで） -->
    ${leaf ? `<g transform="translate(0 -58) rotate(-14)">
      <path d="M -22 4 Q 0 -16 24 0 Q 2 14 -22 4 Z" fill="#63a86b" stroke="#4a3529" stroke-width="3"/>
      <line x1="-18" y1="3" x2="18" y2="0" stroke="#3c7344" stroke-width="2.5"/>
    </g>` : ''}
  </g>`;
}

// キラキラ小判コイン
function coinSvg(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="0" rx="18" ry="26" fill="${C.gold}" stroke="#9a6714" stroke-width="3.5"/>
    <ellipse cx="0" cy="0" rx="11" ry="18" fill="#fae08c" stroke="#c98e22" stroke-width="2"/>
    <line x1="-6" y1="0" x2="6" y2="0" stroke="#9a6714" stroke-width="3"/>
  </g>`;
}

// 大きなかご（空っぽかご：パカッと蓋が開く）
function emptyBasketSvg(cx, cy, { s = 1, openP = 1 } = {}) {
  const lidAng = -lerp(0, 52, eo(clamp(openP)));
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- かご本体 -->
    <path d="M -78 -10 L 78 -10 L 62 74 Q 0 88 -62 74 Z" fill="#d9a566" stroke="#5c3a1e" stroke-width="5" stroke-linejoin="round"/>
    <!-- 編み目 -->
    <line x1="-70" y1="18" x2="70" y2="18" stroke="#9e6d36" stroke-width="4"/>
    <line x1="-65" y1="46" x2="65" y2="46" stroke="#9e6d36" stroke-width="4"/>
    <line x1="-26" y1="-8" x2="-20" y2="76" stroke="#9e6d36" stroke-width="3.5"/>
    <line x1="26" y1="-8" x2="20" y2="76" stroke="#9e6d36" stroke-width="3.5"/>
    <!-- 内側の暗がり（からっぽ！） -->
    <ellipse cx="0" cy="-10" rx="78" ry="18" fill="#6b4a2b" stroke="#5c3a1e" stroke-width="4.5"/>
    <!-- ひらく蓋 -->
    <g transform="translate(-76 -12) rotate(${lidAng.toFixed(1)})">
      <ellipse cx="76" cy="0" rx="80" ry="18" fill="#e5b87e" stroke="#5c3a1e" stroke-width="4.5"/>
      <ellipse cx="76" cy="-14" rx="18" ry="8" fill="#c78e4e" stroke="#5c3a1e" stroke-width="3.5"/>
    </g>
  </g>`;
}

// そろばんアイコン（算用＝計算の説明用）
function abacusSvg(cx, cy, s = 1) {
  let rods = '';
  for (let i = 0; i < 5; i++) {
    const rx = -64 + i * 32;
    const upY = i % 2 === 0 ? -24 : -34;
    const loY = i % 2 === 0 ? 12 : 24;
    rods += `<line x1="${rx}" y1="-48" x2="${rx}" y2="48" stroke="#8a623c" stroke-width="4"/>` +
      `<ellipse cx="${rx}" cy="${upY}" rx="12" ry="8" fill="${C.gold}" stroke="#5c3a1e" stroke-width="2.5"/>` +
      `<ellipse cx="${rx}" cy="${loY}" rx="12" ry="8" fill="${C.ochre}" stroke="#5c3a1e" stroke-width="2.5"/>` +
      `<ellipse cx="${rx}" cy="${loY + 18}" rx="12" ry="8" fill="${C.ochre}" stroke="#5c3a1e" stroke-width="2.5"/>`;
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-98" y="-54" width="196" height="108" rx="12" fill="#fbf2df" stroke="#5c3a1e" stroke-width="7"/>
    ${rods}
    <line x1="-96" y1="-10" x2="96" y2="-10" stroke="#5c3a1e" stroke-width="7"/>
  </g>`;
}

// たまごとヒヨコ（英語のことわざ用）
function eggChickSvg(cx, cy, t, s = 1) {
  const wob = Math.sin(t * 5) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- たまご3つ -->
    <g transform="translate(-76 8)">
      <ellipse cx="-26" cy="4" rx="18" ry="24" fill="#fff8eb" stroke="#6b4827" stroke-width="3.5"/>
      <ellipse cx="4" cy="0" rx="19" ry="25" fill="#fff8eb" stroke="#6b4827" stroke-width="3.5"/>
      <ellipse cx="32" cy="6" rx="17" ry="23" fill="#fff8eb" stroke="#6b4827" stroke-width="3.5"/>
      <text x="4" y="48" text-anchor="middle" font-size="22" font-weight="900" fill="${C.muted}">まだ たまご</text>
    </g>
    <text x="2" y="10" text-anchor="middle" font-size="34" font-weight="900" fill="${C.ochre}">→</text>
    <!-- まぼろしヒヨコ -->
    <g transform="translate(86 ${(4 + wob).toFixed(1)})" opacity="0.82">
      <circle cx="0" cy="-2" r="24" fill="#fae06b" stroke="#6b4827" stroke-width="3.5" stroke-dasharray="6 4"/>
      <circle cx="-7" cy="-8" r="3" fill="#4a3529"/>
      <circle cx="7" cy="-8" r="3" fill="#4a3529"/>
      <polygon points="0,-2 -6,4 6,4" fill="#e87a3b"/>
      <text x="0" y="44" text-anchor="middle" font-size="22" font-weight="900" fill="${C.ochre}">ヒヨコ？</text>
    </g>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(
      card(1420, 344, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -128 }) +
      rubyText(0, 16, '「取らぬ狸の皮算用」', 'とらぬたぬき の かわざんよう', { size: 86, rubySize: 32, fill: C.accent }) +
      text(0, 118, 'まだ つかまえて いないのに、どうして かぞえちゃ ダメ？', { size: 36, w: 900, fill: C.redUi }),
      t, cue(0), 960, 336);

    // 左下：しばいぬのまめが登場！
    out += kidShow('B', t, 360, 832, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 715, 668, 425, 678, 42);

    // 右下：かわいいタヌキ＋からっぽのかご＋ワクワク小判
    out += pop(
      `<ellipse cx="1475" cy="768" rx="285" ry="40" fill="#e2eed5"/>` +
      emptyBasketSvg(1345, 705, { s: 0.85, openP: 0.25 }) +
      tanukiSvg(1560, 690, t, { s: 1.25, dir: -1, leaf: true, seed: 1 }) +
      coinSvg(1685, 625, 0.95),
      t, cue(1) + 0.15, 0, 0);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：まだ かぞえちゃ ダメな りゆうは？', { fill: C.accent, size: 38, pad: 34 }), t, 0.2, 960, 158);

    // 問題読み上げ中（空白ゼロ）
    const introO = win(t, 0.45, cue(1) - 0.25, 0.3);
    if (introO > 0) {
      out += g(
        `<ellipse cx="960" cy="615" rx="390" ry="52" fill="#e5eed9"/>` +
        emptyBasketSvg(805, 535, { s: 1.15, openP: 0.6 }) +
        tanukiSvg(1125, 520, t, { s: 1.38, dir: -1, leaf: true, seed: 2 }) +
        text(960, 345, '？', { size: 120, w: 900, fill: C.redUi }),
        { o: introO }
      );
    }

    const cur = curLine();
    const cards = [
      ['1', 'おばけに ばけるから', 'かずを まちがえさせる', C.ochre,
        tanukiSvg(-34, -22, t, { s: 0.90, dir: 1, leaf: true, seed: 1 }) +
        text(106, -64, 'ドロロン！', { size: 24, w: 900, fill: C.ochre })],
      ['2', '1ぴきずつ の きまり', 'たくさん かぞえちゃ ダメ', C.blueUi,
        tanukiSvg(-52, -22, t, { s: 0.85, dir: 1, seed: 2 }) +
        g(badge('1ぴき だけ！', { fill: C.blueSoft, color: C.blueUi, size: 24, pad: 16 }), { x: 86, y: -32 })],
      ['3', 'とれなければ ゼロ！', 'まだ てに はいっていない', C.accent,
        emptyBasketSvg(-72, -22, { s: 0.64, openP: 1 }) +
        text(96, -24, '0ひき！', { size: 42, w: 900, fill: C.redUi })],
    ];
    cards.forEach(([num, l1, l2, col, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 474;
      const inner = card(500, 424, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-154" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -152, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 108, l1, { size: 35, w: 900, fill: col }) +
        text(0, 158, l2, { size: 27, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });

    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 750, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 794, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. 動く比喩図解：ゆめの予定 vs ほんとうのかご ----------
SCENES.push({
  id: 'gap_chart',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ゆめの よてい VS ほんとうの かご！', { fill: C.accent, size: 36, pad: 34 }), t, 0.15, 960, 144);

    // 左カード：あたまのなかの「ゆめの よてい」（点線タヌキ1..5＋キラキラ小判）
    let dreamItems = '';
    for (let k = 0; k < 5; k++) {
      const st = cue(1) + 0.6 + k * 0.55;
      const p = prog(t, st, 0.35);
      if (p <= 0) continue;
      const tx = -270 + k * 135;
      dreamItems += g(
        tanukiSvg(0, -18, t, { s: 0.72, dir: 1, ghost: true, seed: k }) +
        text(0, 44, `${k + 1}`, { size: 26, w: 900, fill: C.ochre }),
        { x: tx, y: -42, s: Math.max(back(p), 0.001) }
      );
    }
    // キラキラ小判の山（cue(2)で出現）
    let coins = '';
    if (t >= cue(2)) {
      const cp = prog(t, cue(2), 0.7);
      for (let k = 0; k < 5; k++) {
        coins += g(coinSvg(-110 + k * 55, 118, 0.82), { s: Math.max(back(prog(t, cue(2) + k * 0.12, 0.35)), 0.001) });
      }
      coins += g(badge('おおもうけ！ おいしいもの かおう！', { fill: C.gold, color: C.ink, size: 25, pad: 20 }), { x: 0, y: 186, o: cp });
    }
    const leftCard = card(810, 492, { fill: '#fffdf5', stroke: C.gold, sw: 6 }) +
      g(badge('あたまの なかの「ゆめの よてい」', { fill: C.gold, color: C.ink, size: 26, pad: 22 }), { x: 0, y: -194 }) +
      // 点線の妄想雲枠
      `<rect x="-355" y="-134" width="710" height="206" rx="34" fill="#fbf6ea" stroke="${C.gold}" stroke-width="4" stroke-dasharray="12 10"/>` +
      (t < cue(1) + 0.5 ? text(0, -32, 'いくつ とれるかな…？', { size: 32, w: 900, fill: C.muted }) : '') +
      dreamItems +
      coins;
    out += pop(leftCard, t, cue(0), 505, 456);

    // VS バッジ
    out += pop(`<circle r="38" fill="${C.redUi}" filter="url(#shadow)"/>` + text(0, 2, 'VS', { size: 30, w: 900, fill: '#fff' }), t, cue(0) + 0.25, 960, 456);

    // 右カード：ほんとうのかご（パカッと開けると 0ひき！タヌキは右の森へ逃げる！）
    const openP = prog(t, cue(3) + 0.2, 0.7);
    const runP = eo(prog(t, cue(4), 2.4));
    const runX = lerp(45, 275, runP);
    const rightCard = card(810, 492, { fill: '#fff8f5', stroke: C.redUi, sw: 6 }) +
      g(badge('ほんとうの いま（かごの なか）', { fill: C.redUi, size: 26, pad: 22 }), { x: 0, y: -194 }) +
      `<ellipse cx="-145" cy="112" rx="165" ry="24" fill="#e8dfd0"/>` +
      emptyBasketSvg(-145, 36, { s: 1.06, openP }) +
      (openP > 0.65 ? pop(badge('からっぽ！ 0ひき', { fill: C.redUi, size: 30, pad: 22 }), t, cue(3) + 0.7, -145, -124) : '') +
      // 森の木と右へ逃げていく本物のタヌキ（dir=1 で進行方向と一致！）
      tree(295, 92, 0.75, '#599660') +
      tree(340, 100, 0.62, '#68a46c') +
      (t >= cue(4) - 0.1
        ? g(tanukiSvg(runX, 34, t, { s: 0.96, dir: 1, run: runP < 0.95, leaf: true, seed: 3 }) +
            text(runX - 10, -48, 'ぴょんぴょん！', { size: 24, w: 900, fill: C.accent }),
            { o: prog(t, cue(4) - 0.1, 0.25) })
        : '') +
      g(
        text(0, 186, 'ほんものは まだ もり の なか！', { size: 29, w: 900, fill: C.redUi }),
        { o: prog(t, cue(4) + 0.5, 0.4) }
      );
    out += pop(rightCard, t, cue(0) + 0.15, 1415, 456);

    // 下段：予定 vs 現実のギャップ比較バー（y = 758）
    const gapO = prog(t, cue(5) - 0.15, 0.45);
    if (gapO > 0) {
      out += g(
        card(1720, 114, { fill: '#fff', stroke: C.accentSoft, sw: 5 }) +
        text(-780, -22, 'よてい', { size: 26, w: 900, fill: C.ochre, anchor: 'start' }) +
        `<rect x="-660" y="-38" width="460" height="32" rx="12" fill="${C.gold}"/>` +
        text(-178, -22, '5ひき', { size: 28, w: 900, fill: C.ochre, anchor: 'start' }) +
        text(-780, 26, 'ほんとう', { size: 26, w: 900, fill: C.redUi, anchor: 'start' }) +
        `<rect x="-660" y="10" width="22" height="32" rx="10" fill="${C.redUi}"/>` +
        text(-620, 26, '0ひき！', { size: 28, w: 900, fill: C.redUi, anchor: 'start' }) +
        text(430, 2, 'まだ てに はいっていない ものは 0 と おなじ！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 768, o: gapO }
      );
    }
    return out;
  },
});

// ---------- 4. 語源のひみつ＆親も「へえ！」（算用＋英語のことわざ） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('ことばの ひみつ（「さんよう」と えいごの ことわざ）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.15, 960, 146);

    // 左カード：「算用（さんよう）」のひみつ＋そろばん
    const leftCard = card(830, 565, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('「かわざんよう」って なに？', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -224 }) +
      rubyText(0, -92, '算用', 'さんよう', { size: 92, rubySize: 30, fill: C.accent }) +
      g(
        text(0, 6, '＝ むかしの ことばで「けいさん する」こと！', { size: 31, w: 900, fill: C.ink }) +
        abacusSvg(0, 128, 1.15),
        { o: prog(t, cue(1) - 0.1, 0.45) }
      );
    out += pop(leftCard, t, cue(0), 515, 508);

    // 右上カード：親も「へえ！」まめちしき（英語の類句：卵とひよこ）
    const parentCard = card(790, 395, { fill: '#fff', stroke: C.accentSoft, sw: 6 }) +
      g(badge('おうちのかたも「へえ！」えいごの ことわざ', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -144 }) +
      eggChickSvg(0, -40, t, 1.05) +
      g(
        text(0, 68, '「たまごから うまれる まえに、ヒヨコを かぞえるな」', { size: 27, w: 900, fill: C.ink }) +
        text(0, 114, "Don't count your chickens before they hatch.", { size: 24, w: 700, fill: C.accent }) +
        text(0, 156, 'せかいじゅうに にた ことわざが あるんだよ！', { size: 24, w: 700, fill: C.muted }),
        { o: prog(t, cue(2) - 0.1, 0.45) }
      );
    out += pop(parentCard, t, cue(0) + 0.2, 1410, 412);

    // 右下：ふくろうのはかせ登場！
    out += kidShow('K', t, 1735, 840, { s: 0.60, start: cue(2) + 0.5, n: 0, bubble: false });
    out += talkBubble('K', 1305, 725, 1670, 722, 36);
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
      let a = pop(
        card(1420, 210) +
        `<circle cx="-615" cy="0" r="52" fill="${C.accent}"/>` +
        text(-615, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        emptyBasketSvg(-465, 2, { s: 0.65, openP: 1 }) +
        text(-355, -24, 'まだ てに はいっていないから、', { size: 44, w: 900, anchor: 'start', fill: C.ink }) +
        text(-355, 36, 'とれなければ ゼロに なっちゃうから！', { size: 44, w: 900, anchor: 'start', fill: C.accent }),
        t, 0.2, 960, 360);
      const ring = prog(t, 0.65, 0.5);
      // 正解の赤丸は「3」の丸の中心 (960 - 615 = 345, 360) にぴったり
      a += g(`<circle r="68" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -134, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 345, y: 360, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['さんよう＝けいさん', C.ochre],
        ['よていと ほんとうは ちがう', C.redUi],
        ['まず やってから かぞえよう！', C.accent],
      ], t, 960, 622, { size: 35, gap: 28, start: 1.35, step: 0.5 });
      out += g(a, { o: aO });
    }

    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 158);
      // チャレンジカード1：まず さいごまで やりとげよう！
      b += pop(
        card(690, 365, { stroke: C.accentSoft, sw: 6 }) +
        `<rect x="-200" y="-118" width="400" height="118" rx="22" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="4.5"/>` +
        checkMark(-124, -58, 0.52, C.accent) +
        text(36, -56, 'おかたづけ OK!', { size: 31, w: 900, fill: C.accent }) +
        text(0, 56, '① まずは さいごまで やりとげよう！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 114, 'ごほうびの まえに おてつだい・おかたづけ', { size: 25, w: 700, fill: C.muted }),
        t, cue(1) + 0.8, 555, 434);
      // チャレンジカード2：「まず やってから、かぞえる！」
      b += pop(
        card(690, 365, { stroke: C.goldSoft, sw: 6 }) +
        g(badge('1. やる！', { fill: C.accent, size: 30, pad: 24 }), { x: -135, y: -68 }) +
        text(0, -66, '→', { size: 44, w: 900, fill: C.ochre }) +
        g(badge('2. かぞえる！', { fill: C.gold, color: C.ink, size: 30, pad: 24 }), { x: 145, y: -68 }) +
        text(0, 56, '②「やってから かぞえる！」が あいことば', { size: 29, w: 900, fill: C.ink }) +
        text(0, 114, 'ほんとうの うれしい けっかが まっているよ！', { size: 25, w: 700, fill: C.muted }),
        t, cue(2) + 0.4, 1325, 434);
      // 右下：うさぎのみみ登場！
      b += kidShow('S', t, 1730, 835, { s: 0.54, start: cue(2) + 0.8, n: 0, bubble: false });
      b += talkBubble('S', 1390, 712, 1675, 680, 35);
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
    out += g(badge(EPISODE_NO + ' ｜ とらぬたぬきの かわざんよう', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
  // 1行が長い字幕（28文字こえ）は、2行のまま収まるように文字を少し小さくする（3行にしない）
  const capMax = L ? Math.max(...L.text.split('\n').map(x => x.length)) : 0;
  capEl.style.fontSize = capMax > 28 ? Math.floor(1552 / (capMax * 1.04)) + 'px' : '';
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
