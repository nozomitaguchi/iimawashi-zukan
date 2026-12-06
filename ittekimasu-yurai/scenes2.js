// ------------------------------------------------------------
// いってきます・いってらっしゃい
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function roundTripIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 -8 H 14" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
    <polyline points="8,-15 16,-8 8,-1" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 18 8 H -14" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
    <polyline points="-8,1 -16,8 -8,15" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function shirtWearIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 -12 L -8 -16 H 8 L 18 -12 L 14 -2 L 10 -4 V 16 H -10 V -4 L -14 -2 Z" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}

function homeReturnIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-20,-2 0,-18 20,-2" fill="${C.redUi}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <rect x="-15" y="-2" width="30" height="20" fill="#fffaf0" stroke="#4a3529" stroke-width="3"/>
    <rect x="-5" y="6" width="10" height="12" fill="${C.accent}" stroke="#4a3529" stroke-width="2.2"/>
  </g>`;
}

function rainUmbrellaIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -20 0 A 20 18 0 0 1 20 0 Z" fill="${C.blueUi}" stroke="#4a3529" stroke-width="3"/>
    <path d="M 0 0 V 14 C 0 18 6 18 6 14" fill="none" stroke="#4a3529" stroke-width="3.2" stroke-linecap="round"/>
  </g>`;
}

function heartShieldIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 0 -18 L 18 -10 V 2 C 18 14 0 20 0 20 C 0 20 -18 14 -18 2 V -10 Z" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M 0 8 C -8 2 -9 -5 -4 -6 C -1 -6 0 -3 0 -2 C 0 -3 1 -6 4 -6 C 9 -5 8 2 0 8 Z" fill="${C.redUi}"/>
  </g>`;
}

function sunriseDoorIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -20 14 H 20" stroke="${C.ochre}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M -12 14 A 12 12 0 0 1 12 14" fill="${C.gold}" stroke="${C.ochre}" stroke-width="3"/>
    <path d="M 0 -8 V -2 M -14 -2 L -10 2 M 14 -2 L 10 2" stroke="${C.ochre}" stroke-width="3" stroke-linecap="round"/>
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
      g(badge('きょうの あいさつことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'いってきます・いってらっしゃい', { size: 46, w: 900, fill: C.accent, ls: 0.02 }) +
      text(0, 108, '「行って帰ってくる」の約束だったの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(roundTripIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1720, 825, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「いってきます」の「きます」の いみは？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '新しいお洋服を「着ます」', sub: 'おしゃれ を する？', icon: shirtWearIcon(0, -48, 0.98) },
      { n: '2', title: 'おうちへ無事に「帰ってきます」', sub: 'おうふく の やくそく！', icon: homeReturnIcon(0, -48, 0.98) },
      { n: '3', title: 'お昼に雨が降って「きます」', sub: 'おてんき よほう？', icon: rainUmbrellaIcon(0, -48, 0.98) },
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
        text(0, 62, c.title, { size: 24, w: 900, fill: C.ink }) +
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

// ---------- 4. 由来：「行って＋帰ってきます」の往復セット（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「行って、またこのおうちへ帰ってきます」の約束！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('「いってきます」＝行き＋帰り！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        roundTripIcon(0, -14, 1.48) +
        text(0, 92, 'お出かけと帰宅がセットの言葉！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ただ の バイバイ じゃなく おうふく の やくそく なんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('「いってらっしゃい」＝元気に帰ってね', { fill: C.accent, size: 22, pad: 18 }), { x: 0, y: -136 }) +
        homeReturnIcon(0, -14, 1.48) +
        text(0, 92, 'やさしい答えがセットになるよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, '「ぶじ に かえって きてね！」の あたたかい こたえ だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 29 });
    return o;
  }
});

// ---------- 5. 深掘り：安全を祈るあたたかい願い（wish） ----------
SCENES.push({
  id: 'wish',
  draw(t) {
    let o = paperBg();
    o += pop(badge('家族の安全を願うあたたかい魔法のあいさつだよ！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 昔は旅に出る人への無事の祈り！', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        heartShieldIcon(0, -14, 1.48) +
        text(0, 92, '「元気に戻りますように」の願い！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'とおく へ たび に でる ひと を みおくる ことば だったよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 今は毎日の学校・お仕事の守り！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        sunriseDoorIcon(0, -14, 1.48) +
        text(0, 92, '毎朝の元気なスイッチになるよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'あんぜん に すごして ね の きもち が つまって いるんだ', { size: 19, w: 700, fill: C.muted });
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
        g(badge('「ただいま」＝「ただいま帰りました」', { fill: C.accent, size: 22, pad: 18 }), { x: 0, y: -145 }) +
        homeReturnIcon(0, -16, 1.48) +
        text(0, 92, '「おかえり」でほっと安心！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'ぶじ に ただいま と つたえて やくそく が かなうんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('4つの言葉がぐるっとつながる！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        roundTripIcon(0, -16, 1.48) +
        text(0, 92, '朝と夕方をむすぶ素敵なリレー！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'いってきます→いってらっしゃい→ただいま→おかえり！', { size: 19, w: 700, fill: C.muted });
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
        text(-565, 4, '2', { size: 58, w: 900, fill: '#fff' }) +
        homeReturnIcon(-425, 0, 0.88) +
        text(70, 4, '「おうちへ無事に『帰ってきます』」でした！', { size: 31, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['行って＋帰る往復約束', C.accent],
        ['安全を願うあいさつ', C.blueUi],
        ['ただいま・おかえりへ', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'あしたの あさ、げんきに「いってきます！」と いってみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          sunriseDoorIcon(0, -56, 1.32) +
          text(0, 62, '① 玄関で元気にあいさつ！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'かぞく の かお を みて「いってきます！」と いおう', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          heartShieldIcon(0, -56, 1.32) +
          text(0, 62, '② 笑顔で素敵な1日の始まり！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'かえったら「ただいま！」も わすれずに ね！', { size: 20, w: 700, fill: C.muted });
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
