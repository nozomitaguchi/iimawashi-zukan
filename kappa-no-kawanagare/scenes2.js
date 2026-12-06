// ------------------------------------------------------------
// 河童（かっぱ）の川流れ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function kappaRiverIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-2" r="18" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.5"/>
    <ellipse cx="0" cy="-18" rx="12" ry="5" fill="#fffaf0" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="-6" cy="-2" r="2.5" fill="#4a3529"/>
    <circle cx="6" cy="-2" r="2.5" fill="#4a3529"/>
    <polygon points="-5,5 5,5 0,11" fill="${C.gold}" stroke="#4a3529" stroke-width="2" stroke-linejoin="round"/>
    <path d="M -30 20 Q -15 13 0 20 Q 15 27 30 20" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

function cucumberRiverIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="-4" rx="22" ry="9" transform="rotate(-15)" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-8" cy="-4" r="2" fill="${C.greenSoft}"/>
    <circle cx="4" cy="-7" r="2" fill="${C.greenSoft}"/>
    <path d="M -28 18 Q -14 11 0 18 Q 14 25 28 18" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function alertCarefulIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-26 26,20 -26,20" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="4" stroke-linejoin="round"/>
    <line x1="0" y1="-10" x2="0" y2="5" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="0" cy="13" r="3" fill="${C.redUi}"/>
  </g>`;
}

function bicycleCareIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-18" cy="12" r="11" fill="none" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="18" cy="12" r="11" fill="none" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -18 12 L -4 -6 H 12 L 18 12 M -4 -6 L 4 12 H -18" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="12" y1="-6" x2="16" y2="-14" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function carefulStarIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="24" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4"/>
    <path d="M -10 1 L -2 10 L 13 -8" fill="none" stroke="${C.accent}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function monkeyTreeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-16" cy="-4" r="7" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="16" cy="-4" r="7" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="0" cy="0" r="18" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="0" cy="4" rx="13" ry="10" fill="${C.goldSoft}"/>
    <circle cx="-5" cy="-1" r="2.2" fill="#4a3529"/>
    <circle cx="5" cy="-1" r="2.2" fill="#4a3529"/>
    <path d="M -5 7 Q 0 11 5 7" fill="none" stroke="#4a3529" stroke-width="2.5" stroke-linecap="round"/>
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
      text(-45, 14, '河童の川流れ', { size: 62, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, '泳ぎの名人なのに流されちゃうの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(kappaRiverIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1710, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「かっぱの かわながれ」は どんな いみ？', { fill: C.accent, size: 32, pad: 32 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '河童が川ですいすい遊ぶ', sub: 'たのしく およぎ たいかい？', icon: kappaRiverIcon(0, -48, 0.98) },
      { n: '2', title: 'きゅうりを川に流すこと', sub: 'だいすきな おやつ？', icon: cucumberRiverIcon(0, -48, 0.98) },
      { n: '3', title: '得意なことでも油断すると失敗', sub: 'じょうず でも きをつけて！', icon: alertCarefulIcon(0, -48, 0.98) },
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
        text(0, 62, c.title, { size: 24, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：泳ぎ名人の河童でも油断すると流される（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('泳ぎの名人のカッパでも、油断すると流されちゃう！', { fill: C.blueUi, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('泳ぎの名人でも油断はキケン！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        kappaRiverIcon(0, -14, 1.42) +
        text(0, 92, '急な流れに 流されちゃうことも！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'みず の めいじん の カッパ でも ゆだん すると あぶないね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('上手な人でも油断禁物！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        alertCarefulIcon(0, -14, 1.42) +
        text(0, 92, '「慣れた時こそ気をつけて！」', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'じょうず な とき ほど ゆだん しちゃ だめ なんだね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1740, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 5. 深掘り：できるからこそ丁寧に（careful） ----------
SCENES.push({
  id: 'careful',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「できるからこそ、しっかり丁寧に！」が本物の名人！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 慣れた自転車も油断すると…', { fill: C.ochre, color: '#fff', size: 25, pad: 20 }), { x: 0, y: -136 }) +
        bicycleCareIcon(0, -14, 1.42) +
        text(0, 92, '「簡単だ！」と思うと転びやすい！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'いつも できる こと ほど き を つけよう ね', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② いつも丁寧にやるのがコツ！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        carefulStarIcon(0, -14, 1.42) +
        text(0, 92, '丁寧さで かっこいい名人に！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'できる から こそ しっかり やる の が めいじん の コツ だよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 32 });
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
        g(badge('「猿も木から落ちる」も仲間！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        monkeyTreeIcon(0, -16, 1.42) +
        text(0, 92, '名人の失敗たとえは仲間が多い！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'おなじ いみ の ゆうめいな ことわざ と いっしょ に おぼえよう', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('「陸（おか）に上がった河童」！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        kappaRiverIcon(0, -16, 1.42) +
        text(0, 92, '得意な場所を離れると力が出ない！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'カッパ の ことわざ は にほん に いくつ も あるんだよ', { size: 20, w: 700, fill: C.muted });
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
        text(-565, 4, '3', { size: 58, w: 900, fill: '#fff' }) +
        alertCarefulIcon(-425, 0, 0.88) +
        text(70, 4, '「とくいな ことでも ゆだん すると しっぱい する」でした！', { size: 29, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['泳ぎ名人も油断禁物', C.accent],
        ['できる時こそ丁寧に', C.blueUi],
        ['猿も木から落ちるも仲間', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'じぶんが とくいな ことほど、きょうは ていねいに やってみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          carefulStarIcon(0, -56, 1.32) +
          text(0, 62, '① 得意なことほど丁寧に！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ひとつ ひとつ ていねい に やって みようね', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          kappaRiverIcon(0, -56, 1.32) +
          text(0, 62, '② もっときれいに仕上がるよ！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'ゆだん せず に やる と かっこいい めいじん だね！', { size: 22, w: 700, fill: C.muted });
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
