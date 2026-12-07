// ------------------------------------------------------------
// ふとん の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function roundCushionIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="22" ry="13" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <ellipse cx="0" cy="0" rx="18" ry="9" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="2.2"/>
    <circle cx="0" cy="0" r="3.5" fill="${C.ochre}"/>
  </g>`;
}
function futonBedIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="-6" width="44" height="24" rx="6" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-22" y="-6" width="44" height="10" rx="4" fill="#fff" stroke="#4a3529" stroke-width="2.6"/>
    <rect x="-12" y="-16" width="24" height="10" rx="5" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="2.6"/>
  </g>`;
}
function cattailIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="-20" x2="0" y2="20" stroke="${C.accent}" stroke-width="3.2" stroke-linecap="round"/>
    <rect x="-5" y="-14" width="10" height="20" rx="5" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.6"/>
    <path d="M 0 16 Q -14 6 -16 -6 M 0 16 Q 14 6 16 -4" fill="none" stroke="${C.accent}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}
function cloudPillowIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 10 L 18 10 C 24 10 24 -4 14 -4 C 12 -14 -6 -16 -10 -6 C -22 -6 -24 10 -18 10 Z" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
  </g>`;
}
function balloonIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="-6" rx="14" ry="16" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <path d="M 0 10 Q -4 16 2 22" fill="none" stroke="#4a3529" stroke-width="2.4" stroke-linecap="round"/>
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
      text(-45, 14, 'ふとん の ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'むかしは丸い座ぶとんだったってホント？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(futonBedIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：むかしの「ふとん」は なに だった？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '雲のふわふわまくら', sub: 'おそら の くも？', icon: cloudPillowIcon(0, -48, 0.98) },
      { n: '2', title: 'ふくらむふうせん', sub: 'まんまる ふうせん？', icon: balloonIcon(0, -48, 0.98) },
      { n: '3', title: '草のまるい座ぶとん', sub: 'ガマ で あんだ「蒲団」！', icon: roundCushionIcon(0, -48, 0.98) }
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
    o += pop(badge('ガマの草で編んだ丸い座ぶとん「蒲団」から！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('むかし：丸い座禅の座ぶとん', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        roundCushionIcon(0, -14, 1.48) +
        text(0, 92, 'ガマの穂や葉を丸く編んだ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'おてら で すわる ため の まるい しきもの だったんだよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('江戸時代：綿入りの寝具へ！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        futonBedIcon(0, -14, 1.48) +
        text(0, 92, '四角くてふわふわの布団に変身！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'もめん と わた が ひろまって いま の かたち に なったよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（bedding） ----------
SCENES.push({
  id: 'bedding',
  draw(t) {
    let o = paperBg();
    o += pop(badge('形は変わっても「体をやさしく包む」心は同じ！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① たためて便利な日本の知恵！', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        futonBedIcon(0, -14, 1.48) +
        text(0, 92, '朝たたんでお部屋を広く使える', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'おひさま に ほすと ポカポカ いい におい に なるね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 世界でも「FUTON」で通じる！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        cattailIcon(0, -14, 1.48) +
        text(0, 92, '草の座ぶとんから世界の言葉へ', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'むかし の くふう が いま も まいにち を ささえているよ', { size: 19, w: 700, fill: C.muted });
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
        g(badge('漢字「蒲団」に草のなごり！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        cattailIcon(0, -16, 1.48) +
        text(0, 92, '「蒲」＝ガマ、「団」＝まるい', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'くさかんむり に むかし の ざいりょう が のこっているんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('いまは「布団」もよく使うよ', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        futonBedIcon(0, -16, 1.48) +
        text(0, 92, '布で作るようになって漢字も変化', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'もの が かわる と かんじ も いっしょ に かわるんだね', { size: 19, w: 700, fill: C.muted });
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
        roundCushionIcon(-425, 0, 0.88) +
        text(70, 4, '「草を編んで作った丸い座ぶとん」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['ガマの丸い座ぶとん', C.accent],
        ['江戸で綿入りに変身', C.blueUi],
        ['蒲団から布団へ', C.ochre]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'こんや ふとんに はいる とき、むかしの ひみつを おもいだしてみよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          futonBedIcon(0, -56, 1.32) +
          text(0, 62, '① ふわふわの布団をさわろう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'あたたかく て ぐっすり ねむれる ありがとう の きもち！', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          roundCushionIcon(0, -56, 1.32) +
          text(0, 62, '② 「昔は丸かったんだよ！」とクイズ', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'おうち の ひと に はなしたら きっと へえ！ って なるよ！', { size: 20, w: 700, fill: C.muted });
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
