// ------------------------------------------------------------
// 出る杭は打たれる
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function tallStakeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-34" y1="22" x2="34" y2="22" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
    <rect x="-26" y="0" width="12" height="22" rx="2" fill="#c99558" stroke="#4a3529" stroke-width="3"/>
    <rect x="14" y="0" width="12" height="22" rx="2" fill="#c99558" stroke="#4a3529" stroke-width="3"/>
    <rect x="-7" y="-22" width="14" height="44" rx="3" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 16 -24 L 26 -24 L 26 -14 L 16 -14 Z" fill="#777" stroke="#4a3529" stroke-width="2.5"/>
    <line x1="21" y1="-14" x2="30" y2="-4" stroke="${C.ochre}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function growTallIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="22" x2="0" y2="-18" stroke="${C.accent}" stroke-width="6" stroke-linecap="round"/>
    <path d="M -12 -6 L 0 -22 L 12 -6" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="-18" cy="6" r="5" fill="${C.gold}"/>
    <circle cx="18" cy="2" r="6" fill="${C.redUi}"/>
  </g>`;
}

function taikoDrumIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="4" r="22" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="0" cy="4" r="15" fill="#fffaf0" stroke="#4a3529" stroke-width="2.5"/>
    <line x1="-22" y1="-18" x2="-4" y2="-2" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="22" y1="-18" x2="4" y2="-2" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

function starCheerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -26 L 7 -9 L 26 -7 L 12 6 L 16 24 L 0 15 L -16 24 L -12 6 L -26 -7 L -7 -9 Z" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="-5" cy="-2" r="2.5" fill="#4a3529"/>
    <circle cx="5" cy="-2" r="2.5" fill="#4a3529"/>
    <path d="M -5 5 Q 0 10 5 5" fill="none" stroke="#4a3529" stroke-width="2.5" stroke-linecap="round"/>
  </g>`;
}

function superTowerStakeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-32" y1="24" x2="32" y2="24" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
    <rect x="-24" y="10" width="10" height="14" rx="2" fill="#c99558" stroke="#4a3529" stroke-width="2.5"/>
    <rect x="14" y="10" width="10" height="14" rx="2" fill="#c99558" stroke="#4a3529" stroke-width="2.5"/>
    <rect x="-7" y="-26" width="14" height="50" rx="3" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -18 -20 L -12 -14 M 18 -20 L 12 -14 M 0 -34 V -28" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function heartTeamIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 22 C -26 6 -28 -16 -12 -20 C -4 -22 0 -14 0 -10 C 0 -14 4 -22 12 -20 C 28 -16 26 6 0 22 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -10 -4 Q -6 -10 -2 -6" fill="none" stroke="#fffaf0" stroke-width="3" stroke-linecap="round"/>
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
      text(-45, 14, '出る杭は打たれる', { size: 62, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして飛び出していると叩かれるの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(tallStakeIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 30 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「でる くいは うたれる」は どんな たとえ？', { fill: C.accent, size: 32, pad: 32 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '目立ちすぎると注意されやすい', sub: '1ぽんだけ ぴょこん！', icon: tallStakeIcon(0, -48, 0.98) },
      { n: '2', title: '背がのびるとうれしい', sub: 'ぐんぐん せいちょう？', icon: growTallIcon(0, -48, 0.98) },
      { n: '3', title: 'たいこをたたくのが上手', sub: 'ドンドン りずむ？', icon: taikoDrumIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：飛び出た杭をトントンそろえる（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('1本だけ高く飛び出た杭は、トントン叩いて高さをそろえる！', { fill: C.blueUi, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('1本だけ飛び出ていると危ない！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        tallStakeIcon(0, -14, 1.42) +
        text(0, 92, 'トンカチで高さをそろえるよ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'つまずかない ように まわり の たかさ に あわせるんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('人とのちがいで目立ちやすい', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        growTallIcon(0, -14, 1.42) +
        text(0, 92, '目立つと周りから言われやすい！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'めだつ ひと が いろいろ いわれやすい ようす の たとえ だよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 5. 深掘り：個性と思いやりで輝く（shine） ----------
SCENES.push({
  id: 'shine',
  draw(t) {
    let o = paperBg();
    o += pop(badge('自分のいいところは隠さないで！やさしさと一緒に伸ばそう', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 得意なことを大切にしよう！', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -136 }) +
        starCheerIcon(0, -14, 1.42) +
        text(0, 92, 'じぶんの良さは 隠さなくてOK！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'みんな それぞれ すてきな こせい を もって いるんだよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② やさしく認め合えば応援の輪！', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -136 }) +
        heartTeamIcon(0, -14, 1.42) +
        text(0, 92, '「すごいね！」と応援し合おう！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'やさしさ を わすれずに のびれば みんな が みかた だね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 32 });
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
        g(badge('「出すぎた杭は打たれない」！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        superTowerStakeIcon(0, -16, 1.42) +
        text(0, 92, 'うんと高く伸びれば立派な存在！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'だれも うてない くらい りっぱ に のびる ことば も あるよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('応援する気持ちも大切に！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        heartTeamIcon(0, -16, 1.42) +
        text(0, 92, 'がんばる人をたたえ合おう！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'ひと を おうえん する きもち が みんな を つよく するよ', { size: 20, w: 700, fill: C.muted });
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
        tallStakeIcon(-425, 0, 0.88) +
        text(70, 4, '「めだちすぎると ちゅうい されやすい たとえ」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['飛び出た杭が由来', C.accent],
        ['個性と優しさで伸びる', C.blueUi],
        ['出すぎた杭は打たれない', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ともだちの いい ところを「すごいね！」と つたえよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          starCheerIcon(0, -56, 1.32) +
          text(0, 62, '① 「すごいね！」と伝えよう！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'ともだち の いい ところ を みつけて ほめて みよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          heartTeamIcon(0, -56, 1.32) +
          text(0, 62, '② みんなでぐんぐん伸びよう！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'ほめあう チーム は みんなの ちから が のびるよ！', { size: 22, w: 700, fill: C.muted });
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
