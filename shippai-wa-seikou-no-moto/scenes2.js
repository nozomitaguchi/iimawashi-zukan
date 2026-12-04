// ------------------------------------------------------------
// 失敗は成功のもと
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function blocksTumbleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-12" y="14" width="24" height="22" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <g transform="translate(8 -2) rotate(18)">
      <rect x="-20" y="-12" width="40" height="22" rx="4" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="4"/>
    </g>
    <g transform="translate(22 -24) rotate(36)">
      <rect x="-16" y="-10" width="32" height="18" rx="4" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    </g>
  </g>`;
}

function stableTowerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-36" y="16" width="72" height="20" rx="4" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <rect x="-26" y="-4" width="52" height="20" rx="4" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
    <rect x="-16" y="-24" width="32" height="20" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <polygon points="0,-46 5,-34 17,-34 7,-26 11,-16 0,-22 -11,-16 -7,-26 -17,-34 -5,-34" fill="${C.yellow}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function lightbulbIcon(x, y, s = 1, t = 0) {
  const glow = 0.7 + Math.sin(t * 4) * 0.25;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -46 V -36 M -32 -32 L -24 -24 M 32 -32 L 24 -24 M -40 -6 H -30 M 30 -6 H 40" stroke="${C.yellow}" stroke-width="5" stroke-linecap="round" opacity="${glow}"/>
    <path d="M -22 -10 C -22 -28 22 -28 22 -10 C 22 2 12 8 12 18 H -12 C -12 8 -22 2 -22 -10 Z" fill="#fff5b8" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="-11" y="18" width="22" height="14" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function whiteFlagIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-22" y1="-34" x2="-22" y2="36" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
    <path d="M -20 -30 Q 4 -36 28 -26 V 4 Q 4 -6 -20 0 Z" fill="#fff" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
  </g>`;
}

function stepUpIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -42 32 H -16 V 12 H 12 V -8 H 42 V 32 Z" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M -32 -2 Q -4 -30 28 -30" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <polygon points="36,-30 22,-38 22,-22" fill="${C.redUi}"/>
  </g>`;
}

function worldIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="34" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -22 -12 Q -4 -22 8 -6 Q 18 10 -2 24 Q -20 18 -22 -12 Z" fill="${C.accent}" opacity="0.8"/>
    <path d="M 14 -16 Q 28 -10 24 8 Q 14 4 14 -16 Z" fill="${C.accent}" opacity="0.8"/>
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
      g(badge('きょうの ことわざ', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '失敗は成功のもと', { size: 70, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして しっぱい すると いいことが あるの？', { size: 33, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(lightbulbIcon(0, 4, 1.05, t), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 220, 805, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 36 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「しっぱいは せいこうの もと」の いみは？', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'わざと たくさん 失敗', sub: 'どんどん ころぶ？', icon: blocksTumbleIcon(0, -50, 0.98) },
      { n: '2', title: 'すぐ あきらめる こと', sub: 'もう やめちゃう？', icon: whiteFlagIcon(0, -50, 0.98) },
      { n: '3', title: 'まちがいから まなんで 成功', sub: 'ヒント を みつけて つぎへ！', icon: stepUpIcon(0, -48, 0.98) },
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
        text(0, 62, c.title, { size: 29, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：失敗の気づきが成功のタネ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('しっぱい の「きづき」が、つぎの せいこう を つくる「もと」！', { fill: C.blueUi, size: 33, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('つみきが たおれた！（きづき）', { fill: C.redUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        blocksTumbleIcon(0, -14, 1.32) +
        text(0, 92, '「したが ほそかったんだな！」', { size: 31, w: 900, fill: C.ink }) +
        text(0, 140, 'しっぱい の なかに だいじな ヒント が かくれてる', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('げんいん を なおすと…大成功！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        stableTowerIcon(0, -10, 1.28) +
        text(0, 92, 'まえより ずっと たかく つめたよ！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 140, 'その きづき が せいこう の「たね」に なるんだね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 36 });
    return o;
  }
});

// ---------- 5. 少しずつ変えてレベルアップ（steps） ----------
SCENES.push({
  id: 'steps',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「つぎは こうしよう！」すこし 変えるだけで ぐんぐん 上達！', { fill: C.accent, size: 33, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① すこし やりかた を かえる', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        lightbulbIcon(0, -14, 1.28, t) +
        text(0, 92, 'おなじ まちがい を くりかえさない コツ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'ちいさな くふう を 1つ たして ためしてみよう', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② ころぶ たびに つよくなる！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        stepUpIcon(0, -14, 1.32) +
        text(0, 92, 'こころ も わざ も どんどん レベルアップ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'まちがえる ことは せいちょう の あかし だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 38 });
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
        g(badge('はつめいおう エジソン の めいげん！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        lightbulbIcon(0, -20, 1.28, t) +
        text(0, 92, '「うまくいかない 方法を みつけたんだ！」', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'なん千かい も ためして でんきゅう を 発明 したよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('せかいじゅう に おなじ ことわざ！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        worldIcon(0, -20, 1.28) +
        text(0, 92, '「しっぱいは せいこうの 母」なども！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'どこの 国 でも チャレンジ する 勇気 を 大切に するよ', { size: 22, w: 700, fill: C.muted });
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
        stepUpIcon(-425, 0, 0.85) +
        text(70, 4, '「まちがいから まなんで つぎ うまくいくこと」でした！', { size: 33, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['気づきが成功のタネ', C.accent],
        ['少しずつ工夫しよう', C.blueUi],
        ['エジソンも大挑戦', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'しっぱい したら「ヒント みつけた！」と いってみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          lightbulbIcon(0, -56, 1.24, t) +
          text(0, 62, '①「ヒント みつけた！」と言おう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'まほう の ひとこと で 気分 が 切りかわるよ！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          stableTowerIcon(0, -52, 1.22) +
          text(0, 62, '② わくわく で もう 1かい！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'くやしさ が チャレンジ の パワー に 変身！', { size: 23, w: 700, fill: C.muted });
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
