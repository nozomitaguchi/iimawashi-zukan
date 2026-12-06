// ------------------------------------------------------------
// 十人十色（じゅうにんといろ）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function paletteIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 2 C -22 -14 2 -22 16 -12 C 26 -4 20 8 10 8 C 4 8 6 16 -2 18 C -14 20 -22 12 -22 2 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="3.2"/>
    <circle cx="-11" cy="-3" r="4.2" fill="${C.redUi}"/>
    <circle cx="-1" cy="-9" r="4.2" fill="${C.gold}"/>
    <circle cx="10" cy="-5" r="4.2" fill="${C.blueUi}"/>
    <circle cx="-8" cy="8" r="4.2" fill="${C.accent}"/>
  </g>`;
}

function sameShirtIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 -12 L -8 -16 H 8 L 18 -12 L 14 -2 L 10 -4 V 16 H -10 V -4 L -14 -2 Z" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}

function crayonBoxIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-14" width="8" height="28" rx="2" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.5"/>
    <rect x="-8" y="-18" width="8" height="32" rx="2" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
    <rect x="2" y="-16" width="8" height="30" rx="2" fill="${C.accent}" stroke="#4a3529" stroke-width="2.5"/>
    <rect x="12" y="-14" width="8" height="28" rx="2" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function rainbowArcIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 12 A 22 22 0 0 1 22 12" fill="none" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M -16 12 A 16 16 0 0 1 16 12" fill="none" stroke="${C.gold}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M -10 12 A 10 10 0 0 1 10 12" fill="none" stroke="${C.accent}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M -4 12 A 4 4 0 0 1 4 12" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

function smileGroupIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-14" cy="2" r="9" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="0" cy="-4" r="10" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="14" cy="2" r="9" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.5"/>
    <path d="M -4 -2 Q 0 2 4 -2" fill="none" stroke="#4a3529" stroke-width="2.2" stroke-linecap="round"/>
  </g>`;
}

function chatHeartIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="-16" width="44" height="28" rx="12" fill="#fffaf0" stroke="${C.accent}" stroke-width="3.2"/>
    <polygon points="-8,12 -14,20 -1,12" fill="#fffaf0" stroke="${C.accent}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="-8" cy="-2" r="3.5" fill="${C.redUi}"/>
    <circle cx="0" cy="-2" r="3.5" fill="${C.gold}"/>
    <circle cx="8" cy="-2" r="3.5" fill="${C.blueUi}"/>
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
      g(badge('きょうの よじじゅくご', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '十人十色（じゅうにんといろ）', { size: 50, w: 900, fill: C.accent, ls: 0.03 }) +
      text(0, 108, '10人いれば10の好きな色があるってこと？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(paletteIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「じゅうにん といろ」は どんな いみ？', { fill: C.accent, size: 32, pad: 32 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '10人みんな同じ服を着る', sub: 'おそろい の ふく？', icon: sameShirtIcon(0, -48, 0.98) },
      { n: '2', title: '10人いれば10通りちがう', sub: 'みんな すてきな こせい！', icon: paletteIcon(0, -48, 0.98) },
      { n: '3', title: '10本のクレヨンを使う', sub: 'おえかき の ルール？', icon: crayonBoxIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：10人いれば10通りの好きな色・考え（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('10人の人がいれば、考えや好みも10通りちがうよ！', { fill: C.blueUi, size: 31, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('赤が好き・青が好き・みんな違う！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        smileGroupIcon(0, -14, 1.45) +
        text(0, 92, '好きなものも遊び方もいろいろ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ひとり ひとり の こころ や かんがえかた が ちがうんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('10人×10の色 →「十人十色」！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        paletteIcon(0, -14, 1.45) +
        text(0, 92, 'みんな違うからそれぞれが特別！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, '10 の いろ に たとえた すてき な よじじゅくご だよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 29 });
    return o;
  }
});

// ---------- 5. 深掘り：いろんな色が集まるからきれい（palette） ----------
SCENES.push({
  id: 'palette',
  draw(t) {
    let o = paperBg();
    o += pop(badge('いろんな色が集まると、もっと素敵な絵になるよ！', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 1色よりカラフルな虹がきれい！', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -136 }) +
        rainbowArcIcon(0, -14, 1.48) +
        text(0, 92, 'いろんな色がそろうから楽しい！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'おえかき も いろんな いろ が ある と ワクワク するよね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② クラスや家族も違う得意が集結！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        crayonBoxIcon(0, -14, 1.45) +
        text(0, 92, '違いを認め合うと世界が広がる！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'ちがう とくい が あつまって みんなで たすけあえるんだね', { size: 19, w: 700, fill: C.muted });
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
        g(badge('「色」＝様子や性格のこと！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        paletteIcon(0, -16, 1.48) +
        text(0, 92, '「顔色」みたいにその人らしさ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'みため の いろ だけ じゃなく、せいかく や ようす も あらわすよ', { size: 18, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('江戸時代から続くやさしい言葉！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        rainbowArcIcon(0, -16, 1.48) +
        text(0, 92, 'みんなの個性を大切にする知恵！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'むかし から ちがい を たのしむ こころ が たいせつ に されたよ', { size: 18, w: 700, fill: C.muted });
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
        text(-565, 4, '2', { size: 58, w: 900, fill: '#fff' }) +
        paletteIcon(-425, 0, 0.88) +
        text(70, 4, '「10人いれば10通りちがうこと」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['みんな違うのが当たり前', C.accent],
        ['色がそろうと虹になる', C.blueUi],
        ['違いを認め合う心', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'かぞくや おともだちに、すきな いろを きいてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          chatHeartIcon(0, -56, 1.32) +
          text(0, 62, '① 好きな色や遊びを聞いてみよう！', { size: 27, w: 900, fill: C.ink }) +
          text(0, 118, 'じぶん と おなじ かな？ ちがう いろ かな？', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          rainbowArcIcon(0, -56, 1.32) +
          text(0, 62, '② 「違っていいね！」と笑い合おう！', { size: 27, w: 900, fill: C.ink }) +
          text(0, 118, 'カラフル な じゅうにん といろ を たのしもう ね！', { size: 20, w: 700, fill: C.muted });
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
