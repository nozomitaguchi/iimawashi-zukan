// ------------------------------------------------------------
// ときはかねなり（深掘り図解版：フランクリン・時間vsお金・避雷針）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();

// 砂時計＋コイン天秤イラスト
function clockCoinSvg(x, y, t, s = 1) {
  const ang = t * 40;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="-62" cy="0" r="48" fill="#fff" stroke="${C.blueUi}" stroke-width="6"/>
    <line x1="-62" y1="0" x2="-62" y2="-28" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
    <line x1="-62" y1="0" x2="${(-62 + Math.cos(ang*Math.PI/180)*24).toFixed(1)}" y2="${(Math.sin(ang*Math.PI/180)*24).toFixed(1)}" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
    <text x="0" y="4" font-size="38" font-weight="900" fill="${C.ochre}" text-anchor="middle" dominant-baseline="middle">＝</text>
    <circle cx="62" cy="0" r="46" fill="#f5ca45" stroke="#b38219" stroke-width="6"/>
    <text x="62" y="4" font-size="40" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">¥</text>
  </g>`;
}

// 避雷針の建物イラスト
function lightningRodSvg(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-38" y="-8" width="76" height="62" rx="6" fill="#e6dcc8" stroke="#7a6850" stroke-width="4"/>
    <polygon points="-46,-8 0,-42 46,-8" fill="#c0624c" stroke="#7a3525" stroke-width="4" stroke-linejoin="round"/>
    <line x1="0" y1="-42" x2="0" y2="-84" stroke="#47505c" stroke-width="6" stroke-linecap="round"/>
    <circle cx="0" cy="-84" r="6" fill="${C.gold}"/>
    <polygon points="44,-92 16,-62 34,-62 8,-36 52,-68 34,-68 56,-92" fill="#ffd94a"/>
    <path d="M 0 -42 L 46 -4 L 46 54" fill="none" stroke="${C.blueUi}" stroke-width="4" stroke-dasharray="6 4"/>
  </g>`;
}

function qUmbrellaMini(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M -48 6 A 48 42 0 0 1 48 6 Z" fill="${C.blueUi}" stroke="#275c7a" stroke-width="4"/>
    <path d="M 0 6 L 0 40 A 10 10 0 0 1 -20 40" fill="none" stroke="#5c391e" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}
function qRodIcon(x, y, s = 1) { return lightningRodSvg(x, y + 14, s * 0.72); }
function qMillIcon(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-20,44 -12,-14 12,-14 20,44" fill="#d9c6a3" stroke="#7a6850" stroke-width="3.5"/>
    <path d="M -38 -14 L 38 -14 M 0 -52 L 0 24" stroke="${C.ochre}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="0" cy="-14" r="9" fill="${C.redUi}"/>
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
      text(0, 6, '時は金なり（Time is Money）', { size: 52, w: 900, fill: C.accent, ls: 0.03 }) +
      text(0, 72, '広めたのは100ドル札の天才発明家だった！？', { size: 32, w: 800, fill: C.redUi }),
      { x: 960, y: 192, s: Math.max(kCard, 0.001) }
    );

    const kStage = eo(prog(t, 0.5, 0.6));
    o += g(
      card(1420, 390, { fill: '#fdf6ea', stroke: '#ebd9be', sw: 4, rx: 32 }) +
      clockCoinSvg(-340, -10, t, 1.45) +
      ctext(-340, 128, '「Time is money」＝時は金なり！', { size: 26, w: 900, fill: C.ink }) +
      g(card(580, 280, { fill: '#eef7f1', stroke: C.accent, sw: 4, rx: 24 }) +
        g(badge('1748年・アメリカの手紙', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -100 }) +
        ctext(0, -16, 'ベンジャミン・フランクリン', { size: 34, w: 900, fill: C.accent }) +
        ctext(0, 46, '100ドル札の顔 × すごい科学者！', { size: 26, w: 800, fill: C.redUi }),
        { x: 310, y: 0 }),
      { x: 960, y: 525, o: kStage }
    );

    const kQ = back(clamp((t - cue(1)) / 0.5));
    if (kQ > 0.01) o += g(bubble(132, 102, '？', { size: 62, fill: C.goldSoft, color: C.accent }), { x: 1640, y: 192, s: kQ });
    o += kidShow('S', t, 1735, 965, { s: 0.48, start: cue(2) - 0.35, bubble: false });
    o += talkBubble('S', 1300, 795, 1690, 805, 25);
    return o;
  }
});

// ---------- 3. 3たくクイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let o = paperBg();
    o += g(badge('3たくクイズ：「時は金なり」を広めたフランクリンの大発明は？', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 120, s: back(clamp((t - 0.2) / 0.5)) });
    const choices = [
      { n: '1', icon: qUmbrellaMini, title: 'ぬれない「折りたたみ傘」', sub: '持ち歩ける便利な傘？', col: C.blueUi },
      { n: '2', icon: qRodIcon, title: '雷を防ぐ「避雷針」', sub: '雷が電気だと証明した！？', col: C.redUi },
      { n: '3', icon: qMillIcon, title: '自動でまわる「風車」', sub: '風のチカラを使う装置？', col: C.ochre },
    ];
    choices.forEach((ch, idx) => {
      const k = back(clamp((t - cue(idx + 1)) / 0.5));
      if (k <= 0.01) return;
      o += g(
        card(530, 500, { fill: '#fff', stroke: ch.col, sw: 4.5, rx: 30 }) +
        `<circle cx="-200" cy="-190" r="38" fill="${ch.col}"/>` +
        ctext(-200, -188, ch.n, { size: 40, w: 900, fill: '#fff' }) +
        ch.icon(0, -35, 1.4) +
        ctext(0, 128, ch.title, { size: 27, w: 900, fill: C.ink }) +
        ctext(0, 186, ch.sub, { size: 24, w: 700, fill: C.muted }),
        { x: 360 + idx * 600, y: 470, s: k }
      );
    });
    const thinkStart = cueE(3) + 0.15;
    if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
    return o;
  }
});

// ---------- 4. ヒミツ①：1748年の手紙（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ①：1748年・若い商人に送った手紙「Time is money」', { fill: C.blueUi, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 480, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('① 1748年の手紙のアドバイス', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -182 }) +
      `<rect x="-250" y="-76" width="500" height="122" rx="20" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>` +
      ctext(0, -32, '「Remember that time is money.」', { size: 26, w: 900, fill: C.redUi }) +
      ctext(0, 18, '（時間は お金と同じだと 覚えておこう）', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 122, '1日ムダにすると、稼げたはずの成果も消える！', { size: 28, w: 900, fill: C.ink }) +
      ctext(0, 176, '毎日の小さな時間を大切にする教えだったんだ', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 435, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(2) + 0.25) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 480, { fill: '#eef7f1', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('② 時間を大切にするとチャンスが広がる！', { fill: C.accent, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -182 }) +
        clockCoinSvg(0, -24, t, 1.35) +
        ctext(0, 122, '遊ぶ時間も学ぶ時間も、ぜんぶ自分だけの宝！', { size: 28, w: 900, fill: C.accent }) +
        ctext(0, 176, '「いま何に使う？」と選ぶ力が一生の財産になる', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 435, s: kR }
      );
    }
    o += kidShow('K', t, 200, 965, { s: 0.46, start: cue(3) - 0.3, side: 'right', size: 25 });
    return o;
  }
});

// ---------- 5. ヒミツ②：お金は戻るが時間は1秒も戻らない！（difference） ----------
SCENES.push({
  id: 'difference',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ②：じつは「時間」は「お金」よりずっとスゴイ宝物！', { fill: C.accent, color: '#fff', size: 33, pad: 26 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const kL = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 480, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
      g(badge('お金（あとから取りもどせる！）', { fill: C.ochre, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -182 }) +
      `<circle cx="0" cy="-24" r="64" fill="#f5ca45" stroke="#b38219" stroke-width="6"/>
       <text x="0" y="-20" font-size="54" font-weight="900" fill="#fff" text-anchor="middle" dominant-baseline="middle">¥</text>` +
      loopArrow(0, -24, 108, 92, { progress: eo(prog(t, cue(0), 1.0)), color: C.accent, width: 8, segments: 2, gapDeg: 36 }) +
      ctext(0, 122, '使っても、働いてまた増やすことができる！', { size: 29, w: 900, fill: C.ink }) +
      ctext(0, 176, '貯金して取っておくこともできるよね', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 435, s: Math.max(kL, 0.001) }
    );

    const kR = back(clamp((t - cue(1) + 0.2) / 0.5));
    if (kR > 0.01) {
      o += g(
        card(730, 480, { fill: '#fdeef3', stroke: C.redUi, sw: 4.5, rx: 30 }) +
        g(badge('時間（1秒も買いもどせない！）', { fill: C.redUi, color: '#fff', size: 27, pad: 20 }), { x: 0, y: -182 }) +
        `<circle cx="0" cy="-24" r="64" fill="#fff" stroke="${C.redUi}" stroke-width="6"/>
         <line x1="0" y1="-24" x2="0" y2="-62" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
         <line x1="0" y1="-24" x2="32" y2="-8" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>` +
        arrow(-165, -24, -85, -24, { color: C.redUi, width: 9, head: 20 }) +
        arrow(85, -24, 165, -24, { color: C.redUi, width: 9, head: 20 }) +
        ctext(0, 122, 'だれにも平等に毎日8万6400秒！戻らない！', { size: 28, w: 900, fill: C.redUi }) +
        ctext(0, 176, 'だからこそ「お金以上に大切」なんだね', { size: 23, w: 700, fill: C.muted }),
        { x: 1400, y: 435, s: kR }
      );
    }
    o += kidShow('B', t, 1735, 965, { s: 0.46, start: cue(2) - 0.3, bubble: false });
    o += talkBubble('B', 1310, 775, 1695, 795, 25);
    return o;
  }
});

// ---------- 6. はかせのまめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：避雷針の大発明＆日本の「一寸の光陰」', { fill: C.ochre, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.15) / 0.45)) });

    const k1 = back(clamp((t - cue(0)) / 0.5));
    o += g(
      card(730, 500, { fill: C.blueSoft, stroke: C.blueUi, sw: 4.5, rx: 30 }) +
      g(badge('① フランクリンの大発明「避雷針」', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -190 }) +
      lightningRodSvg(0, -4, 1.4) +
      ctext(0, 128, '雷が電気だと確かめ、街を火事から救った！', { size: 28, w: 900, fill: C.ink }) +
      ctext(0, 184, '時間の達人は、すごい科学者でもあったんだね', { size: 23, w: 700, fill: C.muted }),
      { x: 520, y: 480, s: Math.max(k1, 0.001) }
    );

    const k2 = back(clamp((t - cue(1)) / 0.5));
    if (k2 > 0.01) {
      o += g(
        card(730, 500, { fill: '#fff8ec', stroke: C.ochre, sw: 4.5, rx: 30 }) +
        g(badge('② 東洋の仲間「一寸の光陰軽んずべからず」', { fill: C.ochre, color: '#fff', size: 25, pad: 18 }), { x: 0, y: -190 }) +
        `<rect x="-250" y="-76" width="500" height="114" rx="22" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>` +
        ctext(0, -18, '一寸の光陰 軽んずべからず', { size: 31, w: 900, fill: C.ochre }) +
        ctext(0, 128, '日時計の影が少し動く短い時間も大事にしよう', { size: 27, w: 900, fill: C.ink }) +
        ctext(0, 184, '東洋でも西洋でも「時間の大切さ」は同じだね！', { size: 23, w: 700, fill: C.muted }),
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
        qRodIcon(-345, -4, 1.0) +
        text(-170, -18, '建物に雷が落ちるのを防ぐ「避雷針」', { size: 42, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-170, 44, '100ドル札の天才フランクリンが広めた名言！', { size: 28, w: 700, fill: C.accent, anchor: 'start' }),
        { x: 960, y: 380, s: Math.max(k1, 0.001), o: aO }
      );
      o += g(chipsRow([
        ['1748年フランクリン', C.blueUi],
        ['時間は1秒も戻らない', C.redUi],
        ['避雷針の発明家', C.ochre],
      ], t, 960, 625, { size: 32, gap: 28, start: 0.9, step: 0.45 }), { o: aO });
    }
    if (kChallenge > 0.01) {
      const kL = back(clamp((t - cue(1)) / 0.5));
      const kR = back(clamp((t - cue(2)) / 0.5));
      o += g(
        g(badge('きょうの チャレンジ！ 1分間ピッタリ勝負をしよう', { fill: C.ochre, color: '#fff', size: 36, pad: 30 }), { x: 960, y: 126 }) +
        g(
          card(720, 455, { fill: '#fff', stroke: C.accent, sw: 4.5, rx: 28 }) +
          g(badge('① 目を閉じて60秒ピッタリ勝負！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 0, y: -172 }) +
          `<circle cx="0" cy="-14" r="76" fill="#eef7f1" stroke="${C.accent}" stroke-width="6"/>` +
          ctext(0, -10, '60.0秒', { size: 36, w: 900, fill: C.accent }) +
          ctext(0, 152, '時計を見ずに1分を体で感じてみよう！', { size: 26, w: 800, fill: C.ink }),
          { x: 525, y: 475, s: Math.max(kL, 0.001) }
        ) +
        (kR > 0.01 ? g(
          card(720, 455, { fill: '#fff', stroke: C.redUi, sw: 4.5, rx: 28 }) +
          g(badge('②「きょうの宝の1時間」を決めよう！', { fill: C.redUi, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -172 }) +
          clockCoinSvg(0, -14, t, 1.25) +
          ctext(0, 152, '大好きなことに使う1時間を楽しく計画しよう', { size: 25, w: 800, fill: C.redUi }),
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
    out += g(badge('ときはかねなり', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
