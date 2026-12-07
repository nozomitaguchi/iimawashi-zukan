// ------------------------------------------------------------
// こいのぼり の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function waterfallKoiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-20" width="36" height="40" rx="5" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="2.8"/>
    <path d="M -8 -18 L -8 18 M 8 -18 L 8 18" stroke="#fff" stroke-width="3" stroke-dasharray="6 4"/>
    <ellipse cx="0" cy="-2" rx="10" ry="14" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.6"/>
    <polygon points="0,12 -7,20 7,20" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="-3" cy="-8" r="2" fill="#fff"/>
  </g>`;
}
function dragonIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 14 C -10 -4 8 -2 14 -14" fill="none" stroke="${C.accent}" stroke-width="10" stroke-linecap="round"/>
    <path d="M -18 14 C -10 -4 8 -2 14 -14" fill="none" stroke="#4a3529" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="14" cy="-14" r="7" fill="${C.accent}" stroke="#4a3529" stroke-width="2.6"/>
    <circle cx="16" cy="-16" r="2" fill="${C.gold}"/>
    <path d="M 10 -20 L 6 -25 M 16 -21 L 19 -26" stroke="${C.gold}" stroke-width="2.6" stroke-linecap="round"/>
  </g>`;
}
function koinoboriIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-18" y1="-22" x2="-18" y2="22" stroke="${C.ochre}" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M -16 -14 L 18 -18 L 12 -9 L 18 0 L -16 -4 Z" fill="${C.ink}" stroke="#4a3529" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M -16 4 L 14 1 L 9 8 L 14 15 L -16 12 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.4" stroke-linejoin="round"/>
  </g>`;
}
function familyKoiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="-16" width="40" height="9" rx="4" fill="${C.ink}" stroke="#4a3529" stroke-width="2.4"/>
    <rect x="-16" y="-4" width="34" height="9" rx="4" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.4"/>
    <rect x="-12" y="8" width="28" height="9" rx="4" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.4"/>
  </g>`;
}
function eagleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -22 -4 Q -10 -18 0 -4 Q 10 -18 22 -4 L 14 8 L 0 4 L -14 8 Z" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="0" cy="-4" r="5" fill="#fff" stroke="#4a3529" stroke-width="2.2"/>
  </g>`;
}
function whaleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -20 6 C -20 -12 8 -14 16 2 L 24 -4 L 22 10 L 14 12 C 2 16 -20 14 -20 6 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="-10" cy="2" r="2.2" fill="#fff"/>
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
      text(-45, 14, 'こいのぼり の ひみつ', { size: 56, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうしてコイが空を泳いで滝をのぼるの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(koinoboriIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：たきを のぼりきった コイは なにに なる？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '空を飛ぶ大きなワシ', sub: 'つばさ を ひろげて？', icon: eagleIcon(0, -48, 0.98) },
      { n: '2', title: 'きらきら光るクジラ', sub: 'うみ の おうさま？', icon: whaleIcon(0, -48, 0.98) },
      { n: '3', title: '空へ舞い上がるリュウ', sub: 'でんせつ の「登竜門」！', icon: dragonIcon(0, -48, 0.98) }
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
    o += pop(badge('中国の伝説「登竜門」：滝を登ったコイが竜に変身！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('激しい滝「竜門」に挑戦！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        waterfallKoiIcon(0, -14, 1.48) +
        text(0, 92, '流れに負けずぐいぐい登るコイ', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'たくさん の さかな の なか で コイ だけ が のぼりきったよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('見事かっこいい竜に変身！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        dragonIcon(0, -14, 1.48) +
        text(0, 92, '大空へまいあがる強い姿！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'がんばりぬく コイ が げんき な せいちょう の シンボル に！', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（dragon） ----------
SCENES.push({
  id: 'dragon',
  draw(t) {
    let o = paperBg();
    o += pop(badge('こどもの日に「元気に育ってね！」の願いをこめて！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 江戸時代から続くこいのぼり', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        koinoboriIcon(0, -14, 1.48) +
        text(0, 92, '5月5日の青空を元気に泳ぐ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'かぜ に むかって およぐ すがた に たくましさ を ねがったよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 家族みんなで並んでいるよ！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        familyKoiIcon(0, -14, 1.48) +
        text(0, 92, '黒＝父・赤＝母・青＝子ども', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'かぞく みんな で げんき に すごそう の メッセージ だね', { size: 19, w: 700, fill: C.muted });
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
        g(badge('伝説から「登竜門」が誕生！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        waterfallKoiIcon(0, -16, 1.48) +
        text(0, 92, '大事な挑戦の入り口のこと', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'むずかしい とびら を こえて せいちょう する たとえ だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('一番上のヒラヒラは「吹き流し」', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        koinoboriIcon(0, -16, 1.48) +
        text(0, 92, '5つの色に魔よけの願い！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'わるい もの から こども を まもる たいせつ な かざり なんだ', { size: 19, w: 700, fill: C.muted });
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
        dragonIcon(-425, 0, 0.88) +
        text(70, 4, '「空へ舞い上がるかっこいいリュウ」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['中国の伝説「登竜門」', C.accent],
        ['コイが竜に変身', C.blueUi],
        ['元気な成長の願い', C.ochre]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, '5がつに こいのぼりを みつけたら、いろや うごきを かんさつ してみよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          familyKoiIcon(0, -56, 1.32) +
          text(0, 62, '① 何匹およいでいるか数えよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'くろ・あか・あお や 5いろ の ふきながし を みつけよう', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          dragonIcon(0, -56, 1.32) +
          text(0, 62, '② 「竜になるんだよ！」と話そう', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'たき を のぼる でんせつ を かぞく に おしえてあげよう！', { size: 20, w: 700, fill: C.muted });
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
