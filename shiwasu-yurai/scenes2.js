// ------------------------------------------------------------
// しわす（深掘り図解版：為果つ語源・煤払い・和風月名）
// ------------------------------------------------------------
const paperBg = () => `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
function arrowH(len, col) { return arrow(-len / 2, 0, len / 2, 0, { color: col, width: 10, head: 24, progress: 1 }); }
function quizScene(t, qText, items) {
  let o = paperBg();
  const title1 = qText.replace(/\n/g, ' ');
  o += g(badge('3たくクイズ：' + title1, { fill: C.accent, color: '#fff', size: 30, pad: 24 }), { x: 960, y: 126, s: back(clamp((t - 0.2) / 0.5)) });
  const cols = [C.redUi, C.ochre, C.blueUi];
  items.forEach(([num, head, sub], idx) => {
    const k = back(clamp((t - cue(idx + 1)) / 0.5));
    if (k <= 0.01) return;
    const col = cols[idx % 3];
    o += g(
      card(530, 480, { fill: '#fff', stroke: col, sw: 4.5, rx: 30 }) +
      `<circle cx="0" cy="-130" r="56" fill="${col}"/>` +
      ctext(0, -126, num, { size: 58, w: 900, fill: '#fff' }) +
      ctext(0, 20, head, { size: 32, w: 900, fill: C.ink }) +
      ctext(0, 110, sub, { size: 24, w: 700, fill: C.muted }),
      { x: 360 + idx * 600, y: 470, s: k }
    );
  });
  const thinkStart = cueE(3) + 0.15;
  if (t >= thinkStart) o += countdownBar(960, 775, 760, 22, clamp(1 - (t - thinkStart) / 3.2), { color: C.ochre, bg: C.line });
  return o;
}

// 12月カレンダー＋走るシルエットイラスト
function decCalendarSvg(x, y, t, s = 1) {
  const bob = Math.sin(t * 6) * 4;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-135" y="-120" width="270" height="240" rx="22" fill="#fff" stroke="${C.redUi}" stroke-width="5"/>
    <path d="M -135 -98 Q -135 -120 -113 -120 L 113 -120 Q 135 -120 135 -98 L 135 -54 L -135 -54 Z" fill="${C.redUi}"/>
    <circle cx="-74" cy="-88" r="10" fill="#fff"/><circle cx="74" cy="-88" r="10" fill="#fff"/>
    <text x="0" y="-76" text-anchor="middle" font-size="30" font-weight="900" fill="#fff">12がつ</text>
    <text x="0" y="18" text-anchor="middle" font-size="78" font-weight="900" fill="${C.ink}">師走</text>
    <g transform="translate(0 ${(76 + bob * 0.4).toFixed(1)})">
      <rect x="-112" y="-22" width="224" height="44" rx="22" fill="${C.accentSoft}" stroke="${C.accent}" stroke-width="3"/>
      <text x="0" y="7" text-anchor="middle" font-size="22" font-weight="900" fill="${C.accent}">じつは あて字！？</text>
    </g>
  </g>`;
}

// 煤払い（すすはらい）＆年神さまのお迎え図解
function susuharaiSvg(x, y, t, s = 1) {
  const sweep = Math.sin(t * 5) * 14;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 左：1年のすすを落とす -->
    <g transform="translate(-250 10)">
      <rect x="-185" y="-165" width="370" height="330" rx="22" fill="#fffaf0" stroke="${C.ochre}" stroke-width="4.5"/>
      <text x="0" y="-122" text-anchor="middle" font-size="28" font-weight="900" fill="${C.ochre}">江戸の12月13日</text>
      <!-- 竹ぼうき -->
      <g transform="translate(0 4) rotate(${sweep.toFixed(1)})">
        <line x1="-10" y1="-82" x2="10" y2="38" stroke="#8c6134" stroke-width="10" stroke-linecap="round"/>
        <path d="M -26 32 L 42 26 L 56 86 L -34 90 Z" fill="#d9a56b" stroke="#7c5228" stroke-width="4"/>
      </g>
      <text x="0" y="132" text-anchor="middle" font-size="26" font-weight="900" fill="${C.ink}">「煤払い」で大掃除！</text>
    </g>
    <g transform="translate(-35 10)">${arrowH(95, C.redUi)}</g>
    <!-- 右：ピカピカのお正月 -->
    <g transform="translate(245 10)">
      <rect x="-195" y="-165" width="390" height="330" rx="22" fill="#eef8f3" stroke="${C.accent}" stroke-width="4.5"/>
      <text x="0" y="-122" text-anchor="middle" font-size="28" font-weight="900" fill="${C.accent}">ピカピカのおうちへ</text>
      <!-- 鏡餅＋初日の出 -->
      <circle cx="0" cy="-22" r="56" fill="#fde3a7" opacity="0.8"/>
      <ellipse cx="0" cy="48" rx="74" ry="26" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>
      <ellipse cx="0" cy="14" rx="52" ry="20" fill="#fff" stroke="${C.ochre}" stroke-width="4"/>
      <circle cx="0" cy="-12" r="16" fill="#f59e0b" stroke="#c2640a" stroke-width="3"/>
      <text x="0" y="128" text-anchor="middle" font-size="26" font-weight="900" fill="${C.accent}">年神さまをお迎え！</text>
    </g>
  </g>`;
}

// ---------- 2. フック（hook） ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = paperBg();
    out += g(badge('しわすの ふしぎ', { fill: C.accent, size: 32, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(card(1340, 470, { fill: '#fffaf0', stroke: C.accent }), t, 0.25, 960, 425);
    out += pop(decCalendarSvg(0, 0, t, 1.32), t, 0.45, 700, 425);
    out += pop(
      card(480, 290, { fill: '#fff', stroke: C.redUi }) +
      text(0, -76, '「お坊さんが走る」', { size: 36, w: 900, fill: C.blueUi }) +
      text(0, -4, 'という漢字は', { size: 34, w: 900, fill: C.ink }) +
      text(0, 72, 'じつは「あて字」！？', { size: 42, w: 900, fill: C.redUi }),
      t, 0.8, 1260, 425);
    out += kidShow('S', t, 1735, 965, { s: 0.46, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1120, 795, 1650, 865, 28);
    return out;
  }
});

// ---------- 3. クイズ（guess） ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '「師走」の漢字より 昔からあった\n有力な語源は どれ？', [
      ['1', 'しろわす', '雪が しろく つもる月？'],
      ['2', '為果つ（しはつ）', '1年の 仕事が ぜんぶ 終わる！'],
      ['3', 'しめわす', 'しめ縄を たくさん 編む月？'],
    ]);
  }
});

// ---------- 4. 由来（origin） ----------
SCENES.push({
  id: 'origin',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ①：本当の語源は「為果つ（しはつ）」！', { fill: C.ochre, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(540, 450, { fill: '#fffaf0', stroke: C.ochre }) +
      g(badge('有力な語源', { fill: C.ochre, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -56, '為果つ（しはつ）', { size: 46, w: 900, fill: C.ochre }) +
      text(0, 12, '＝ 1年の仕事をやり終える', { size: 28, w: 900, fill: C.ink }) +
      text(0, 86, '年果つ（としはつ）説も有名！', { size: 26, w: 700, fill: C.accent }),
      t, 0.3, 620, 425);
    out += g(arrowH(110, C.redUi), { x: 960, y: 425, o: prog(t, 0.9, 0.35) });
    out += pop(
      card(540, 450, { fill: '#fffaf0', stroke: C.redUi }) +
      g(badge('あて字で定着！', { fill: C.redUi, size: 24, pad: 18 }), { x: 0, y: -172 }) +
      text(0, -42, 'しはつ → しわす', { size: 42, w: 900, fill: C.ink }) +
      text(0, 38, '「師走」の漢字！', { size: 52, w: 900, fill: C.redUi }) +
      text(0, 114, '12月の忙しさに ピッタリ！', { size: 26, w: 700, fill: C.ink }),
      t, 1.0, 1300, 425);
    out += kidShow('B', t, 200, 965, { s: 0.46, start: cue(3) - 0.3, bubble: false });
    out += talkBubble('B', 760, 795, 285, 865, 28);
    return out;
  }
});

// ---------- 5. 煤払い（etymology） ----------
SCENES.push({
  id: 'etymology',
  draw(t) {
    let out = paperBg();
    out += g(badge('ヒミツ②：江戸の大掃除「煤払い（すすはらい）」', { fill: C.accent, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(susuharaiSvg(0, 0, t, 1.24), t, 0.3, 960, 425);
    out += kidShow('S', t, 1735, 965, { s: 0.46, start: cue(2) - 0.35, bubble: false });
    out += talkBubble('S', 1100, 795, 1650, 865, 28);
    return out;
  }
});

// ---------- 6. まめちしき（trivia） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = paperBg();
    out += g(badge('はかせの まめちしき：和風月名に隠れた季節の暦', { fill: C.blueUi, size: 30, pad: 24 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1360, 470, { fill: '#fffaf0', stroke: C.blueUi }) +
      text(0, -172, '日本の 昔ながらの 月の名前には 暮らしのヒミツがいっぱい！', { size: 32, w: 900, fill: C.blueUi }),
      t, 0.25, 960, 445);
    const months = [
      [-410, '1月：睦月', '家族が仲良く集まる', C.redUi],
      [0,    '5月：皐月', '田植え（早苗）の月', C.accent],
      [410,  '12月：師走', '1年をやり終える月', C.blueUi],
    ];
    months.forEach(([dx, title, sub, col], idx) => {
      out += pop(
        card(360, 230, { fill: '#fff', stroke: col }) +
        text(0, -40, title, { size: 40, w: 900, fill: col }) +
        text(0, 38, sub, { size: 25, w: 900, fill: C.ink }),
        t, 0.55 + idx * 0.4, 960 + dx, 485);
    });
    out += pop(owl(t, { holdBook: true }), t, 0.4, 1735, 860, { s: 0.50 });
    return out;
  }
});

// ---------- 7. こたえ＋チャレンジ（answer） ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = paperBg();
    out += g(badge('せいかいは 2ばん！', { fill: C.redUi, size: 36, pad: 30 }), { x: 960, y: 126, o: prog(t, 0.1, 0.3) });
    out += pop(
      card(1340, 215, { fill: '#fffaf0', stroke: C.redUi }) +
      text(0, -28, '② 1年の仕事が終わる「為果つ（しはつ）」', { size: 46, w: 900, fill: C.redUi }) +
      text(0, 46, '「しはつ」がなまって「しわす」になり「師走」の漢字があてられたよ！', { size: 28, w: 900, fill: C.ink }),
      t, 0.3, 960, 295);
    out += pop(
      card(1340, 240, { fill: '#eef8f3', stroke: C.accent }) +
      g(badge('きょうの チャレンジ！', { fill: C.accent, size: 28, pad: 22 }), { x: 0, y: -76 }) +
      text(0, 8, '机や棚を 1か所だけ ピカピカに「プチすすはらい」！', { size: 35, w: 900, fill: C.ink }) +
      text(0, 68, '1か所きれいにするだけで、心まで スッと 気持ちよく 整うよ！', { size: 28, w: 700, fill: C.accent }),
      t, 1.4, 960, 560);
    out += kidShow('S', t, 195, 855, { s: 0.46, start: 0.5, bubble: false });
    out += kidShow('B', t, 1725, 855, { s: 0.46, start: 0.7, bubble: false });
    return out;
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
    out += g(badge('しわす', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
