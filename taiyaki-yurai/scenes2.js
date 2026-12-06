// ------------------------------------------------------------
// たいやき（鯛焼き）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function taiyakiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-3" cy="0" rx="19" ry="13" fill="#d4914a" stroke="#4a3529" stroke-width="3.2"/>
    <polygon points="15,0 25,-10 25,10" fill="#d4914a" stroke="#4a3529" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="-11" cy="-3" r="2.5" fill="#4a3529"/>
    <path d="M -4 -5 Q 1 0 -4 5 M 3 -6 Q 8 0 3 6" fill="none" stroke="#8a5524" stroke-width="2.4" stroke-linecap="round"/>
  </g>`;
}

function redTaiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-3" cy="0" rx="19" ry="13" fill="#f07b67" stroke="#4a3529" stroke-width="3.2"/>
    <polygon points="15,0 25,-10 25,10" fill="#f07b67" stroke="#4a3529" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="-11" cy="-3" r="2.5" fill="#4a3529"/>
    <circle cx="2" cy="-16" r="4" fill="${C.gold}"/>
  </g>`;
}

function shipSailIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-20,4 20,4 14,16 -14,16" fill="${C.ochre}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="-2,4 -2,-18 14,0" fill="#fffaf0" stroke="${C.blueUi}" stroke-width="3" stroke-linejoin="round"/>
    <line x1="-2" y1="-18" x2="-2" y2="4" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function imagawayakiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="20" ry="12" fill="#d4914a" stroke="#4a3529" stroke-width="3.2"/>
    <ellipse cx="0" cy="-2" rx="20" ry="10" fill="#e5aa63" stroke="#4a3529" stroke-width="3"/>
  </g>`;
}

function grillMoldIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-22" y="-14" width="44" height="28" rx="5" fill="#5e6570" stroke="#2f333a" stroke-width="3.2"/>
    <ellipse cx="-9" cy="0" rx="7" ry="5" fill="#d4914a"/>
    <ellipse cx="9" cy="0" rx="7" ry="5" fill="#d4914a"/>
  </g>`;
}

function sparkleSmileIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="18" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3.2"/>
    <circle cx="-6" cy="-4" r="2.4" fill="#4a3529"/>
    <circle cx="6" cy="-4" r="2.4" fill="#4a3529"/>
    <path d="M -7 4 Q 0 11 7 4" fill="none" stroke="${C.redUi}" stroke-width="3" stroke-linecap="round"/>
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
      g(badge('きょうの おやつことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'たいやき（鯛焼き）', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'どうしてタイの形をしているの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(taiyakiIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：たいやきが「タイ」の かたちに なった わけは？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'タイの魚が入っている', sub: 'おさかな いり の おやつ？', icon: redTaiIcon(0, -48, 0.98) },
      { n: '2', title: '高級な鯛をみんなのおやつに', sub: 'おめでたい さかな の ちえ！', icon: taiyakiIcon(0, -48, 0.98) },
      { n: '3', title: 'タイの国から船で来た', sub: 'がいこく うまれ なの？', icon: shipSailIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：高級魚「鯛」をみんなのおやつに（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('高級なお祝いの魚「鯛」をみんなのおやつにした知恵！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('昔は高くてめったに食べられない鯛！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        redTaiIcon(0, -14, 1.48) +
        text(0, 92, 'お祝いの日だけの高級魚だったよ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'めいじじだい の おかしやさん が すてき な ひらめき！', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('鯛の型で焼いてみんな笑顔に！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        taiyakiIcon(0, -14, 1.48) +
        text(0, 92, 'おめでたい鯛を毎日のおやつに！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'みんな が てがる に うれしく たべられる よう に くふう！', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 29 });
    return o;
  }
});

// ---------- 5. 深掘り：丸い今川焼き→鯛の形へ変身（tai） ----------
SCENES.push({
  id: 'tai',
  draw(t) {
    let o = paperBg();
    o += pop(badge('丸い今川焼きから鯛の形に変身して大ヒット！', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① もとは丸い「今川焼き」だった！', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        imagawayakiIcon(0, -14, 1.48) +
        text(0, 92, 'カメや鯛の形に変えてみたら…', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'いろんな かたち の やきがし が つくられた んだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 縁起のいい鯛の形が大人気！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        taiyakiIcon(0, -14, 1.48) +
        text(0, 92, '100年以上愛される定番おやつ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'おさかな に へんしん して だいせいこう したんだよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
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
        g(badge('焼き方に「天然」と「養殖」がある！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        grillMoldIcon(0, -16, 1.48) +
        text(0, 92, '1匹ずつ＝天然、まとめて＝養殖！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'おさかな みたい な ユニーク な よびかた が おもしろいね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('頭から食べる？しっぽから食べる？', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        sparkleSmileIcon(0, -16, 1.48) +
        text(0, 92, '家族で話すと盛り上がるよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'あたま は あんこ たっぷり、しっぽ は カリカリ だね', { size: 20, w: 700, fill: C.muted });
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
        taiyakiIcon(-425, 0, 0.88) +
        text(70, 4, '「おめでたい鯛をみんなが楽しめるように」でした！', { size: 29, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['高級魚「鯛」をおやつに', C.accent],
        ['今川焼きから大変身', C.blueUi],
        ['天然焼き・養殖焼き', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'たいやきを たべるとき、うろこや ひれの もようを みてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          taiyakiIcon(0, -56, 1.35) +
          text(0, 62, '① うろこやひれを観察しよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'きれい な タイ の かたち に やけて いる か な？', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          sparkleSmileIcon(0, -56, 1.32) +
          text(0, 62, '② おいしい笑顔が広がるよ！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'あたま と しっぽ、どっち から たべるか きめようね！', { size: 20, w: 700, fill: C.muted });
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
