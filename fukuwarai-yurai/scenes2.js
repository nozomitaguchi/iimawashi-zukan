// ------------------------------------------------------------
// 福笑い（ふくわらい）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function okameFaceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="2" rx="22" ry="24" fill="#fffaf0" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -20 -6 C -14 -24 14 -24 20 -6" fill="#2c2420"/>
    <circle cx="-11" cy="7" r="5" fill="#f5a7b8"/>
    <circle cx="11" cy="7" r="5" fill="#f5a7b8"/>
    <path d="M -11 -2 Q -7 -7 -3 -2 M 3 -2 Q 7 -7 11 -2" fill="none" stroke="#4a3529" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="0" cy="11" r="3" fill="${C.redUi}"/>
  </g>`;
}

function bagLaughIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 -8 H 18 L 22 22 H -22 Z" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M -10 -18 L -6 -8 M 10 -18 L 6 -8" stroke="${C.ochre}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M -8 6 Q 0 13 8 6" fill="none" stroke="${C.redUi}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function puppetDollIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-4" r="18" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-6" cy="-7" r="2.5" fill="#4a3529"/>
    <circle cx="6" cy="-7" r="2.5" fill="#4a3529"/>
    <rect x="-8" y="3" width="16" height="8" rx="2" fill="#fffaf0" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function funnyPartsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="2" rx="21" ry="23" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -12 -6 Q -8 -10 -4 -6" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <path d="M 4 2 Q 8 -2 12 2" fill="none" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <circle cx="-4" cy="12" r="4" fill="${C.redUi}"/>
    <circle cx="8" cy="-10" r="3" fill="${C.ochre}"/>
  </g>`;
}

function luckyLaughIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="24" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.5"/>
    <text x="0" y="9" font-size="26" font-weight="900" fill="${C.gold}" text-anchor="middle">福</text>
  </g>`;
}

function paperCraftFaceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-24" y="-20" width="48" height="40" rx="5" fill="#fffaf0" stroke="${C.accent}" stroke-width="3.5"/>
    <circle cx="-9" cy="-4" r="4" fill="#4a3529"/>
    <circle cx="9" cy="-4" r="4" fill="#4a3529"/>
    <path d="M -8 9 Q 0 15 8 9" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round"/>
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
      g(badge('きょうの あそびことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '福笑い（ふくわらい）', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして目隠しして遊ぶの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(okameFaceIcon(0, 4, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('S', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「ふくわらい」に こめられた ねがいは どれ？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'みんなで笑って幸せを呼ぶ', sub: 'わらう かど に ふく きたる！', icon: luckyLaughIcon(0, -48, 0.98) },
      { n: '2', title: '袋の中で笑う遊びだから', sub: 'ふくろ の なか で ワハハ？', icon: bagLaughIcon(0, -48, 0.98) },
      { n: '3', title: '腹話術の練習だから', sub: 'にんぎょう が おしゃべり？', icon: puppetDollIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：「笑う門には福来る」で幸せを呼ぶ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「笑う門には福来る」！笑顔で幸せを呼ぶお正月遊び', { fill: C.blueUi, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('目隠しでへんな顔に大笑い！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        funnyPartsIcon(0, -14, 1.42) +
        text(0, 92, 'お正月から元気いっぱい笑おう！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'わざと ずれて へんな かお に なる の が おもしろいんだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('幸せの「福」を呼ぶ「笑い」！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        luckyLaughIcon(0, -14, 1.42) +
        text(0, 92, '1年中ハッピーに過ごせる願い！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'えがお の おうち に は しあわせ が やって くるんだよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 995, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 30 });
    return o;
  }
});

// ---------- 5. 深掘り：縁起物の「おかめ」「おたふく」（okame） ----------
SCENES.push({
  id: 'okame',
  draw(t) {
    let o = paperBg();
    o += pop(badge('まるい笑顔の「おかめ・おたふく」は幸せの縁起物！', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 福を呼ぶ「おかめ」「おたふく」', { fill: C.ochre, color: '#fff', size: 24, pad: 18 }), { x: 0, y: -136 }) +
        okameFaceIcon(0, -14, 1.42) +
        text(0, 92, 'たくさんの福をもたらす笑顔！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'むかし から みんな に だいすき な えんぎもの なんだよ', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 江戸時代から続く伝統遊び！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        luckyLaughIcon(0, -14, 1.42) +
        text(0, 92, '笑顔まんてんのすてきな文化！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'かぞく みんな で わいわい たのしめる 伝統 の あそび だね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 1710, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 30 });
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
        g(badge('「右！上！」とヒントも楽しい！', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        funnyPartsIcon(0, -16, 1.42) +
        text(0, 92, 'ひょっとこ・動物の顔も人気！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'まわり が ヒント を だして あげる と もっと もりあがるよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('笑い声は魔法のパワー！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        luckyLaughIcon(0, -16, 1.42) +
        text(0, 92, '周りの人も元気にする力がある！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'おおきな わらいごえ が みんな を ハッピー に するんだよ', { size: 20, w: 700, fill: C.muted });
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
        luckyLaughIcon(-425, 0, 0.88) +
        text(70, 4, '「みんなで わらって しあわせを よぶため」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['笑う門には福来る', C.accent],
        ['縁起物のおかめ・おたふく', C.blueUi],
        ['笑い声は魔法の力', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'かみに パーツを かいて、ふくわらいを つくってみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          paperCraftFaceIcon(0, -56, 1.32) +
          text(0, 62, '① 紙にパーツを描いて切ろう！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'め や はな や くち を かんたん に てづくり できるよ', { size: 22, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          okameFaceIcon(0, -56, 1.32) +
          text(0, 62, '② 家族みんなで大笑いしよう！', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'おおきな わらいごえ で たくさん ふく を よぼうね！', { size: 22, w: 700, fill: C.muted });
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
