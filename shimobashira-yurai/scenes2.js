// ------------------------------------------------------------
// 霜柱（しもばしら）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function frostColumnIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-24" y="10" width="48" height="12" rx="3" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-18" y="-12" width="8" height="22" rx="2" fill="#e0f4ff" stroke="${C.blueUi}" stroke-width="2.5"/>
    <rect x="-6" y="-15" width="9" height="25" rx="2" fill="#fff" stroke="${C.blueUi}" stroke-width="2.5"/>
    <rect x="7" y="-11" width="9" height="21" rx="2" fill="#e0f4ff" stroke="${C.blueUi}" stroke-width="2.5"/>
    <path d="M -22 -14 Q 0 -24 22 -14 L 22 -8 L -22 -8 Z" fill="#8b6240" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}

function fallingIceIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -16 -8 Q -18 -20 -4 -20 Q 4 -26 14 -18 Q 24 -16 20 -6 Z" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
    <line x1="-10" y1="2" x2="-10" y2="18" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="0" y2="20" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
    <line x1="10" y1="4" x2="10" y2="18" stroke="${C.blueUi}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function waterRiseIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="6" width="44" height="16" rx="4" fill="#9c7350" stroke="#4a3529" stroke-width="3"/>
    <path d="M -10 14 V -14 M 0 14 V -18 M 10 14 V -14" stroke="${C.blueUi}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M -14 -8 L -10 -15 L -6 -8 M -4 -12 L 0 -19 L 4 -12 M 6 -8 L 10 -15 L 14 -8" fill="none" stroke="${C.accent}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function moleIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -18 16 C -18 -8 -10 -18 0 -18 C 10 -18 18 -8 18 16 Z" fill="#6d5646" stroke="#4a3529" stroke-width="3.5"/>
    <ellipse cx="0" cy="-2" rx="7" ry="5" fill="#f3b6b6" stroke="#4a3529" stroke-width="2.2"/>
    <circle cx="-7" cy="-8" r="2.2" fill="#fff"/>
    <circle cx="7" cy="-8" r="2.2" fill="#fff"/>
    <path d="M -22 16 H 22" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round"/>
  </g>`;
}

function bootStepIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -14 -20 H 4 V 2 L 20 8 V 18 H -18 V -20 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.2" stroke-linejoin="round"/>
    <line x1="-18" y1="18" x2="20" y2="18" stroke="#4a3529" stroke-width="4" stroke-linecap="round"/>
    <path d="M -12 22 L -6 26 M 2 22 L 8 26 M 14 22 L 20 26" stroke="${C.blueUi}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function morningSunIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="12" fill="${C.gold}" stroke="${C.ochre}" stroke-width="3"/>
    <path d="M 0 -22 V -16 M 0 16 V 22 M -22 0 H -16 M 16 0 H 22 M -15 -15 L -11 -11 M 11 11 L 15 15 M 15 -15 L 11 -11 M -11 11 L -15 15" stroke="${C.ochre}" stroke-width="3" stroke-linecap="round"/>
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
      text(-45, 14, '霜柱（しもばしら）', { size: 56, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうやって土から生えてくるの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(frostColumnIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「しもばしら」は どうやって できる？', { fill: C.accent, size: 32, pad: 32 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '空から氷の棒が降る', sub: 'ゆき みたい に ふる？', icon: fallingIceIcon(0, -48, 0.98) },
      { n: '2', title: '土の中の水が吸い上がって凍る', sub: 'した から にょきにょき！', icon: waterRiseIcon(0, -48, 0.98) },
      { n: '3', title: 'モグラが氷を削る', sub: 'じめん の なか で こうさく？', icon: moleIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：土の水が吸い上がって凍る（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('寒い夜に土の中の水が吸い上がって凍るよ！', { fill: C.blueUi, size: 31, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('細いすき間から水をぐんぐん吸う！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        waterRiseIcon(0, -14, 1.42) +
        text(0, 92, '表面が先にカチッと凍るよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'した の つち から ほそい すきま を みず が すいあがるんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('次々凍って地面を押し上げる！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        frostColumnIcon(0, -14, 1.42) +
        text(0, 92, '細い氷の柱「霜柱」が完成！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'つち を もちあげ ながら にょきにょき のびて いくんだよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 29 });
    return o;
  }
});

// ---------- 5. 深掘り：土を持ち上げる力とサクサク音（push） ----------
SCENES.push({
  id: 'push',
  draw(t) {
    let o = paperBg();
    o += pop(badge('氷の柱が土を持ち上げ、踏むとサクサク鳴るよ！', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① たくさんの氷柱が土を持ち上げる！', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        frostColumnIcon(0, -14, 1.45) +
        text(0, 92, '小さな氷の柱が並んだ神殿みたい！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 140, 'かみのけ みたい に ほそい こおり が たくさん あつまるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 細い柱が折れるからサクサク音！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        bootStepIcon(0, -14, 1.42) +
        text(0, 92, '踏むと心地よいサクサク音！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'ほそい こおり の はしら が パキパキ おれる おと なんだね', { size: 19, w: 700, fill: C.muted });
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
        g(badge('水を含むふかふかの土にできやすい！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        frostColumnIcon(0, -16, 1.48) +
        text(0, 92, '大きいと10センチ以上になることも！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'みず を よく ふくむ つち だと ぐんぐん のびる んだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('おひさまが出るとすっと溶けるよ！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        morningSunIcon(0, -16, 1.48) +
        text(0, 92, '寒い冬の朝だけのたからもの！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'はやおき した あさ だけ に あえる しぜん の ふしぎ だよ', { size: 20, w: 700, fill: C.muted });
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
        waterRiseIcon(-425, 0, 0.88) +
        text(70, 4, '「土の中の水が吸い上がって凍る」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['下から水を吸い上げる', C.accent],
        ['土を押し上げて成長', C.blueUi],
        ['冬の朝だけの宝物', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'さむい ふゆの あさ、しもばしらを さがしてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          frostColumnIcon(0, -56, 1.32) +
          text(0, 62, '① 公園や庭の土を観察しよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'つち を もちあげる ほそい こおり の はしら を みつけよう', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          bootStepIcon(0, -56, 1.32) +
          text(0, 62, '② サクサクいい音を楽しもう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'ふゆ の あさ だけ の たのしい かんさつ タイム だね！', { size: 20, w: 700, fill: C.muted });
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
