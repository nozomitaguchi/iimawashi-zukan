// ------------------------------------------------------------
// ランドセルのひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function randoseruIcon(x, y, s = 1, fill = C.redUi) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -32 -32 C -38 -48 38 -48 32 -32" fill="none" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
    <rect x="-38" y="-32" width="76" height="74" rx="14" fill="${fill}" stroke="#4a3529" stroke-width="5"/>
    <path d="M -38 -6 Q 0 18 38 -6" fill="none" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-30" y="-22" width="60" height="44" rx="8" fill="none" stroke="#fff" stroke-width="3" opacity="0.5"/>
    <circle cx="0" cy="24" r="6" fill="${C.yellow}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function japanFanIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -48 16 A 54 54 0 0 1 48 16 L 0 34 Z" fill="#fff" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="0" cy="-2" r="14" fill="${C.redUi}"/>
  </g>`;
}

function starBadgeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-44" y="-30" width="88" height="60" rx="8" fill="#fff" stroke="#4a3529" stroke-width="5"/>
    <rect x="-44" y="-30" width="40" height="32" rx="4" fill="${C.blueUi}"/>
    <line x1="2" y1="-16" x2="36" y2="-16" stroke="${C.redUi}" stroke-width="6"/>
    <line x1="2" y1="0" x2="36" y2="0" stroke="${C.redUi}" stroke-width="6"/>
    <line x1="-34" y1="16" x2="36" y2="16" stroke="${C.redUi}" stroke-width="6"/>
    <circle cx="-24" cy="-14" r="6" fill="#fff"/>
  </g>`;
}

function windmillIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -20 42 L -12 -14 H 12 L 20 42 Z" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="5" stroke-linejoin="round"/>
    <rect x="-7" y="18" width="14" height="24" rx="4" fill="${C.ochre}"/>
    <line x1="-34" y1="-44" x2="34" y2="24" stroke="${C.blueUi}" stroke-width="8" stroke-linecap="round"/>
    <line x1="34" y1="-44" x2="-34" y2="24" stroke="${C.redUi}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="0" cy="-10" r="8" fill="#fff" stroke="#4a3529" stroke-width="4"/>
  </g>`;
}

function handsFreeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-22" r="18" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-18" y="0" width="36" height="36" rx="10" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -18 8 L -42 -14 M 18 8 L 42 -14" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
    <circle cx="-44" cy="-16" r="6" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="44" cy="-16" r="6" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
  </g>`;
}

function rainbowBagsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${randoseruIcon(-46, 6, 0.52, C.redUi)}
    ${randoseruIcon(0, -6, 0.56, C.blueUi)}
    ${randoseruIcon(46, 6, 0.52, C.accent)}
  </g>`;
}

function globeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="38" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="5"/>
    <ellipse cx="0" cy="0" rx="18" ry="38" fill="none" stroke="${C.blueUi}" stroke-width="4"/>
    <line x1="-38" y1="0" x2="38" y2="0" stroke="${C.blueUi}" stroke-width="4"/>
    <circle cx="-12" cy="-12" r="9" fill="${C.accent}" opacity="0.8"/>
    <circle cx="14" cy="10" r="10" fill="${C.accent}" opacity="0.8"/>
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
      text(-40, 14, 'ランドセル の ひみつ', { size: 72, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'じつは がいこく から きた ことば だったの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(randoseruIcon(0, 0, 1.02, C.redUi), { x: 1475, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1615, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1740, 795, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「ランドセル」は どこの くにの ことば？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'むかしの にほん', sub: 'にほん うまれ の ことば？', icon: japanFanIcon(0, -52, 1.02) },
      { n: '2', title: 'アメリカの えいご', sub: 'えいご から きたのかな？', icon: starBadgeIcon(0, -52, 1.02) },
      { n: '3', title: 'オランダの ことば', sub: 'ふねで とどいた ランセル！', icon: windmillIcon(0, -52, 1.02) },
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

// ---------- 4. 由来：オランダ語ランセル（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('オランダご の「ランセル（ransel）」が へんしん！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('オランダ から とどいた！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('ランセル', { fill: C.ochre, color: '#fff', size: 34, pad: 24 }), { x: -165, y: -22 }) +
        arrow(-62, -22, 18, -22, { color: C.blueUi, width: 9, head: 20 }) +
        g(badge('ランドセル', { fill: C.redUi, size: 34, pad: 24 }), { x: 155, y: -22 }) +
        text(0, 88, 'せなかに せおう カバン の なまえ！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, 'えどじだい の おわりに にほん へ つたわったよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('めいじじだい に がっこうへ！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        randoseruIcon(0, -22, 1.25, C.redUi) +
        text(0, 88, 'しょうがくせい の あいぼう に！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'こどもが じぶんで にもつ を もてる ように 広まったよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 40 });
    return o;
  }
});

// ---------- 5. 工夫とデザイン（design） ----------
SCENES.push({
  id: 'design',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ランドセル には こども を まもる くふう が いっぱい！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('① りょうて が あいて あんぜん！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        handsFreeIcon(0, -18, 1.32) +
        text(0, 88, 'ころんだ とき も 手が つける！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'せなか で せおう から バランス よく あるけるよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('② じょうぶ な はこがた で 6ねんかん！', { fill: C.redUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        randoseruIcon(0, -20, 1.25, C.blueUi) +
        text(0, 88, 'きょうかしょ も おれにくく 長もち！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, '1ねんせい から 6ねんせい まで ずっと いっしょ！', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 40 });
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
        g(badge('いろとりどり に しんか！', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        rainbowBagsIcon(0, -20, 1.55) +
        text(0, 92, 'すきな いろ を えらべる 時代！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 142, 'あか・くろ だけじゃなく カラフル な 色が いっぱい', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('せかい でも にんき の にほん品質！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -145 }) +
        globeIcon(0, -20, 1.38) +
        text(0, 92, 'がいこく から 買いに くる ひとも！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 142, 'ていねいな つくり と じょうぶさ が せかい で 評判！', { size: 23, w: 700, fill: C.muted });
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
        windmillIcon(-425, 0, 0.85) +
        text(70, 4, '「オランダの ことば（ランセル）」でした！', { size: 40, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['オランダ語ランセル', C.accent],
        ['両手が空いて安全', C.blueUi],
        ['6年使える日本の技', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ランドセル や おきにいり の カバン を、たいせつに つかってみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          randoseruIcon(0, -64, 1.20, C.redUi) +
          text(0, 62, '① カバン を たいせつ に しよう', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'かえったら きまった ばしょ に おこう！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          handsFreeIcon(0, -64, 1.25) +
          text(0, 62, '② あした の じゅんび を そろえよう', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'じぶんで できると とても きもちいいよ！', { size: 25, w: 700, fill: C.muted });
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
