// ------------------------------------------------------------
// 時は金なり
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function clockIcon(x, y, s = 1, t = 0) {
  const ang = (t * 40) % 360;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-24" cy="-26" r="10" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="24" cy="-26" r="10" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="0" cy="4" r="34" fill="#fffdf5" stroke="${C.accent}" stroke-width="5.5"/>
    <line x1="0" y1="4" x2="0" y2="-16" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <line x1="0" y1="4" x2="${(Math.sin(ang * Math.PI / 180) * 18).toFixed(1)}" y2="${(4 - Math.cos(ang * Math.PI / 180) * 18).toFixed(1)}" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="0" cy="4" r="4.5" fill="#4a3529"/>
  </g>`;
}

function coinStackIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="24" rx="28" ry="10" fill="${C.yellow}" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="0" cy="10" rx="28" ry="10" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="0" cy="-4" rx="28" ry="10" fill="${C.yellow}" stroke="#4a3529" stroke-width="4"/>
    <text x="0" y="-2" font-size="18" font-weight="900" fill="${C.ochre}" text-anchor="middle" dominant-baseline="middle">¥</text>
  </g>`;
}

function bellIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -26 20 C -26 -16 -14 -30 0 -30 C 14 -30 26 -16 26 20 H -26 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="0" cy="26" r="8" fill="${C.yellow}" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function hourglassIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-28" y1="-34" x2="28" y2="-34" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
    <line x1="-28" y1="34" x2="28" y2="34" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
    <path d="M -22 -30 H 22 L 4 0 L 22 30 H -22 L -4 0 Z" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="-14,26 14,26 0,8" fill="${C.yellow}"/>
    <polygon points="-10,-24 10,-24 0,-8" fill="${C.yellow}"/>
  </g>`;
}

function playRestIcon(x, y, s = 1, play = true) {
  return play
    ? `<g transform="translate(${x} ${y}) scale(${s})">
        <circle cx="0" cy="0" r="24" fill="${C.yellow}" stroke="#4a3529" stroke-width="4.5"/>
        <path d="M 0 -38 V -30 M 0 30 V 38 M -38 0 H -30 M 30 0 H 38 M -26 -26 L -20 -20 M 20 20 L 26 26 M 26 -26 L 20 -20 M -20 20 L -26 26" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
      </g>`
    : `<g transform="translate(${x} ${y}) scale(${s})">
        <path d="M 10 -30 C -18 -26 -28 2 -14 22 C -2 36 22 32 30 16 C 12 22 -4 10 0 -10 C 2 -18 6 -24 10 -30 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="24" cy="-16" r="6" fill="${C.yellow}"/>
        <circle cx="34" cy="-2" r="4" fill="${C.yellow}"/>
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
      text(-45, 14, '時は金なり', { size: 78, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'じかんが おかねに へんしん するのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(clockIcon(0, 4, 1.06, t), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 795, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「ときは かねなり」は どんな いみ？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'じかんは 大切な たからもの', sub: 'おかね みたいに かち がある！', icon: clockIcon(0, -50, 0.96, t) },
      { n: '2', title: 'とけいを かうと 増える', sub: 'おかね が どんどん 増える？', icon: coinStackIcon(0, -50, 0.98) },
      { n: '3', title: 'よるに なると かねが なる', sub: 'ゴーン と 鐘 の おと？', icon: bellIcon(0, -50, 0.98) },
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

// ---------- 4. 由来：過ぎた時間は戻らない宝物（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('おかねは ふやせるけど、すぎた じかんは もう もどらない！', { fill: C.blueUi, size: 33, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('1ぷん・1びょう は もどらない！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        hourglassIcon(0, -14, 1.32) +
        text(0, 92, 'おかね と おなじ かち の たからもの！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'すぎた じかん を やりなおす ことは できないよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('だれにも 平等な 24じかん！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        clockIcon(0, -14, 1.28, t) +
        text(0, 92, 'むだに せず たいせつに つかおう！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 140, '1にち 24じかん を どんな ふうに すごすか が 大事', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 34 });
    return o;
  }
});

// ---------- 5. 遊ぶ時間も休む時間も宝物（value） ----------
SCENES.push({
  id: 'value',
  draw(t) {
    let o = paperBg();
    o += pop(badge('すきな ことに むちゅう ＆ ゆっくり やすむ、どちらも 大事！', { fill: C.accent, size: 33, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① すきな ことに むちゅう の 時間', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        playRestIcon(0, -14, 1.32, true) +
        text(0, 92, 'あそび や べんきょう が とっても 楽しい！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, '「これ やるぞ！」と きめると ワクワク が 広がるよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② ゆっくり やすむ 時間も 大切！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        playRestIcon(0, -14, 1.32, false) +
        text(0, 92, 'げんき を ためる じゅうでん タイム！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'しっかり ねむる ことも たいせつな 時間 の 使い方 だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 36 });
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
        g(badge('もとは えいご の ことわざ！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('Time is money（タイム イズ マネー）', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -22 }) +
        text(0, 92, 'ベンジャミン・フランクリン が ひろめたよ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'アメリカ から せかいじゅう へ ひろまった めいげん だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('せかいじゅう で じかん は たからもの！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        clockIcon(-110, -18, 1.15, t) +
        coinStackIcon(110, -18, 1.25) +
        text(0, 92, 'にほんの「一寸の光陰…」も おなじ いみ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'どこの 国 でも じかん を 大切 に する 心 は おなじ だね', { size: 21, w: 700, fill: C.muted });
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
        clockIcon(-425, 0, 0.82, t) +
        text(70, 4, '「じかんは おかねみたいに たいせつな たからもの」でした！', { size: 31, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['戻らない大切な時間', C.accent],
        ['遊ぶも休むも宝物', C.blueUi],
        ['Time is money', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, '10ぷんで なにを したいか、とけいを みて きめよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          clockIcon(0, -56, 1.24, t) +
          text(0, 62, '① 10ぷん の 予定 を きめよう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'おえかき・ほんよみ・かたづけ…なに しよう？', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          playRestIcon(0, -56, 1.24, true) +
          text(0, 62, '② まいにち が もっと ワクワク！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'じぶん で きめた 時間 は とっても 楽しいよ！', { size: 23, w: 700, fill: C.muted });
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
