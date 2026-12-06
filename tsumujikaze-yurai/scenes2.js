// ------------------------------------------------------------
// つむじかぜ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function whirlwindIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="-20" rx="28" ry="8" fill="none" stroke="${C.blueUi}" stroke-width="4.5"/>
    <ellipse cx="2" cy="-4" rx="21" ry="6.5" fill="none" stroke="${C.blueUi}" stroke-width="4.5"/>
    <ellipse cx="-2" cy="11" rx="14" ry="5" fill="none" stroke="${C.blueUi}" stroke-width="4.5"/>
    <ellipse cx="0" cy="24" rx="7" ry="3" fill="none" stroke="${C.blueUi}" stroke-width="4"/>
    <ellipse cx="-24" cy="-8" rx="8" ry="4.5" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.5" transform="rotate(-25 -24 -8)"/>
    <ellipse cx="22" cy="4" rx="8" ry="4.5" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5" transform="rotate(20 22 4)"/>
  </g>`;
}

function hairWhorlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="28" fill="#5d4037" stroke="#4a3529" stroke-width="4"/>
    <path d="M 0 0 C 4 -6 12 -4 12 4 C 12 14 -2 18 -12 12 C -22 4 -18 -16 -2 -20 C 12 -22 22 -12 22 2" fill="none" stroke="#fffaf0" stroke-width="3.8" stroke-linecap="round"/>
  </g>`;
}

function headWindIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="12" r="16" fill="#f6d2b8" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -16 8 C -14 -8 14 -8 16 8 Z" fill="#5d4037" stroke="#4a3529" stroke-width="3"/>
    <path d="M -26 -14 H 16 A 6 6 0 1 0 16 -26" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

function blocksIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-26" y="4" width="22" height="22" rx="4" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="4" y="4" width="22" height="22" rx="4" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
    <polygon points="0,-28 -20,2 20,2" fill="${C.gold}" stroke="#4a3529" stroke-width="3.5" stroke-linejoin="round"/>
  </g>`;
}

function warmUpdraftIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-22" cy="-20" r="10" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-32" y="20" width="64" height="10" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <path d="M 4 16 C -8 6 16 -2 4 -16" fill="none" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
    <polygon points="4,-24 -4,-12 12,-12" fill="${C.redUi}"/>
  </g>`;
}

function spindleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="-30" x2="0" y2="30" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="0" cy="-2" rx="18" ry="12" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -14 -6 Q 0 -10 14 -6 M -16 0 Q 0 -4 16 0 M -14 6 Q 0 2 14 6" fill="none" stroke="${C.ochre}" stroke-width="2.8"/>
    <ellipse cx="0" cy="18" rx="14" ry="5" fill="${C.accent}" stroke="#4a3529" stroke-width="3"/>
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
      text(-45, 14, 'つむじかぜ', { size: 66, w: 900, fill: C.accent, ls: 0.06 }) +
      text(0, 108, '頭の「つむじ」と なかまなの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(whirlwindIcon(0, 4, 1.12), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「つむじかぜ」とよぶ わけは？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '渦を巻く形がつむじに似てる', sub: 'くるくる うずまき そっくり！', icon: hairWhorlIcon(0, -48, 0.98) },
      { n: '2', title: '頭の上だけに吹く風だから', sub: 'あたまの うえ だけ ビュー？', icon: headWindIcon(0, -48, 0.98) },
      { n: '3', title: '積み木を吹き飛ばす風だから', sub: 'つみきが がらがらーん？', icon: blocksIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：頭のつむじと風の渦（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('頭のてっぺんの「つむじ」と 渦巻きが そっくり！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('頭の「つむじ」', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        hairWhorlIcon(0, -14, 1.38) +
        text(0, 92, '髪が くるくる 渦を巻くところ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'あたま の てっぺん に ある うずまき だね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('くるくる「つむじかぜ」', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        whirlwindIcon(0, -14, 1.38) +
        text(0, 92, '風がぶつかって 渦を巻く！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'つむじ に そっくり な ちいさな かぜ なんだよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 32 });
    return o;
  }
});

// ---------- 5. 深掘り：晴れた日の上昇気流（swirl） ----------
SCENES.push({
  id: 'swirl',
  draw(t) {
    let o = paperBg();
    o += pop(badge('晴れた日に 地面があたたまると 起きやすいよ！', { fill: C.accent, size: 34, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 地面があたたまる', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        warmUpdraftIcon(0, -14, 1.38) +
        text(0, 92, 'あたたかい空気が ぐーんと上へ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'まわり の かぜ が あつまって くるくる まわりだすよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 落ち葉がダンス！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        whirlwindIcon(0, -14, 1.38) +
        text(0, 92, 'くるくる舞って ふわっと消える！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'こうてい や こうえん で みられる しぜん の ショー', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 32 });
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
        g(badge('糸を巻く道具「つむ（紡錘）」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        spindleIcon(0, -16, 1.38) +
        text(0, 92, 'くるくる回して 糸を紡ぐ道具！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'むかし の「つむ」が つむじ の ことば の ルーツ だよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('「つむじまがり」も仲間！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        hairWhorlIcon(0, -16, 1.38) +
        text(0, 92, '渦巻きから 言葉がどんどん広がる！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'ひと と ちがう ことを する ひと を そう よぶんだね', { size: 21, w: 700, fill: C.muted });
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
        whirlwindIcon(-425, 0, 0.85) +
        text(70, 4, '「うずを まく かたちが あたまの つむじに にている」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['頭のつむじとそっくり', C.accent],
        ['晴れた日の上昇気流', C.blueUi],
        ['糸巻き「つむ」が由来', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'かぞくの つむじの まわりかたを みてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          hairWhorlIcon(0, -56, 1.32) +
          text(0, 62, '① 右回り？ 左回り？', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'かぞく で あたま の うず を みせあって みよう', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          whirlwindIcon(0, -56, 1.28) +
          text(0, 62, '② 数も人それぞれ！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, '2つ ある ひと も いて おもしろい はっけん が あるよ！', { size: 22, w: 700, fill: C.muted });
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
