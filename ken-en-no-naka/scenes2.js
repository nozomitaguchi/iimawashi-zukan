// ------------------------------------------------------------
// 犬猿の仲
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function dogMonkeySparkIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-40,-10 -46,-30 -28,-20" fill="${C.ochre}" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-26" cy="4" r="19" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-20" cy="0" r="3" fill="#1e1d19"/>
    <circle cx="42" cy="0" r="8" fill="#a66844" stroke="#4a3529" stroke-width="3"/>
    <circle cx="26" cy="4" r="19" fill="#a66844" stroke="#4a3529" stroke-width="4"/>
    <ellipse cx="26" cy="8" rx="13" ry="10" fill="${C.redSoft}"/>
    <circle cx="20" cy="0" r="3" fill="#1e1d19"/>
    <polygon points="0,-24 -8,-2 2,-2 -4,18 10,-6 0,-6" fill="${C.redUi}" stroke="#fff" stroke-width="1.5"/>
  </g>`;
}

function bestFriendsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-22" cy="2" r="18" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4.5"/>
    <circle cx="22" cy="2" r="18" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4.5"/>
    <path d="M 0 -8 C -14 -20 -16 -32 -6 -32 C -2 -32 0 -27 0 -27 C 0 -27 2 -32 6 -32 C 16 -32 14 -20 0 -8 Z" fill="${C.redUi}"/>
  </g>`;
}

function walkPathIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-16" cy="10" rx="14" ry="8" fill="${C.accent}" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="18" cy="-8" rx="14" ry="8" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -34 26 Q 0 18 36 26" fill="none" stroke="${C.ochre}" stroke-width="5" stroke-dasharray="6 6" stroke-linecap="round"/>
  </g>`;
}

function momotaroTeamIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -32 C 26 -24 34 6 0 32 C -34 6 -26 -24 0 -32 Z" fill="#f7b7c4" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -14 26 Q -28 24 -30 12 M 14 26 Q 28 24 30 12" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="-12" cy="4" r="9" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="12" cy="4" r="9" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
    <circle cx="0" cy="-10" r="9" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function zodiacBirdIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-36" cy="0" r="18" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="4"/>
    <text x="-36" y="2" font-size="20" font-weight="900" fill="${C.redUi}" text-anchor="middle" dominant-baseline="middle">申</text>
    <circle cx="0" cy="0" r="22" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4.5"/>
    <text x="0" y="2" font-size="22" font-weight="900" fill="${C.accent}" text-anchor="middle" dominant-baseline="middle">酉</text>
    <circle cx="36" cy="0" r="18" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="4"/>
    <text x="36" y="2" font-size="20" font-weight="900" fill="${C.blueUi}" text-anchor="middle" dominant-baseline="middle">戌</text>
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
      g(badge('きょうの ことわざ', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '犬猿の仲', { size: 78, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして イヌと サルは ケンカするの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(dogMonkeySparkIcon(0, 4, 1.06), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('K', t, 220, 805, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 35 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「けんえんの なか」は どんな かんけい？', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'いつでも 大しんゆう！', sub: 'とっても なかよし？', icon: bestFriendsIcon(0, -48, 1.0) },
      { n: '2', title: 'いっしょに おさんぽ', sub: 'たのしく てくてく？', icon: walkPathIcon(0, -48, 1.0) },
      { n: '3', title: 'なかが わるくて ケンカ', sub: 'あうと すぐ バチバチ！', icon: dogMonkeySparkIcon(0, -48, 0.94) },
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
        text(0, 62, c.title, { size: 30, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：警戒しあうイヌとサル（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('むかしから おたがいを けいかい しあう「犬」と「猿」！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('ほえたり いかく したり！', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        dogMonkeySparkIcon(0, -14, 1.32) +
        text(0, 92, 'イヌ と サル が ばちばち けいかい！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'あう と すぐ ケンカ しちゃう イメージ だよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('ことば の いみ', { fill: C.accent, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        g(badge('犬（けん）＋ 猿（えん）の仲', { fill: C.ochre, color: '#fff', size: 32, pad: 26 }), { x: 0, y: -22 }) +
        text(0, 88, 'とても なかが わるい ふたり の たとえ！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 136, 'せいかく が あわなくて ぶつかる とき に つかうよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 36 });
    return o;
  }
});

// ---------- 5. 桃太郎では最強チーム！（harmony） ----------
SCENES.push({
  id: 'harmony',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ももたろう では イヌと サルが きょうりょく する さいきょう チーム！', { fill: C.accent, size: 31, pad: 32 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('おなじ もくひょう に むかえば！', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        momotaroTeamIcon(0, -14, 1.32) +
        text(0, 92, 'きびだんご で ちから を あわせる！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'おにたいじ の たび で すばらしい チームワーク', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('ちがい が あるから つよい！', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        bestFriendsIcon(0, -10, 1.32) +
        text(0, 92, 'せいかく が ちがっても なかよく できる！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'それぞれ の とくい を いかしあえば さいこう だね', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'right', size: 36 });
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
        g(badge('じゅうにし の ならびかた の ひみつ！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        zodiacBirdIcon(0, -18, 1.32) +
        text(0, 92, 'さる（申）・とり（酉）・いぬ（戌）！', { size: 29, w: 900, fill: C.ink }) +
        text(0, 142, 'まん中 の トリ が なかだち する おはなし も あるよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('ももたろう の おとも も おなじ 3びき！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        momotaroTeamIcon(0, -18, 1.28) +
        text(0, 92, 'イヌ・サル・キジ（トリ）の すごい つながり！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'むかしばなし にも かくれた ヒント が あったんだね', { size: 22, w: 700, fill: C.muted });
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
        dogMonkeySparkIcon(-425, 0, 0.80) +
        text(70, 4, '「とても なかが わるくて ケンカばかり」でした！', { size: 37, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['イヌとサルの仲', C.accent],
        ['協力すれば最強チーム', C.blueUi],
        ['十二支はトリが間', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'いけんが ちがっても、まず あいての はなしを きこう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          bestFriendsIcon(0, -52, 1.25) +
          text(0, 62, '① まず あいて の 話を きこう', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ちがい を しると おたがい が よく わかるよ', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          momotaroTeamIcon(0, -56, 1.24) +
          text(0, 62, '② ちから を あわせて チームに！', { size: 30, w: 900, fill: C.ink }) +
          text(0, 118, 'ちがう せいかく こそ すてきな つよみ だよ！', { size: 23, w: 700, fill: C.muted });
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
