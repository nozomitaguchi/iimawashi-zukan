// ------------------------------------------------------------
// 以心伝心
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

function heartLinkIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -13 6 C -21 0 -21 -8 -16 -9 C -13 -10 -13 -6 -13 -6 C -13 -6 -13 -10 -10 -9 C -5 -8 -5 0 -13 6 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.2"/>
    <path d="M 13 6 C 5 0 5 -8 10 -9 C 13 -10 13 -6 13 -6 C 13 -6 13 -10 16 -9 C 21 -8 21 0 13 6 Z" fill="${C.redUi}" stroke="#4a3529" stroke-width="2.2"/>
    <path d="M -5 -2 Q 0 -10 5 -2" fill="none" stroke="${C.gold}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}
function zenLotusIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="-2" rx="7" ry="13" fill="#fffaf0" stroke="#4a3529" stroke-width="2.4"/>
    <ellipse cx="-10" cy="2" rx="6" ry="11" transform="rotate(-30 -10 2)" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="2.4"/>
    <ellipse cx="10" cy="2" rx="6" ry="11" transform="rotate(30 10 2)" fill="${C.goldSoft}" stroke="#4a3529" stroke-width="2.4"/>
  </g>`;
}
function stoneMsgIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="2" rx="18" ry="13" fill="${C.line}" stroke="#4a3529" stroke-width="2.6"/>
    <line x1="-8" y1="0" x2="8" y2="0" stroke="#4a3529" stroke-width="2.4" stroke-linecap="round"/>
  </g>`;
}
function phoneMiniIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-10" y="-15" width="20" height="30" rx="4" fill="${C.blueUi}" stroke="#4a3529" stroke-width="2.6"/>
    <rect x="-6" y="-9" width="12" height="15" fill="#fff"/>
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
      g(badge('きょうの よじじゅくご', { fill: C.ochre, color: '#fff', size: 32, pad: 28 }), { x: 0, y: -120 }) +
      text(-45, 14, '以心伝心', { size: 60, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 108, 'しゃべらなくても気持ちが伝わるの？', { size: 34, w: 700, fill: C.redUi }),
      { x: 960, y: 315, s: Math.max(kCard, 0.001) }
    );
    const kMotif = back(clamp((t - cue(1)) / 0.55));
    if (kMotif > 0.01) {
      o += g(heartLinkIcon(0, 2, 1.15), { x: 1480, y: 315, s: kMotif });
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
    o += pop(badge('3たくクイズ：「いしんでんしん」の ほんとうの 意味は？', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 165);
    const choices = [
      { n: '1', title: '石の上に書いた手紙を渡す', sub: 'いし の てがみ？', icon: stoneMsgIcon(0, -48, 0.98) },
      { n: '2', title: '電話で長くおしゃべりする', sub: 'でんわ の 「でん」？', icon: phoneMiniIcon(0, -48, 0.98) },
      { n: '3', title: '言葉なしで心から心へ伝わる', sub: '心をもって心に伝える！', icon: heartLinkIcon(0, -48, 0.98) }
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

// ---------- 4. 由来・しくみ（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += pop(badge('「以心（心をもって）」＋「伝心（心に伝える）」！', { fill: C.blueUi, size: 30, pad: 26 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('元は仏教（禅）の言葉', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        zenLotusIcon(0, -14, 1.48) +
        text(0, 92, '言葉を超えた大切な教えの伝達', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'むかし の おぼうさん が たいせつ に した 四字熟語 なんだよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.greenSoft, stroke: C.accent, sw: 5 }) +
        g(badge('今は息ぴったりな仲の良さ！', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        heartLinkIcon(0, -14, 1.48) +
        text(0, 92, '「いわなくてもわかる！」関係', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'かぞく や なかよし の ともだち と よく つかう 言葉 だよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('K', t, 220, 1005, { s: 0.48, start: cue(3) - 0.35, side: 'right', size: 28 });
    return o;
  }
});

// ---------- 5. 深掘り（bond） ----------
SCENES.push({
  id: 'bond',
  draw(t) {
    let o = paperBg();
    o += pop(badge('どうして言葉がなくても伝わるの？そのヒミツ', { fill: C.accent, size: 30, pad: 28 }), t, 0.2, 960, 152);
    const k1 = back(clamp((t - 0.45) / 0.55));
    if (k1 > 0.01) {
      const body = card(690, 380, { fill: '#fff', stroke: C.ochre, sw: 5 }) +
        g(badge('① ふだんの会話の積み重ね！', { fill: C.ochre, color: '#fff', size: 23, pad: 18 }), { x: 0, y: -136 }) +
        heartLinkIcon(0, -14, 1.48) +
        text(0, 92, '相手をよく知っているからわかる', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, 'いつも いっしょに わらって 話す から 息 が あうんだね', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 425, s: k1 });
    }
    const k2 = back(clamp((t - cue(1) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 380, { fill: C.blueSoft, stroke: C.blueUi, sw: 5 }) +
        g(badge('② 表情やしぐさもメッセージ', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -136 }) +
        zenLotusIcon(0, -14, 1.48) +
        text(0, 92, 'でも大事なことは言葉でも伝えよう', { size: 27, w: 900, fill: C.ink }) +
        text(0, 140, '「ありがとう」 や 「うれしい」 は こえ に だす と もっと 届くよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 1380, y: 425, s: k2 });
    }
    o += kidShow('B', t, 1735, 995, { s: 0.48, start: cue(2) - 0.35, side: 'left', size: 28 });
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
        g(badge('仲間「阿吽（あうん）の呼吸」', { fill: C.accent, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        heartLinkIcon(0, -16, 1.48) +
        text(0, 92, '息を吸う「阿」と吐く「吽」', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'じんじゃ の こまいぬ や 仁王さま の 口 の かたち なんだよ', { size: 19, w: 700, fill: C.muted });
      o += g(body, { x: 520, y: 470, s: k1 });
    }
    const k2 = back(clamp((t - cue(2) + 0.15) / 0.55));
    if (k2 > 0.01) {
      const body = card(690, 400, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
        g(badge('「心」が2回も入る漢字！', { fill: C.blueUi, size: 23, pad: 18 }), { x: 0, y: -145 }) +
        zenLotusIcon(0, -16, 1.48) +
        text(0, 92, '以「心」伝「心」で覚えやすい', { size: 26, w: 900, fill: C.ink }) +
        text(0, 142, 'じぶん の 心 から あいて の 心 へ 橋 が かかる イメージ だね', { size: 19, w: 700, fill: C.muted });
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
        heartLinkIcon(-425, 0, 0.88) +
        text(70, 4, '「ことばに出さなくても、心から心へ気持ちが伝わること」でした！', { size: 28, w: 900, fill: C.ink }),
        { x: 960, y: 360 }
      );
      p1 += chipsRow([
        ['心から心へ伝える', C.redUi],
        ['元は禅の教え', C.ochre],
        ['阿吽の呼吸も仲間', C.accent]
      ], t, 960, 565, { size: 28, gap: 22, start: 0.7, step: 0.35 });
      o += `<g opacity="${o1}">${p1}</g>`;
    }
    const o2 = clamp((t - t2) / 0.45);
    if (o2 > 0.01) {
      let p2 = '';
      p2 += g(badge('きょうの チャレンジ！', { fill: C.ochre, color: '#fff', size: 42, pad: 36 }), { x: 960, y: 155 });
      p2 += text(960, 226, 'おうちの ひとと「せーの！」で ぴったり そろうか、いしんでんしん ゲームを してみよう！', { size: 30, w: 700, fill: C.muted });
      const k1 = back(clamp((t - cue(1) + 0.1) / 0.5));
      if (k1 > 0.01) {
        const c1 = card(640, 355, { fill: '#fff', stroke: C.accent, sw: 5 }) +
          heartLinkIcon(0, -56, 1.32) +
          text(0, 62, '① せーので同時に言おう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, '「あかい くだもの と いえば？ せーの！」 で そろう かな？', { size: 20, w: 700, fill: C.muted });
        p2 += g(c1, { x: 580, y: 500, s: k1 });
      }
      const k2 = back(clamp((t - cue(2) + 0.1) / 0.5));
      if (k2 > 0.01) {
        const c2 = card(640, 355, { fill: '#fff', stroke: C.blueUi, sw: 5 }) +
          zenLotusIcon(0, -56, 1.32) +
          text(0, 62, '② 言葉でも気持ちを伝えよう！', { size: 28, w: 900, fill: C.ink }) +
          text(0, 118, '「ありがとう」 や 「だいすき」 は ちゃんと こえ に 出してね！', { size: 20, w: 700, fill: C.muted });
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
