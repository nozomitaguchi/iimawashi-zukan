// ------------------------------------------------------------
// うまのみみにねんぶつ（深掘り図解版：超レーダー耳・気持ちサイン・伝えるコツ）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 馬の顔＋動く左右の耳レーダー（lRot, rRot: 耳の角度）
function horseRadarSvg(x, y, { s = 1, lRot = -22, rRot = 35, waves = true } = {}) {
  const wv = waves ? `
    <path d="M -86 -82 Q -104 -62 -86 -42 M -104 -94 Q -128 -62 -104 -30" fill="none" stroke="${C.blueUi}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 86 -82 Q 104 -62 86 -42 M 104 -94 Q 128 -62 104 -30" fill="none" stroke="${C.redUi}" stroke-width="4.5" stroke-linecap="round"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${wv}
    <!-- 左耳（独立回転） -->
    <g transform="translate(-32 -44) rotate(${lRot.toFixed(1)})">
      <path d="M -12 0 Q -16 -46 0 -54 Q 16 -46 12 0 Z" fill="#a87042" stroke="#5c391e" stroke-width="4"/>
      <path d="M -5 -6 Q 0 -38 5 -6 Z" fill="#e6b89c"/>
    </g>
    <!-- 右耳（独立回転） -->
    <g transform="translate(32 -44) rotate(${rRot.toFixed(1)})">
      <path d="M -12 0 Q -16 -46 0 -54 Q 16 -46 12 0 Z" fill="#a87042" stroke="#5c391e" stroke-width="4"/>
      <path d="M -5 -6 Q 0 -38 5 -6 Z" fill="#e6b89c"/>
    </g>
    <!-- 馬の顔 -->
    <path d="M -42 -48 C -48 -10 -38 56 0 64 C 38 56 48 -10 42 -48 Z" fill="#b87e4d" stroke="#5c391e" stroke-width="4"/>
    <ellipse cx="0" cy="40" rx="28" ry="20" fill="#e3c5a8"/>
    <circle cx="-10" cy="36" r="4" fill="#5c391e"/><circle cx="10" cy="36" r="4" fill="#5c391e"/>
    <circle cx="-22" cy="-12" r="6" fill="#1e1d19"/><circle cx="22" cy="-12" r="6" fill="#1e1d19"/>
    <path d="M -10 -52 Q 0 -20 12 -52" fill="#4a2c15"/>
  </g>`;
}

function qWaterEarIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -44 18 Q -22 4 0 18 Q 22 32 44 18" fill="none" stroke="${C.blueUi}" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="0" cy="-12" rx="18" ry="26" fill="#a87042" stroke="#5c391e" stroke-width="3.5"/>
  </g>`;
}
function qRadarEarIcon(x, y, s = 1) {
  return horseRadarSvg(x, y + 6, { s: s * 0.65, lRot: -35, rRot: 48, waves: true });
}
function qLongEarIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="-16" cy="-14" rx="11" ry="38" fill="#a87042" stroke="#5c391e" stroke-width="3.5"/>
    <ellipse cx="16" cy="-14" rx="11" ry="38" fill="#a87042" stroke="#5c391e" stroke-width="3.5"/>
    <path d="M 38 14 L 38 -36 M 28 -24 L 38 -36 L 48 -24" fill="none" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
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
      g(badge('きょうの ことわざ・いきもの', { fill: C.ochre, color: '#fff', size: 28, pad: 24 }), { x: 0, y: -96 }) +
      text(0, 6, '馬の耳に念仏', { size: 58, w: 900, fill: C.accent, ls: 0.05 }) +
      text(0, 72, 'じつは馬の耳は「超レーダー耳」だった！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 205, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    const lr = -25 + Math.sin(t * 2.4) * 28;
    const rr = 30 - Math.cos(t * 2.0) * 28;
    o += g(
      card(1420, 380, { fill: '#fdf6ea', stroke: '#ebd9be', sw: 4, rx: 32 }) +
      horseRadarSvg(-280, 12, { s: 1.4, lRot: lr, rRot: rr, waves: true }) +
      g(card(620, 260, { fill: '#fff', stroke: C.blueUi, sw: 4, rx: 24 }) +
        g(badge('本物の馬の耳はすごい！', { fill: C.blueUi, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -92 }) +
        ctext(0, -10, '左右べつべつに 180° 回転！', { size: 34, w: 900, fill: C.redUi }) +
        ctext(0, 56, 'なのに「聞いてくれない」たとえなのはなぜ？', { size: 25, w: 800, fill: C.ink }),
        { x: 280, y: 0 }),
      { x: 960, y: 530, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 200, s: kQ });
    o += kidShow('B', t, 1735, 975, { s: 0.46, start: cue(2) - 0.35, bubble: false });
    o += talkBubble('B', 1120, 815, 1650, 880, 26);
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：本物の馬の耳がもつすごい特技はどれ？', { fill: C.accent, color: '#fff', size: 35, pad: 28 }), { x: 960, y: 132, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qWaterEarIcon, title: '水のなかで耳の穴を閉じる', sub: '水が入らない防水耳？', col: C.blueUi },
      { n: '2', icon: qRadarEarIcon, title: '左右べつべつに動き前後を聞く', sub: '10個以上の筋肉でレーダー回転！？', col: C.redUi },
      { n: '3', icon: qLongEarIcon, title: 'うれしいと耳が2倍に伸びる', sub: 'びよーんと伸びる耳？', col: C.ochre },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.38) +
        ctext(0, 128, ch.title, { size: 26, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 22, w: 700, fill: C.muted }),
        { x: 360 + idx * 600, y: 470, s: k }
      );
    });
    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    return o;
  }
});

// ---------- 4. ヒミツ①：180度レーダー耳＆気持ちサイン（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：馬の耳は10個以上の筋肉で動くスーパーレーダー！', { fill: C.blueUi, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 132, s: back(clamp((t - 0.15) / 0.45)) });

    const lr = -22 + Math.sin(t * 3) * 32;
    const rr = 28 - Math.cos(t * 2.5) * 32;
    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 460, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
      g(badge('① 左右独立 180° レーダー回転！', { fill: C.blueUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -175 }) +
      horseRadarSvg(0, -10, { s: 1.25, lRot: lr, rRot: rr, waves: true }) +
      ctext(0, 126, '前と後ろの音を同時にキャッチできる！', { size: 29, w: 900, fill: C.ink }) +
      ctext(0, 176, '草原で敵の足音にすぐ気づくためのすごい進化', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 455, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(2) + 0.25) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 460, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
        g(badge('② 耳の向きで「気持ち」がわかる！', { fill: C.ochre, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -175 }) +
        horseRadarSvg(-150, -18, { s: 0.92, lRot: -8, rRot: 8, waves: false }) +
        ctext(-150, 70, 'ピンッと前＝興味しんしん', { size: 22, w: 900, fill: C.accent }) +
        horseRadarSvg(150, -18, { s: 0.92, lRot: -74, rRot: 74, waves: false }) +
        ctext(150, 70, 'うしろにペタン＝警戒・怒り', { size: 22, w: 900, fill: C.redUi }) +
        ctext(0, 148, '馬にとって耳は「声のかわり」の大切なサイン！', { size: 27, w: 900, fill: C.ink }),
        { x: 1400, y: 455, s: kR }
      );
    }
    o += kidShow('K', t, 185, 975, { s: 0.44, start: cue(3) - 0.3, bubble: false });
    o += talkBubble('K', 860, 795, 285, 865, 26);
    return o;
  }
});

// ---------- 5. ヒミツ②：聞こえても意味が届かない！（meaning） ----------
SCENES.push({
  id: 'meaning',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：聞こえていても「意味がわからない」のが本当の理由！', { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 132, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 460, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
      g(badge('「念仏（お経）」をとなえても…', { fill: C.redUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -175 }) +
      horseRadarSvg(0, -18, { s: 1.1, lRot: -15, rRot: 15, waves: false }) +
      g(bubble(190, 76, '？？？', { size: 34, fill: '#fff', color: C.redUi }), { x: 165, y: -74 }) +
      ctext(0, 120, '音はバッチリ聞こえても意味がチンプンカンプン', { size: 27, w: 900, fill: C.redUi }) +
      ctext(0, 174, 'いくら良い話でも関心がない相手には効かない！', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 445, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 460, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('伝える側も大事！「相手に合わせる」', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -175 }) +
        `<rect x="-250" y="-76" width="500" height="120" rx="22" fill="#fff" stroke="${C.accent}" stroke-width="4"/>` +
        ctext(0, -32, '× むずかしい話を一方的にする', { size: 26, w: 800, fill: C.muted }) +
        ctext(0, 18, '◎ 相手がわかる言葉・たとえで話す！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 120, '「どう話せば伝わるかな？」のヒントになるね', { size: 28, w: 900, fill: C.ink }) +
        ctext(0, 174, '聞く力と伝える力、両方育てていこう！', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 445, s: kR }
      );
    }
    o += kidShow('S', t, 1735, 975, { s: 0.44, start: cue(2) - 0.3, bubble: false });
    o += talkBubble('S', 1100, 795, 1650, 865, 26);
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：四字熟語「馬耳東風（ばじとうふう）」！', { fill: C.ochre, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('① 馬の耳を通りぬける「東風（春風）」', { fill: C.ochre, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -190 }) +
      `<rect x="-240" y="-76" width="480" height="114" rx="22" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>` +
      ctext(0, -18, '馬 耳 東 風', { size: 54, w: 900, fill: C.redUi, ls: 0.12 }) +
      ctext(0, 124, '心地よい春風も馬は気に止めず聞き流す！', { size: 28, w: 900, fill: C.ink }) +
      ctext(0, 180, '中国の詩人・李白（りはく）の詩から生まれたよ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 480, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(2) + 0.3) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 500, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('② 似たことわざチーム！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
        ctext(0, -54, '・馬の耳に念仏（意味がわからない）', { size: 27, w: 900, fill: C.accent }) +
        ctext(0, 12, '・馬耳東風（気にせず聞き流す）', { size: 27, w: 900, fill: C.ochre }) +
        ctext(0, 78, '・蛙の面に水（まったく平気な顔）', { size: 27, w: 900, fill: C.blueUi }) +
        ctext(0, 168, '微妙なニュアンスの違いを知るとかっこいいよ！', { size: 25, w: 800, fill: C.muted }),
        { x: 1400, y: 480, s: k2 }
      );
    }
    return o;
  }
});

// ---------- 7. 正解＆チャレンジ（answer） ----------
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
        ctext(-540, 2, '2', { size: 68, w: 900, fill: '#fff' }) +
        qRadarEarIcon(-345, -4, 1.0) +
        text(-170, -18, '左右の耳をべつべつに動かし同時に聞ける', { size: 39, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '耳は超優秀！でも「意味」がわからないたとえ！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['180°動くレーダー耳', C.blueUi],
        ['耳で気持ちがわかる', C.ochre],
        ['馬耳東風も仲間', C.accent],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 動物の耳探偵になろう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 126 }) +
        g(
          card(720, 455, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 馬・犬・うさぎの耳を観察しよう！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -172 }) +
          horseRadarSvg(0, -14, { s: 1.25, lRot: -12, rRot: 12, waves: true }) +
          ctext(0, 152, '音がしたほうへ耳がピクッと動くか見てみよう！', { size: 25, w: 800, fill: C.ink }),
          { x: 525, y: 475, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 455, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('② 後ろペタン＝警戒サインを覚えよう！', { fill: C.redUi, color: '#fff', size: 26, pad: 18 }), { x: 0, y: -172 }) +
          horseRadarSvg(0, -14, { s: 1.25, lRot: -75, rRot: 75, waves: false }) +
          ctext(0, 152, '動物の気持ちがわかるともっと仲よくなれるよ', { size: 25, w: 800, fill: C.redUi }),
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
    out += g(badge('うまのみみにねんぶつ', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
