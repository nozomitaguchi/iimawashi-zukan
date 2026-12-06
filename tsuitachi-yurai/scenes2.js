// ------------------------------------------------------------
// ついたち・はつか
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function calendarOneIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="-18" width="40" height="38" rx="5" fill="#fffaf0" stroke="#4a3529" stroke-width="3.2"/>
    <rect x="-20" y="-18" width="40" height="12" rx="4" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
    <text x="0" y="9" font-size="22" font-weight="900" fill="${C.accent}" text-anchor="middle" dominant-baseline="middle">1</text>
  </g>`;
}

function moonPhaseIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="20" fill="#23374d" stroke="#4a3529" stroke-width="3.2"/>
    <path d="M 4 -14 A 14 14 0 1 0 12 10 A 11 11 0 1 1 4 -14 Z" fill="${C.gold}"/>
    <circle cx="10" cy="-7" r="2.2" fill="#fffaf0"/>
  </g>`;
}

function mochiPoundIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="0" width="36" height="18" rx="4" fill="${C.ochre}" stroke="#4a3529" stroke-width="3"/>
    <ellipse cx="0" cy="0" rx="16" ry="8" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <path d="M 6 -18 L 16 -8 L 12 -4 L 2 -14 Z" fill="#c79a6b" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function hopRabbitIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-6" cy="-14" rx="4" ry="10" fill="#fff" stroke="#4a3529" stroke-width="2.6"/>
    <ellipse cx="6" cy="-14" rx="4" ry="10" fill="#fff" stroke="#4a3529" stroke-width="2.6"/>
    <circle cx="0" cy="4" r="14" fill="#fff" stroke="#4a3529" stroke-width="3"/>
    <circle cx="-5" cy="2" r="2.2" fill="#4a3529"/>
    <circle cx="5" cy="2" r="2.2" fill="#4a3529"/>
    <circle cx="0" cy="7" r="2.2" fill="${C.redUi}"/>
  </g>`;
}

function twentyBadgeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="21" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.5"/>
    <text x="0" y="2" font-size="22" font-weight="900" fill="${C.blueUi}" text-anchor="middle" dominant-baseline="middle">20</text>
  </g>`;
}

function bellNewYearIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -16 14 L -12 -12 C -12 -18 12 -18 12 -12 L 16 14 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="3.2" stroke-linejoin="round"/>
    <line x1="-18" y1="14" x2="18" y2="14" stroke="#4a3529" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="0" cy="2" r="4" fill="${C.gold}"/>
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
      g(badge('きょうの こよみことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'ついたち・はつか', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうして1日や20日を特別に読むの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(calendarOneIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「ついたち」の もともとの ことばは？', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '新しい月が始まる「月立ち」', sub: 'おつきさま の 1にちめ！', icon: moonPhaseIcon(0, -48, 0.98) },
      { n: '2', title: 'おもちをぺったん「つきたて」', sub: 'おもちつき の ひ？', icon: mochiPoundIcon(0, -48, 0.98) },
      { n: '3', title: 'うさぎがぴょんと「ついたよ」', sub: 'ゴール に とうちゃく？', icon: hopRabbitIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：お月さまが始まる「月立ち（つきたち）」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('昔のカレンダーはお月さまの満ち欠けで決めていたよ！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('新しい月が立ち上がる1日目！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        moonPhaseIcon(0, -14, 1.45) +
        text(0, 92, '「月立ち（つきたち）」と呼んだよ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'しんげつ から あたらしい つき が はじまる ひ なんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('言いやすく変化して「ついたち」！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        text(0, -12, 'つきたち → ついたち', { size: 46, w: 900, fill: C.accent }) +
        text(0, 92, '夜空の月がみんなのカレンダー！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'むかし の ひと の おつきさま との くらし が のこっているよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 995, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 29 });
    return o;
  }
});

// ---------- 5. 深掘り：20日「はつか」は昔の「はた（20）」（hatsuka） ----------
SCENES.push({
  id: 'hatsuka',
  draw(t) {
    let o = paperBg();
    o += pop(badge('20日「はつか」は昔の日本語の「はた（20）」から！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 昔の日本語で20＝「はた」！', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -136 }) +
        twentyBadgeIcon(0, -14, 1.48) +
        text(0, 92, '「はた」＋日「か」＝「はつか」！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, '20 に ひ を あらわす「か」が ついたんだよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 20歳「はたち」も同じ仲間！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        text(0, -12, 'はつか・はたち', { size: 48, w: 900, fill: C.blueUi }) +
        text(0, 92, 'どちらも「20」の数え方が由来！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'おなじ「はた」から うまれた なかよし ことば なんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 29 });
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
        g(badge('30日は「みそか」、12月31日は？', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        bellNewYearIcon(0, -16, 1.45) +
        text(0, 92, '1年の最後が「おおみそか」！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, '30 を「みそ」と よんだ から みそか に なったんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('ふつか・みっか・よっか も昔の数！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        calendarOneIcon(0, -16, 1.45) +
        text(0, 92, '日本の古い数え方が今も活躍！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'ひと・ふた・み・よ・いつ の ひびき が のこって いるよ', { size: 19, w: 700, fill: C.muted });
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
        moonPhaseIcon(-425, 0, 0.88) +
        text(70, 4, '「新しい月が始まる『月立ち』」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['月立ち→ついたち', C.accent],
        ['はた（20）→はつか', C.blueUi],
        ['みそ（30）→おおみそか', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, '1にちから 10かまで こえに だして よんでみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          calendarOneIcon(0, -56, 1.32) +
          text(0, 62, '① カレンダーを見て数えよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'ついたち・ふつか・みっか・よっか・いつか…！', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          twentyBadgeIcon(0, -56, 1.32) +
          text(0, 62, '② リズムよく言えたら名人！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'はつか や おおみそか も いっしょ に おぼえちゃおう！', { size: 20, w: 700, fill: C.muted });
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
