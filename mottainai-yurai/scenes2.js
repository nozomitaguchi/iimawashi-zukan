// ------------------------------------------------------------
// もったいないのひみつ（No.041）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function earthIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="46" fill="#5da9d6" stroke="#4a3529" stroke-width="5"/>
    <path d="M -28 -26 Q -6 -32 4 -12 Q 16 0 -2 14 Q -18 24 -32 4 Q -36 -14 -28 -26 Z" fill="#63b56c"/>
    <path d="M 16 -24 Q 34 -18 36 4 Q 24 20 12 10 Q 8 -6 16 -24 Z" fill="#63b56c"/>
    <path d="M -8 24 Q 8 20 18 34 Q 2 44 -14 38 Z" fill="#63b56c"/>
    <circle cx="-14" cy="-2" r="4" fill="#4a3529"/><circle cx="14" cy="-2" r="4" fill="#4a3529"/>
    <path d="M -10 12 Q 0 21 10 12" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function sproutGemIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="50" fill="${C.goldSoft}"/>
    <path d="M 0 34 V -6" stroke="#3f8f4a" stroke-width="7" stroke-linecap="round"/>
    <path d="M 0 6 C -34 2 -40 -26 -10 -24 C -2 -22 0 -6 0 6 Z" fill="#63b56c" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M 0 -2 C 34 -6 40 -34 10 -32 C 2 -30 0 -14 0 -2 Z" fill="#82cc7c" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-34" cy="-30" r="5" fill="${C.gold}"/>
    <circle cx="36" cy="-22" r="4.5" fill="${C.gold}"/>
    <path d="M 28 -42 L 28 -30 M 22 -36 L 34 -36" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function taikoDrumIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="6" rx="44" ry="36" fill="${C.redUi}" stroke="#4a3529" stroke-width="5"/>
    <ellipse cx="0" cy="-6" rx="42" ry="18" fill="#fff5d6" stroke="#4a3529" stroke-width="5"/>
    <circle cx="-26" cy="-6" r="3" fill="#4a3529"/><circle cx="26" cy="-6" r="3" fill="#4a3529"/>
    <circle cx="0" cy="-16" r="3" fill="#4a3529"/><circle cx="0" cy="4" r="3" fill="#4a3529"/>
    <line x1="-38" y1="-34" x2="-6" y2="-10" stroke="#c89250" stroke-width="8" stroke-linecap="round"/>
    <line x1="38" y1="-34" x2="6" y2="-10" stroke="#c89250" stroke-width="8" stroke-linecap="round"/>
  </g>`;
}

function heavyBoxIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-44" y="-26" width="88" height="68" rx="8" fill="#d9a86c" stroke="#4a3529" stroke-width="5"/>
    <line x1="-44" y1="-6" x2="44" y2="-6" stroke="#4a3529" stroke-width="4"/>
    <rect x="-12" y="-26" width="24" height="28" fill="#f3d4a0" stroke="#4a3529" stroke-width="4"/>
    <path d="M -24 -44 L -16 -32 M 24 -44 L 16 -32 M 0 -48 L 0 -34" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function riceBowlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -38 -6 C -34 -34 34 -34 38 -6 Z" fill="#fff" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -46 -6 Q -42 36 0 36 Q 42 36 46 -6 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="5"/>
    <rect x="-18" y="34" width="36" height="9" rx="4" fill="#3a6a8a" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-12" cy="-16" r="3" fill="#e6dcc6"/><circle cx="10" cy="-18" r="3" fill="#e6dcc6"/><circle cx="0" cy="-12" r="3" fill="#e6dcc6"/>
  </g>`;
}

function ecoSwitchIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-24" cy="-6" r="24" fill="${C.yellow}" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-33" y="16" width="18" height="12" rx="4" fill="#a8b4bd" stroke="#4a3529" stroke-width="4"/>
    <path d="M -24 -42 V -34 M -54 -6 H -46 M -46 -28 L -40 -22 M -2 -28 L -8 -22" stroke="${C.gold}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 30 -32 C 12 -4 10 22 30 28 C 50 22 48 -4 30 -32 Z" fill="#5da9d6" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="23" cy="2" rx="4" ry="8" fill="#fff" opacity="0.55"/>
  </g>`;
}

function heartRespectIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="52" fill="${C.redSoft}"/>
    <path d="M 0 30 C -40 4 -46 -30 -20 -38 C -6 -42 0 -28 0 -20 C 0 -28 6 -42 20 -38 C 46 -30 40 4 0 30 Z"
      fill="${C.redUi}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="-38" cy="-30" r="5" fill="${C.gold}"/><circle cx="38" cy="-26" r="5" fill="${C.gold}"/>
  </g>`;
}

// ---------- 2. 導入（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    const kCard = back(clamp((t - 0.4) / 0.6));
    o += g(
      card(1160, 320, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことば', { fill: C.gold, size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-110, -42, 'もっ', { size: 26, w: 700, fill: C.muted }) +
      text(-12, -42, 'たい', { size: 26, w: 700, fill: C.muted }) +
      text(-62, 18, '勿体', { size: 84, w: 900, fill: C.accent, ls: 0.12 }) +
      text(106, 22, 'ない', { size: 74, w: 900, fill: C.ink, ls: 0.04 }) +
      text(0, 108, 'どうして せかいじゅうに ひろまった ことば なの？', { size: 33, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(earthIcon(0, 0, 1.05), { x: 1415, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1560, y: 205, s: kMotif });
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
    o += pop(badge('3たくクイズ：「もったいない」の「もったい」って なに？', { fill: C.accent, size: 37, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'たいせつな ねうち', sub: 'ものが もつ だいじな すがた！', icon: sproutGemIcon(0, -56, 0.96) },
      { n: '2', title: 'おおきな たいこ', sub: 'おまつりで ドンドン たたく？', icon: taikoDrumIcon(0, -52, 1.05) },
      { n: '3', title: 'おもたい にもつ', sub: 'もてない くらい おもい もの？', icon: heavyBoxIcon(0, -52, 1.02) },
    ];
    choices.forEach((c, i) => {
      const cx = 420 + i * 540, cy = 475;
      const st = cue(i + 1) - 0.15;
      const k = back(clamp((t - st) / 0.48));
      if (k <= 0.01) return;
      const active = curLine() === i + 1;
      const body = card(480, 345, { fill: '#fff', stroke: active ? C.gold : C.line, sw: active ? 7 : 3 }) +
        `<circle cx="-185" cy="-120" r="34" fill="${active ? C.gold : C.accent}"/>` +
        text(-185, -118, c.n, { size: 38, w: 900, fill: '#fff' }) +
        c.icon +
        text(0, 62, c.title, { size: 38, w: 900, fill: C.ink }) +
        text(0, 118, c.sub, { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: cx, y: cy, s: k });
    });
    const tEnd = cueE(3), tWait = cue(4) - tEnd;
    if (t >= tEnd && t < cue(4) && tWait > 0.2) {
      const remain = clamp(1 - (t - tEnd) / 3.2);
      o += countdownBar(960, 720, 720, 26, remain, { color: C.gold });
    }
    return o;
  }
});

// ---------- 4. 由来：勿体（meaning） ----------
SCENES.push({
  id: 'meaning',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「勿体（もったい）」＝ ものが もつ たいせつな ねうち！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('かんじ「勿体（もったい）」', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        sproutGemIcon(0, -22, 1.25) +
        text(0, 88, 'たいせつな すがた・ねうち', { size: 35, w: 900, fill: C.ink }) +
        text(0, 136, 'どんな もの にも だいじな いのちが あるよ', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('「もったいない」の きもち', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        heartRespectIcon(0, -22, 1.20) +
        text(0, 88, 'ねうちが なくなるのは おしい！', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'ありがとうの こころで さいごまで つかおう', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 995, { s: 0.50, start: cue(3) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 5. 世界共通語 MOTTAINAI（world） ----------
SCENES.push({
  id: 'world',
  draw(t) {
    let o = paperBg();
    o += pop(badge('にほん から せかいへ！「MOTTAINAI」', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('マータイさん が かんどう！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        earthIcon(0, -22, 1.30) +
        text(0, 88, 'ノーベルへいわしょう を じゅしょう', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'にほんの ことばに ほれこんで せかいへ ひろめたよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.gold, sw: 5 }) +
        g(badge('そのまま せかいきょうつうご！', { fill: C.gold, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('MOTTAINAI !', { fill: C.accent, size: 52, pad: 44 }), { x: 0, y: -22 }) +
        text(0, 88, 'えいごにも ない すてきな ひとこと', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'ちきゅうを まもる あいことばに なったんだね', { size: 25, w: 700, fill: C.muted });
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
    o += pop(badge('はかせの まめちしき（おうちのかたも「へえ！」）', { fill: C.ochre, size: 36, pad: 34 }), t, 0.2, 960, 162);

    const k1 = back(clamp((t - 0.5) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('ちきゅうを まもる 3つの R', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        g(badge('① へらす（Reduce）', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -62 }) +
        g(badge('② またつかう（Reuse）', { fill: C.green, size: 28, pad: 24 }), { x: 0, y: 12 }) +
        g(badge('③ うまれかわる（Recycle）', { fill: C.gold, size: 28, pad: 24 }), { x: 0, y: 86 }) +
        text(0, 152, 'ゴミを へらして ものを いかす 3つの ちから', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.redUi, sw: 5 }) +
        g(badge('＋ 4つめの R（リスペクト）', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        heartRespectIcon(0, -24, 1.25) +
        text(0, 92, 'ものを たいせつにする 心！', { size: 35, w: 900, fill: C.ink }) +
        text(0, 142, 'かんしゃの きもち まで はいっているのが スゴイ！', { size: 24, w: 700, fill: C.muted });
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
        sproutGemIcon(-430, 0, 0.72) +
        text(70, 4, 'ものが もつ たいせつな ねうち や すがた！', { size: 42, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['勿体＝大切なねうち', C.accent],
        ['世界のMOTTAINAI', C.blueUi],
        ['3R＋リスペクト', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.gold, size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おうちの なかで、ちいさな「もったいない」を みつけよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          riceBowlIcon(0, -64, 1.25) +
          text(0, 62, '① ごはんを きれいに たべよう', { size: 35, w: 900, fill: C.ink }) +
          text(0, 118, 'たべものの いのちに ありがとう！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          ecoSwitchIcon(0, -64, 1.20) +
          text(0, 62, '② でんき・みずを こまめに ピッ！', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'ちきゅうを まもる おおきな ちからになるよ！', { size: 25, w: 700, fill: C.muted });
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
    out += g(badge(EPISODE_NO + ' ｜ ' + TOPIC, { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
