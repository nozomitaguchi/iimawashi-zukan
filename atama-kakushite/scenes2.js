// ------------------------------------------------------------
// 頭隠して尻隠さず
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function pheasantBushIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M 4 2 L 24 -8 M 4 6 L 26 2 M 4 10 L 22 12" stroke="${C.ochre}" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="4" cy="4" rx="13" ry="10" fill="${C.accent}" stroke="#4a3529" stroke-width="3"/>
    <path d="M -24 16 C -26 -2 -16 -14 -4 -8 C 0 -16 8 -6 4 16 Z" fill="#77c37c" stroke="${C.accent}" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}

function hideTreeIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-5" y="4" width="10" height="16" fill="${C.ochre}" stroke="#4a3529" stroke-width="2.5"/>
    <circle cx="0" cy="-6" r="16" fill="${C.greenSoft}" stroke="${C.accent}" stroke-width="3.2"/>
    <circle cx="-5" cy="-6" r="2.2" fill="#4a3529"/>
    <circle cx="5" cy="-6" r="2.2" fill="#4a3529"/>
  </g>`;
}

function bigHatIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="10" rx="24" ry="7" fill="${C.gold}" stroke="${C.ochre}" stroke-width="3"/>
    <path d="M -13 10 C -13 -12 13 -12 13 10 Z" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3"/>
    <line x1="-13" y1="4" x2="13" y2="4" stroke="${C.redUi}" stroke-width="4"/>
  </g>`;
}

function eyeSwitchIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="22" ry="13" fill="#fffaf0" stroke="${C.blueUi}" stroke-width="3.5"/>
    <circle cx="0" cy="0" r="7" fill="${C.blueUi}"/>
    <circle cx="2" cy="-2" r="2.4" fill="#fff"/>
  </g>`;
}

function ostrichIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="-22" y1="14" x2="22" y2="14" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="6" cy="-4" rx="14" ry="11" fill="#6b5a52" stroke="#4a3529" stroke-width="3"/>
    <path d="M -6 -2 C -14 0 -14 8 -14 14" fill="none" stroke="#e5c1a1" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="2" y1="6" x2="2" y2="14" stroke="#e5c1a1" stroke-width="3.5"/>
    <line x1="10" y1="6" x2="10" y2="14" stroke="#e5c1a1" stroke-width="3.5"/>
  </g>`;
}

function tidyCheckIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-14" width="36" height="30" rx="5" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3.2"/>
    <path d="M -9 2 L -2 9 L 10 -5" fill="none" stroke="${C.accent}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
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
      text(-45, 14, '頭隠して尻隠さず', { size: 56, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'キジが草むらに隠れるとどう見えるの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(pheasantBushIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「あたま かくして しり かくさず」は どんな たとえ？', { fill: C.accent, size: 29, pad: 26 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: 'かくれんぼがすごく上手', sub: 'だれ にも みつからない？', icon: hideTreeIcon(0, -48, 0.98) },
      { n: '2', title: '少し隠しただけでバレバレ', sub: 'うしろ が まるみえ！', icon: pheasantBushIcon(0, -48, 0.98) },
      { n: '3', title: '大きな帽子でおでかけ', sub: 'おしゃれ な ぼうし？', icon: bigHatIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：頭だけ草むらに隠すキジ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('草むらに頭だけつっこんだキジは後ろから丸見え！', { fill: C.blueUi, size: 31, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('キジの視点「見えない＝隠れた！」', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        hideTreeIcon(0, -14, 1.45) +
        text(0, 92, '頭を草むらに入れて安心！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'じぶん から まわり が みえなく なった けれど…', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('後ろの視点「しっぽが丸見え！」', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        pheasantBushIcon(0, -14, 1.48) +
        text(0, 92, '長いおしりとしっぽがバッチリ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'うしろ から みる と ぜんぶ バレバレ なんだね', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り：自分と相手の視点のちがい（viewpoint） ----------
SCENES.push({
  id: 'viewpoint',
  draw(t) {
    let o = paperBg();
    o += pop(badge('自分から見えない＝相手から見えない、じゃないよ！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① ちょっとだけ隠してお片づけ？', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -136 }) +
        tidyCheckIcon(0, -14, 1.45) +
        text(0, 92, 'はみ出したらすぐ見つかっちゃう！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'すこし かくした だけ では かんぺき じゃ ないんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 相手の目線で見てみよう！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -136 }) +
        eyeSwitchIcon(0, -14, 1.45) +
        text(0, 92, 'ぐるっと全体を見ると気づけるよ！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'ほか の ひと から どう みえるか かんがえる の が だいじ！', { size: 19, w: 700, fill: C.muted });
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
        g(badge('世界にはダチョウの似たお話も！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        ostrichIcon(0, -16, 1.48) +
        text(0, 92, '砂に頭をうめるユーモアのあるたとえ！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'せかいじゅう で おなじ ような おもしろい たとえ が あるんだね', { size: 18, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('手で目をふさぐかくれんぼと一緒！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        eyeSwitchIcon(0, -16, 1.45) +
        text(0, 92, '相手の視点に気づくと成長のサイン！', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'ちいさい こ の かわいい かくれんぼ にも にて いるね', { size: 19, w: 700, fill: C.muted });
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
        pheasantBushIcon(-425, 0, 0.88) +
        text(70, 4, '「少し隠しただけでバレバレなこと」でした！', { size: 31, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['草むらのキジが由来', C.accent],
        ['相手の目線で見る力', C.blueUi],
        ['世界にはダチョウ版も', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おかたづけの あと、うしろから ぐるっと みてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          eyeSwitchIcon(0, -56, 1.32) +
          text(0, 62, '① 後ろや横からもチェック！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'はみだして いる おもちゃ は ない か たしかめよう', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          tidyCheckIcon(0, -56, 1.32) +
          text(0, 62, '② すっきり完璧名人になろう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'どこ から みても きれい なら だいせいかい だよ！', { size: 20, w: 700, fill: C.muted });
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
