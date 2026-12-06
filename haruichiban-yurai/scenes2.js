// ------------------------------------------------------------
// 春一番（はるいちばん）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function springWindIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -24 -8 H 10 C 18 -8 18 -18 10 -18 C 5 -18 3 -14 5 -12" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
    <path d="M -26 2 H 16 C 24 2 24 12 16 12 C 11 12 9 8 11 6" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="-16" cy="14" r="5" fill="#f7a8b8"/>
    <circle cx="0" cy="-16" r="4.5" fill="#f7a8b8"/>
  </g>`;
}

function typhoonIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="10" fill="none" stroke="${C.blueUi}" stroke-width="4"/>
    <path d="M 8 -6 C 18 -14 22 -22 14 -24 M -8 6 C -18 14 -22 22 -14 24" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function calendarJanIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="-18" width="40" height="38" rx="5" fill="#fffaf0" stroke="#4a3529" stroke-width="3.2"/>
    <rect x="-20" y="-18" width="40" height="12" rx="4" fill="${C.redUi}"/>
    <text x="0" y="10" text-anchor="middle" font-size="16" font-weight="900" fill="${C.ink}">1/1</text>
  </g>`;
}

function fishingBoatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -24 4 H 24 L 16 16 H -16 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 0 4 V -18 L 16 -4 H 0" fill="#fffaf0" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <path d="M -26 20 Q -13 13 0 20 Q 13 13 26 20" fill="none" stroke="${C.blueUi}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function sakuraBlossomIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-12" r="8" fill="#fbc4d2" stroke="#d96b86" stroke-width="2.5"/>
    <circle cx="11" cy="-3" r="8" fill="#fbc4d2" stroke="#d96b86" stroke-width="2.5"/>
    <circle cx="7" cy="10" r="8" fill="#fbc4d2" stroke="#d96b86" stroke-width="2.5"/>
    <circle cx="-7" cy="10" r="8" fill="#fbc4d2" stroke="#d96b86" stroke-width="2.5"/>
    <circle cx="-11" cy="-3" r="8" fill="#fbc4d2" stroke="#d96b86" stroke-width="2.5"/>
    <circle cx="0" cy="0" r="5" fill="${C.gold}"/>
  </g>`;
}

function warmSunIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="13" fill="${C.gold}" stroke="${C.ochre}" stroke-width="3"/>
    <path d="M 0 -23 V -17 M 0 17 V 23 M -23 0 H -17 M 17 0 H 23 M -16 -16 L -12 -12 M 12 12 L 16 16 M -16 16 L -12 12 M 12 -12 L 16 -16" stroke="${C.redUi}" stroke-width="3" stroke-linecap="round"/>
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
      text(-45, 14, '春一番（はるいちばん）', { size: 54, w: 900, fill: C.accent, ls: 0.03 }) +
      text(0, 108, '1年でいちばん強い風なの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(springWindIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 210, 815, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 31 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「はるいちばん」とは どんな かぜ？', { fill: C.accent, size: 32, pad: 32 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '1年で一番強い台風', sub: 'チャンピオン の かぜ？', icon: typhoonIcon(0, -48, 0.98) },
      { n: '2', title: '冬の終わりに初めて吹く南風', sub: 'ぽかぽか はる の あいず！', icon: springWindIcon(0, -48, 0.98) },
      { n: '3', title: '1月1日に吹く風', sub: 'おしょうがつ の かぜ？', icon: calendarJanIcon(0, -48, 0.98) },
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
        text(0, 62, c.title, { size: 23, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：その年「1番目」の暖かい南風（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('冬の終わりに「1番目」に吹く暖かい南風だから春一番！', { fill: C.blueUi, size: 29, pad: 26 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('南からぽかぽか強い風がビューッ！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        springWindIcon(0, -14, 1.42) +
        text(0, 92, 'その年「1番目」の春の南風！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'つよさ の 1ばん じゃ なく はる の だい1ごう の いみ だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('気温がぐんと上がって春の合図！', { fill: C.accent, size: 24, pad: 18 }), { x: 0, y: -136 }) +
        warmSunIcon(0, -14, 1.42) +
        text(0, 92, '春がもうすぐ届くうれしいサイン！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ふゆ の さむさ が ゆるんで ぽかぽか に なる あいず なんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 30 });
    return o;
  }
});

// ---------- 5. 深掘り：長崎の海の漁師さんたちの言葉（sea） ----------
SCENES.push({
  id: 'sea',
  draw(t) {
    let o = paperBg();
    o += pop(badge('もともとは長崎の海の漁師さんたちの注意の言葉！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 長崎の海の漁師さん発祥！', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -136 }) +
        fishingBoatIcon(0, -14, 1.42) +
        text(0, 92, '急に波が高くなる強い風に注意！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'うみ で「き を つけよう！」と よびあって いた ことば だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 暖かいけど強風に気をつけて！', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -136 }) +
        springWindIcon(0, -14, 1.42) +
        text(0, 92, '帽子や飛ばされやすいものに注意！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 140, 'あたたかい けれど ビューッと つよい から き を つけようね', { size: 19, w: 700, fill: C.muted });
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
        g(badge('「春二番」「春三番」もあるよ！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        springWindIcon(0, -16, 1.42) +
        text(0, 92, '北海道・東北は発表がないことも', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'ちいき に よって はっぴょう の ルール が ちがうんだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('北風から南風へのバトンタッチ！', { fill: C.blueUi, size: 24, pad: 18 }), { x: 0, y: -145 }) +
        sakuraBlossomIcon(0, -16, 1.42) +
        text(0, 92, '冬から春への季節の切り替わり！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'かぜ の むき で きせつ の へんか が わかる のは おもしろいね', { size: 19, w: 700, fill: C.muted });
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
        springWindIcon(-425, 0, 0.88) +
        text(70, 4, '「ふゆの おわりに はじめてふく みなみかぜ」でした！', { size: 29, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['春の南風第1号', C.accent],
        ['長崎の漁師の言葉', C.blueUi],
        ['季節のバトンタッチ', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'はるが ちかづいたら、かぜを ほっぺで かんじてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          springWindIcon(0, -56, 1.32) +
          text(0, 62, '① 風の温かさを感じてみよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'つめたかった かぜ が ぽかぽか に かわる しゅんかん！', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          sakuraBlossomIcon(0, -56, 1.32) +
          text(0, 62, '② もうすぐ桜の季節だよ！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'はる の おとずれ を みつけて わくわく しよう！', { size: 21, w: 700, fill: C.muted });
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
