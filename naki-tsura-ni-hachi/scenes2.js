// ------------------------------------------------------------
// 泣きっ面に蜂
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function cryBeeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-10" cy="4" r="18" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -16 1 L -12 3 M -8 3 L -4 1" stroke="#4a3529" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M -16 14 Q -10 9 -4 14" fill="none" stroke="#4a3529" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M -16 8 Q -18 14 -14 14 Q -12 14 -16 8 Z" fill="${C.blueUi}"/>
    <ellipse cx="18" cy="-12" rx="11" ry="8" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <line x1="15" y1="-20" x2="15" y2="-4" stroke="#4a3529" stroke-width="3"/>
    <line x1="21" y1="-19" x2="21" y2="-5" stroke="#4a3529" stroke-width="3"/>
    <ellipse cx="16" cy="-22" rx="6" ry="4" fill="#fffaf0" stroke="#4a3529" stroke-width="2"/>
  </g>`;
}

function honeyJarIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-12" width="36" height="34" rx="10" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-14" y="-20" width="28" height="10" rx="3" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -16 -2 Q -8 6 0 -2 Q 8 6 16 -2" fill="none" stroke="#fffaf0" stroke-width="3"/>
  </g>`;
}

function happyBeeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="18" ry="12" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="-5" y1="-8" x2="-5" y2="16" stroke="#4a3529" stroke-width="3.5"/>
    <line x1="5" y1="-8" x2="5" y2="16" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="-6" cy="-12" rx="9" ry="6" fill="#fffaf0" stroke="#4a3529" stroke-width="2.5"/>
    <ellipse cx="6" cy="-12" rx="9" ry="6" fill="#fffaf0" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function rainbowSunIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -26 14 A 26 26 0 0 1 26 14" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -19 14 A 19 19 0 0 1 19 14" fill="none" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
    <path d="M -12 14 A 12 12 0 0 1 12 14" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="0" cy="-16" r="8" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function warmCupIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-4" width="32" height="28" rx="6" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 14 2 C 24 2 24 16 14 16" fill="none" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -8 -10 Q -4 -18 -8 -24 M 2 -10 Q 6 -18 2 -24" fill="none" stroke="${C.ochre}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function karutaNaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="-26" width="44" height="52" rx="6" fill="#fffaf0" stroke="${C.accent}" stroke-width="4"/>
    <circle cx="0" cy="0" r="14" fill="${C.redUi}"/>
    <text x="0" y="6" font-size="20" font-weight="900" fill="#fff" text-anchor="middle">な</text>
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
      text(-45, 14, '泣きっ面に蜂', { size: 64, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, '泣いているところにハチが来ちゃうの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(cryBeeIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「なきっつらに はち」は どんな とき？', { fill: C.accent, size: 33, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '困ったことが続けて起きる', sub: 'ダブルで ショック！', icon: cryBeeIcon(0, -48, 0.98) },
      { n: '2', title: 'はちみつを食べて泣きやむ', sub: 'あまくて にっこり？', icon: honeyJarIcon(0, -48, 0.98) },
      { n: '3', title: 'ハチと仲良く遊ぶこと', sub: 'ぶんぶん おともだち？', icon: happyBeeIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：「面（つら）」＝顔＋ハチ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「面（つら）」は昔の言葉で「顔」のこと！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('泣き顔＋ハチにチクッ！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        cryBeeIcon(0, -14, 1.42) +
        text(0, 92, 'ダブルでつらい できごと！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'ないて いる かお に ハチ が さしたら たいへん だよね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('困ったことが重なるたとえ！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        karutaNaIcon(0, -14, 1.38) +
        text(0, 92, 'ダブルでショックな時に使うよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'いやな こと が つづけて おきる ようす を あらわすんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 995, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 32 });
    return o;
  }
});

// ---------- 5. 深掘り：つらい日の次は晴れの日（cheer） ----------
SCENES.push({
  id: 'cheer',
  draw(t) {
    let o = paperBg();
    o += pop(badge('いやなことが続いたあとは、きっと良いことの順番！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① ついてない日はホッと休もう', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -136 }) +
        warmCupIcon(0, -14, 1.42) +
        text(0, 92, 'ぎゅっとしてもらって早く寝よう！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'あったかく して ゆっくり やすむ の が いちばん だよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 明日はきっと晴れやか！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        rainbowSunIcon(0, -14, 1.42) +
        text(0, 92, 'いいことの順番がやってくるよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'きもち を きりかえて また あした げんき に すごそうね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 31 });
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
        g(badge('いろはかるたの「な」の札！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        karutaNaIcon(0, -16, 1.42) +
        text(0, 92, '「踏んだり蹴ったり」も仲間！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'えどじだい から みんな に したしまれて きた ことわざ だよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('昔の人も笑い飛ばしたよ！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        rainbowSunIcon(0, -16, 1.42) +
        text(0, 92, '「ついてないな〜」と笑顔で！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'ことば に して わらいとばす と すこし げんき が でるね', { size: 20, w: 700, fill: C.muted });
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
        cryBeeIcon(-425, 0, 0.88) +
        text(70, 4, '「こまった ことが つづけて おきて しまう」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['「面」＝顔のこと', C.accent],
        ['いろはかるた「な」', C.blueUi],
        ['明日は晴れやかに', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ついてない ひは、あったかい のみもので ホッと しよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          warmCupIcon(0, -56, 1.32) +
          text(0, 62, '① あったかい飲み物でホッと！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'こころ と からだ を ぽかぽか やすめて あげよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          rainbowSunIcon(0, -56, 1.32) +
          text(0, 62, '② 気持ちを切り替えて元気に！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'また げんき が ぐんぐん もどって くるよ！', { size: 22, w: 700, fill: C.muted });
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
