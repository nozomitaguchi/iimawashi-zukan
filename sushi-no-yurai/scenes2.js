// ------------------------------------------------------------
// おすし（寿司）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function nigiriIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-20" y="0" width="40" height="16" rx="7" fill="#fff" stroke="#4a3529" stroke-width="3.2"/>
    <path d="M -24 2 C -24 -12 24 -12 24 2 C 16 6 -16 6 -24 2 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M -12 -5 L -6 1 M 0 -6 L 6 0 M 10 -4 L 15 1" stroke="#ffd8cf" stroke-width="2.4" stroke-linecap="round"/>
  </g>`;
}

function swimFishIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-2" cy="0" rx="18" ry="11" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.2"/>
    <polygon points="15,0 25,-9 25,9" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="-10" cy="-2" r="2.5" fill="#4a3529"/>
  </g>`;
}

function sourDropIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="20" ry="15" fill="${C.gold}" stroke="${C.ochre}" stroke-width="3.2"/>
    <circle cx="-21" cy="0" r="3" fill="${C.gold}" stroke="${C.ochre}" stroke-width="2.5"/>
    <circle cx="21" cy="0" r="3" fill="${C.gold}" stroke="${C.ochre}" stroke-width="2.5"/>
    <path d="M -8 -3 L -3 1 L -8 5 M 8 -3 L 3 1 L 8 5" fill="none" stroke="#4a3529" stroke-width="2.6" stroke-linecap="round"/>
  </g>`;
}

function sparrowIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="4" rx="17" ry="13" fill="#c79a6b" stroke="#4a3529" stroke-width="3.2"/>
    <ellipse cx="0" cy="8" rx="11" ry="8" fill="#fffaf0"/>
    <circle cx="-6" cy="0" r="2.5" fill="#4a3529"/>
    <circle cx="6" cy="0" r="2.5" fill="#4a3529"/>
    <polygon points="0,2 -4,7 4,7" fill="${C.ochre}"/>
  </g>`;
}

function barrelIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-16" width="36" height="34" rx="5" fill="#d9b282" stroke="#4a3529" stroke-width="3.2"/>
    <line x1="-18" y1="-5" x2="18" y2="-5" stroke="${C.ochre}" stroke-width="4"/>
    <line x1="-18" y1="8" x2="18" y2="8" stroke="${C.ochre}" stroke-width="4"/>
    <ellipse cx="0" cy="-16" rx="18" ry="5" fill="#ebd2b0" stroke="#4a3529" stroke-width="2.8"/>
  </g>`;
}

function stallIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-24,-8 0,-22 24,-8" fill="${C.accent}" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <rect x="-20" y="-8" width="40" height="26" fill="#fffaf0" stroke="#4a3529" stroke-width="3"/>
    <rect x="-20" y="-8" width="13" height="10" fill="${C.blueUi}"/>
    <rect x="-7" y="-8" width="14" height="10" fill="${C.blueSoft}"/>
    <rect x="7" y="-8" width="13" height="10" fill="${C.blueUi}"/>
    <line x1="-22" y1="18" x2="22" y2="18" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round"/>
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
      g(badge('きょうの たべものことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'おすし（寿司）', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'もともとは「すっぱい」からきたの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(nigiriIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「すし」の もともとの いみは どれ？', { fill: C.accent, size: 32, pad: 32 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '魚がすいすい泳ぐ', sub: 'すいすい さかな？', icon: swimFishIcon(0, -48, 0.98) },
      { n: '2', title: '「すっぱい」の昔の言葉', sub: 'あじわい が ゆらい！', icon: sourDropIcon(0, -48, 0.98) },
      { n: '3', title: 'スズメが食べたごはん', sub: 'とり の おべんとう？', icon: sparrowIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：魚を保存する知恵「酸し（すし）」（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('昔の日本語で「すっぱい」＝「酸し（すし）」だったよ！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('冷蔵庫がない昔の保存の知恵！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        barrelIcon(0, -14, 1.42) +
        text(0, 92, '魚を塩とごはんで漬けて保存！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'おけ の なか で しぜん に はっこう させたんだよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('すっぱくて長持ち「なれずし」！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        sourDropIcon(0, -14, 1.42) +
        text(0, 92, '「酸し（すし）」がそのまま名前に！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'すっぱい ちから で さかな が ながく おいしく たべられたよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('K', t, 220, 995, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 29 });
    return o;
  }
});

// ---------- 5. 深掘り：江戸時代に「にぎりずし」へ変身（edomae） ----------
SCENES.push({
  id: 'edomae',
  draw(t) {
    let o = paperBg();
    o += pop(badge('江戸時代に酢飯を使う「にぎりずし」に大変身！', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 待たずにすぐ食べられる工夫！', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -136 }) +
        nigiriIcon(0, -14, 1.48) +
        text(0, 92, 'ごはんにお酢を混ぜてすぐ完成！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'すめし と しんせん な さかな を ぎゅっと にぎったんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 江戸の屋台で大ヒット！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        stallIcon(0, -14, 1.45) +
        text(0, 92, 'パクッと食べられる江戸前ずし！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'いそがしい えど の まち で だいにんき に なったんだよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 1735, 1005, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 29 });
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
        g(badge('漢字「寿司」はおめでたい当て字！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        text(0, -12, '寿（ことぶき）＋ 司', { size: 46, w: 900, fill: C.accent }) +
        text(0, 92, 'お祝いにぴったりの素敵な漢字！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'しあわせ を つかさどる、という ねがい が こめられたよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('世界中で「SUSHI」が大人気！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        nigiriIcon(0, -16, 1.48) +
        text(0, 92, '日本の知恵が世界の言葉に！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, 'いま では せかいじゅう の ひと が「スシ」を たのしんでるね', { size: 19, w: 700, fill: C.muted });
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
        sourDropIcon(-425, 0, 0.88) +
        text(70, 4, '「すっぱい、という昔のことば」でした！', { size: 32, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['酸し（すっぱい）が由来', C.accent],
        ['江戸で握りずしに変身', C.blueUi],
        ['おめでたい当て字「寿司」', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おすしを たべるとき、すめしの かおりを かいでみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          nigiriIcon(0, -56, 1.35) +
          text(0, 62, '① すめしの香りをチェック！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'ほんのり すっぱい おす の かおり に きづく か な？', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          barrelIcon(0, -56, 1.32) +
          text(0, 62, '② 昔の知恵をお話ししよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, '「すし は すっぱい から きたんだよ」と おしえて あげて ね！', { size: 19, w: 700, fill: C.muted });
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
