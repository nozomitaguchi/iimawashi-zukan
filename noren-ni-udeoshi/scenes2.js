// ------------------------------------------------------------
// のれんに腕押し
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function norenIcon(x, y, s = 1, label = '店') {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-46" y1="-34" x2="46" y2="-34" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
    <rect x="-38" y="-30" width="22" height="58" rx="4" fill="#325a7a" stroke="#1e2d3b" stroke-width="3.5"/>
    <rect x="-11" y="-30" width="22" height="58" rx="4" fill="#325a7a" stroke="#1e2d3b" stroke-width="3.5"/>
    <rect x="16" y="-30" width="22" height="58" rx="4" fill="#325a7a" stroke="#1e2d3b" stroke-width="3.5"/>
    <circle cx="0" cy="-2" r="9" fill="#fff" opacity="0.9"/>
    <text x="0" y="0" font-size="13" font-weight="900" fill="#325a7a" text-anchor="middle" dominant-baseline="middle">${label}</text>
  </g>`;
}

function norenPushIcon(x, y, s = 1, t = 0) {
  const sway = Math.sin(t * 3) * 6;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-10" y1="-36" x2="22" y2="-36" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
    <path d="M 0 -32 Q ${18 + sway} 0 ${26 + sway} 28 H 4 Q ${-2 + sway} 0 0 -32 Z" fill="#325a7a" stroke="#1e2d3b" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -44 0 H 4" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
    <polygon points="14,0 0,-10 0,10" fill="${C.redUi}"/>
  </g>`;
}

function powerArmIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -30 22 H 16 C 30 22 36 8 28 -4 C 22 -14 8 -14 2 -4 L -10 -22 C -20 -26 -30 -18 -26 -6 L -30 22 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M 10 -22 L 16 -34 M 24 -16 L 34 -24" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

function broomIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-18" y1="-36" x2="10" y2="8" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
    <polygon points="-2,4 24,0 34,34 -8,34" fill="${C.yellow}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="6" y1="16" x2="2" y2="34" stroke="#4a3529" stroke-width="3"/>
    <line x1="16" y1="14" x2="20" y2="34" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function catchBallIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-30" cy="4" r="16" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <circle cx="30" cy="4" r="16" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4"/>
    <path d="M -14 -12 Q 0 -28 14 -12" fill="none" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
    <polygon points="18,-8 8,-10 14,-20" fill="${C.accent}"/>
    <path d="M 14 20 Q 0 36 -14 20" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
    <polygon points="-18,16 -8,18 -14,28" fill="${C.blueUi}"/>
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
      text(-45, 14, 'のれんに腕押し', { size: 74, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして てごたえが ないのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(norenIcon(0, 4, 1.06, '店'), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 795, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 36 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「のれんに うでおし」は どんな ようす？', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'がんばっても てごたえなし', sub: 'ひらひら すかっ！', icon: norenPushIcon(0, -50, 0.96, t) },
      { n: '2', title: 'とても ちからが つよい', sub: 'ムキムキ の 力もち？', icon: powerArmIcon(0, -50, 0.96) },
      { n: '3', title: 'おみせの そうじを がんばる', sub: 'ぴかぴか に 掃く？', icon: broomIcon(0, -50, 0.98) },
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
        text(0, 62, c.title, { size: 28, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：のれんを押してもすかっ！（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ひらひらの「のれん」を つよく おしても、するっと ゆれるだけ！', { fill: C.blueUi, size: 33, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('うで で ぐいっと おすと…', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        norenPushIcon(0, -14, 1.32, t) +
        text(0, 92, 'おしかえして こないから すかっ！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'ちから を だした てごたえ が ぜんぜん ないよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('ことわざ の いみ', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('がんばっても 反応・手ごたえがない', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -22 }) +
        text(0, 88, 'はなしかけても けろっと される ようす！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 136, 'はりあい が ない とき に つかう ことば だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 38 });
    return o;
  }
});

// ---------- 5. 反応のキャッチボール（compare） ----------
SCENES.push({
  id: 'compare',
  draw(t) {
    let o = paperBg();
    o += pop(badge('はんのう が かえってくると、おしゃべり は もっと たのしい！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('はんのう が ないと…（すかっ）', { fill: C.redUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        norenPushIcon(0, -14, 1.30, t) +
        text(0, 92, 'ひょうしぬけ して さみしいね！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 140, 'いっしょうけんめい 話しても のれんに うでおし 状態', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('「うん！」「すごいね！」と かえすと', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        catchBallIcon(0, -14, 1.32) +
        text(0, 92, 'キャッチボール が どんどん つづく！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'おたがい に にこにこ うれしい きもち に なるよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 36 });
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
        g(badge('かんじ で「暖簾（のれん）」！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('暖（あたたかい）＋ 簾（すだれ）', { fill: C.ochre, color: '#fff', size: 30, pad: 24 }), { x: 0, y: -22 }) +
        text(0, 92, 'もとは ひよけ や かぜよけ だったよ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'おへや を あたたかく まもる まく だったんだね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('いまは おみせ の すてきな しるし！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        norenIcon(-115, -18, 1.15, 'ゆ') +
        norenIcon(115, -18, 1.15, '麺') +
        text(0, 92, 'せんとう や ラーメンやさん で だいかつやく！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'のれん が 出ていたら「えいぎょう中！」の サイン だよ', { size: 22, w: 700, fill: C.muted });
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
        norenPushIcon(-425, 0, 0.85, t) +
        text(70, 4, '「がんばっても てごたえが ない こと」でした！', { size: 38, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['ひらひら手ごたえゼロ', C.accent],
        ['反応を返すと楽しい', C.blueUi],
        ['漢字は「暖簾」', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おみせの のれんを みたら、もようを みてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          norenIcon(0, -56, 1.25, 'ゆ') +
          text(0, 62, '① マークや もじを みつけよう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'おみせ の なまえ や いろ が いろいろ あるよ！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          catchBallIcon(0, -56, 1.25) +
          text(0, 62, '② げんきな へんじ も しよう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, '「うん！」と かえすと おしゃべり が 弾むよ！', { size: 23, w: 700, fill: C.muted });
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
