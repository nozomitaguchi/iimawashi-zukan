// ------------------------------------------------------------
// おやすみなさいのひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function crescentMoonIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 10 -38 A 38 38 0 1 0 38 22 A 28 28 0 1 1 10 -38 Z" fill="${C.yellow}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="28" cy="-24" r="6" fill="${C.ochre}"/>
    <circle cx="40" cy="-6" r="4.5" fill="${C.blueUi}"/>
  </g>`;
}

function futonBedIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-52" y="-12" width="104" height="52" rx="14" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="5"/>
    <rect x="-42" y="-26" width="38" height="22" rx="9" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -52 10 H 52" stroke="${C.blueUi}" stroke-width="6"/>
    <text x="26" y="-26" font-size="24" font-weight="900" fill="${C.blueUi}">Zzz</text>
  </g>`;
}

function alarmClockIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-26" cy="-28" r="14" fill="${C.redUi}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="26" cy="-28" r="14" fill="${C.redUi}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="4" r="34" fill="#fff" stroke="#4a3529" stroke-width="5"/>
    <line x1="0" y1="4" x2="0" y2="-14" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <line x1="0" y1="4" x2="14" y2="8" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function outdoorBallIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="36" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="5"/>
    <path d="M -32 -12 Q 0 12 32 -12 M -32 14 Q 0 -10 32 14" fill="none" stroke="${C.accent}" stroke-width="6"/>
  </g>`;
}

function batteryChargeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-46" y="-26" width="84" height="52" rx="10" fill="#fff" stroke="#4a3529" stroke-width="5"/>
    <rect x="38" y="-12" width="12" height="24" rx="4" fill="#4a3529"/>
    <rect x="-36" y="-16" width="18" height="32" rx="4" fill="${C.accent}"/>
    <rect x="-12" y="-16" width="18" height="32" rx="4" fill="${C.accent}"/>
    <rect x="12" y="-16" width="18" height="32" rx="4" fill="${C.yellow}"/>
  </g>`;
}

function treeRestIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="6" y="4" width="16" height="36" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="14" cy="-16" r="28" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="5"/>
    <circle cx="-26" cy="-4" r="13" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -40 40 C -40 16 -12 16 -12 40 Z" fill="${C.redSoft}" stroke="#4a3529" stroke-width="4.5"/>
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
      text(-40, 14, 'おやすみなさい の ひみつ', { size: 68, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「やすみなさい」って いうのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(crescentMoonIcon(0, 0, 1.05), { x: 1475, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1615, y: 205, s: kMotif });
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
    o += pop(badge('3たくクイズ：「おやすみなさい」の もとの きもちは？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'ゆっくり やすめてね', sub: 'おつかれさま の きもち！', icon: futonBedIcon(0, -52, 1.02) },
      { n: '2', title: 'はやく おきてね！', sub: 'めざまし の あいさつ？', icon: alarmClockIcon(0, -52, 1.02) },
      { n: '3', title: 'おそとで あそぼう', sub: 'これから げんきに あそぶ？', icon: outdoorBallIcon(0, -52, 1.02) },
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
        text(0, 62, c.title, { size: 34, w: 900, fill: C.ink }) +
        text(0, 118, c.sub, { size: 25, w: 700, fill: C.muted });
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

// ---------- 4. 由来：お＋休む＋なさい（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「お」＋「休む」＋「なさい」＝ ねぎらい の あいさつ！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('ことば の しくみ！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('お', { fill: C.ochre, color: '#fff', size: 36, pad: 20 }), { x: -200, y: -22 }) +
        text(-135, -20, '＋', { size: 36, w: 900, fill: C.blueUi }) +
        g(badge('やすむ', { fill: C.blueUi, size: 34, pad: 22 }), { x: -25, y: -22 }) +
        text(92, -20, '＋', { size: 36, w: 900, fill: C.blueUi }) +
        g(badge('なさい', { fill: C.accent, size: 34, pad: 22 }), { x: 205, y: -22 }) +
        text(0, 88, '「ゆっくり からだを やすめてね！」', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, 'がんばった あいて を おもいやる ことば だよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('ねる とき だけじゃなかった！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        crescentMoonIcon(0, -22, 1.32) +
        text(0, 88, 'おしごと の あと にも つかったよ', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, '「きょうも おつかれさま」の やさしい さいん', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 5. ぐっすり眠るひみつ（sleep） ----------
SCENES.push({
  id: 'sleep',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ぐっすり ねむる のは、げんき の じゅうでん！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('からだ と あたま の じゅうでん', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        batteryChargeIcon(0, -20, 1.35) +
        text(0, 88, 'つかれ を とって 100% に！', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'ねている あいだ に からだ が げんき を とりもどす', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('すくすく せいちょう パワー！', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        futonBedIcon(0, -20, 1.32) +
        text(0, 88, 'せも のびて、あしたも ニコニコ！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'よく ねむる と まいにち が もっと たのしく なるよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 40 });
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
        g(badge('かんじ「休」の ひみつ！', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        treeRestIcon(0, -22, 1.35) +
        text(0, 92, '「人」＋「木」＝ 木かげ で 休む！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 142, 'あつい ひ に 木 の そば で ひとやすみ する すがた', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('えいご の あいさつ！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        g(badge('Good night !', { fill: C.blueUi, size: 46, pad: 38 }), { x: 0, y: -22 }) +
        text(0, 92, '「よい よる を すごしてね！」', { size: 33, w: 900, fill: C.ink }) +
        text(0, 142, 'せかい じゅう に あたたかい よる の あいさつ が あるよ', { size: 22, w: 700, fill: C.muted });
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
        futonBedIcon(-425, 0, 0.85) +
        text(70, 4, '「ゆっくり からだを やすめてね！」でした！', { size: 40, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['お＋休む＋なさい', C.accent],
        ['元気の充電タイム', C.blueUi],
        ['人＋木＝木かげで休む', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'こんや は「きょうも ありがとう、おやすみなさい」って いってみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          crescentMoonIcon(0, -64, 1.25) +
          text(0, 62, '①「ありがとう、おやすみ」', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'かぞく に やさしい ことば を おくろう！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          batteryChargeIcon(0, -64, 1.25) +
          text(0, 62, '② ぐっすり ねて げんき充電', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'あした も えがお で おはよう しよう！', { size: 25, w: 700, fill: C.muted });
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
