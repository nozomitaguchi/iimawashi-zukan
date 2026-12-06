// ------------------------------------------------------------
// 神無月（かんなづき）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function toriiGateIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -26 -16 Q 0 -10 26 -16" fill="none" stroke="${C.redUi}" stroke-width="6" stroke-linecap="round"/>
    <line x1="-22" y1="-5" x2="22" y2="-5" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="-14" y1="-12" x2="-16" y2="20" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <line x1="14" y1="-12" x2="16" y2="20" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <line x1="0" y1="-12" x2="0" y2="-5" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function napCloudIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 12 H 18 C 24 12 24 0 16 -2 C 14 -12 -2 -14 -8 -4 C -18 -6 -24 12 -18 12 Z" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
    <text x="12" y="-12" font-size="12" font-weight="900" fill="${C.accent}">Zzz</text>
  </g>`;
}

function emptyPaperIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-20" width="36" height="40" rx="4" fill="#fffaf0" stroke="#4a3529" stroke-width="3" stroke-dasharray="5 4"/>
    <text x="0" y="6" text-anchor="middle" font-size="16" font-weight="900" fill="${C.muted}">0</text>
  </g>`;
}

function izumoRopeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -24 -4 Q 0 -16 24 -4 Q 0 8 -24 -4 Z" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3.5"/>
    <path d="M -12 4 L -14 18 M 0 6 L 0 20 M 12 4 L 14 18" stroke="#fffaf0" stroke-width="4" stroke-linecap="round"/>
    <path d="M -12 4 L -14 18 M 0 6 L 0 20 M 12 4 L 14 18" stroke="${C.ochre}" stroke-width="1.8" stroke-linecap="round"/>
  </g>`;
}

function ebisuSmileIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="4" r="18" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.2"/>
    <path d="M -14 -8 L 0 -22 L 14 -8 Z" fill="#4a3529"/>
    <path d="M -9 3 Q -6 0 -3 3 M 3 3 Q 6 0 9 3" fill="none" stroke="#4a3529" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M -6 10 Q 0 15 6 10" fill="none" stroke="${C.redUi}" stroke-width="2.8" stroke-linecap="round"/>
  </g>`;
}

function japanMapPinIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 14 Q -8 6 2 8 Q 14 2 22 -14" fill="none" stroke="${C.accent}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="-6" cy="4" r="7" fill="${C.redUi}" stroke="#fff" stroke-width="2.5"/>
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
      g(badge('きょうの きせつことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '神無月（かんなづき）', { size: 54, w: 900, fill: C.accent, ls: 0.03 }) +
      text(0, 108, '10月は本当に神さまがいないの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(toriiGateIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1720, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 30 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：10がつを「かんなづき」と よぶ ゆうめいな おはなしは？', { fill: C.accent, size: 28, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '神さまがお昼寝するから', sub: 'ぐっすり ねむる つき？', icon: napCloudIcon(0, -48, 0.98) },
      { n: '2', title: '紙が全部なくなるから', sub: 'ノート の かみ が ゼロ？', icon: emptyPaperIcon(0, -48, 0.98) },
      { n: '3', title: '出雲へ神さまが集まる', sub: 'だいしゅうごう サミット！', icon: toriiGateIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：日本中の神さまが島根県の「出雲」へ集合（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('10月は日本中の神さまが出雲へ集まって会議するよ！', { fill: C.blueUi, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('島根県の「出雲（いずも）」へ集合！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        toriiGateIcon(0, -14, 1.42) +
        text(0, 92, '実りや良い出会いをみんなで会議！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'にほんじゅう の かみさま が あつまる たのしい おはなし だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('ほかの町はお留守→「神無月」！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -136 }) +
        izumoRopeIcon(0, -14, 1.42) +
        text(0, 92, '神さまがお出かけ中の10月！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'おるす に なる から「かみなしづき→かんなづき」なんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1735, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 30 });
    return o;
  }
});

// ---------- 5. 深掘り：出雲だけは「神在月（かみありづき）」（izumo） ----------
SCENES.push({
  id: 'izumo',
  draw(t) {
    let o = paperBg();
    o += pop(badge('神さまが集まる出雲では10月を「神在月」と呼ぶよ！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 全国では「神無月（ない）」', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -136 }) +
        text(0, -12, '神 無 月', { size: 68, w: 900, fill: C.ochre, ls: 0.1 }) +
        text(0, 92, '神さまがお出かけしてお留守！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'にほん の ほとんど の まち では こう よぶんだよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 出雲だけは「神在月（ある）」！', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -136 }) +
        text(0, -12, '神 在 月', { size: 68, w: 900, fill: C.redUi, ls: 0.1 }) +
        text(0, 92, '「無い」が「在る」に大変身！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'かみさま が あつまる ばしょ だけ ぎゃく の よびかた なんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 30 });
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
        g(badge('「神の月」がもとという説も！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        toriiGateIcon(0, -16, 1.42) +
        text(0, 92, '昔の「な」＝「の」の説もあるよ', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'みなづき（みず の つき）と おなじ という かんがえかた だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('お留守番の神さま「恵比寿さま」！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        ebisuSmileIcon(0, -16, 1.42) +
        text(0, 92, '町を守ってくれる優しいお話も！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'むかし の ひと の そうぞうりょく が ゆたか で すてき だね', { size: 19, w: 700, fill: C.muted });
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
        toriiGateIcon(-425, 0, 0.88) +
        text(70, 4, '「いずもへ かみさまが あつまる おはなし」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['全国は「神無月」', C.accent],
        ['出雲だけは「神在月」', C.blueUi],
        ['お留守番は恵比寿さま', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'にほんちずで しまねけんの いずも を さがしてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          japanMapPinIcon(0, -56, 1.32) +
          text(0, 62, '① 地図で島根県を探してみよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'にほんかい ぞい に ある しまねけん を みつけよう', { size: 21, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          toriiGateIcon(0, -56, 1.32) +
          text(0, 62, '② 地図がもっと楽しくなるよ！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'かみさま たち が あつまる ばしょ を おぼえて おこうね！', { size: 20, w: 700, fill: C.muted });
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
