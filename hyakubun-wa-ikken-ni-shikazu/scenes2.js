// ------------------------------------------------------------
// ひゃくぶんはいっけんにしかず（深掘り図解版：趙充国の実話・視覚8割・百考一行）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 大きな目（視覚）vs 100の耳（うわさ）アイコン
function eyeVsEarSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g transform="translate(-145 0)">
      <circle cx="0" cy="0" r="56" fill="#fff" stroke="${C.muted}" stroke-width="4" stroke-dasharray="8 6"/>
      <path d="M -8 -24 C 18 -24 18 18 -2 24 C -14 26 -16 12 -8 6" fill="none" stroke="${C.muted}" stroke-width="6" stroke-linecap="round"/>
      <text x="0" y="84" font-size="22" font-weight="900" fill="${C.muted}" text-anchor="middle">100回聞く（うわさ）</text>
    </g>
    <text x="0" y="6" font-size="42" font-weight="900" fill="${C.redUi}" text-anchor="middle">＜</text>
    <g transform="translate(145 0)">
      <ellipse cx="0" cy="0" rx="64" ry="42" fill="#fff" stroke="${C.blueUi}" stroke-width="6"/>
      <circle cx="0" cy="0" r="24" fill="${C.blueUi}"/>
      <circle cx="0" cy="0" r="10" fill="#1e1d19"/>
      <circle cx="8" cy="-8" r="5" fill="#fff"/>
      <text x="0" y="84" font-size="24" font-weight="900" fill="${C.blueUi}" text-anchor="middle">1回自分の目で見る！</text>
    </g>
  </g>`;
}

function qScoutIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="46" ry="30" fill="#fff" stroke="${C.redUi}" stroke-width="5"/>
    <circle cx="0" cy="0" r="16" fill="${C.redUi}"/>
    <circle cx="5" cy="-5" r="4" fill="#fff"/>
  </g>`;
}
function qFoodIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -42 2 C -40 32 -16 40 0 40 C 16 40 40 32 42 2 Z" fill="${C.ochre}" stroke="#6b4b1e" stroke-width="4"/>
    <ellipse cx="0" cy="2" rx="40" ry="12" fill="#fffdf6" stroke="#b8ae99" stroke-width="3"/>
  </g>`;
}
function qTrainIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -48 28 L -14 -24 L 18 10 L 34 -12 L 54 28 Z" fill="#6ec267" stroke="#2c6329" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="28" cy="-30" r="12" fill="#f5ca45"/>
  </g>`;
}

// ---------- 2. 導入（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    const kCard = back(clamp((t - 0.3) / 0.55));
    o += g(
      card(1260, 210, { fill: '#fff', stroke: C.line, sw: 4 }) +
      g(badge('きょうの ことわざ・れきし', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, '百聞は一見に如かず', { size: 56, w: 900, fill: C.accent, ls: 0.04 }) +
      text(0, 72, '2000年前・76歳将軍が国を救ったリアル実話！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 380, { fill: '#fdf6ea', stroke: '#ebd9be', sw: 4, rx: 32 }) +
      eyeVsEarSvg(-240, -10, 1.15) +
      g(card(520, 260, { fill: '#eef7f1', stroke: C.accent, sw: 4, rx: 24 }) +
        g(badge('紀元前61年・中国（前漢）', { fill: C.accent, color: '#fff', size: 25, pad: 18 }), { x: 0, y: -92 }) +
        ctext(0, -14, '76歳の将軍・趙充国', { size: 34, w: 900, fill: C.ink }) +
        ctext(0, 46, 'うわさじゃなく現場を見て解決！', { size: 25, w: 800, fill: C.redUi }),
        { x: 365, y: 0 }),
      { x: 960, y: 530, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 200, s: kQ });
    o += kidShow('S', t, 1735, 975, { s: 0.44, start: cue(2) - 0.35, bubble: false });
    o += talkBubble('S', 1060, 815, 1650, 875, 26);
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess：正解1番！） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：76歳の将軍がわざわざ遠い現地へ見に行った理由は？', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 132, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qScoutIcon, title: 'うわさじゃなく自分の目で確かめる', sub: '地形や相手のようすを現場観察！？', col: C.redUi },
      { n: '2', icon: qFoodIcon, title: '遠い地方のごちそうを食べたい', sub: '都の料理に飽きて旅した？', col: C.ochre },
      { n: '3', icon: qTrainIcon, title: '遠くを見て目をきたえる練習', sub: '視力トレーニングのため？', col: C.blueUi },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.4) +
        ctext(0, 128, ch.title, { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 23, w: 700, fill: C.muted }),
        { x: 360 + idx * 600, y: 470, s: k }
      );
    });
    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    return o;
  }
});

// ---------- 4. ヒミツ①：紀元前61年・趙充国の実話（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：2000年前・現場を見て平和を守った将軍の実話！', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 132, s: back(clamp((t - 0.15) / 0.45)) });

    const steps = [
      { x: 345, start: cue(0), fill: '#fff8ec', stroke: C.ochre, tag: '① 都で皇帝が質問', tagCol: C.ochre, title: '「どうやって戦う？」', sub: '遠い西の地方で争いが発生！', draw: `<circle cx="0" cy="-12" r="34" fill="#f6d6bd" stroke="#6b4b32" stroke-width="4"/><rect x="-24" y="-50" width="48" height="14" rx="4" fill="${C.ochre}"/><text x="0" y="48" font-size="22" font-weight="900" fill="${C.ochre}" text-anchor="middle">都（うわさだけ）</text>` },
      { x: 960, start: cue(1), fill: C.blueSoft, stroke: C.blueUi, tag: '② 76歳将軍の名言！', tagCol: C.blueUi, title: '「まず自分で現地を見る」', sub: '百聞は一見に如かず！と出発', draw: `<ellipse cx="0" cy="-12" rx="54" ry="34" fill="#fff" stroke="${C.blueUi}" stroke-width="5"/><circle cx="0" cy="-12" r="18" fill="${C.blueUi}"/><circle cx="0" cy="-12" r="8" fill="#1e1d19"/><text x="0" y="48" font-size="22" font-weight="900" fill="${C.blueUi}" text-anchor="middle">自分の目で確認！</text>` },
      { x: 1575, start: cue(2), fill: '#eaf6e6', stroke: C.accent, tag: '③ 戦わず平和解決！', tagCol: C.accent, title: 'むだな戦いをストップ', sub: '正確な観察で国を守りぬいた！', draw: `<circle cx="0" cy="-12" r="42" fill="#eaf6e6" stroke="${C.accent}" stroke-width="5"/>${checkMark(0, -12, 0.50, C.accent)}<text x="0" y="54" font-size="22" font-weight="900" fill="${C.accent}" text-anchor="middle">見事に解決！</text>` },
    ];
    steps.forEach((st, i) => {
      const k = back(clamp((t - st.start) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(510, 455, { fill: st.fill, stroke: st.stroke, sw: 4.5, rx: 28 }) +
        g(badge(st.tag, { fill: st.tagCol, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -168 }) +
        g(st.draw, { x: 0, y: -16, s: 1.12 }) +
        ctext(0, 112, st.title, { size: 30, w: 900, fill: C.ink }) +
        ctext(0, 164, st.sub, { size: 23, w: 700, fill: C.muted }),
        { x: st.x, y: 455, s: k }
      );
      if (i < 2) {
        const ka = prog(t, steps[i + 1].start - 0.1, 0.45);
        if (ka > 0.02) o += arrow(st.x + 265, 455, steps[i + 1].x - 265, 455, { color: st.tagCol, width: 10, head: 24, progress: ka });
      }
    });
    o += kidShow('B', t, 195, 975, { s: 0.46, start: cue(3) - 0.3, bubble: false });
    o += talkBubble('B', 780, 795, 285, 865, 26);
    return o;
  }
});

// ---------- 5. ヒミツ②：脳に入る情報の約8割は「目」！（brain） ----------
SCENES.push({
  id: 'brain',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：脳科学でも大正解！人間の情報の約8割は「目」から！', { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 132, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 460, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
      g(badge('脳が受けとる情報の割合', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
      gaugeCompare(-270, -76, 540, [
        { label: '目（視覚）', value: 0.83, color: C.redUi, note: '約80%！' },
        { label: '耳（聴覚）', value: 0.14, color: C.blueUi, note: '約11%' },
        { label: 'その他（鼻・皮膚・舌）', value: 0.09, color: C.ochre, note: '約9%' },
      ], eo(prog(t, cue(0), 1.0)), { rowH: 80, barH: 24 }) +
      ctext(0, 172, '※五感のなかで「視覚」がダントツのトップ！', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 445, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 460, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('1回「見る」と一瞬でわかる！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
        eyeVsEarSvg(0, -24, 1.02) +
        ctext(0, 120, '図鑑や本物を1回見るほうが脳にしっかり残る！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 174, 'この図鑑動画が絵と図解を大事にする理由だよ', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 445, s: kR }
      );
    }
    o += kidShow('S', t, 1735, 975, { s: 0.44, start: cue(2) - 0.3, bubble: false });
    o += talkBubble('S', 1100, 795, 1650, 865, 26);
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia：続きの言葉！） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：じつはその先がある！「百考は一行に如かず」', { fill: C.ochre, color: '#fff', size: 31, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const steps = [
      { x: 345, start: cue(0), fill: C.blueSoft, stroke: C.blueUi, tag: 'ステップ① 見る', tagCol: C.blueUi, title: '百聞は 一見に如かず', sub: '100回聞くより 1回見る！' },
      { x: 960, start: cue(1), fill: '#fff8ec', stroke: C.ochre, tag: 'ステップ② 考える', tagCol: C.ochre, title: '百見は 一考に如かず', sub: '100回見るより 1回考える！' },
      { x: 1575, start: cue(2) - 0.3, fill: '#fdeef3', stroke: C.redUi, tag: 'ステップ③ やってみる！', tagCol: C.redUi, title: '百考は 一行に如かず', sub: '100回考えるより 1回行動！' },
    ];
    steps.forEach((st, i) => {
      const k = back(clamp((t - st.start) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(510, 440, { fill: st.fill, stroke: st.stroke, sw: 4.5, rx: 28 }) +
        g(badge(st.tag, { fill: st.tagCol, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -145 }) +
        ctext(0, -10, st.title, { size: 36, w: 900, fill: st.tagCol }) +
        ctext(0, 74, st.sub, { size: 28, w: 800, fill: C.ink }),
        { x: st.x, y: 480, s: k }
      );
      if (i < 2) {
        const ka = prog(t, steps[i + 1].start - 0.1, 0.45);
        if (ka > 0.02) o += arrow(st.x + 265, 480, steps[i + 1].x - 265, 480, { color: st.tagCol, width: 10, head: 24, progress: ka });
      }
    });
    return o;
  }
});

// ---------- 7. 正解＆チャレンジ（answer：正解1番！） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    const kChallenge = prog(t, cue(1) - 0.15, 0.45);
    if (kChallenge < 0.99) {
      const aO = 1 - kChallenge;
      const k1 = back(clamp((t - 0.2) / 0.55));
      o += g(
        text(-420, -185, 'せいかい！', { size: 54, w: 900, fill: C.redUi, anchor: 'start' }) +
        card(1360, 230, { fill: '#fff', stroke: C.accent, sw: 5.5, rx: 30 }) +
        `<circle cx="-540" cy="0" r="64" fill="${C.redUi}"/>` +
        ctext(-540, 2, '1', { size: 68, w: 900, fill: '#fff' }) +
        qScoutIcon(-345, 0, 1.05) +
        text(-170, -18, 'うわさじゃなく自分の目で現場を確かめるため', { size: 38, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '76歳将軍のリアルな実話から生まれた名言！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['2000年前・趙充国の実話', C.ochre],
        ['脳の情報の約8割は視覚', C.blueUi],
        ['さらに「一行（行動）」へ', C.redUi],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ お絵かき伝言ゲームをしよう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 126 }) +
        g(
          card(720, 455, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 言葉だけで説明→お絵かきゲーム！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -172 }) +
          `<rect x="-150" y="-68" width="300" height="146" rx="14" fill="#fffdf6" stroke="${C.accent}" stroke-width="4"/>` +
          ctext(0, 4, '「丸くて耳が長くて…」', { size: 22, w: 900, fill: C.accent }) +
          ctext(0, 152, '動物名を言わずに特徴だけ説明して描いてもらおう', { size: 24, w: 800, fill: C.ink }),
          { x: 525, y: 475, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 455, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 答えの写真と比べて大笑い！', { fill: C.redUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -172 }) +
          eyeVsEarSvg(0, -14, 0.95) +
          ctext(0, 152, '「聞くだけ」と「1回見る」の違いを体感しよう！', { size: 25, w: 800, fill: C.redUi }),
          { x: 1395, y: 475, s: kR }
        ) : '') +
        g(rabbit(t, { pose: 'cheer', eyes: 'smile', mouth: 'open', hop: 0.4 }), { x: 120, y: 845, s: 0.45 }) +
        g(shiba(t, { pose: 'wave', eyes: 'smile', mouth: 'open', hop: 0.4 }), { x: 1805, y: 845, s: 0.44 }),
        { o: kChallenge }
      );
    }
    return o;
  }
});

// ---------- 8. エンディング（end） ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge('ひゃくぶんはいっけんにしかず', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
  }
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
  const capMax = L ? Math.max(...L.text.split('\n').map(x => x.length)) : 0;
  capEl.style.fontSize = capMax > 28 ? Math.floor(1552 / (capMax * 1.04)) + 'px' : '';
  capEl.className = sc.night ? 'night' : '';
  capEl.style.opacity = L ? String(win(t, L.start - 0.15, L.end + 0.35, 0.15)) : '0';
}
window.sceneDur = sceneDur;
window.SCENES = SCENES;
window.show = show;
window.TOTAL = SCENES.reduce((a, s, i) => a + sceneDur(i), 0);
