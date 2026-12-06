// ------------------------------------------------------------
// 鬼に金棒
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function oniKanabouIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-10" cy="4" r="18" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <polygon points="-20,-10 -14,-24 -8,-12" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5" stroke-linejoin="round"/>
    <polygon points="-2,-12 4,-24 8,-10" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="-15" cy="3" r="2.5" fill="#4a3529"/>
    <circle cx="-5" cy="3" r="2.5" fill="#4a3529"/>
    <path d="M -16 11 Q -10 15 -4 11" fill="none" stroke="#fffaf0" stroke-width="2.5" stroke-linecap="round"/>
    <g transform="translate(18 0) rotate(22)">
      <rect x="-5" y="-22" width="10" height="42" rx="5" fill="#6e7680" stroke="#4a3529" stroke-width="3"/>
      <circle cx="-4" cy="-12" r="2.2" fill="${C.gold}"/>
      <circle cx="4" cy="-4" r="2.2" fill="${C.gold}"/>
      <circle cx="-4" cy="4" r="2.2" fill="${C.gold}"/>
    </g>
  </g>`;
}

function dropClubIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="rotate(65)">
      <rect x="-6" y="-24" width="12" height="46" rx="6" fill="#7c848e" stroke="#4a3529" stroke-width="3.5"/>
      <circle cx="0" cy="-10" r="2.5" fill="${C.gold}"/>
      <circle cx="0" cy="4" r="2.5" fill="${C.gold}"/>
    </g>
    <path d="M -22 18 H 22" stroke="${C.ochre}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function runAwayIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -24 -6 H 8 M -28 6 H 2 M -20 18 H 12" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="16" cy="-6" r="10" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
    <path d="M 10 8 L 22 18" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function powerUpIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="26" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="4"/>
    <path d="M 0 14 V -14 M -11 -3 L 0 -15 L 11 -3" fill="none" stroke="${C.redUi}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function sneakerShoeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -26 10 L -18 -10 L -4 -6 L 6 -12 L 26 4 C 30 8 28 16 20 16 H -24 C -28 16 -28 12 -26 10 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="-24" y1="16" x2="24" y2="16" stroke="#fffaf0" stroke-width="4" stroke-linecap="round"/>
    <path d="M -32 -4 H -22 M -34 4 H -24" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function tigerWingIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 -2 C -26 -22 -6 -22 -2 -6 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 28 -2 C 26 -22 6 -22 2 -6 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="0" cy="4" r="16" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -6 -8 L -4 -2 M 0 -10 V -3 M 6 -8 L 4 -2" stroke="#4a3529" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="-5" cy="4" r="2.2" fill="#4a3529"/>
    <circle cx="5" cy="4" r="2.2" fill="#4a3529"/>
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
      text(-45, 14, '鬼に金棒', { size: 66, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 108, '強い鬼が もっと強くなっちゃうの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(oniKanabouIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1710, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「おにに かなぼう」は どんな たとえ？', { fill: C.accent, size: 33, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '鬼が金棒を落とすこと', sub: 'うっかり ポトン？', icon: dropClubIcon(0, -48, 0.98) },
      { n: '2', title: 'こわくて逃げ出すこと', sub: 'あわてて ビューン？', icon: runAwayIcon(0, -48, 0.98) },
      { n: '3', title: '強い上にさらにパワーアップ', sub: 'さいきょう コンビ！', icon: powerUpIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：力持ちの鬼＋鉄の金棒（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('もともと強い鬼に、頑丈な「金棒」が加われば無敵！', { fill: C.blueUi, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('強い鬼＋鉄の金棒！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        oniKanabouIcon(0, -14, 1.42) +
        text(0, 92, 'もともと強い上に 無敵の武器！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'ちからもち の おに が かなぼう を もつと さいきょう だね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('強い＋強い＝最強コンビ！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        powerUpIcon(0, -14, 1.42) +
        text(0, 92, '上手な人に良い道具や味方！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'さらに パワーアップ する たとえ として つかうんだよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 995, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 32 });
    return o;
  }
});

// ---------- 5. 深掘り：得意＋工夫の最強コンビ（combo） ----------
SCENES.push({
  id: 'combo',
  draw(t) {
    let o = paperBg();
    o += pop(badge('得意なことに「工夫」を足すと、もっとすごい力が出る！', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 足が速い子＋走りやすい靴！', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -136 }) +
        sneakerShoeIcon(0, -14, 1.42) +
        text(0, 92, 'ぴったり道具で ぐーんと速く！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'はしる の が はやい こ に はきやすい くつ は さいきょう だね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 得意＋自分の工夫＝無敵！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        powerUpIcon(0, -14, 1.42) +
        text(0, 92, '自分だけのパワーアップを見つけよう', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'すき な こと に よい くふう を たして みようね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1740, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 30 });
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
        g(badge('「虎に翼（とらにつばさ）」も仲間！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -145 }) +
        tigerWingIcon(0, -16, 1.42) +
        text(0, 92, '強い虎に翼が生えたら無敵！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'おなじ いみ の かっこいい ことば が ほか にも あるよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('昔からみんなパワーアップが好き！', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -145 }) +
        oniKanabouIcon(0, -16, 1.42) +
        text(0, 92, 'ワクワクするたとえがいっぱい！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'つよい うえ に パワーアップ の イメージ は だいすき だね', { size: 20, w: 700, fill: C.muted });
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
        powerUpIcon(-425, 0, 0.88) +
        text(70, 4, '「つよい うえに さらに パワーアップ する こと」でした！', { size: 29, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['鬼＋鉄の金棒', C.accent],
        ['得意＋工夫で最強', C.blueUi],
        ['虎に翼も仲間', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'とくいな ことを のばす くふうを かんがえよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          sneakerShoeIcon(0, -56, 1.32) +
          text(0, 62, '① 得意なことに工夫をプラス！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'もっと たのしく なる どうぐ や やりかた を さがそう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          powerUpIcon(0, -56, 1.32) +
          text(0, 62, '② きみだけの最強コンビ発見！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'きみ だけ の「おに に かなぼう」が みつかるよ！', { size: 22, w: 700, fill: C.muted });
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
