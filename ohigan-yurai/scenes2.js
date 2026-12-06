// ------------------------------------------------------------
// お彼岸（おひがん）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function dayNightIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="20" fill="${C.gold}" stroke="#4a3529" stroke-width="3.2"/>
    <path d="M 0 -20 A 20 20 0 0 1 0 20 Z" fill="#2e4a6e" stroke="#4a3529" stroke-width="3.2"/>
    <circle cx="-8" cy="0" r="4" fill="#fffaf0"/>
    <circle cx="8" cy="-4" r="3" fill="${C.gold}"/>
  </g>`;
}

function longSunIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="14" fill="${C.gold}" stroke="${C.ochre}" stroke-width="3.2"/>
    <path d="M 0 -22 V -17 M 0 17 V 22 M -22 0 H -17 M 17 0 H 22 M -15 -15 L -12 -12 M 12 12 L 15 15" stroke="${C.ochre}" stroke-width="3.2" stroke-linecap="round"/>
  </g>`;
}

function snowFlakeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -20 V 20 M -20 0 H 20 M -14 -14 L 14 14 M 14 -14 L -14 14" stroke="${C.blueUi}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="5" fill="#fff" stroke="${C.blueUi}" stroke-width="2.5"/>
  </g>`;
}

function ohagiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="12" rx="24" ry="8" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="2.8"/>
    <ellipse cx="-8" cy="2" rx="11" ry="9" fill="#6b3e2e" stroke="#4a3529" stroke-width="3"/>
    <ellipse cx="9" cy="4" rx="11" ry="9" fill="#d9a84e" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function higanbanaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="22" x2="0" y2="-4" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
    <path d="M 0 -4 C -16 -14 -20 -4 -14 4 M 0 -4 C -12 -20 -2 -22 0 -10 M 0 -4 C 12 -20 2 -22 0 -10 M 0 -4 C 16 -14 20 -4 14 4" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="0" cy="-4" r="4" fill="${C.redUi}"/>
  </g>`;
}

function eveningClockIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="20" fill="#fffaf0" stroke="${C.ochre}" stroke-width="3.5"/>
    <line x1="0" y1="0" x2="0" y2="-12" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="10" y2="6" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="0" cy="0" r="3" fill="#4a3529"/>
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
      text(-45, 14, 'お彼岸（おひがん）', { size: 56, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして春と秋に2回あるのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(dayNightIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「おひがん」の まんなかの ひ の とくちょうは？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '昼と夜がほぼ同じ長さ', sub: 'おひさま が まひがし から！', icon: dayNightIcon(0, -48, 0.98) },
      { n: '2', title: '1年で一番昼が長い日', sub: 'おひる が とっても ながい？', icon: longSunIcon(0, -48, 0.98) },
      { n: '3', title: '雪がかならず降る日', sub: 'ふゆ の きせつ なの？', icon: snowFlakeIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：春分・秋分を真ん中にした7日間（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('春分・秋分を真ん中にした7日間が「お彼岸」だよ！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('太陽が真東から昇るころ！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        dayNightIcon(0, -14, 1.45) +
        text(0, 92, '昼と夜がほぼ同じ長さになる！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'しゅんぶん と しゅうぶん を まんなか に した 7かかん だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('ご先祖さまに「ありがとう」の日！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        ohagiIcon(0, -14, 1.45) +
        text(0, 92, '感謝の心を伝える日本の行事！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'おはかまいり を したり おはぎ を たべたり するんだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 995, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 27 });
    return o;
  }
});

// ---------- 5. 深掘り：暑さ寒さも彼岸まで（season） ----------
SCENES.push({
  id: 'season',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「暑さ寒さも彼岸まで」季節の変わり目のサイン！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 春のお彼岸（3月ごろ）', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -136 }) +
        text(0, -14, '寒さ → ぽかぽか', { size: 48, w: 900, fill: C.accent }) +
        text(0, 92, '冬の寒さがやわらぐころ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'あたたかい はる が すぐ そこ に やって くる サイン だね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 秋のお彼岸（9月ごろ）', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        text(0, -14, '暑さ → すずしい', { size: 48, w: 900, fill: C.blueUi }) +
        text(0, 92, '夏の暑さがやわらぐころ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'きせつ が すごしやすく かわる すてき な めやす なんだよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1735, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 29 });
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
        g(badge('「彼岸」はご先祖さまの世界！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        ohagiIcon(0, -16, 1.45) +
        text(0, 92, '自然とご先祖さまを大切にする文化', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'むこうぎし に ある やすらかな せかい を「ひがん」と いうよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('秋に咲く赤い「彼岸花」！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        higanbanaIcon(0, -16, 1.48) +
        text(0, 92, 'お彼岸ごろにぴったり咲く花！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'あき の おひがん の ころ に あかく きれいに さくんだね', { size: 20, w: 700, fill: C.muted });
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
        dayNightIcon(-425, 0, 0.88) +
        text(70, 4, '「昼と夜の長さがほぼ同じになるころ」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['春分・秋分の7日間', C.accent],
        ['暑さ寒さも彼岸まで', C.blueUi],
        ['ご先祖さまに感謝', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ゆうがたに そらが くらく なる じかんを みてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          eveningClockIcon(0, -56, 1.32) +
          text(0, 62, '① 暗くなる時間をチェック！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'ゆうがた の そら の いろ と とけい を みて みよう', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          dayNightIcon(0, -56, 1.32) +
          text(0, 62, '② 春と秋の変化を感じよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'はる は ひる が ながく、あき は よる が ながく かわるよ！', { size: 19, w: 700, fill: C.muted });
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
