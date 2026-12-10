// ------------------------------------------------------------
// てんぷら の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function shrimpTempuraIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -20 8 C -16 -12 8 -18 18 -6 C 24 0 18 10 6 12 C -4 14 -14 14 -20 8 Z" fill="${C.gold}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="16,-4 26,-12 24,2" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="-6" cy="-1" r="2.5" fill="${C.ochre}"/>
    <circle cx="4" cy="2" r="2.5" fill="${C.ochre}"/>
  </g>`;
}
function cloudFluffIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 12 L 18 12 C 25 12 25 -2 15 -3 C 14 -15 -4 -17 -10 -7 C -22 -8 -26 12 -18 12 Z" fill="#fff" stroke="${C.blueUi}" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}
function sunnySkyIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="12" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <path d="M 0 -22 L 0 -16 M 0 16 L 0 22 M -22 0 L -16 0 M 16 0 L 22 0 M -15 -15 L -11 -11 M 15 -15 L 11 -11 M -15 15 L -11 11 M 15 15 L 11 11" stroke="${C.redUi}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}
function nanbanShipIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 8 L 22 8 L 15 20 L -15 20 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <line x1="0" y1="-20" x2="0" y2="8" stroke="#4a3529" stroke-width="3.2"/>
    <path d="M 0 -18 Q 16 -8 0 4 Z" fill="#fff" stroke="#4a3529" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M -16 -12 L 0 -15 L 0 -1 Z" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="2.4" stroke-linejoin="round"/>
  </g>`;
}
function calendarFishIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="-16" width="40" height="34" rx="5" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <rect x="-20" y="-16" width="40" height="10" rx="4" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.6"/>
    <ellipse cx="-2" cy="5" rx="10" ry="6" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="2.4"/>
    <polygon points="7,5 14,0 14,10" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2"/>
  </g>`;
}
function crispyBowlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 0 L 22 0 C 20 18 -20 18 -22 0 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="-6" cy="-4" rx="10" ry="6" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
    <ellipse cx="8" cy="-5" rx="9" ry="5" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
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
      text(-45, 14, 'てんぷら の ひみつ', { size: 56, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'じつはポルトガル語からきたってホント？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(shrimpTempuraIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1720, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「てんぷら」の ゆらいで ゆうめいなのは どれ？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const introO = win(t, 0.35, cue(1) - 0.25, 0.3);
    if (introO > 0) {
      o += g(card(720, 310, { fill: '#fff', stroke: C.accentSoft, sw: 5 }) +
        shrimpTempuraIcon(-145, -10, 2.4) + nanbanShipIcon(145, -10, 2.4) +
        g(bubble(130, 100, '？', { size: 64, fill: C.goldSoft, color: C.redUi }), { x: 280, y: -110 }) +
        text(0, 105, 'どこから きた ことば かな？', { size: 34, w: 900, fill: C.muted }), { x: 960, y: 475, o: introO });
    }
    const choices = [
      { n: '1', title: '空の雲みたいにふわふわ', sub: 'おそら の てん の くも？', icon: cloudFluffIcon(0, -48, 0.98) },
      { n: '2', title: '晴れた日だけ作る料理', sub: 'いい てんき の ひ 限定？', icon: sunnySkyIcon(0, -48, 0.98) },
      { n: '3', title: 'ポルトガルから来た言葉', sub: 'ふね で うみ を こえて！', icon: nanbanShipIcon(0, -48, 0.98) }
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

// ---------- 4. 由来・しくみ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('約400年前の南蛮貿易で伝わった言葉が有名！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('ポルトガルから船で伝来！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        nanbanShipIcon(0, -14, 1.48) +
        text(0, 92, '「テンペロ」「テンポラ」説が有名', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ちょうみ・いのりのひ を さす ことば が もと と いわれるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('魚や野菜を揚げて食べた！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        calendarFishIcon(0, -14, 1.48) +
        text(0, 92, 'お肉の代わりに魚介と野菜！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'いのり の ひ に たべた あげもの が ヒント に なったんだよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（nanban） ----------
SCENES.push({
  id: 'nanban',
  draw(t) {
    let o = paperBg();
    o += pop(badge('世界との出会いから日本の人気グルメへ！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 江戸の屋台で大ブーム！', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        shrimpTempuraIcon(0, -14, 1.48) +
        text(0, 92, 'サクサク揚げたてが大人気！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'えど の まち で みんな が たのしむ めいぶつ に なったよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 外国語が日本語にへんしん！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        crispyBowlIcon(0, -14, 1.48) +
        text(0, 92, 'パンやカステラと同じ仲間！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'がいこく から きた ことば が じぶんたち の 文化 に なったね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('K', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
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
        g(badge('語源にはいろいろな諸説あり！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        nanbanShipIcon(0, -16, 1.48) +
        text(0, 92, 'ポルトガル語説・スペイン語説など', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'ひとつ に きめきれず たくさん の おもしろい せつ が あるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('「天麩羅」の当て字の逸話も！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        shrimpTempuraIcon(0, -16, 1.48) +
        text(0, 92, '江戸の作家が広めたともいわれる', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'もじ の あそび で にほん らしく たのしんだ 歴史 が あるんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 470, s: k2 });
    }
    o += pop(owl(t, { holdBook: true }), t, 0.4, 1745, 845, { s: 0.54 });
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
        nanbanShipIcon(-425, 0, 0.88) +
        text(70, 4, '「ポルトガルから伝わった言葉から」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['南蛮貿易で伝来', C.accent],
        ['テンペロ・テンポラ説', C.blueUi],
        ['江戸の屋台で大人気', C.ochre]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'てんぷらを たべる とき、サクサクの ひみつを かぞくに はなしてみよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          shrimpTempuraIcon(0, -56, 1.32) +
          text(0, 62, '① サクサクの衣をよく見よう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'えび や やさい が カラッと あがって おいしいね！', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          nanbanShipIcon(0, -56, 1.32) +
          text(0, 62, '② 船で来たお話クイズを出そう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'ポルトガル から きた かも しれないよ と つたえてみよう！', { size: 20, w: 700, fill: C.muted });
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
  const capMax = L ? Math.max(...L.text.split('\n').map(x => x.length)) : 0;
  capEl.style.fontSize = capMax > 28 ? Math.floor(1552 / (capMax * 1.04)) + 'px' : '';
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
