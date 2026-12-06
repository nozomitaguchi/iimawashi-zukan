// ------------------------------------------------------------
// かばん（鞄）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function kabanBagIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -10 -14 C -10 -24 10 -24 10 -14" fill="none" stroke="#4a3529" stroke-width="4"/>
    <rect x="-24" y="-14" width="48" height="34" rx="6" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -24 -2 H 24" stroke="#4a3529" stroke-width="3"/>
    <rect x="-5" y="-6" width="10" height="9" rx="2" fill="${C.gold}" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function hippoIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="22" ry="17" fill="#c7b8d6" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-14" cy="-12" r="5" fill="#c7b8d6" stroke="#4a3529" stroke-width="3"/>
    <circle cx="14" cy="-12" r="5" fill="#c7b8d6" stroke="#4a3529" stroke-width="3"/>
    <ellipse cx="0" cy="10" rx="14" ry="8" fill="#dfd5eb" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="-7" cy="-2" r="2.5" fill="#4a3529"/>
    <circle cx="7" cy="-2" r="2.5" fill="#4a3529"/>
    <circle cx="-5" cy="10" r="2" fill="#4a3529"/>
    <circle cx="5" cy="10" r="2" fill="#4a3529"/>
  </g>`;
}

function wallHookIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="-18" width="44" height="36" rx="4" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3.2"/>
    <circle cx="0" cy="-6" r="5" fill="${C.redUi}"/>
    <path d="M 0 -1 V 10 C 0 14 7 14 7 9" fill="none" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function worldShipIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="22" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    <path d="M -21 0 H 21 M 0 -21 V 21" stroke="${C.blueUi}" stroke-width="2.5"/>
    <ellipse cx="0" cy="0" rx="11" ry="21" fill="none" stroke="${C.accent}" stroke-width="3"/>
  </g>`;
}

function furoshikiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 14 Q -24 -6 0 -10 Q 24 -6 22 14 Q 0 22 -22 14 Z" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.5"/>
    <path d="M -8 -10 L -14 -22 L 0 -14 L 14 -22 L 8 -10" fill="${C.accent}" stroke="#4a3529" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="0" cy="-11" r="4" fill="${C.gold}"/>
  </g>`;
}

function checkListBagIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-22" width="36" height="44" rx="5" fill="#fffaf0" stroke="${C.accent}" stroke-width="3.5"/>
    <path d="M -10 -8 L -5 -3 L 4 -12" fill="none" stroke="${C.redUi}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M -10 8 L -5 13 L 4 4" fill="none" stroke="${C.accent}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="8" y1="-7" x2="12" y2="-7" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
    <line x1="8" y1="9" x2="12" y2="9" stroke="#4a3529" stroke-width="3" stroke-linecap="round"/>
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
      g(badge('きょうの せいかつことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'かばん（鞄）', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「かばん」っていうの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(kabanBagIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 1720, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「かばん」の なまえの ゆらいは どれ？', { fill: C.accent, size: 32, pad: 32 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'カバみたいに大きな口', sub: 'がばっと ひらく から？', icon: hippoIcon(0, -48, 0.98) },
      { n: '2', title: '壁に掛ける板だから', sub: 'かべ の ばん だから？', icon: wallHookIcon(0, -48, 0.98) },
      { n: '3', title: '外国の言葉から諸説あり', sub: 'せかい と つながる！？', icon: worldShipIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：オランダ語「カバス」・中国語「夾板」など諸説（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('オランダ語「カバス」や中国の「夾板」など面白い諸説！', { fill: C.blueUi, size: 29, pad: 26 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('オランダ語「カバス」・中国「夾板」', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        worldShipIcon(0, -14, 1.42) +
        text(0, 92, '世界の言葉とつながる語源の諸説！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'てさげぶくろ「カバス」や にもつをはさむ「きゃばん」など', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('明治時代に洋服と一緒に広まった！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        kabanBagIcon(0, -14, 1.42) +
        text(0, 92, '新しい時代に「かばん」がデビュー！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 140, 'めいじじだい に ようふく と いっしょ に ひろまったんだよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 30 });
    return o;
  }
});

// ---------- 5. 深掘り：漢字「鞄」＝革＋包（kanji） ----------
SCENES.push({
  id: 'kanji',
  draw(t) {
    let o = paperBg();
    o += pop(badge('漢字の「鞄」は「革（かわ）」＋「包（つつむ）」！', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 左に「革」、右に「包」！', { fill: C.ochre, color: '#fff', size: 26, pad: 22 }), { x: 0, y: -136 }) +
        text(0, -12, '革 ＋ 包 ＝ 鞄', { size: 62, w: 900, fill: C.accent, ls: 0.06 }) +
        text(0, 92, '丈夫な革で大切な荷物を包む！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'かたち と はたらき が そのまま かんじ に なっているね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② イメージしやすいぴったりの漢字', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        kabanBagIcon(0, -14, 1.42) +
        text(0, 92, '大事な持ち物をぎゅっと守る！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'かわ で つつむ から「鞄」、おぼえやすい すてき な かんじ だね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 30 });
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
        g(badge('昔は「風呂敷」や「巾着」が大活躍！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        furoshikiIcon(0, -16, 1.42) +
        text(0, 92, '明治にかばん屋さんができて普及！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'その ころ「鞄」の かんじ も ひろまった という おはなし だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('今はいろんなかばんがいっぱい！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        kabanBagIcon(0, -16, 1.42) +
        text(0, 92, 'リュック・トート・ランドセル！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'おでかけ や がっこう に あわせて いろんな かばん が あるね', { size: 20, w: 700, fill: C.muted });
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
        worldShipIcon(-425, 0, 0.88) +
        text(70, 4, '「外国のことばがかわったなど いろいろ」でした！', { size: 30, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['カバス・夾板など諸説', C.accent],
        ['漢字は革＋包で「鞄」', C.blueUi],
        ['明治に洋服と普及', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'かばんの なかを みて、わすれものを チェック しよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          checkListBagIcon(0, -56, 1.32) +
          text(0, 62, '① 中をのぞいて忘れ物チェック！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'あした の もちもの を じぶん で たしかめて みよう', { size: 21, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          kabanBagIcon(0, -56, 1.32) +
          text(0, 62, '② 毎日守ってくれてありがとう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'だいじ な もちもの を つつむ かばん に かんしゃ だね！', { size: 21, w: 700, fill: C.muted });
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
