// ------------------------------------------------------------
// かわいい子には旅をさせよ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function homeSafeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-24,0 0,-22 24,0" fill="${C.redUi}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <rect x="-18" y="0" width="36" height="22" rx="3" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-6" y="7" width="12" height="15" rx="2" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}
function backpackRoadIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-16" y="-12" width="32" height="32" rx="8" fill="${C.accent}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -8 -12 C -8 -22 8 -22 8 -12" fill="none" stroke="#4a3529" stroke-width="3.2"/>
    <rect x="-10" y="2" width="20" height="12" rx="4" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="18" cy="-16" r="5" fill="${C.gold}" stroke="#4a3529" stroke-width="2"/>
  </g>`;
}
function souvenirIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-8" width="36" height="26" rx="4" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3"/>
    <line x1="0" y1="-8" x2="0" y2="18" stroke="${C.redUi}" stroke-width="4.5"/>
    <line x1="-18" y1="5" x2="18" y2="5" stroke="${C.redUi}" stroke-width="4.5"/>
    <path d="M 0 -8 C -10 -20 -16 -10 0 -8 C 16 -10 10 -20 0 -8" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.2"/>
  </g>`;
}
function levelUpIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="8" width="12" height="12" rx="2" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="2.8"/>
    <rect x="-6" y="-2" width="12" height="22" rx="2" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="2.8"/>
    <rect x="10" y="-12" width="12" height="32" rx="2" fill="${C.accent}" stroke="#4a3529" stroke-width="2.8"/>
    <polygon points="16,-24 19,-18 25,-18 20,-14 22,-8 16,-12 10,-8 12,-14 7,-18 13,-18" fill="${C.gold}" stroke="#4a3529" stroke-width="1.8"/>
  </g>`;
}
function edoTravelerIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -24 -2 Q 0 -24 24 -2 Z" fill="${C.gold}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="0" cy="8" r="9" fill="#f5d2b8" stroke="#4a3529" stroke-width="2.8"/>
    <line x1="18" y1="-6" x2="22" y2="22" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}
function firstErrandIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -16 -6 L 16 -6 L 20 20 L -20 20 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <path d="M -8 -6 C -8 -18 8 -18 8 -6" fill="none" stroke="#4a3529" stroke-width="3.2"/>
    <circle cx="0" cy="7" r="6" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="2.2"/>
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
      rubyText(-45, 22, 'かわいい子には旅をさせよ', 'かわいい こ には たび を させよ', { size: 52, rubySize: 24, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして大切な子どもを旅に出すのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(backpackRoadIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：どうして だいじな こに たびを させるの？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const introO = win(t, 0.35, cue(1) - 0.25, 0.3);
    if (introO > 0) {
      o += g(card(720, 310, { fill: '#fff', stroke: C.accentSoft, sw: 5 }) +
        homeSafeIcon(-160, -10, 2.4) + text(0, -10, '→', { size: 62, w: 900, fill: C.accent }) +
        backpackRoadIcon(160, -10, 2.4) + g(bubble(130, 100, '？', { size: 64, fill: C.goldSoft, color: C.redUi }), { x: 280, y: -110 }) +
        text(0, 105, 'どうして たびに だすのかな？', { size: 34, w: 900, fill: C.muted }), { x: 960, y: 475, o: introO });
    }
    const choices = [
      { n: '1', title: 'おみやげを買ってくる', sub: 'とおく の おみせ へ？', icon: souvenirIcon(0, -48, 0.98) },
      { n: '2', title: 'おうちがせまいから', sub: 'いっしょ に すめない？', icon: homeSafeIcon(0, -48, 0.98) },
      { n: '3', title: '経験してたくましく育つ', sub: 'じぶん の ちから で！', icon: backpackRoadIcon(0, -48, 0.98) }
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
    o += pop(badge('安心ゾーンから一歩ふみだして経験で育つ！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('おうちの中は安心ゾーン！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        homeSafeIcon(0, -14, 1.48) +
        text(0, 92, 'いつでも守ってもらえて安心', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'おとな が なんでも たすけて くれる あたたかい ばしょ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('一歩外へ出ると新しい発見！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        backpackRoadIcon(0, -14, 1.48) +
        text(0, 92, '自分で考えて乗りこえる力に！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'たくさんの はじめて に であって こころ が そだつよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（levelup） ----------
SCENES.push({
  id: 'levelup',
  draw(t) {
    let o = paperBg();
    o += pop(badge('小さな挑戦を重ねてどんどんレベルアップ！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① できることが増えていく！', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        levelUpIcon(0, -14, 1.48) +
        text(0, 92, '挑戦するたびにレベルアップ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'こまった とき も じぶん で かんがえる ちから が つくよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 大事だからこそ応援する！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        firstErrandIcon(0, -14, 1.48) +
        text(0, 92, '「やってごらん！」のやさしい願い', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'かわいがる だけじゃなく そだつ ちから を しんじるんだよ', { size: 19, w: 700, fill: C.muted });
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
        g(badge('昔の旅はぜんぶ自分の足で！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        edoTravelerIcon(0, -16, 1.48) +
        text(0, 92, 'スマホも電車もない大冒険！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'みち を きいたり やど を さがしたり じぶん で すすんだんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('旅はいちばんの成長チャンス！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        levelUpIcon(0, -16, 1.48) +
        text(0, 92, '江戸時代から伝わる子育ての知恵', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'そと の せかい を しる こと が たくましさ に つながったよ', { size: 19, w: 700, fill: C.muted });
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
        backpackRoadIcon(-425, 0, 0.88) +
        text(70, 4, '「いろいろな経験をしてたくましく育つため」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['安心ゾーンから一歩', C.accent],
        ['経験でレベルアップ', C.blueUi],
        ['昔の旅は大冒険', C.ochre]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'まいにちの なかで、ちいさな「ひとりの ぼうけん」に ちょうせん してみよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          firstErrandIcon(0, -56, 1.32) +
          text(0, 62, '① 自分でできることを1つ！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'くつを そろえたり じゅんび を やってみよう！', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          levelUpIcon(0, -56, 1.32) +
          text(0, 62, '② できたら大きくガッツポーズ！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'ちいさな ちょうせん が おおきな じしん に なるよ！', { size: 20, w: 700, fill: C.muted });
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
