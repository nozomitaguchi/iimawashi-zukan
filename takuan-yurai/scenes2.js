// ------------------------------------------------------------
// たくあん の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function takuanPlateIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="14" rx="48" ry="20" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <ellipse cx="-16" cy="4" rx="22" ry="13" fill="#f5cf47" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="6" cy="-4" rx="22" ry="13" fill="#f7da65" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="22" cy="8" rx="20" ry="12" fill="#f5cf47" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="6" cy="-4" rx="12" ry="6" fill="#fff5b8" opacity="0.7"/>
  </g>`;
}

function monkIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-22" r="20" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -8 -24 Q -6 -28 -4 -24 M 4 -24 Q 6 -28 8 -24" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <path d="M -6 -14 Q 0 -9 6 -14" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <path d="M -30 38 C -30 4 30 4 30 38 Z" fill="#5c5652" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -14 6 L 0 26 L 14 6" fill="none" stroke="${C.ochre}" stroke-width="6" stroke-linejoin="round"/>
  </g>`;
}

function ankoBowlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -36 0 C -34 -28 34 -28 36 0 Z" fill="#6b3e33" stroke="#4a3529" stroke-width="4"/>
    <path d="M -42 0 H 42 C 38 30 22 38 0 38 C -22 38 -38 30 -42 0 Z" fill="${C.redSoft}" stroke="#4a3529" stroke-width="4.5"/>
  </g>`;
}

function antIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-24" cy="4" r="14" fill="#4a3529"/>
    <circle cx="0" cy="4" r="10" fill="#4a3529"/>
    <circle cx="20" cy="-2" r="12" fill="#4a3529"/>
    <circle cx="24" cy="-5" r="3" fill="#fff"/>
    <path d="M 26 -12 L 36 -24 M 18 -14 L 24 -26" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M -16 14 L -24 28 M 0 12 L 0 28 M 12 10 L 22 26" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function sunDaikonIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="26" cy="-28" r="14" fill="${C.yellow}" stroke="${C.ochre}" stroke-width="3.5"/>
    <line x1="-44" y1="-16" x2="10" y2="-16" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round"/>
    <path d="M -28 -16 C -34 6 -30 28 -22 36 C -14 28 -10 6 -16 -16 Z" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -4 -16 C -10 6 -6 28 2 36 C 10 28 14 6 8 -16 Z" fill="#fffdf8" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -24 -24 Q -22 -34 -16 -26 M 0 -24 Q 2 -34 8 -26" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function pickleBarrelIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-34" y="-12" width="68" height="52" rx="8" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <line x1="-34" y1="6" x2="34" y2="6" stroke="${C.ochre}" stroke-width="6"/>
    <line x1="-34" y1="24" x2="34" y2="24" stroke="${C.ochre}" stroke-width="6"/>
    <ellipse cx="0" cy="-24" rx="22" ry="15" fill="#9c9891" stroke="#4a3529" stroke-width="4.5"/>
  </g>`;
}

function kuchinashiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="22" ry="30" fill="#e5862a" stroke="#4a3529" stroke-width="4.5"/>
    <line x1="-8" y1="-22" x2="-8" y2="30" stroke="#4a3529" stroke-width="2.5" opacity="0.5"/>
    <line x1="8" y1="-22" x2="8" y2="30" stroke="#4a3529" stroke-width="2.5" opacity="0.5"/>
    <path d="M -12 -24 L -18 -38 M 0 -26 L 0 -42 M 12 -24 L 18 -38" stroke="${C.accent}" stroke-width="5" stroke-linecap="round"/>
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
      text(-45, 14, 'たくあん の ひみつ', { size: 74, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして そんな ふしぎな なまえ なの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(takuanPlateIcon(0, 6, 1.08), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 855, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「たくあん」の ゆらいで ゆうめいなのは？', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'むかしの おぼうさん', sub: 'たくあん おしょう！', icon: monkIcon(0, -52, 0.96) },
      { n: '2', title: 'たくさん あんこを いれた', sub: 'あまい おもち？', icon: ankoBowlIcon(0, -50, 0.98) },
      { n: '3', title: 'たくましい あり が 運んだ', sub: 'ちからもち の あり？', icon: antIcon(0, -48, 1.02) },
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

// ---------- 4. 由来：沢庵和尚＆諸説（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('えどじだいの「沢庵（たくあん）和尚」と いろいろなおはなし！', { fill: C.blueUi, size: 33, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('ゆうめいな せつ：たくあん おしょう', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        monkIcon(0, -14, 1.32) +
        text(0, 92, 'おぼうさんの だいこんづけ が 大人気！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'その なまえから「たくあん」と よばれたと 言われるよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('ほか の せつ も あるよ！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('たくわえづけ → たくあん', { fill: C.ochre, color: '#fff', size: 32, pad: 26 }), { x: 0, y: -22 }) +
        text(0, 88, 'ふゆに たくわえる つけもの だから！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 136, 'いろいろ な ゆらい が つたわって いるんだね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 38 });
    return o;
  }
});

// ---------- 5. お日さま＆保存の知恵（wisdom） ----------
SCENES.push({
  id: 'wisdom',
  draw(t) {
    let o = paperBg();
    o += pop(badge('おひさまに ほして ぎゅっ！ ながく ほぞん する ちえ', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① おひさまに ほす！', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -136 }) +
        sunDaikonIcon(0, -14, 1.32) +
        text(0, 92, 'みずぶん が ぬけて あまみ が ぎゅっ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'しんなり ほした だいこん が おいしさ の ひみつ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('② ぬか と しお で つける！', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        pickleBarrelIcon(0, -12, 1.30) +
        text(0, 92, 'ポリポリ おいしくて ながもち するよ！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'れいぞうこ が ない むかし の すごい ちえ だね', { size: 23, w: 700, fill: C.muted });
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
        g(badge('きいろい いろ は「くちなし」の み！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        kuchinashiIcon(0, -20, 1.32) +
        text(0, 92, 'しぜん の しょくぶつ で きいろく したよ', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'むかしから つづく やさしい いろづけ の 知恵 だね', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('おしょうさんの まるい おはか！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        pickleBarrelIcon(0, -18, 1.25) +
        text(0, 92, 'つけものいし みたいな まるい いし なんだって', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'とうきょう の おてら に いまも のこって いるよ', { size: 23, w: 700, fill: C.muted });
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
        monkIcon(-425, 0, 0.82) +
        text(70, 4, '「むかしの おぼうさんの なまえ」でした！', { size: 40, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['沢庵和尚の説が有名', C.accent],
        ['干して甘みぎゅっ', C.blueUi],
        ['くちなしで自然な黄色', C.ochre],
      ], t, 960, 565, { size: 31, gap: 26, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'たくあんを たべる とき、ポリポリの おとを きいて みよう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          takuanPlateIcon(0, -56, 1.28) +
          text(0, 62, '① ポリポリ♪ の おと を 楽しもう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ほした だいこん ならではの いい はごたえ だよ', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          sunDaikonIcon(0, -56, 1.22) +
          text(0, 62, '② あまみ も じっくり あじわおう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'おひさま の ちから が ぎゅっと つまってるよ！', { size: 23, w: 700, fill: C.muted });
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
