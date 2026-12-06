// ------------------------------------------------------------
// 鼻が高い
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function proudMedalIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-12,8 -2,26 -18,22" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.5" stroke-linejoin="round"/>
    <polygon points="12,8 2,26 18,22" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="0" cy="-2" r="19" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 0 -12 L 3 -4 L 11 -3 L 5 2 L 7 10 L 0 6 L -7 10 L -5 2 L -11 -3 L -3 -4 Z" fill="#fffaf0"/>
  </g>`;
}

function sniffFlowerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-10" cy="-8" r="8" fill="#f5a7b8" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="10" cy="-8" r="8" fill="#f5a7b8" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="-10" cy="8" r="8" fill="#f5a7b8" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="10" cy="8" r="8" fill="#f5a7b8" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="0" cy="0" r="8" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function sneezeWindIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -24 -8 Q -4 -14 14 -6 Q 22 -2 18 4" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M -24 6 Q -2 4 20 12" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="24" cy="-12" r="4" fill="${C.gold}"/>
  </g>`;
}

function tenguMaskIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-6" cy="2" r="19" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-12" cy="-3" r="3" fill="#fffaf0"/>
    <circle cx="-1" cy="-3" r="3" fill="#fffaf0"/>
    <rect x="-4" y="0" width="32" height="9" rx="4.5" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-14" y="-22" width="16" height="8" rx="2" fill="#4a3529"/>
  </g>`;
}

function humbleSmileIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="23" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4"/>
    <path d="M -11 -4 Q -7 -10 -3 -4 M 3 -4 Q 7 -10 11 -4" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <path d="M -9 7 Q 0 15 9 7" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function scaleBalanceNoseIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="-20" x2="0" y2="20" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <line x1="-24" y1="-8" x2="24" y2="-8" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-22" cy="8" r="10" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="22" cy="8" r="10" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3"/>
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
      g(badge('きょうの からだことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '鼻が高い', { size: 66, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, 'ほめられると本当に鼻がのびるの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(tenguMaskIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 32 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「はなが たかい」は どんな きもち？', { fill: C.accent, size: 33, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '誇らしくてうれしい気持ち', sub: 'むねを はって ニコッ！', icon: proudMedalIcon(0, -48, 0.98) },
      { n: '2', title: 'いいにおいをかぎわける名人', sub: 'くんくん はな めいじん？', icon: sniffFlowerIcon(0, -48, 0.98) },
      { n: '3', title: 'くしゃみが出そうなとき', sub: 'はっくしょん！？', icon: sneezeWindIcon(0, -48, 0.98) },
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
        text(0, 62, c.title, { size: 24, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：胸を張って誇らしい姿（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('うれしいと自然に胸を張る！その誇らしい姿が由来だよ', { fill: C.blueUi, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('胸を張ってあごが上がる！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        proudMedalIcon(0, -14, 1.42) +
        text(0, 92, '鼻が高くそびえて見える姿！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'りっぱな こと を すると しぜん に むね を はるよね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('自分や家族の活躍を喜ぶ言葉！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        humbleSmileIcon(0, -14, 1.42) +
        text(0, 92, '誇らしくてうれしい気持ちだよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'じまん に おもって うれしい とき に つかうんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 30 });
    return o;
  }
});

// ---------- 5. 深掘り：天狗にならずやさしさも大切に（tengu） ----------
SCENES.push({
  id: 'tengu',
  draw(t) {
    let o = paperBg();
    o += pop(badge('誇らしい気持ちと「やさしさ」、どっちも大切だよ！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① いばりすぎると「天狗になる」', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -136 }) +
        tenguMaskIcon(0, -14, 1.42) +
        text(0, 92, '自慢しすぎには気をつけよう！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'いばっちゃう と ながい はな の テング に たとえられるよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 「ありがとう！」とやさしく！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        humbleSmileIcon(0, -14, 1.42) +
        text(0, 92, '謙虚な笑顔が本当にかっこいい！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'ほこらしい きもち と やさしさ、りょうほう だいじ だね', { size: 21, w: 700, fill: C.muted });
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
        g(badge('「鼻にかける」＝自慢ばかり！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        tenguMaskIcon(0, -16, 1.42) +
        text(0, 92, '自信をなくすと「鼻を折られる」！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'じしん の たかさ を はな の かたち で あらわすんだよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('鼻の言葉はいろんな表情！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        scaleBalanceNoseIcon(0, -16, 1.42) +
        text(0, 92, 'イメージしやすくて面白いね！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'からだ の ことば は イメージ が ぱっと うかんで たのしいよ', { size: 20, w: 700, fill: C.muted });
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
        proudMedalIcon(-425, 0, 0.88) +
        text(70, 4, '「ほこらしくて うれしい きもち」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['胸を張って誇らしい', C.accent],
        ['天狗にならず優しく', C.blueUi],
        ['鼻を折られるも仲間', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'がんばって うれしかった ことを 1つ ほめて あげよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          proudMedalIcon(0, -56, 1.32) +
          text(0, 62, '① 自分の頑張りをほめよう！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'きょう できた こと を 1つ みつけて ほめて あげよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          humbleSmileIcon(0, -56, 1.32) +
          text(0, 62, '② ニコッと胸を張ってね！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'がんばった じぶん に えがお で はくしゅ だよ！', { size: 22, w: 700, fill: C.muted });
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
