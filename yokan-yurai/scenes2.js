// ------------------------------------------------------------
// 羊羹（ようかん）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function yokanSliceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="22" rx="36" ry="10" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3"/>
    <polygon points="-24,14 -24,-10 10,-22 24,-14 24,10 -10,22" fill="#5b2c2c" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="-24,-10 10,-22 24,-14 -10,-2" fill="#7a3e3e" stroke="#4a3529" stroke-width="2.5" stroke-linejoin="round"/>
    <line x1="-14" y1="-6" x2="6" y2="-13" stroke="#fffaf0" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
  </g>`;
}

function puddingIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-16,-16 16,-16 24,20 -24,20" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -16,-16 H 16 L 19,-4 Q 0,4 -19,-4 Z" fill="#8d4b24" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <line x1="-28" y1="22" x2="28" y2="22" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function sheepIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-12" cy="0" r="14" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <circle cx="8" cy="-4" r="15" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="10" r="14" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-20" cy="4" r="10" fill="#f6d2b8" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-23" cy="2" r="2.2" fill="#4a3529"/>
    <line x1="-10" y1="22" x2="-10" y2="30" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <line x1="10" y1="22" x2="10" y2="30" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function soupPotIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -26 -2 H 26 V 16 A 14 14 0 0 1 12 28 H -12 A 14 14 0 0 1 -26 16 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="0" cy="-2" rx="26" ry="7" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -10 -14 Q -14 -22 -8 -28 M 6 -14 Q 2 -22 8 -28" fill="none" stroke="${C.blueUi}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function azukiBeanIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-14" cy="4" rx="12" ry="9" fill="#7a3030" stroke="#4a3529" stroke-width="3" transform="rotate(-20 -14 4)"/>
    <ellipse cx="14" cy="-6" rx="12" ry="9" fill="#7a3030" stroke="#4a3529" stroke-width="3" transform="rotate(15 14 -6)"/>
    <ellipse cx="4" cy="14" rx="12" ry="9" fill="#8f3a3a" stroke="#4a3529" stroke-width="3" transform="rotate(-8 4 14)"/>
    <line x1="-17" y1="4" x2="-11" y2="4" stroke="#fffaf0" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="11" y1="-6" x2="17" y2="-6" stroke="#fffaf0" stroke-width="2.5" stroke-linecap="round"/>
  </g>`;
}

function greenTeaCupIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -20 -12 H 20 L 16 20 A 10 10 0 0 1 6 26 H -6 A 10 10 0 0 1 -16 20 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="0" cy="-10" rx="17" ry="5" fill="${C.accent}"/>
    <path d="M -6 -20 Q -10 -26 -4 -30 M 6 -20 Q 2 -26 8 -30" fill="none" stroke="${C.accent}" stroke-width="3" stroke-linecap="round"/>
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
      text(-45, 14, '羊羹（ようかん）', { size: 62, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「羊（ヒツジ）」の字がつくの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(yokanSliceIcon(0, 4, 1.12), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「ようかん」は もともと どんな料理？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'ヒツジのミルクのプリン', sub: 'あまい ミルク プリン？', icon: puddingIcon(0, -48, 0.98) },
      { n: '2', title: 'ヒツジの形に切ったケーキ', sub: 'ふわふわ ヒツジ ケーキ？', icon: sheepIcon(0, -48, 0.98) },
      { n: '3', title: 'ヒツジのお肉のスープ', sub: 'あつあつ おなべの 料理！', icon: soupPotIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：中国の羊スープ「羊羹」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('昔の中国で「羊（ヒツジ）」＋「羹（あたたかいスープ）」！', { fill: C.blueUi, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('ヒツジのお肉を煮込んだスープ', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        soupPotIcon(0, -14, 1.38) +
        text(0, 92, 'もとは 甘いお菓子じゃなかった！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'あたたかい おにく の スープ りょうり だったんだよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('日本へ伝わって 大変身！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        yokanSliceIcon(0, -14, 1.38) +
        text(0, 92, 'スープが 甘い和菓子に進化！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'にほん に つたわった とき すごい アイデア が うまれたよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 33 });
    return o;
  }
});

// ---------- 5. 深掘り：お坊さんの小豆＋寒天の工夫（monk） ----------
SCENES.push({
  id: 'monk',
  draw(t) {
    let o = paperBg();
    o += pop(badge('お肉を食べないお坊さんが 小豆で作った大発明！', { fill: C.accent, size: 33, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① お肉のかわりに 小豆＋小麦粉', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -136 }) +
        azukiBeanIcon(0, -14, 1.42) +
        text(0, 92, '精進料理の知恵で 見立てたよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'あずき や こむぎこ で にた もの を つくったんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 砂糖＋寒天で ぷるんと完成！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        yokanSliceIcon(0, -14, 1.38) +
        text(0, 92, 'つやつや甘い 今の羊羹に！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'おちゃ に ぴったり な すてきな わがし に なったよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 32 });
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
        g(badge('江戸時代に生まれた「練り羊羹」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        yokanSliceIcon(0, -16, 1.38) +
        text(0, 92, '昔は蒸して作る「蒸し羊羹」！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'かんてん を つかう よう に なって つやつや に しんか したよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('非常食にも大活躍！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        azukiBeanIcon(0, -16, 1.38) +
        text(0, 92, '長く保存できて 災害の備えに！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'すぐ に エネルギー が とれる たのもしい わがし なんだね', { size: 20, w: 700, fill: C.muted });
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
        text(-565, 4, '3', { size: 58, w: 900, fill: '#fff' }) +
        soupPotIcon(-425, 0, 0.85) +
        text(70, 4, '「ヒツジの おにくを つかった スープ」でした！', { size: 33, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['もとは中国の羊スープ', C.accent],
        ['お坊さんが小豆で変身', C.blueUi],
        ['日持ちして非常食にも', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ようかんを みたら、ヒツジからの へんしんを おもいだそう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          yokanSliceIcon(0, -56, 1.32) +
          text(0, 62, '① 羊スープからの大変身！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'おうち の ひと にも クイズ を だして みよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          greenTeaCupIcon(0, -56, 1.32) +
          text(0, 62, '② お茶と一緒に味わおう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'あまい ようかん が もっと おいしく かんじるよ！', { size: 22, w: 700, fill: C.muted });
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
