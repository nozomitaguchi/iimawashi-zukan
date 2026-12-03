// ------------------------------------------------------------
// たなばたのひみつ（No.044）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function bambooTanabataIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -28 46 Q -6 4 22 -42" fill="none" stroke="#3f8f4a" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="18" cy="-36" rx="18" ry="6" transform="rotate(-20 18 -36)" fill="#63b56c"/>
    <ellipse cx="-8" cy="-12" rx="18" ry="6" transform="rotate(-40 -8 -12)" fill="#63b56c"/>
    <rect x="-42" y="-12" width="18" height="36" rx="3" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="6" y="-20" width="18" height="36" rx="3" fill="${C.yellow}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="28" y="-2" width="18" height="36" rx="3" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function telescopeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="rotate(-24)">
      <rect x="-44" y="-14" width="76" height="24" rx="8" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4.5"/>
      <rect x="26" y="-18" width="18" height="32" rx="5" fill="${C.yellow}" stroke="#4a3529" stroke-width="4.5"/>
    </g>
    <path d="M 0 8 L -24 44 M 0 8 L 24 44 M 0 8 V 44" stroke="#4a3529" stroke-width="5" stroke-linecap="round"/>
    <path d="M 42 -34 L 46 -22 L 58 -18 L 46 -14 L 42 -2 L 38 -14 L 26 -18 L 38 -22 Z" fill="${C.gold}"/>
  </g>`;
}

function origamiStarIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-44 12,-14 44,-14 18,6 28,38 0,18 -28,38 -18,6 -44,-14 -12,-14"
      fill="${C.yellow}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="-30" cy="-30" r="5" fill="${C.redUi}"/><circle cx="34" cy="24" r="5" fill="${C.blueUi}"/>
  </g>`;
}

function loomIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-48" y="-36" width="12" height="76" rx="4" fill="#a67242" stroke="#4a3529" stroke-width="4"/>
    <rect x="36" y="-36" width="12" height="76" rx="4" fill="#a67242" stroke="#4a3529" stroke-width="4"/>
    <rect x="-52" y="-32" width="104" height="12" rx="4" fill="#c89250" stroke="#4a3529" stroke-width="4"/>
    <rect x="-52" y="24" width="104" height="12" rx="4" fill="#c89250" stroke="#4a3529" stroke-width="4"/>
    <path d="M -24 -20 V 24 M -8 -20 V 24 M 8 -20 V 24 M 24 -20 V 24" stroke="${C.redUi}" stroke-width="5"/>
    <rect x="-32" y="-4" width="64" height="26" rx="4" fill="#f7b2b7" stroke="#4a3529" stroke-width="4"/>
    <path d="M -32 8 H 32" stroke="${C.yellow}" stroke-width="5"/>
  </g>`;
}

function milkyWayCardIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-78" y="-48" width="156" height="96" rx="18" fill="${C.night}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -68 38 Q -10 0 68 -36" fill="none" stroke="#8ad3f5" stroke-width="26" opacity="0.35" stroke-linecap="round"/>
    <circle cx="-36" cy="-16" r="11" fill="${C.redSoft}"/><circle cx="-36" cy="-16" r="6" fill="#ff9bb3"/>
    <circle cx="38" cy="14" r="11" fill="${C.blueSoft}"/><circle cx="38" cy="14" r="6" fill="#7fd1ff"/>
    <circle cx="-6" cy="-22" r="3" fill="#fff"/><circle cx="14" cy="-6" r="3.5" fill="${C.yellow}"/>
    <circle cx="-16" cy="20" r="3" fill="#fff"/><circle cx="48" cy="-24" r="3" fill="${C.yellow}"/>
  </g>`;
}

function fiveTanzakuIcon(x, y, s = 1) {
  const cols = ['#4f9dc7', '#d95d39', '#e5a42a', '#fffaf0', '#7e5ba6'];
  let o = `<g transform="translate(${x} ${y}) scale(${s})">`;
  o += `<line x1="-68" y1="-34" x2="68" y2="-34" stroke="#3f8f4a" stroke-width="7" stroke-linecap="round"/>`;
  cols.forEach((col, i) => {
    const xx = -52 + i * 26;
    o += `<line x1="${xx}" y1="-34" x2="${xx}" y2="-20" stroke="#4a3529" stroke-width="3"/>`;
    o += `<rect x="${xx - 10}" y="-20" width="20" height="52" rx="4" fill="${col}" stroke="#4a3529" stroke-width="3.5"/>`;
  });
  o += `</g>`;
  return o;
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
      text(-2, -44, 'た な ば た', { size: 28, w: 700, fill: C.muted, ls: 0.14 }) +
      text(0, 18, '七 夕', { size: 92, w: 900, fill: C.accent, ls: 0.18 }) +
      text(0, 108, 'どうして 7がつ7かを「たなばた」って よむの？', { size: 33, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(bambooTanabataIcon(0, 0, 1.15), { x: 1415, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1560, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1740, 770, { s: 0.50, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「たなばた」は もともと なにの どうぐ？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'ぼうえんきょう', sub: 'おほしさまを みる どうぐ？', icon: telescopeIcon(0, -52, 1.02) },
      { n: '2', title: 'キラキラ おりがみ', sub: 'ささのはに かざる かみ？', icon: origamiStarIcon(0, -54, 1.02) },
      { n: '3', title: 'はたおりき', sub: 'きものの ぬのを おる どうぐ！', icon: loomIcon(0, -52, 1.02) },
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

// ---------- 4. 由来：棚機＋織姫（loom） ----------
SCENES.push({
  id: 'loom',
  draw(t) {
    let o = paperBg();
    o += pop(badge('にほんの「はたおりき（棚機）」＋ ちゅうごくの ほしものがたり！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.goldSoft, stroke: C.gold, sw: 5 }) +
        g(badge('にほん の おまつり「棚機」', { fill: C.gold, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        loomIcon(0, -22, 1.32) +
        text(0, 88, 'はたおりき で きものを おるよ', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'この どうぐを「たなばた」と よんでいたんだ', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('ちゅうごく の「七夕（おりひめ）」', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        milkyWayCardIcon(0, -22, 1.25) +
        text(0, 88, 'おりひめ も はたおり めいじん！', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'ふたつが がったい して「七夕＝たなばた」に！', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 40 });
    return o;
  }
});

// ---------- 5. 夏の夜空と天の川（stars） ----------
SCENES.push({
  id: 'stars',
  draw(t) {
    let o = paperBg();
    o += pop(badge('なつの よぞら で みつかる ふたつの ほし！', { fill: C.night2, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('おりひめ ＆ ひこぼし', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('おりひめ ＝ ベガ', { fill: '#d95d89', size: 32, pad: 28 }), { x: 0, y: -56 }) +
        g(badge('ひこぼし ＝ アルタイル', { fill: C.blueUi, size: 32, pad: 28 }), { x: 0, y: 16 }) +
        text(0, 92, 'なつの だいさんかく の あかるい ほし！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 140, '7〜8がつ の よぞら で きらきら かがやくよ', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('あいだ を ながれる「あまのがわ」', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        milkyWayCardIcon(0, -22, 1.32) +
        text(0, 88, 'たくさんの ほしが あつまった かわ！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, '1ねんに 1ど、あまのがわ を わたって あうんだね', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 40 });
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
        g(badge('たんざく の 5いろ の ひみつ', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        fiveTanzakuIcon(0, -22, 1.40) +
        text(0, 92, 'あお・あか・き・しろ・むらさき', { size: 34, w: 900, fill: C.ink }) +
        text(0, 142, 'むかしの ちゅうごくの「5つの いろ」から きたよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.gold, sw: 5 }) +
        g(badge('もともとの おねがいごと！', { fill: C.gold, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        origamiStarIcon(0, -24, 1.32) +
        text(0, 92, '「じょうずに なりますように！」', { size: 34, w: 900, fill: C.ink }) +
        text(0, 142, 'おりひめ みたいに わざが うまくなる おねがい！', { size: 24, w: 700, fill: C.muted });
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
        loomIcon(-425, 0, 0.80) +
        text(70, 4, 'きものの ぬのを おる「はたおりき」でした！', { size: 42, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['棚機＝はたおりき', C.accent],
        ['ベガ＆アルタイル', C.blueUi],
        ['5色のたんざく', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.gold, size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おりひめ みたいに「じょうずに なりたいこと」を かいてみよう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          fiveTanzakuIcon(0, -64, 1.25) +
          text(0, 62, '① なりたいじぶん を かこう', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'じや おえかき、うんどう など なんでもOK！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          milkyWayCardIcon(0, -64, 1.15) +
          text(0, 62, '② よぞら の ほしを さがそう', { size: 34, w: 900, fill: C.ink }) +
          text(0, 118, 'おうちの ひとと ベガ・アルタイルを みてみよう！', { size: 24, w: 700, fill: C.muted });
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
