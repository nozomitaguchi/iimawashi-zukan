// ------------------------------------------------------------
// お好み焼き の ひみつ
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function okonomiyakiIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="6" rx="46" ry="30" fill="#e8c38c" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="0" cy="2" rx="38" ry="22" fill="#7c4724"/>
    <path d="M -28 -6 Q -18 10 -8 -6 T 12 -6 T 28 -4" fill="none" stroke="#fff9df" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-16" cy="8" r="3" fill="${C.accent}"/>
    <circle cx="4" cy="10" r="3" fill="${C.accent}"/>
    <circle cx="20" cy="4" r="3" fill="${C.accent}"/>
    <circle cx="-4" cy="-10" r="2.8" fill="${C.redUi}"/>
    <circle cx="14" cy="-8" r="2.8" fill="${C.redUi}"/>
  </g>`;
}

function acornIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="10" rx="26" ry="28" fill="${C.ochre}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -30 -4 C -30 -28 30 -28 30 -4 Z" fill="#6b4b32" stroke="#4a3529" stroke-width="4.5"/>
    <line x1="0" y1="-24" x2="0" y2="-38" stroke="#4a3529" stroke-width="6" stroke-linecap="round"/>
  </g>`;
}

function toppingsIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-24" cy="-10" r="18" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="4"/>
    <path d="M 10 -22 C 28 -22 36 -8 24 6 C 14 14 4 8 8 -4" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>
    <polygon points="-24,34 4,14 30,34" fill="#fde08d" stroke="#4a3529" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="0" cy="26" r="3.5" fill="${C.ochre}"/>
  </g>`;
}

function leafIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -34 26 C -34 -18 8 -38 36 -30 C 32 8 10 34 -34 26 Z" fill="${C.accent}" stroke="#4a3529" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M -34 26 Q 0 0 26 -20" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function osakaBowlIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -42 -6 H 42 C 40 28 22 40 0 40 C -22 40 -40 28 -42 -6 Z" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <ellipse cx="0" cy="-6" rx="42" ry="12" fill="#f7e7c4" stroke="#4a3529" stroke-width="4"/>
    <circle cx="-14" cy="-6" r="6" fill="${C.accent}"/>
    <circle cx="8" cy="-8" r="6" fill="${C.redUi}"/>
    <path d="M 18 -36 L 6 -4" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round"/>
  </g>`;
}

function hiroshimaStackIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-42" y="22" width="84" height="12" rx="6" fill="#e8c38c" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-38" y="8" width="76" height="14" rx="6" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.5"/>
    <rect x="-36" y="-6" width="72" height="14" rx="6" fill="#fde08d" stroke="#4a3529" stroke-width="3.5"/>
    <rect x="-34" y="-20" width="68" height="14" rx="6" fill="${C.redSoft}" stroke="${C.redUi}" stroke-width="3.5"/>
    <ellipse cx="0" cy="-24" rx="28" ry="8" fill="#7c4724"/>
  </g>`;
}

function globeHeartIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-8" cy="4" r="32" fill="${C.blueSoft}" stroke="#4a3529" stroke-width="4.5"/>
    <path d="M -28 -6 Q -10 -18 4 -4 Q 14 10 -4 24 Q -24 18 -28 -6 Z" fill="${C.greenSoft}"/>
    <path d="M 24 -4 C 10 -14 8 -28 18 -28 C 22 -28 24 -24 24 -24 C 24 -24 26 -28 30 -28 C 40 -28 38 -14 24 -4 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3"/>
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
      text(-45, 14, 'お好み焼き の ひみつ', { size: 70, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, '「おこのみ」って どういう いみ なのかな？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(okonomiyakiIcon(0, 4, 1.08), { x: 1480, y: 315, s: kMotif });
      o += g(bubble(130, 100, '？', { size: 60, fill: C.goldSoft, color: C.accent }), { x: 1620, y: 205, s: kMotif });
    }
    o += kidShow('B', t, 1740, 795, { s: 0.48, start: cue(2) - 0.35, side: 'left' });
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += pop(badge('3たくクイズ：「おこのみやき」の「おこのみ」の いみは？', { fill: C.accent, size: 35, pad: 34 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'きの み を いれて やく', sub: 'どんぐり が はいってる？', icon: acornIcon(0, -50, 0.98) },
      { n: '2', title: 'すきな ぐざいを えらべる', sub: 'じぶんの おきにいり！', icon: toppingsIcon(0, -50, 1.02) },
      { n: '3', title: 'この はっぱ の かたち', sub: 'はっぱ みたいに やく？', icon: leafIcon(0, -50, 0.98) },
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

// ---------- 4. 由来：お好み＝好きなもの（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「おこのみ」＝ じぶんの すきなもの・おきにいり！', { fill: C.blueUi, size: 35, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('すきな ぐざいを じゆうに えらぶ！', { fill: C.blueUi, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        toppingsIcon(0, -16, 1.32) +
        text(0, 92, 'キャベツ・ぶたにく・えび・チーズ…', { size: 29, w: 900, fill: C.ink }) +
        text(0, 140, 'たべる ひとの「おきにいり」を いれて やけるよ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('あなたの「おこのみ」で やくよ！', { fill: C.accent, size: 27, pad: 24 }), { x: 0, y: -136 }) +
        okonomiyakiIcon(0, -16, 1.32) +
        text(0, 92, '→「おこのみやき」と いう なまえに！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'えらぶ たのしさ が そのまま なまえ に なったんだ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 36 });
    return o;
  }
});

// ---------- 5. 大阪風と広島風（styles） ----------
SCENES.push({
  id: 'styles',
  draw(t) {
    let o = paperBg();
    o += pop(badge('ちいきで ちがう！ おおさかふう ＆ ひろしまふう', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('① おおさかふう（まぜやき）', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        osakaBowlIcon(0, -16, 1.32) +
        text(0, 92, 'きじ と ぐざい を まぜて やく！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 140, 'ふわふわ に やきあがる だい人気 の スタイル', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.redSoft, stroke: C.redUi, sw: 5 }) +
        g(badge('② ひろしまふう（かさねやき）', { fill: C.redUi, size: 28, pad: 24 }), { x: 0, y: -136 }) +
        hiroshimaStackIcon(0, -12, 1.32) +
        text(0, 92, 'きじ・キャベツ・めん を かさねる！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 140, 'そう に なって ボリューム まんてん だよ！', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('S', t, 1710, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 38 });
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
        g(badge('ルーツの 1つ「いっせんようしょく」', { fill: C.accent, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        okonomiyakiIcon(0, -20, 1.28) +
        text(0, 92, 'むかし の こども の おやつ だったよ！', { size: 30, w: 900, fill: C.ink }) +
        text(0, 142, 'うすく やいて ソース を ぬって たべていたんだ', { size: 23, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('せかい でも だいにんき！', { fill: C.blueUi, size: 26, pad: 22 }), { x: 0, y: -145 }) +
        globeHeartIcon(0, -22, 1.32) +
        text(0, 92, '「ジャパニーズ パンケーキ」と よばれるよ', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'にほん の だいひょう てき な こなもの 料理 だね', { size: 23, w: 700, fill: C.muted });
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
        toppingsIcon(-425, 0, 0.85) +
        text(70, 4, '「じぶんの すきな ぐざいを えらべるから」でした！', { size: 36, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['お好み＝好きなもの', C.accent],
        ['大阪風・広島風', C.blueUi],
        ['おやつから世界へ', C.ochre],
      ], t, 960, 565, { size: 32, gap: 28, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'じぶんだけの「おこのみ」ぐざいの くみあわせを かんがえてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          toppingsIcon(0, -58, 1.25) +
          text(0, 62, '① すきな ぐざいを えらぼう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'チーズ・コーン・おもち…自由 に ミックス！', { size: 23, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          okonomiyakiIcon(0, -56, 1.25) +
          text(0, 62, '② かぞくに 発表してみよう', { size: 31, w: 900, fill: C.ink }) +
          text(0, 118, 'みんなの オリジナル おこのみやき が たのしみ！', { size: 23, w: 700, fill: C.muted });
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
