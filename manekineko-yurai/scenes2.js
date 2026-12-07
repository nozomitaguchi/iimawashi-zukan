// ------------------------------------------------------------
// まねきねこ の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function leftCatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-14,-8 -10,-20 -3,-12" fill="#fff" stroke="#4a3529" stroke-width="2.6" stroke-linejoin="round"/>
    <polygon points="10,-8 6,-20 -1,-12" fill="#fff" stroke="#4a3529" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="-2" cy="-2" r="13" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <path d="M 10 2 L 18 -14" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
    <path d="M 10 2 L 18 -14" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
    <rect x="-11" y="9" width="18" height="5" rx="2" fill="${C.redUi}" stroke="#4a3529" stroke-width="2"/>
    <circle cx="-2" cy="14" r="3.5" fill="${C.gold}" stroke="#4a3529" stroke-width="1.8"/>
    <circle cx="-6" cy="-4" r="1.8" fill="#4a3529"/><circle cx="2" cy="-4" r="1.8" fill="#4a3529"/>
  </g>`;
}
function rightCatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-10,-8 -6,-20 1,-12" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="2.6" stroke-linejoin="round"/>
    <polygon points="14,-8 10,-20 3,-12" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="2" cy="-2" r="13" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -10 2 L -18 -14" stroke="${C.goldSoft}" stroke-width="7" stroke-linecap="round"/>
    <path d="M -10 2 L -18 -14" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
    <ellipse cx="14" cy="12" rx="6" ry="9" fill="${C.gold}" stroke="#4a3529" stroke-width="2.4"/>
    <circle cx="-2" cy="-4" r="1.8" fill="#4a3529"/><circle cx="6" cy="-4" r="1.8" fill="#4a3529"/>
  </g>`;
}
function colorCatsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-14" cy="4" r="9" fill="#fff" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="0" cy="-4" r="10" fill="${C.ink}" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="14" cy="4" r="9" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}
function templeCatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 0 Q 0 -22 22 0 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <rect x="-15" y="0" width="30" height="18" fill="#fff" stroke="#4a3529" stroke-width="2.8"/>
    <circle cx="0" cy="10" r="6" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="2"/>
  </g>`;
}
function fishIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-2" cy="0" rx="16" ry="10" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.8"/>
    <polygon points="12,0 22,-8 22,8" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="-10" cy="-2" r="2" fill="#fff"/>
  </g>`;
}
function sunFaceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="13" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <path d="M 0 -21 L 0 -16 M 0 16 L 0 21 M -21 0 L -16 0 M 16 0 L 21 0" stroke="${C.redUi}" stroke-width="3" stroke-linecap="round"/>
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
      g(badge('きょうの ことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'まねきねこ の ひみつ', { size: 56, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, '右手と左手でよぶものがちがうってホント？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(leftCatIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1720, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：ひだりての まねきねこは なにを よぶ？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'たくさんのお客さま', sub: 'ひと を まねく ひだりて！', icon: leftCatIcon(0, -48, 0.98) },
      { n: '2', title: '大きなおさかな', sub: 'おいしそう な さかな？', icon: fishIcon(0, -48, 0.98) },
      { n: '3', title: 'ぽかぽかのおひさま', sub: 'あたたかい たいよう？', icon: sunFaceIcon(0, -48, 0.98) }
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
        text(0, 62, c.title, { size: 25, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来・しくみ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('右手はお金・左手はお客さまを招く縁起物！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('左手をあげた招き猫！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        leftCatIcon(0, -14, 1.48) +
        text(0, 92, 'お客さまや人とのご縁を招く！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'おみせ の いりぐち で「いらっしゃい！」と よんでくれるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('右手をあげた招き猫！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        rightCatIcon(0, -14, 1.48) +
        text(0, 92, 'お金や幸せ（金運）を招く！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'こばん を もった まねきねこ も よく みかけるよね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（colors） ----------
SCENES.push({
  id: 'colors',
  draw(t) {
    let o = paperBg();
    o += pop(badge('猫のしぐさと色のひみつもチェック！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 顔を洗うしぐさがヒント！', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        leftCatIcon(0, -14, 1.48) +
        text(0, 92, '前足をあげるポーズがそっくり', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ねこ が て で かお を ちょいちょい する すがた から！', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 色にもいろいろな願いが！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        colorCatsIcon(0, -14, 1.48) +
        text(0, 92, '白＝福・黒＝魔よけ・金＝金運', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ねがい に あわせて いろとりどり の まねきねこ が あるんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('K', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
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
        g(badge('お寺の伝説など諸説あるよ！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        templeCatIcon(0, -16, 1.48) +
        text(0, 92, '雷から殿様を助けたお話も有名', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'とうきょう の ごうとくじ など えどじだい から の おはなし', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('世界で人気「ラッキーキャット」', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        rightCatIcon(0, -16, 1.48) +
        text(0, 92, '海外のお店にも飾られる！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'にほん の かわいい えんぎもの が せかい で あいされているよ', { size: 19, w: 700, fill: C.muted });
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
        leftCatIcon(-425, 0, 0.88) +
        text(70, 4, '「たくさんのお客さま」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['左手＝お客さまを招く', C.accent],
        ['右手＝お金を招く', C.blueUi],
        ['江戸からの縁起物', C.ochre]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'まちで まねきねこを みかけたら、ての むきを チェック してみよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          leftCatIcon(0, -56, 1.32) +
          text(0, 62, '① 右手か左手か見てみよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'どっち の て を あげて いる か おみせ で みつけよう！', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          colorCatsIcon(0, -56, 1.32) +
          text(0, 62, '② 色や持ち物も観察しよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'こばん や すず など かわいい ポイント を はっけん！', { size: 20, w: 700, fill: C.muted });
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
