// ------------------------------------------------------------
// 良薬は口に苦し
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function herbCupIcon(x, y, s = 1, t = 0) {
  const st = Math.sin(t * 2.5) * 3;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -14 -44 Q -18 -56 -10 -66 M 14 -44 Q 18 -56 10 -66" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linecap="round" opacity="0.7" transform="translate(0 ${st})"/>
    <ellipse cx="0" cy="-10" rx="36" ry="12" fill="#4f7a44" stroke="#4a3529" stroke-width="4"/>
    <path d="M -36 -10 H 36 C 34 24 20 38 0 38 C -20 38 -34 24 -36 -10 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M 14 -24 C 24 -36 40 -34 38 -18 C 28 -14 18 -16 14 -24 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function pepperIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 -12 C -26 -24 -10 -28 0 -22 C 10 -28 26 -24 22 -12 C 26 16 18 32 0 32 C -18 32 -26 16 -22 -12 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M 0 -22 Q 4 -36 14 -36" fill="none" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function sproutGrowIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="34" x2="0" y2="-10" stroke="${C.accent}" stroke-width="6" stroke-linecap="round"/>
    <path d="M 0 6 C -26 4 -34 -16 -14 -24 C 0 -20 0 -4 0 6 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <path d="M 0 -4 C 26 -6 34 -26 14 -34 C 0 -30 0 -14 0 -4 Z" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4"/>
    <ellipse cx="0" cy="34" rx="28" ry="8" fill="${C.ochre}"/>
  </g>`;
}

function candyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-44,-14 -24,0 -44,14" fill="${C.redSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <polygon points="44,-14 24,0 44,14" fill="${C.redSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="0" cy="0" r="24" fill="${C.redUi}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -12 -10 Q 0 0 12 -10 M -12 8 Q 0 18 12 8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function heartBubbleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-44" y="-32" width="88" height="58" rx="22" fill="#fff" stroke="${C.redUi}" stroke-width="4.5"/>
    <polygon points="-14,24 -22,40 4,24" fill="#fff" stroke="${C.redUi}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 0 14 C -20 0 -22 -18 -9 -18 C -3 -18 0 -12 0 -12 C 0 -12 3 -18 9 -18 C 22 -18 20 0 0 14 Z" fill="${C.redUi}"/>
  </g>`;
}

function herbScrollIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-40" y="-28" width="80" height="56" rx="6" fill="#fff5e0" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-48" y="-34" width="12" height="68" rx="5" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="36" y="-34" width="12" height="68" rx="5" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <text x="0" y="4" font-size="28" font-weight="900" fill="${C.ink}" text-anchor="middle" dominant-baseline="middle">良薬</text>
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
      text(-45, 14, '良薬は口に苦し', { size: 74, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして にがい おくすりの ほうが 効くの？', { size: 33, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(herbCupIcon(0, 6, 1.06, t), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1740, 795, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「りょうやくは くちに にがし」の いみは？', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'にがい ものばかり 食べる', sub: 'ピーマン で つよくなる？', icon: pepperIcon(0, -50, 0.98) },
      { n: '2', title: 'ためになる 注意は だいじ', sub: 'ききづらいけど 成長する！', icon: sproutGrowIcon(0, -50, 0.98) },
      { n: '3', title: 'あまい 薬は ダメ', sub: 'キャンディ 禁止？', icon: candyIcon(0, -50, 0.98) },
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

// ---------- 4. 由来：苦い薬→元気＆注意→成長（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('にがい おくすり が からだを なおすように、ちゅういが 心を そだてる！', { fill: C.blueUi, size: 31, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('よく きく「りょうやく」', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        herbCupIcon(0, -12, 1.28, t) +
        text(0, 92, 'にがくて ちょっと いや だけど…', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'のむと びょうき が すっきり なおって 元気に！', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('だれか の ちゅうい も おなじ！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        sproutGrowIcon(0, -14, 1.32) +
        text(0, 92, 'きくのは つらくても ぐんと 成長する！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'じぶん の ため に いって くれる 大事な ことば だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 36 });
    return o;
  }
});

// ---------- 5. 注意の裏にあるやさしさ（advice） ----------
SCENES.push({
  id: 'advice',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「はやく ねようね」の うらがわ に かくれた やさしさ！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('おもて の ことば', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('「はやく ねようね！」', { fill: C.blueUi, color: '#fff', size: 36, pad: 28 }), { x: 0, y: -22 }) +
        text(0, 88, 'つい むっと しちゃう ことも あるよね', { size: 29, w: 900, fill: C.ink }) +
        text(0, 136, 'もっと あそびたい とき は ちょっと くやしいよね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('うらがわ の きもち', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        heartBubbleIcon(0, -14, 1.32) +
        text(0, 92, '「げんきで こまらないで ほしい！」', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'あいて を だいじ に おもう やさしい ハート なんだよ', { size: 22, w: 700, fill: C.muted });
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
        g(badge('ちゅうごく の ふるい ほん から！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        herbScrollIcon(0, -20, 1.32) +
        text(0, 92, 'つづきは「忠言は 耳に 逆らう」！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'ほんとう の ためになる ことば と セット なんだよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('むかしの おくすり は ほんとうに にがい！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        herbCupIcon(0, -16, 1.25, t) +
        text(0, 92, 'くさや きの ね を せんじて のんでいたよ', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'あまく する くふう が ない じだい の 漢方薬 だよ', { size: 23, w: 700, fill: C.muted });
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
        sproutGrowIcon(-425, 0, 0.85) +
        text(70, 4, '「ためになる ちゅういは ききづらいけど だいじ」でした！', { size: 33, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['苦い薬が体を治す', C.accent],
        ['注意の裏はやさしさ', C.blueUi],
        ['心の成長のたから', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ちゅうい されたら「ありがとう」と おもってみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          heartBubbleIcon(0, -56, 1.25) +
          text(0, 62, '① やさしさ を うけとろう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'じぶん を 大切に 思って くれて いるんだよ', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          sproutGrowIcon(0, -56, 1.25) +
          text(0, 62, '② こころの おくすり に しよう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'きっと ぐんと かっこよく 成長 できるよ！', { size: 23, w: 700, fill: C.muted });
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
