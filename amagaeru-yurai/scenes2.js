// ------------------------------------------------------------
// アマガエル
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function frogIcon(x, y, s = 1, fill = '#67b96b') {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="22" ry="15" fill="${fill}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-12" cy="-12" r="7" fill="${fill}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="12" cy="-12" r="7" fill="${fill}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-12" cy="-12" r="3" fill="#4a3529"/>
    <circle cx="12" cy="-12" r="3" fill="#4a3529"/>
    <path d="M -10 5 Q 0 11 10 5" fill="none" stroke="#4a3529" stroke-width="2.8" stroke-linecap="round"/>
    <circle cx="-14" cy="4" r="3" fill="#f3a6a6"/>
    <circle cx="14" cy="4" r="3" fill="#f3a6a6"/>
  </g>`;
}

function candyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-24,-8 -14,0 -24,8" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.8" stroke-linejoin="round"/>
    <polygon points="24,-8 14,0 24,8" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="0" cy="0" r="14" fill="${C.gold}" stroke="#4a3529" stroke-width="3.2"/>
    <path d="M -6 -6 Q 0 0 6 -6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
  </g>`;
}

function rainCloudIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 2 Q -22 -12 -8 -14 Q 0 -24 12 -14 Q 24 -12 20 2 Z" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.2"/>
    <line x1="-10" y1="9" x2="-13" y2="20" stroke="${C.blueUi}" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="0" y1="9" x2="-3" y2="20" stroke="${C.blueUi}" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="10" y1="9" x2="7" y2="20" stroke="${C.blueUi}" stroke-width="3.2" stroke-linecap="round"/>
  </g>`;
}

function suctionFootIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 18 V 0 M 0 0 L -14 -12 M 0 0 L 0 -16 M 0 0 L 14 -12" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-15" cy="-14" r="6" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3"/>
    <circle cx="0" cy="-18" r="6" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3"/>
    <circle cx="15" cy="-14" r="6" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3"/>
  </g>`;
}

function soapHandsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-8" cy="4" r="12" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="10" cy="0" r="10" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="-2" cy="-12" r="7" fill="#fff" stroke="${C.blueUi}" stroke-width="2.8"/>
    <circle cx="14" cy="-14" r="4" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="2"/>
  </g>`;
}

function earListenIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -6 -16 C 12 -18 16 2 4 10 C -2 14 -4 20 -10 18" fill="none" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 14 -10 Q 22 0 14 10" fill="none" stroke="${C.blueUi}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M 20 -16 Q 30 0 20 16" fill="none" stroke="${C.accent}" stroke-width="3.2" stroke-linecap="round"/>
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
      g(badge('きょうの いきものことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'アマガエル', { size: 60, w: 900, fill: C.accent, ls: 0.06 }) +
      text(0, 108, 'どうして「雨」のカエルって呼ぶの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(frogIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1720, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「アマガエル」に「あめ」が つく わけは？', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'あめ玉みたいに甘い', sub: 'あまい カエル だから？', icon: candyIcon(0, -48, 0.98) },
      { n: '2', title: '雨の日しか外に出ない', sub: 'はれ の ひ は おるす？', icon: rainCloudIcon(0, -48, 0.98) },
      { n: '3', title: '雨の前にゲコゲコ鳴く', sub: 'おてんき を おしえる！？', icon: frogIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：湿気を感じてゲコゲコ鳴く（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('雨の前の湿気を感じてうれしくなって鳴くよ！', { fill: C.blueUi, size: 31, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('湿り気のある空気が大好き！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        rainCloudIcon(0, -14, 1.42) +
        text(0, 92, '雨が近づくとゲコゲコ鳴き出す！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'かんそう が にがて で しめった くうき に おおよろこび！', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('雨を知らせるカエル →「アマガエル」！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        frogIcon(0, -14, 1.42) +
        text(0, 92, '小さな自然のお天気予報士！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'むかし の ひと が あめ を おしえる カエル と よんだよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 29 });
    return o;
  }
});

// ---------- 5. 深掘り：色を変えるカクレミノ術（color） ----------
SCENES.push({
  id: 'color',
  draw(t) {
    let o = paperBg();
    o += pop(badge('まわりに合わせて体の色を変えられる忍者だよ！', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('① 葉っぱの上ではきれいな緑！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        frogIcon(0, -14, 1.48, '#67b96b') +
        text(0, 92, '葉っぱにそっくりに変身！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'みどり の はっぱ に かくれて てき から みを まもるよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.goldSoft, stroke: C.ochre, sw: 5 }) +
        g(badge('② 壁や木では茶色っぽく変身！', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -136 }) +
        frogIcon(0, -14, 1.48, '#b58d63') +
        text(0, 92, 'カクレミノみたいに上手に隠れる！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'かべ や き の いろ に あわせて からだ の いろ が かわるんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 29 });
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
        g(badge('指先に丸い「吸盤」があるよ！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        suctionFootIcon(0, -16, 1.45) +
        text(0, 92, '窓ガラスにもペタッとくっつく！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'つるつる の ガラス や はっぱ でも おちない すごい しくみ だね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('さわった後は必ず石けんで手洗い！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        soapHandsIcon(0, -16, 1.45) +
        text(0, 92, 'しっかり手を洗うのがお約束！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'いきもの と なかよく するため の だいじ な マナー だよ', { size: 20, w: 700, fill: C.muted });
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
        frogIcon(-425, 0, 0.88) +
        text(70, 4, '「雨が降りそうになるとゲコゲコ鳴くから」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['湿気を感じて鳴く', C.accent],
        ['色を変える忍者', C.blueUi],
        ['指先にペタッと吸盤', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'あめの まえに、アマガエルの こえに みみを すまそう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          earListenIcon(0, -56, 1.32) +
          text(0, 62, '① ゲコゲコ鳴き声を聞いてみよう！', { size: 27, w: 900, fill: C.ink }) +
          text(0, 118, 'くもり の ひ に みみ を すます と きこえる かも？', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          rainCloudIcon(0, -56, 1.32) +
          text(0, 62, '② 空を見上げてお天気チェック！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, '「もうすぐ あめ かな？」と かんさつ して みようね！', { size: 20, w: 700, fill: C.muted });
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
