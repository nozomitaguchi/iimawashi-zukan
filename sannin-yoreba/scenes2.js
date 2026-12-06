// ------------------------------------------------------------
// さんにんよれば もんじゅのちえ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function threeIdeasIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-22" r="24" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="5"/>
    <path d="M -9 -2 V 10 H 9 V -2" fill="#e6dcc6" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 0 -58 V -48 M -30 -44 L -23 -37 M 30 -44 L 23 -37" stroke="${C.ochre}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-46" cy="24" r="18" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="0" cy="34" r="18" fill="${C.redSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="46" cy="24" r="18" fill="${C.greenSoft}" stroke="#4a3529" stroke-width="4.5"/>
  </g>`;
}

function manjuIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="24" rx="52" ry="12" fill="#d9e5dc" stroke="#4a3529" stroke-width="4"/>
    <path d="M -42 20 C -42 -26 42 -26 42 20 Z" fill="#f7e6c9" stroke="#4a3529" stroke-width="5"/>
    <circle cx="-10" cy="-4" r="4" fill="#8b5a2b"/><circle cx="0" cy="-10" r="4" fill="#8b5a2b"/><circle cx="10" cy="-4" r="4" fill="#8b5a2b"/>
  </g>`;
}

function dumbbellIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-46" y="-8" width="92" height="16" rx="6" fill="#9aa7b2" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="-54" y="-28" width="22" height="56" rx="8" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4.5"/>
    <rect x="32" y="-28" width="22" height="56" rx="8" fill="${C.blueUi}" stroke="#4a3529" stroke-width="4.5"/>
  </g>`;
}

function monjuIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-6" r="44" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="5"/>
    <circle cx="0" cy="-14" r="22" fill="#fff5e6" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -8 -16 Q -4 -20 0 -16 M 4 -16 Q 8 -20 12 -16" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M -6 -6 Q 0 0 6 -6" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="0" cy="-24" r="3" fill="${C.redUi}"/>
    <path d="M -30 28 C -20 12 20 12 30 28 C 14 38 -14 38 -30 28 Z" fill="${C.redSoft}" stroke="#4a3529" stroke-width="4"/>
    <rect x="18" y="4" width="24" height="12" rx="4" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>
  </g>`;
}

function soloSwirlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="14" r="28" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="5"/>
    <path d="M -10 10 H -3 M 3 10 H 10 M -8 24 Q 0 20 8 24" fill="none" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <path d="M -18 -26 C -18 -46 18 -46 18 -26 C 18 -14 -4 -14 -4 -24 C -4 -30 6 -30 6 -24" fill="none" stroke="${C.blueUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function lionIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="42" fill="${C.ochre}" stroke="#4a3529" stroke-width="5"/>
    <circle cx="-24" cy="-24" r="11" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="24" cy="-24" r="11" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="0" cy="2" r="28" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <circle cx="-10" cy="-4" r="4" fill="#4a3529"/><circle cx="10" cy="-4" r="4" fill="#4a3529"/>
    <polygon points="-5,4 5,4 0,10" fill="#4a3529"/>
    <path d="M -8 14 Q 0 20 8 14" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

// ---------- 2. 導入（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    const kCard = back(clamp((t - 0.4) / 0.6));
    o += g(
      card(1220, 320, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことわざ', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'さんにんよれば もんじゅのちえ', { size: 58, w: 900, fill: C.accent, ls: 0.03 }) +
      text(0, 108, '「もんじゅ」って いったい なにの こと？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(threeIdeasIcon(0, 0, 1.00), { x: 1500, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1730, 845, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「もんじゅ」って なにの こと？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'おいしい おまんじゅう', sub: 'あまい おかしの なまえ？', icon: manjuIcon(0, -52, 1.05) },
      { n: '2', title: 'つよい ちからもち', sub: 'すごい せんしゅの こと？', icon: dumbbellIcon(0, -52, 1.05) },
      { n: '3', title: 'ちえの ほとけさま', sub: 'せかいいち かしこい！', icon: monjuIcon(0, -52, 1.05) },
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

// ---------- 4. 由来：文殊菩薩（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「文殊菩薩（もんじゅぼさつ）」は ちえの ほとけさま！', { fill: C.blueUi, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('文殊菩薩（もんじゅぼさつ）', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        monjuIcon(0, -22, 1.38) +
        text(0, 88, 'せかいいち かしこい ほとけさま', { size: 33, w: 900, fill: C.ink }) +
        text(0, 136, 'ぶっきょう で「ちえ」を つかさどる そんざい', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('3にん あつまれば…！', { fill: C.accent, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        threeIdeasIcon(0, -20, 1.35) +
        text(0, 88, 'もんじゅ にも まけない ひらめき！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, 'ふつう の ひとでも すごい ちえ が うまれる', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 40 });
    return o;
  }
});

// ---------- 5. 1人 vs 3人（teamwork） ----------
SCENES.push({
  id: 'teamwork',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ちがう みかた が あわさると、ひらめきが うまれる！', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('ひとりで なやむ とき', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        soloSwirlIcon(0, -18, 1.35) +
        text(0, 88, 'おなじ かんがえ が ぐるぐる…', { size: 34, w: 900, fill: C.ink }) +
        text(0, 136, 'じぶん だけの みかた に かたより がち', { size: 25, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('みんなで そうだん する とき', { fill: C.redUi, size: 30, pad: 24 }), { x: 0, y: -136 }) +
        threeIdeasIcon(0, -20, 1.38) +
        text(0, 88, 'あっと おどろく こたえ を はっけん！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 136, 'Aさん＋Bさん＋Cさん で アイデア が ふえる！', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 40 });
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
        g(badge('らいおん（獅子）に のる すがた！', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -145 }) +
        lionIcon(0, -22, 1.38) +
        text(0, 92, 'べんきょう の おまいり でも にんき！', { size: 32, w: 900, fill: C.ink }) +
        text(0, 142, 'つよい ちえ を あらわす ライオン に のるよ', { size: 24, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('えいご にも にた ことわざ！', { fill: C.blueUi, size: 30, pad: 24 }), { x: 0, y: -145 }) +
        g(badge('Two heads are better', { fill: C.ochre, color: '#fff', size: 34, pad: 28 }), { x: 0, y: -42 }) +
        g(badge('than one !', { fill: C.blueUi, size: 34, pad: 28 }), { x: 0, y: 26 }) +
        text(0, 102, '「2つの あたまは 1つより よい」', { size: 32, w: 900, fill: C.ink }) +
        text(0, 150, 'せかい じゅう で「ちからを あわせる」は 大事！', { size: 23, w: 700, fill: C.muted });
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
        monjuIcon(-425, 0, 0.85) +
        text(70, 4, '「かしこい ちえの ほとけさま」でした！', { size: 42, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['文殊菩薩＝知恵の仏', C.accent],
        ['3人でアイデア倍増', C.blueUi],
        ['英語にも似たことわざ', C.ochre],
      ], t, 960, 565, { size: 34, gap: 34, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'こまった ときは、ともだち や かぞく と いっしょに かんがえてみよう！', { size: 31, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          threeIdeasIcon(0, -64, 1.25) +
          text(0, 62, '①「どうおもう？」と きいてみよう', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'じぶん と ちがう ヒント が みつかるかも！', { size: 25, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          monjuIcon(0, -64, 1.20) +
          text(0, 62, '② みんなで ひらめき を あわせよう', { size: 32, w: 900, fill: C.ink }) +
          text(0, 118, 'あそび や こうさく も もっと たのしく なるよ！', { size: 25, w: 700, fill: C.muted });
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
