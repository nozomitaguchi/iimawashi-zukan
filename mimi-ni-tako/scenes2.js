// ------------------------------------------------------------
// 耳にタコができる
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function octopusIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-6" r="14" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-5" cy="-6" r="2.5" fill="#fff"/>
    <circle cx="5" cy="-6" r="2.5" fill="#fff"/>
    <circle cx="-5" cy="-6" r="1.2" fill="#4a3529"/>
    <circle cx="5" cy="-6" r="1.2" fill="#4a3529"/>
    <path d="M -12 6 Q -18 16 -10 18 M -4 8 Q -6 18 0 18 M 4 8 Q 6 18 10 18 M 12 6 Q 18 16 16 18" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function callusSkinIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="4" width="44" height="14" rx="4" fill="#f5d2b8" stroke="#4a3529" stroke-width="3"/>
    <path d="M -12 4 C -10 -12 10 -12 12 4 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M -6 -16 L -4 -10 M 0 -18 L 0 -11 M 6 -16 L 4 -10" stroke="${C.redUi}" stroke-width="2.5" stroke-linecap="round"/>
  </g>`;
}

function kiteIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-15" y="-18" width="30" height="24" rx="3" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.2"/>
    <line x1="-15" y1="-6" x2="15" y2="-6" stroke="${C.redUi}" stroke-width="3"/>
    <path d="M -8 6 Q -12 14 -6 20 M 8 6 Q 12 14 6 20" fill="none" stroke="${C.ochre}" stroke-width="2.8" stroke-linecap="round"/>
  </g>`;
}

function earWaveIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -6 -16 C 12 -18 16 2 4 10 C -2 14 -4 20 -10 18" fill="none" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 14 -10 Q 22 0 14 10" fill="none" stroke="${C.redUi}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M 20 -16 Q 30 0 20 16" fill="none" stroke="${C.accent}" stroke-width="3.2" stroke-linecap="round"/>
  </g>`;
}

function penHandIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(-30)">
    <rect x="-20" y="-6" width="30" height="12" rx="2" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <polygon points="10,-6 22,0 10,6" fill="#f2d5b3" stroke="#4a3529" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="0" cy="10" r="5" fill="#f5d2b8" stroke="${C.ochre}" stroke-width="2.5"/>
  </g>`;
}

function palmCheckIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-14" y="-4" width="28" height="22" rx="9" fill="#f5d2b8" stroke="#4a3529" stroke-width="3"/>
    <line x1="-10" y1="-4" x2="-10" y2="-16" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <line x1="-3" y1="-4" x2="-3" y2="-19" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <line x1="4" y1="-4" x2="4" y2="-18" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <line x1="11" y1="-4" x2="11" y2="-14" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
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
      g(badge('きょうの かんようく', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '耳にタコができる', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'ほんとに海のタコが耳にくっつくの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(octopusIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1720, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「みみに タコが できる」の タコ は どれ？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '海のタコが耳に吸いつく', sub: 'あかい タコ さん？', icon: octopusIcon(0, -48, 0.98) },
      { n: '2', title: 'こすれて硬くなった皮膚', sub: 'かたまり の「タコ」！', icon: callusSkinIcon(0, -48, 0.98) },
      { n: '3', title: 'お正月のたこあげ', sub: 'おそら を とぶ たこ？', icon: kiteIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：何度もこすれて硬くなった皮膚「タコ」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('何度もこすれて硬くなった皮膚のかたまりが「タコ」！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('鉄棒や鉛筆でこすれると硬くなる！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        callusSkinIcon(0, -14, 1.48) +
        text(0, 92, '丸く盛り上がった皮膚＝「タコ」！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'うみ の タコ じゃなく ひふ の かたまり を さすんだよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('聞きすぎて耳にもタコができそう！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        earWaveIcon(0, -14, 1.45) +
        text(0, 92, '同じ話を何度も聞くたとえに！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'なんども くりかえし きく ようす を おもしろく 表現！', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り：日本語のユーモアたとえ（callus） ----------
SCENES.push({
  id: 'callus',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「もう何度も聞いたよ！」を楽しく伝える日本語！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 「早く片づけて！」を毎日聞くと…', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        earWaveIcon(0, -14, 1.45) +
        text(0, 92, '耳にタコができそうなくらい！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'なんかい も いわれて よく わかってるよ の あいず だね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 体の仕組みを使ったユーモア！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        callusSkinIcon(0, -14, 1.48) +
        text(0, 92, 'おおげさな表現だからすぐ伝わる！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'からだ の しくみ を つかった にほんご の おもしろい たとえ だよ', { size: 18, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 29 });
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
        g(badge('鉛筆をたくさん持つと「ペンだこ」！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        penHandIcon(0, -16, 1.48) +
        text(0, 92, '鉄棒のマメやペンだこは努力の証！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'たくさん れんしゅう した ひと の がんばった しるし なんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('硬い皮膚が体を守ってくれる！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        palmCheckIcon(0, -16, 1.48) +
        text(0, 92, 'こすれから肌を守るすごい仕組み！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'いたく ならない ように じぶん で ガード を つくるんだよ', { size: 19, w: 700, fill: C.muted });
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
        callusSkinIcon(-425, 0, 0.88) +
        text(70, 4, '「何度もこすれて硬くなった皮膚のかたまり」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['硬くなった皮膚「タコ」', C.accent],
        ['何度も聞くユーモアたとえ', C.blueUi],
        ['ペンだこは頑張りの証', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'じぶんの てのひらや ゆびを さわって たしかめてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          palmCheckIcon(0, -56, 1.32) +
          text(0, 62, '① 手のひらや指をチェック！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'すこし かたく なっている ところ が ある か な？', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          penHandIcon(0, -56, 1.32) +
          text(0, 62, '② 頑張った証を見つけよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'てつぼう や えんぴつ の がんばり が みえる かも！', { size: 20, w: 700, fill: C.muted });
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
