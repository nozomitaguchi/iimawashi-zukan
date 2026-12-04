// ------------------------------------------------------------
// 馬の耳に念仏
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function horseEarPassIcon(x, y, s = 1, t = 0) {
  const dx = Math.sin(t * 3) * 4;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-16" cy="-30" rx="7" ry="16" transform="rotate(-14 -16 -30)" fill="#b87a4b" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="16" cy="-30" rx="7" ry="16" transform="rotate(14 16 -30)" fill="#b87a4b" stroke="#4a3529" stroke-width="4"/>
    <rect x="-24" y="-22" width="48" height="58" rx="22" fill="#c98c5b" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="0" cy="20" rx="18" ry="14" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-10" cy="-4" r="3.5" fill="#1e1d19"/>
    <circle cx="10" cy="-4" r="3.5" fill="#1e1d19"/>
    <path d="M -52 -16 H 46" stroke="${C.blueUi}" stroke-width="5" stroke-dasharray="8 6" stroke-linecap="round" transform="translate(${dx} 0)"/>
    <polygon points="56,-16 42,-24 42,-8" fill="${C.blueUi}" transform="translate(${dx} 0)"/>
  </g>`;
}

function fastHorseIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -38 -12 H -10 M -42 4 H -16 M -36 20 H -12" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="14" cy="0" r="24" fill="#c98c5b" stroke="#4a3529" stroke-width="4.5"/>
    <polygon points="4,-20 0,-38 18,-22" fill="#b87a4b" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="22" cy="-4" r="3.5" fill="#1e1d19"/>
  </g>`;
}

function songNoteIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-16" cy="20" r="13" fill="${C.accent}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="20" cy="12" r="13" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -4 20 V -24 L 32 -32 V 12" fill="none" stroke="#4a3529" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function tvDistractIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-40" y="-26" width="80" height="54" rx="10" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-30" y="-16" width="60" height="34" rx="4" fill="#fff"/>
    <path d="M -14 -36 L 0 -26 L 14 -36" fill="none" stroke="#4a3529" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M -10 -4 L 10 8 M 10 -4 L -10 8" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function eyeListenIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-22" cy="-4" r="18" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4.5"/>
    <circle cx="22" cy="-4" r="18" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="4.5"/>
    <path d="M -8 -6 H 8" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <path d="M 0 28 C -16 16 -18 4 -7 4 C -3 4 0 9 0 9 C 0 9 3 4 7 4 C 18 4 16 16 0 28 Z" fill="${C.redUi}"/>
  </g>`;
}

function windPassIcon(x, y, s = 1, t = 0) {
  const dx = Math.sin(t * 3) * 4;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -44 -16 H 24 Q 40 -16 40 -28 Q 40 -38 28 -38" fill="none" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round" transform="translate(${dx} 0)"/>
    <path d="M -48 4 H 34 Q 48 4 48 16 Q 48 26 36 26" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round" transform="translate(${dx * 0.7} 0)"/>
    <path d="M -32 24 H 14" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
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
      text(-45, 14, '馬の耳に念仏', { size: 76, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして ウマに きかせても ダメなの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(horseEarPassIcon(0, 4, 1.04, t), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「うまの みみに ねんぶつ」は どんな たとえ？', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'はなしを きいても むだ', sub: 'みぎから ひだり へ すーっ！', icon: horseEarPassIcon(0, -48, 0.90, t) },
      { n: '2', title: 'はやく はしれる まほう', sub: 'ビューン と 走る？', icon: fastHorseIcon(0, -50, 0.96) },
      { n: '3', title: 'うたが とても じょうず', sub: 'うた の めいじん？', icon: songNoteIcon(0, -50, 0.98) },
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
        text(0, 62, c.title, { size: 30, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：ありがたい言葉も意味がわからない（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ありがたい「ねんぶつ」も、ウマには 意味が わからず ぽかん！', { fill: C.blueUi, size: 33, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('みぎから ひだりへ すーっ！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        horseEarPassIcon(0, -14, 1.24, t) +
        text(0, 92, 'おと は 聞こえても 意味が とどかない！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'だいじな おはなしも ウマさん には ぽかん だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('ことわざ の いみ', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('聞く気がない相手には届かない', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -22 }) +
        text(0, 88, 'なんかい 言っても きかない ときの たとえ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 136, 'きく きもち が ないと こころ に 入らないんだね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 35 });
    return o;
  }
});

// ---------- 5. ながら聞き vs 目を見て聞く（listening） ----------
SCENES.push({
  id: 'listening',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「ながらぎき」と「めを みて きく」、こんなに ちがう！', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('テレビ を みながら だと…', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        tvDistractIcon(0, -14, 1.32) +
        text(0, 92, 'おうちの ひとの はなしも 通りぬけ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'つい「うまの みみに ねんぶつ」に なりがち だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('あいての めを みて うなずくと！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        eyeListenIcon(0, -14, 1.32) +
        text(0, 92, 'ことばが こころに しっかり とどく！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, '「うんうん」と きけば はなし が よく わかるよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 38 });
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
        g(badge('にた ことば「うまの みみに かぜ」！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        windPassIcon(0, -20, 1.32, t) +
        text(0, 92, 'かぜが ぴゅーっと とおりぬける ようす！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'まったく きに しない こと を あらわすよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('もとは 四字熟語「馬耳東風」！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        g(badge('馬耳東風（ばじとうふう）', { fill: C.ochre, color: '#fff', size: 32, pad: 26 }), { x: 0, y: -22 }) +
        text(0, 92, 'ちゅうごく の しじん・李白（りはく）の うた！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'はるの 東風 が 馬の耳 を 吹きぬける たとえ だよ', { size: 23, w: 700, fill: C.muted });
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
        horseEarPassIcon(-425, 0, 0.78, t) +
        text(70, 4, '「だいじな はなしを きいても むだな こと」でした！', { size: 35, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['右から左へ通り抜け', C.accent],
        ['目を見て聞くと届く', C.blueUi],
        ['馬耳東風も同じ仲間', C.ochre],
      ], t, 960, 565, { size: 31, gap: 26, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'はなしを きく ときは、めを みて うなずいてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          eyeListenIcon(0, -56, 1.25) +
          text(0, 62, '① あいての めを みて きこう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'ことばが しっかり こころ に とどくよ！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          g(badge('うんうん！', { fill: C.blueUi, color: '#fff', size: 40, pad: 30 }), { x: 0, y: -56 }) +
          text(0, 62, '②「うんうん」と うなずこう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'はなす ひとも とても うれしく なるよ！', { size: 23, w: 700, fill: C.muted });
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
