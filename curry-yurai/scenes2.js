// ------------------------------------------------------------
// カレー の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function curryPlateIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="22" ry="13" fill="#fff" stroke="#4a3529" stroke-width="2.6"/>
    <path d="M -18 4 A 18 10 0 0 0 0 14 L 0 -6 A 18 10 0 0 0 -18 4 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="2"/>
    <path d="M 18 4 A 18 10 0 0 1 0 14 L 0 -6 A 18 10 0 0 1 18 4 Z" fill="#fffaf0" stroke="#4a3529" stroke-width="2"/>
    <circle cx="-8" cy="3" r="3" fill="${C.redUi}"/>
    <circle cx="-5" cy="8" r="2.5" fill="${C.gold}"/>
  </g>`;
}
function spicePotIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="5" rx="16" ry="12" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.6"/>
    <rect x="-12" y="-10" width="24" height="6" rx="3" fill="${C.gold}" stroke="#4a3529" stroke-width="2.4"/>
    <path d="M -6 -14 Q -4 -19 -6 -22 M 5 -14 Q 7 -19 5 -22" fill="none" stroke="${C.ochre}" stroke-width="2.4" stroke-linecap="round"/>
  </g>`;
}
function chiliMiniIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -14 10 Q 0 14 14 -10 Q 2 -6 -14 10 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.4"/>
  </g>`;
}
function leafBrownIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -16 10 Q -4 -14 16 -10 Q 6 14 -16 10 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.6"/>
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
      g(badge('きょうの たべもの', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'カレー の ひみつ', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして「カレー」っていうの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(curryPlateIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「カレー」の もとに なった 意味は？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '辛いから「からー」が変化', sub: 'からい から かな？', icon: chiliMiniIcon(0, -48, 0.98) },
      { n: '2', title: '枯れ葉みたいな茶色だから', sub: 'いろ の せい？', icon: leafBrownIcon(0, -48, 0.98) },
      { n: '3', title: '南インドの「カリ＝汁・おかず」', sub: '海を旅してきた言葉！', icon: curryPlateIcon(0, -48, 0.98) }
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
    o += pop(badge('南インド「カリ」→イギリス「カリー」→日本「カレーライス」！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('南インドのタミル語「カリ」', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        spicePotIcon(0, -14, 1.48) +
        text(0, 92, 'スパイスで煮込む「汁・おかず」', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'うみ を わたって イギリス へ つたわり 「カリー」 に なったよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('日本でとろ〜り「カレーライス」', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        curryPlateIcon(0, -14, 1.48) +
        text(0, 92, '小麦粉のとろみ＋ごはんに合体！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'めいじじだい に つたわって にほん の ていばん 料理 に なったよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（voyage） ----------
SCENES.push({
  id: 'voyage',
  draw(t) {
    let o = paperBg();
    o += pop(badge('インド→イギリス→日本！カレー大冒険のひみつ', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① イギリスでとろみ＆カレー粉', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        spicePotIcon(0, -14, 1.48) +
        text(0, 92, 'いつでも簡単に作れる大発明！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ふね の なか で こぼれにくい よう とろみ を つけた とも 言われるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 日本のごはんと相性ばつぐん', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        curryPlateIcon(0, -14, 1.48) +
        text(0, 92, '20種類以上のスパイスの香り', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'あまぐち も 野菜たっぷり も かぞく みんな が えがお に なるね！', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('B', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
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
        g(badge('インドでは料理ごとの名前で呼ぶ', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        spicePotIcon(0, -16, 1.48) +
        text(0, 92, '「ダール」「マサラ」など多彩！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'ぜんぶ まとめて 「カレー」 と よぶ の は 外国 から 広まった 呼び方 だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('日本のカレールウは世界でも人気', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        curryPlateIcon(0, -16, 1.48) +
        text(0, 92, '固形ルウは日本生まれの工夫！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'おうち で ぽん と 入れる だけ で プロ の 味 に なるんだね', { size: 19, w: 700, fill: C.muted });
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
        curryPlateIcon(-425, 0, 0.88) +
        text(70, 4, '「南インドの言葉で『汁・おかず』を意味する『カリ』」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['タミル語「カリ」', C.ochre],
        ['印→英→日の大冒険', C.blueUi],
        ['とろみは日本定番', C.redUi]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'カレーの なかに 入っている おやさいを、おうちの ひとと いいあって みよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          curryPlateIcon(0, -56, 1.32) +
          text(0, 62, '① カレーの具材を3つ言おう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'じゃがいも・にんじん・たまねぎ… ほかに なに が すき？', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          spicePotIcon(0, -56, 1.32) +
          text(0, 62, '② スパイスの香りをかごう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'いい におい に 20種類 いじょう の スパイス が つまってるよ！', { size: 20, w: 700, fill: C.muted });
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
