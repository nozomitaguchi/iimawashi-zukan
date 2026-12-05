// ------------------------------------------------------------
// 粉雪（こなゆき）と牡丹雪（ぼたんゆき）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function konayukiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-22" cy="-16" r="5" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="8" cy="-22" r="4.5" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="26" cy="-4" r="5" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="-6" cy="4" r="6" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="-24" cy="18" r="4.5" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="14" cy="18" r="5.5" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
    <path d="M -6 -4 V 12 M -14 4 H 2 M -12 -2 L 0 10 M 0 -2 L -12 10" stroke="${C.blueUi}" stroke-width="2" stroke-linecap="round"/>
  </g>`;
}

function botanyukiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-10" cy="-6" r="15" fill="#fff" stroke="${C.blueUi}" stroke-width="3.5"/>
    <circle cx="12" cy="-10" r="14" fill="#fff" stroke="${C.blueUi}" stroke-width="3.5"/>
    <circle cx="0" cy="10" r="16" fill="#fff" stroke="${C.blueUi}" stroke-width="3.5"/>
    <circle cx="-20" cy="10" r="11" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="18" cy="10" r="12" fill="#fff" stroke="${C.blueUi}" stroke-width="3"/>
    <circle cx="0" cy="-2" r="12" fill="#fff"/>
    <circle cx="22" cy="-22" r="9" fill="#f7a098" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="22" cy="-22" r="3.5" fill="${C.gold}"/>
  </g>`;
}

function buttonCloudIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="28" fill="#fff" stroke="${C.blueUi}" stroke-width="4.5"/>
    <circle cx="0" cy="0" r="20" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="2.5"/>
    <circle cx="-7" cy="-7" r="3.5" fill="${C.blueUi}"/>
    <circle cx="7" cy="-7" r="3.5" fill="${C.blueUi}"/>
    <circle cx="-7" cy="7" r="3.5" fill="${C.blueUi}"/>
    <circle cx="7" cy="7" r="3.5" fill="${C.blueUi}"/>
  </g>`;
}

function skyRabbitSnowIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="20" rx="34" ry="12" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3"/>
    <ellipse cx="-14" cy="-18" rx="5.5" ry="13" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <ellipse cx="-2" cy="-18" rx="5.5" ry="13" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-8" cy="0" r="14" fill="#fff" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="-11" cy="-2" r="2.2" fill="#4a3529"/>
    <circle cx="-3" cy="-2" r="2.2" fill="#4a3529"/>
    <circle cx="18" cy="6" r="12" fill="#fff" stroke="${C.blueUi}" stroke-width="3.5"/>
  </g>`;
}

function snowmanSolidIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="14" r="21" fill="#fff" stroke="#4a3529" stroke-width="3.5"/>
    <circle cx="0" cy="-12" r="15" fill="#fff" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-13" y="-2" width="26" height="7" rx="3.5" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="-5" cy="-15" r="2.2" fill="#4a3529"/>
    <circle cx="5" cy="-15" r="2.2" fill="#4a3529"/>
    <polygon points="0,-11 11,-9 0,-7" fill="${C.ochre}"/>
  </g>`;
}

function gloveCrystalIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -24 26 V -6 A 20 20 0 0 1 16 -6 V 26 Z" fill="#2c3e50" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M 14 2 L 28 -4 A 7 7 0 0 1 32 8 L 16 16 Z" fill="#2c3e50" stroke="#4a3529" stroke-width="3.5"/>
    <path d="M -4 -14 V 10 M -16 -2 H 8 M -13 -11 L 5 7 M 5 -11 L -13 7" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="-4" cy="-2" r="3" fill="${C.blueSoft}"/>
  </g>`;
}

function skyLetterIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-32" y="-20" width="64" height="42" rx="8" fill="#fff" stroke="${C.blueUi}" stroke-width="4"/>
    <path d="M -30 -16 L 0 4 L 30 -16" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="0" cy="4" r="6" fill="${C.redUi}"/>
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
      text(-45, 14, '粉雪 と 牡丹雪', { size: 64, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'おなじ雪なのに どうして形がちがうの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(botanyukiIcon(0, 4, 1.12), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1740, 815, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「ぼたんゆき」が大きくなる ひみつは？', { fill: C.accent, size: 34, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '雲がボタンの形をしている', sub: 'ようふくの ボタンの くも？', icon: buttonCloudIcon(0, -48, 0.98) },
      { n: '2', title: '雪の粒がくっついて大きくなる', sub: 'おちる とちゅうで ぺたっ！', icon: botanyukiIcon(0, -48, 0.98) },
      { n: '3', title: 'うさぎが空で丸めて落とす', sub: 'ころころ まるめて ぽい？', icon: skyRabbitSnowIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：空の温度と「牡丹」の花（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('空の温度で 雪のくっつきかた が変わるんだよ！', { fill: C.blueUi, size: 34, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('とても寒い日 → 粉雪（こなゆき）', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -136 }) +
        konayukiIcon(0, -14, 1.42) +
        text(0, 92, '結晶が かわいて さらさら 1粒ずつ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'こな みたいに かるく まいちる ゆき だよ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('少し暖かい日 → 牡丹雪（ぼたんゆき）', { fill: C.accent, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        botanyukiIcon(0, -14, 1.38) +
        text(0, 92, '粒どうしが 合体して 牡丹の花みたいに！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'おおきな おはな が ひらひら おちる ようす なんだ', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(3) - 0.35, side: 'left', size: 31 });
    return o;
  }
});

// ---------- 5. 深掘り：雪あそびと空の寒さ（temp） ----------
SCENES.push({
  id: 'temp',
  draw(t) {
    let o = paperBg();
    o += pop(badge('雪のふりかたを見るだけで、空の寒さがわかっちゃう！', { fill: C.accent, size: 32, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① さらさら 粉雪', { fill: C.ochre, color: '#fff', size: 27, pad: 24 }), { x: 0, y: -136 }) +
        konayukiIcon(0, -14, 1.42) +
        text(0, 92, 'かわいていて ぎゅっと 固まりにくい', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'スキー場 では ふかふか パウダースノー だよ！', { size: 22, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② しっとり 牡丹雪', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        snowmanSolidIcon(0, -14, 1.38) +
        text(0, 92, 'ぎゅっと まるめて 雪だるまに ぴったり！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'すこし しめって いるから くっつき やすいんだね', { size: 22, w: 700, fill: C.muted });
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
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('「雪は天から送られた手紙」', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        skyLetterIcon(0, -16, 1.38) +
        text(0, 92, '結晶の形で 上空の天気がわかる！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'こさめ や あられ など 日本語 は 天気のことば が 豊か', { size: 21, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.accent, sw: 5 }) +
        g(badge('黒い手袋で 結晶を観察！', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        gloveCrystalIcon(0, -16, 1.38) +
        text(0, 92, 'きれいな 六角形 が 見えることも！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'とける まえ に そっと のぞいて みてね', { size: 23, w: 700, fill: C.muted });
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
        botanyukiIcon(-425, 0, 0.85) +
        text(70, 4, '「ゆきの つぶが くっついて 大きく なったから」でした！', { size: 31, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['寒いとさらさら粉雪', C.blueUi],
        ['粒が合体→牡丹雪', C.accent],
        ['雪は天からの手紙', C.ochre],
      ], t, 960, 565, { size: 30, gap: 24, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'ゆきが ふったら、てぶくろで うけて みてみよう！', { size: 32, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          gloveCrystalIcon(0, -56, 1.32) +
          text(0, 62, '① 手袋の上で 雪を観察！', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'さらさら かな？ ふわふわ 大きい かな？', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          botanyukiIcon(0, -56, 1.28) +
          text(0, 62, '②「きょうは ぼたんゆき だね！」', { size: 29, w: 900, fill: C.ink }) +
          text(0, 118, 'そら の おんど に きづけたら すごいよ！', { size: 23, w: 700, fill: C.muted });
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
