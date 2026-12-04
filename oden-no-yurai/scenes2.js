// ------------------------------------------------------------
// おでん の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function odenPotIcon(x, y, s = 1, t = 0) {
  const st1 = Math.sin(t * 2.5) * 4;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 -48 Q -28 -62 -18 -74 M 0 -52 Q 6 -66 -2 -78 M 22 -48 Q 28 -62 18 -74" fill="none" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round" opacity="0.65" transform="translate(0 ${st1})"/>
    <ellipse cx="-20" cy="-14" rx="18" ry="13" fill="#fff5e6" stroke="#4a3529" stroke-width="4"/>
    <polygon points="4,-32 24,-4 -12,-4" fill="#8b857e" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="24" cy="-12" rx="14" ry="17" fill="#faecd0" stroke="#4a3529" stroke-width="4"/>
    <path d="M -50 -6 H 50 C 48 32 30 44 0 44 C -30 44 -48 32 -50 -6 Z" fill="#5c493b" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-56" y="-12" width="112" height="14" rx="7" fill="#7a6250" stroke="#4a3529" stroke-width="4"/>
    <rect x="-18" y="8" width="36" height="10" rx="5" fill="${C.ochre}" opacity="0.8"/>
  </g>`;
}

function dengakuDancerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="8" x2="0" y2="52" stroke="${C.ochre}" stroke-width="8" stroke-linecap="round"/>
    <line x1="-14" y1="30" x2="14" y2="30" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round"/>
    <rect x="-24" y="-22" width="48" height="36" rx="10" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -24 -12 L -42 -26 M 24 -12 L 42 -26" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
    <circle cx="0" cy="-38" r="14" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -18 -46 L 0 -58 L 18 -46 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
  </g>`;
}

function tofuSkewerIcon(x, y, s = 1, miso = false) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="-44" x2="0" y2="54" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
    <rect x="-28" y="-32" width="56" height="48" rx="10" fill="#fffdf8" stroke="#4a3529" stroke-width="4.5"/>
    ${miso ? `<path d="M -20 -20 C -8 -28 12 -24 20 -16 C 22 -4 14 8 0 8 C -14 8 -22 -2 -20 -20 Z" fill="${C.ochre}" opacity="0.9"/>` : `<line x1="-14" y1="-12" x2="14" y2="-12" stroke="${C.line}" stroke-width="4" stroke-linecap="round"/>`}
  </g>`;
}

function trainIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-42" y="-26" width="84" height="50" rx="12" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-32" y="-14" width="26" height="18" rx="4" fill="#fff"/>
    <rect x="6" y="-14" width="26" height="18" rx="4" fill="#fff"/>
    <circle cx="-22" cy="28" r="9" fill="#4a3529"/>
    <circle cx="22" cy="28" r="9" fill="#4a3529"/>
    <line x1="-46" y1="38" x2="46" y2="38" stroke="${C.ochre}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function phoneIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-26" y="-40" width="52" height="80" rx="12" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-18" y="-26" width="36" height="44" rx="4" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="28" r="5" fill="${C.accent}"/>
  </g>`;
}

function dashiBowlIcon(x, y, s = 1, dark = true) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="-6" rx="42" ry="14" fill="${dark ? '#7a4b26' : '#e6c88a'}" stroke="#4a3529" stroke-width="4"/>
    <path d="M -42 -6 C -40 28 -22 40 0 40 C 22 40 40 28 42 -6 Z" fill="${dark ? C.redUi : C.blueUi}" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="-10" cy="-6" rx="11" ry="6" fill="#fff5e6" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="14" cy="-5" r="7" fill="#faecd0" stroke="#4a3529" stroke-width="2.5"/>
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
      g(badge('きょうの ことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'おでん の ひみつ', { size: 74, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「でん」って つくのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(odenPotIcon(0, 8, 1.05, t), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「おでん」の「でん」は なにから きた？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'たんぼの おまつりの おどり', sub: 'むかしの「でんがく」？', icon: dengakuDancerIcon(0, -52, 0.94) },
      { n: '2', title: 'でんしゃ の なかで たべた', sub: 'たび の おべんとう？', icon: trainIcon(0, -52, 0.98) },
      { n: '3', title: 'でんわ で ちゅうもん した', sub: 'もしもし おでん ください？', icon: phoneIcon(0, -52, 0.96) },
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

// ---------- 4. 由来：田楽のおどり→串ざし豆腐（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('たんぼの おどり「田楽（でんがく）」が とうふ に そっくり！', { fill: C.blueUi, size: 33, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('むかしの おどり「でんがく」', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        dengakuDancerIcon(0, -14, 1.25) +
        text(0, 92, 'しろい ころもで 1ぽんの ぼうに のる！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'たんぼの ほうさくを いのる おまつり だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('くしに さした しろい とうふ！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        tofuSkewerIcon(0, -14, 1.28, false) +
        text(0, 92, 'すがたが そっくり →「でんがく」に！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'しろい とうふ＋1ぽんの くし が ピッタリ だね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 38 });
    return o;
  }
});

// ---------- 5. 言葉と料理のへんしん（evolution） ----------
SCENES.push({
  id: 'evolution',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「でんがく」→「おでん」＆ やきとうふ → にこみおでん！', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① ことば の へんしん', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('お ＋ でんがく → おでん！', { fill: C.accent, color: '#fff', size: 36, pad: 28 }), { x: 0, y: -22 }) +
        text(0, 88, 'ていねいな「お」が ついて みじかく！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 136, 'むかしの おしろ の じょせいたち が つかったよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('② りょうり の へんしん', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        tofuSkewerIcon(-135, -18, 1.05, true) +
        text(0, -18, '→', { size: 56, w: 900, fill: C.redUi }) +
        odenPotIcon(135, -8, 1.08, t) +
        text(0, 92, 'やきみそ田楽 から にこみおでん へ！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'えどじだい に だしで にこむ スタイル が ひろまったよ', { size: 22, w: 700, fill: C.muted });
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
        g(badge('いまも のこる「みそでんがく」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        tofuSkewerIcon(0, -20, 1.25, true) +
        text(0, 96, 'あまい みそを ぬる むかし の スタイル！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 146, 'とうふ や こんにゃく で いまも たべられるよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('ちいきで ちがう おでんの だし！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        dashiBowlIcon(-130, -18, 1.12, true) +
        text(-130, 42, 'かんとう（こい色）', { size: 22, w: 900, fill: C.redUi }) +
        dashiBowlIcon(130, -18, 1.12, false) +
        text(130, 42, 'かんさい（うす色）', { size: 22, w: 900, fill: C.blueUi }) +
        text(0, 104, 'だしも ぐざいも まちごとに いろいろ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 152, 'いろんな ちいき の おでん を くらべてみよう', { size: 23, w: 700, fill: C.muted });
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
        dengakuDancerIcon(-425, 0, 0.80) +
        text(70, 4, '「たんぼの おまつりの おどり」でした！', { size: 40, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['田楽のおどり', C.accent],
        ['串ざし豆腐にそっくり', C.blueUi],
        ['「お」がついておでんに', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'すきな おでんの ぐざいを かぞくで はなしてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          odenPotIcon(0, -54, 1.25, t) +
          text(0, 62, '① いちばん すきな ぐざいは？', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'だいこん・たまご・ちくわ…みんなで 発表しよう！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          tofuSkewerIcon(0, -56, 1.18, true) +
          text(0, 62, '② くし刺しを 見たら 思い出そう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'むかしの「でんがく」のおどりが ひみつ だよ！', { size: 23, w: 700, fill: C.muted });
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
