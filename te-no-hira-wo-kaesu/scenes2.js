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

const DEEP_TOPIC = 'てのひらをかえす';

function forearmBonesSvg(x, y, t, sc = 1) {
  const cross = 0.5 + 0.5 * Math.sin(t * 2.2);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-126" y="-76" width="112" height="148" rx="20" fill="#f3fbf7" stroke="${C.accent}" stroke-width="3.5"/>
    <text x="-70" y="-48" text-anchor="middle" font-size="18" font-weight="900" fill="${C.accent}">表（平行）</text>
    <line x1="-88" y1="-26" x2="-88" y2="52" stroke="${C.ochre}" stroke-width="11" stroke-linecap="round"/>
    <line x1="-52" y1="-26" x2="-52" y2="52" stroke="${C.blueUi}" stroke-width="11" stroke-linecap="round"/>
    <rect x="14" y="-76" width="112" height="148" rx="20" fill="#fff7f0" stroke="${C.redUi}" stroke-width="3.5"/>
    <text x="70" y="-48" text-anchor="middle" font-size="18" font-weight="900" fill="${C.redUi}">裏（X字交差）</text>
    <line x1="52" y1="-26" x2="${(52 + cross * 36).toFixed(1)}" y2="52" stroke="${C.ochre}" stroke-width="11" stroke-linecap="round"/>
    <line x1="88" y1="-26" x2="${(88 - cross * 36).toFixed(1)}" y2="52" stroke="${C.blueUi}" stroke-width="11" stroke-linecap="round"/>
    <text x="0" y="102" text-anchor="middle" font-size="20" font-weight="900" fill="${C.blueUi}">前腕の2本の骨（橈骨・尺骨）が交差！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += forearmBonesSvg(705, 475, t, 0.96);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.ochre, sw: 4, rx: 24 }) +
        ctext(0, -68, '2300年前の出典では', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, -10, '全く別の意味だった！？', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 56, '孟子の古典の意外な意味＆', { size: 23, w: 800, fill: C.accent }) +
        ctext(0, 96, '腕の2本の骨が交差する解剖学！', { size: 21, w: 700, fill: C.muted }),
        { x: 1230, y: 465, s: k }
      );
    }
    o += kidShow('B', t, 1680, 1020, { s: 0.58, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '「てのひらをかえす」は、2300年前の中国ではどんな意味だった？', [
      ['1', 'じゃんけんの後出し', '勝負のずるい意味？'],
      ['2', '夏にうちわで扇ぐ', '涼しくて気持ちいい？'],
      ['3', 'とても簡単だという意味', '手のひらを返すほど楽！'],
    ]);
  }
});

// 3. ヒミツ1：孟子の出典（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：2300年前の孟子「とても簡単だ」が出典！', { fill: C.ochre, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('2300年前：中国の孟子', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '「易きこと反掌のごとし」', { size: 29, w: 900, fill: C.ochre }) +
      ctext(0, 16, '正しい政治をすれば、国を治めるのも', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 62, '手のひらを返すほど簡単だ！', { size: 26, w: 900, fill: C.accent }) +
      ctext(0, 120, 'もともとは前向きな言葉だったんだよ', { size: 23, w: 800, fill: C.muted }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.redUi), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
        g(badge('江戸〜現代で意味が変化！', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '表と裏が一瞬で180度反転！', { size: 29, w: 900, fill: C.redUi }) +
        ctext(0, 16, 'その鮮やかな裏返りのイメージから', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, '「態度が急にコロッと変わる」意味に！', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 120, '実はこの動き自体が人体だけのスゴ技！', { size: 23, w: 900, fill: C.blueUi }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('K', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：前腕の2本の骨（anatomy）
SCENES.push({
  id: 'anatomy',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：ひじから手首の「2本の骨」がX字に交差！', { fill: C.blueUi, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#f2f7ff', stroke: C.blueUi, sw: 4.5, rx: 28 }) +
      g(badge('橈骨（親指側）×尺骨（小指側）', { fill: C.blueUi, color: '#fff', size: 20, pad: 14 }), { x: 0, y: -180 }) +
      forearmBonesSvg(0, 35, t, 0.85),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('なぜ180度スッと回るの？', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, 'もし腕の骨が1本だけだったら…', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -4, '肩から回さないと手が裏返らない！', { size: 26, w: 900, fill: C.redUi }) +
        ctext(0, 56, 'でも2本の骨がX字に交差するおかげで', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 114, 'ひじを固定したまま一瞬で180度回転！', { size: 25, w: 900, fill: C.accent }),
        { x: 1230, y: 475, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 1715, 1020, { s: 0.56, start: cue(2) - 0.2, n: 0 });
    return o;
  }
});

// 5. はかせのまめちしき（trivia）
SCENES.push({
  id: 'trivia',
  draw(t) {
    let o = paperBg();
    o += g(badge('はかせの まめちしき：犬や馬にはできない人間だけの技！', { fill: C.accent, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, '犬や馬は走る衝撃に耐えるため、前足の2本の骨が固定されているよ！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, -52, 'だから人間やサルのように「手のひらをクルッと上に向ける」ことができない！', { size: 24, w: 800, fill: C.ink }) +
      ctext(0, 22, '木に登り道具を使う進化で手に入れた2本骨が、お箸やドアノブを可能にしたんだ！', { size: 24, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '2300年前の古典の言葉と人間ならではの腕の構造、どちらもすごい発見だね！', { size: 24, w: 700, fill: C.muted }),
      { x: 960, y: 475, s: back(clamp((t - 0.15) / 0.5)) }
    );
    o += pop(owl(t, { holdBook: true }), t, 0.3, 1715, 1020, { s: 0.72 });
    return o;
  }
});

// 6. せいかい＆チャレンジ（answer）
SCENES.push({
  id: 'answer',
  draw(t) {
    let o = paperBg();
    o += g(badge('せいかいは 3ばん！', { fill: C.redUi, color: '#fff', size: 36, pad: 28 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1160, 220, { fill: '#fff8ec', stroke: C.redUi, sw: 5, rx: 30 }) +
      ctext(0, -34, '③ 手のひらをひっくり返すように「とても簡単だ」という意味！', { size: 31, w: 900, fill: C.redUi }) +
      ctext(0, 38, '2300年前の孟子の出典＋前腕の2本の骨がX字に交差する人体の科学！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '自分の腕を軽く握って、手のひらを表と裏にクルクル回してみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '腕の中で2本の骨がスッと交差する動きを、指先で触って確かめてみてね！', { size: 23, w: 700, fill: C.accent }),
        { x: 960, y: 605, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 200, 1025, { s: 0.55, start: 0.3, n: 0, bubble: false });
    o += kidShow('S', t, 1720, 1025, { s: 0.55, start: 0.5, n: 1, bubble: false });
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
    out += g(badge('てのひらをかえす', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
