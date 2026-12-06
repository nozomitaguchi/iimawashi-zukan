// ------------------------------------------------------------
// おせんべい（煎餅）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function senbeiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="2" r="28" fill="#c9853b" stroke="#4a3529" stroke-width="4"/>
    <circle cx="0" cy="2" r="21" fill="#d99a4e" opacity="0.6"/>
    <rect x="-13" y="4" width="26" height="24" rx="4" fill="#2c3e2e" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-11" cy="-8" r="2.5" fill="#8d5524"/>
    <circle cx="10" cy="-10" r="2.5" fill="#8d5524"/>
    <circle cx="0" cy="-14" r="2" fill="#8d5524"/>
  </g>`;
}

function giftBagIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="-12" width="44" height="38" rx="6" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-4" y="-12" width="8" height="38" fill="${C.gold}"/>
    <rect x="-22" y="4" width="44" height="8" fill="${C.gold}"/>
    <circle cx="-8" cy="-18" r="7" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="8" cy="-18" r="7" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function sensuFanIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 22 L -30 -12 A 38 38 0 0 1 30 -12 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="0" y1="22" x2="-14" y2="-18" stroke="${C.ochre}" stroke-width="2.5"/>
    <line x1="0" y1="22" x2="0" y2="-22" stroke="${C.ochre}" stroke-width="2.5"/>
    <line x1="0" y1="22" x2="14" y2="-18" stroke="${C.ochre}" stroke-width="2.5"/>
    <circle cx="0" cy="22" r="4" fill="${C.redUi}"/>
  </g>`;
}

function panGrillIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-6" cy="10" rx="26" ry="12" fill="#5d4037" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="18" y1="10" x2="36" y2="2" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="-6" cy="8" rx="16" ry="7" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
    <path d="M -14 -8 Q -18 -16 -12 -22 M 0 -10 Q -4 -18 2 -24" fill="none" stroke="${C.redUi}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function soyBrushIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-10" cy="10" r="20" fill="#d99a4e" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="6" y="-26" width="12" height="22" rx="3" fill="${C.ochre}" stroke="#4a3529" stroke-width="3" transform="rotate(28 12 -15)"/>
    <rect x="0" y="-6" width="16" height="10" rx="2" fill="#5d3a1a" stroke="#4a3529" stroke-width="2.5" transform="rotate(28 8 -1)"/>
  </g>`;
}

function kawaraSenbeiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -30 8 Q 0 -18 30 8 L 24 22 Q 0 0 -24 22 Z" fill="#e6b06b" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -16 8 Q 0 -4 16 8" fill="none" stroke="${C.ochre}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

// ---------- 2. 導入（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    const kCard = back(clamp((t - 0.4) / 0.6));
    o += g(
      card(1180, 320, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの たべものことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'おせんべい（煎餅）', { size: 60, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「餅（もち）」って書くの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(senbeiIcon(0, 4, 1.12), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「せんべい」は もともと どんなお菓子？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '炒って焼いた平たいお餅', sub: 'こなを こねて こんがり！', icon: panGrillIcon(0, -48, 0.98) },
      { n: '2', title: 'せんべつに配るお菓子', sub: 'プレゼントの おかし？', icon: giftBagIcon(0, -48, 0.98) },
      { n: '3', title: 'せんすの形のお菓子', sub: 'おうぎ の かたち？', icon: sensuFanIcon(0, -48, 0.98) },
    ];
    choices.forEach((c, i) => {
      const cx = 420 + i * 540, cy = 475;
      const st = cue(i + 1) - 0.15;
      const k = back(clamp((t - st) / 0.48));
      if (k <= 0.01) return;
      const active = curLine() === i + 1;
      const body = card(480, 345, { fill: '#fff', stroke: active ? C.ochre : C.line, sw: active ? 7 : 3 }) +
        `<circle cx="-185" cy="-120" r="34" fill="${active ? C.ochre : C.accent}"/>` +
        text(-185, -118, c.n, { size: 38, w: 900, fill: '#fff' }) +
        c.icon +
        text(0, 62, c.title, { size: 26, w: 900, fill: C.ink }) +
        text(0, 118, c.sub, { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: cx, y: cy, s: k });
    });
    const tEnd = cueE(3), tWait = cue(4) - tEnd;
    if (t >= tEnd && t < cue(4) && tWait > 0.2) {
      const remain = clamp(1 - (t - tEnd) / 3.2);
      o += countdownBar(960, 720, 720, 26, remain, { color: C.ochre });
    }
    return o;
  }
});

// ---------- 4. 由来：「煎」＋「餅」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('昔の中国で「煎（炒る・焼く）」＋「餅（粉をこねた生地）」！', { fill: C.blueUi, size: 31, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('小麦粉を 薄くのばして焼く！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        panGrillIcon(0, -14, 1.38) +
        text(0, 92, '「煎」＝焼く、「餅」＝粉の生地！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ちゅうごく の うすい やきがし が ルーツ なんだよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('日本へ伝わって「煎餅」！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        senbeiIcon(0, -14, 1.38) +
        text(0, 92, 'のびるお餅じゃない理由がわかった！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'こな を こねて やいた もの を むかし「もち」と よんだんだ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 32 });
    return o;
  }
});

// ---------- 5. 深掘り：江戸時代の草加せんべい（rice） ----------
SCENES.push({
  id: 'rice',
  draw(t) {
    let o = paperBg();
    o += pop(badge('江戸時代に お米＋しょうゆの「草加せんべい」が大人気！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① お米をつぶして干して焼く', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        panGrillIcon(0, -14, 1.38) +
        text(0, 92, 'カリッと香ばしい お米のせんべい！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'えどじだい に 旅人 の おやつ として 大ヒット！', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② しょうゆを塗って完成！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        soyBrushIcon(0, -14, 1.38) +
        text(0, 92, '今のパリパリ おせんべいに変身！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'いい かおり の にほん なら では の おやつ に なったんだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 31 });
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, color: '#fff', size: 36, pad: 34 }), t, 0.2, 960, 162);

    const k1 = back(clamp((t - 0.5) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('甘い小麦粉系「瓦せんべい」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        kawaraSenbeiIcon(0, -16, 1.42) +
        text(0, 92, '昔ながらの 小麦粉ルーツも現役！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'あまい せんべい と しょっぱい せんべい、2つの ルーツ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('お米を大切にする昔の知恵', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        senbeiIcon(0, -16, 1.38) +
        text(0, 92, 'むだなく美味しく食べる工夫！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'おこめ を ほして ながもち させる すごい ちえ だよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 470, s: k2 });
    }
    return o;
  }
});

// ---------- 7. 正解とチャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    const t2 = cue(1) - 0.2;
    const o1 = clamp((t2 - t) / 0.45);
    if (o1 > 0.01) {
      let p1 = '';
      p1 += text(380, 215, 'せいかい！', { size: 54, w: 900, fill: C.redUi });
      p1 += g(
        card(1360, 185, { fill: '#fff', stroke: C.green, sw: 6 }) +
        `<circle cx="-565" cy="0" r="56" fill="${C.green}"/>` +
        text(-565, 4, '1', { size: 58, w: 900, fill: '#fff' }) +
        senbeiIcon(-425, 0, 0.85) +
        text(70, 4, '「いって やいた ひらたい おもち」でした！', { size: 34, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['煎(焼く)＋餅(粉生地)', C.accent],
        ['お米＋醤油で大変身', C.blueUi],
        ['甘い瓦せんべいも仲間', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おせんべいを たべたら、どんな おとが するか きいてみよう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          senbeiIcon(0, -56, 1.32) +
          text(0, 62, '① パリッ！ボリッ！いい音', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'かたい もの、うすい もの、おと を くらべて みよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          kawaraSenbeiIcon(0, -56, 1.32) +
          text(0, 62, '② お米と小麦粉を比べよう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'あじ も おと も ちがって たのしい おやつ タイム！', { size: 22, w: 700, fill: C.muted });
        p2 += g(c2, { x: 1340, y: 500, s: k2 });
      }
      p2 += kidShow('S', t, 145, 800, { s: 0.40, start: cue(1), bubble: false, pose: 'cheer' });
      p2 += kidShow('B', t, 1775, 805, { s: 0.42, start: cue(2), bubble: false, pose: 'wave' });
      o += `<g opacity="${o2}">${p2}</g>`;
    }
    return o;
  }
});

// ---------- 8. おわり（end） ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge(TOPIC, { fill: '#fffaf0', color: C.accent, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
