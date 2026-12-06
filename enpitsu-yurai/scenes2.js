// ------------------------------------------------------------
// えんぴつ（鉛筆）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function pencilIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(-35)">
    <rect x="-22" y="-7" width="32" height="14" rx="2" fill="${C.gold}" stroke="#4a3529" stroke-width="3"/>
    <rect x="-26" y="-7" width="7" height="14" rx="2" fill="#f28b9a" stroke="#4a3529" stroke-width="2.5"/>
    <polygon points="10,-7 24,0 10,7" fill="#f2d5b3" stroke="#4a3529" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="18,-3 24,0 18,3" fill="#4a3529"/>
  </g>`;
}

function chocoBarIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-18" y="-18" width="36" height="36" rx="4" fill="#6b3e2e" stroke="#4a3529" stroke-width="3.2"/>
    <line x1="-18" y1="0" x2="18" y2="0" stroke="#4a3529" stroke-width="2.5"/>
    <line x1="0" y1="-18" x2="0" y2="18" stroke="#4a3529" stroke-width="2.5"/>
  </g>`;
}

function graphiteMixIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-10" cy="2" r="11" fill="#4a4a52" stroke="#2c2c30" stroke-width="3"/>
    <circle cx="10" cy="4" r="11" fill="#d9b99b" stroke="#4a3529" stroke-width="3"/>
    <path d="M -2 -14 L 2 -14 M 0 -16 V -12" stroke="${C.redUi}" stroke-width="3.2" stroke-linecap="round"/>
  </g>`;
}

function metalBarIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-20,12 -10,-12 20,-12 10,12" fill="#b4bec9" stroke="#4a3529" stroke-width="3.2" stroke-linejoin="round"/>
    <line x1="-6" y1="-4" x2="10" y2="-4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function diamondIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-12,-16 12,-16 22,-4 0,20 -22,-4" fill="${C.blueSoft}" stroke="${C.blueUi}" stroke-width="3.2" stroke-linejoin="round"/>
    <line x1="-22" y1="-4" x2="22" y2="-4" stroke="${C.blueUi}" stroke-width="2.5"/>
    <polyline points="-12,-16 -6,-4 0,20 6,-4 12,-16" fill="none" stroke="${C.blueUi}" stroke-width="2.2"/>
  </g>`;
}

function hexEndIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="0,-20 18,-10 18,10 0,20 -18,10 -18,-10" fill="${C.goldSoft}" stroke="${C.ochre}" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="0" cy="0" r="6" fill="#4a3529"/>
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
      g(badge('きょうの どうぐことば', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, 'えんぴつ（鉛筆）', { size: 58, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'なまり（鉛）じゃなくて中身はなに？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(pencilIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：えんぴつの くろい しんの しょうたいは？', { fill: C.accent, size: 31, pad: 30 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '黒いチョコレート', sub: 'あまい おやつ なの？', icon: chocoBarIcon(0, -48, 0.98) },
      { n: '2', title: '黒鉛（こくえん）と粘土', sub: 'すみ の なかま ＋ ねんど！', icon: graphiteMixIcon(0, -48, 0.98) },
      { n: '3', title: '鉛（なまり）の棒', sub: 'かんじ の とおり？', icon: metalBarIcon(0, -48, 0.98) },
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

// ---------- 4. 由来：昔の金属ペン「鉛の筆」の名残（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('昔の「鉛の棒」と勘違いされた名残が「鉛筆」！', { fill: C.blueUi, size: 31, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('大昔は「鉛」の棒で書いていた！', { fill: C.blueUi, size: 24, pad: 20 }), { x: 0, y: -136 }) +
        metalBarIcon(0, -14, 1.45) +
        text(0, 92, '黒鉛を「鉛」と勘違い！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'ヨーロッパ で こくえん が みつかった とき なまり と おもったんだ', { size: 18, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('その名残で「鉛の筆」＝「鉛筆」！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        pencilIcon(0, -14, 1.48) +
        text(0, 92, '歴史の名残が名前に残ったよ！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'いま の しん は あんぜん な こくえん と ねんど だよ', { size: 20, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }

    o += kidShow('B', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 29 });
    return o;
  }
});

// ---------- 5. 深掘り：黒鉛と粘土を混ぜて焼く仕組み（graphite） ----------
SCENES.push({
  id: 'graphite',
  draw(t) {
    let o = paperBg();
    o += pop(badge('黒鉛と粘土のまぜ方で「濃さと硬さ」が変わるよ！', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);

    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① 黒鉛＋粘土を熱く焼いて芯に！', { fill: C.ochre, color: '#fff', size: 24, pad: 20 }), { x: 0, y: -136 }) +
        graphiteMixIcon(0, -14, 1.48) +
        text(0, 92, 'しっかり折れにくい芯が完成！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'くろい すみ の なかま と ねんど を ぎゅっと かためるんだ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }

    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 粘土が多い→硬め／黒鉛が多い→濃め', { fill: C.blueUi, size: 21, pad: 16 }), { x: 0, y: -136 }) +
        text(0, -12, 'H（かたい） ⇔ B（くろい）', { size: 38, w: 900, fill: C.blueUi }) +
        text(0, 92, 'HBや2Bなど使い分けできる！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 140, 'ねんど の りょう で かきごこち を ちょうせい してるんだね', { size: 19, w: 700, fill: C.muted });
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
        g(badge('黒鉛はダイヤモンドと同じ仲間！', { fill: C.accent, size: 24, pad: 20 }), { x: 0, y: -145 }) +
        diamondIcon(0, -16, 1.48) +
        text(0, 92, 'どちらも「炭素」からできている！', { size: 27, w: 900, fill: C.ink }) +
        text(0, 142, 'つくりかた が ちがう だけ で ほうせき にも しん にも なるよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }

    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('六角形は転がりにくい工夫！', { fill: C.blueUi, size: 25, pad: 20 }), { x: 0, y: -145 }) +
        hexEndIcon(0, -16, 1.48) +
        text(0, 92, '持ちやすく机から落ちにくい！', { size: 28, w: 900, fill: C.ink }) +
        text(0, 142, '3ぼん の ゆび で もちやすく ころがりにくい すぐれた かたち だよ', { size: 18, w: 700, fill: C.muted });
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
        graphiteMixIcon(-425, 0, 0.88) +
        text(70, 4, '「黒いすみの仲間『黒鉛』と粘土」でした！', { size: 31, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['中身は黒鉛と粘土', C.accent],
        ['ダイヤと同じ炭素の仲間', C.blueUi],
        ['六角形で転がりにくい', C.ochre],
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }

    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'えんぴつの しんや ろっかくけいの かたちを みてみよう！', { size: 30, w: 700, fill: C.muted });

      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          hexEndIcon(0, -56, 1.32) +
          text(0, 62, '① 6つの角を数えてみよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'つくえ で ころがらない くふう を たしかめて みよう', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          pencilIcon(0, -56, 1.32) +
          text(0, 62, '② HBや2Bの文字を探そう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, 'こくえん と ねんど の パワー で たのしく かいて ね！', { size: 20, w: 700, fill: C.muted });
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
