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

const DEEP_TOPIC = 'かたをならべる';

function seatingPsychSvg(x, y, t, sc = 1) {
  const pulse = 0.7 + 0.3 * Math.sin(t * 2.8);
  return `<g transform="translate(${x} ${y}) scale(${sc})">
    <rect x="-126" y="-76" width="114" height="148" rx="18" fill="#fff3f0" stroke="${C.redUi}" stroke-width="3.5"/>
    <text x="-69" y="-48" text-anchor="middle" font-size="18" font-weight="900" fill="${C.redUi}">正面（対立）</text>
    <circle cx="-69" cy="-12" r="18" fill="#ffd9b3" stroke="${C.ink}" stroke-width="3.5"/>
    <rect x="-102" y="14" width="66" height="14" rx="4" fill="#d9a066"/>
    <circle cx="-69" cy="48" r="18" fill="#ffd9b3" stroke="${C.ink}" stroke-width="3.5"/>
    <rect x="12" y="-76" width="114" height="148" rx="18" fill="#eef9f2" stroke="${C.accent}" stroke-width="4"/>
    <text x="69" y="-48" text-anchor="middle" font-size="15.5" font-weight="900" fill="${C.accent}">横並び（安心）</text>
    <circle cx="46" cy="22" r="18" fill="#ffd9b3" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="92" cy="22" r="18" fill="#ffd9b3" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M46 -2 L69 -22 L92 -2" fill="none" stroke="${C.accent}" stroke-width="4" opacity="${pulse.toFixed(2)}"/>
    <text x="0" y="102" text-anchor="middle" font-size="20" font-weight="900" fill="${C.accent}">同じ景色を見る横並びで仲間意識UP！</text>
  </g>`;
}

// 1. フック
SCENES.push({
  id: 'hook',
  draw(t) {
    let o = paperBg();
    o += g(badge(DEEP_TOPIC, { fill: C.accent, color: '#fff', size: 32, pad: 24 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(card(1160, 445, { fill: '#fffcf4', stroke: C.line, sw: 4, rx: 34 }), { x: 960, y: 465, s: back(clamp((t - 0.2) / 0.5)) });
    o += seatingPsychSvg(705, 475, t, 0.96);
    if (t >= cue(1) - 0.1) {
      const k = back(clamp((t - cue(1) + 0.1) / 0.5));
      o += g(
        card(455, 275, { fill: '#fff', stroke: C.accent, sw: 4, rx: 24 }) +
        ctext(0, -68, '向かい合わせより', { size: 26, w: 900, fill: C.ink }) +
        ctext(0, -10, '横並びが心を開く！？', { size: 30, w: 900, fill: C.accent }) +
        ctext(0, 56, '昔の「半歩後ろ」ルール＆', { size: 23, w: 800, fill: C.ochre }) +
        ctext(0, 96, '心理学スティンザー効果！', { size: 22, w: 700, fill: C.muted }),
        { x: 1230, y: 465, s: k }
      );
    }
    o += kidShow('S', t, 1680, 1020, { s: 0.58, start: cue(2) - 0.3, n: 0 });
    return o;
  }
});

// 2. 3たくクイズ
SCENES.push({
  id: 'guess',
  draw(t) {
    return quizScene(t, '心理学で「向かい合わせ」より「肩を並べて」話すと起きやすいことは？', [
      ['1', '声が聞こえなくなる', '音の向きが合わない？'],
      ['2', 'じゃんけんに必ず勝つ', '勝負運がアップする？'],
      ['3', '緊張がほぐれ本音が出る', '安心感と仲間意識UP！'],
    ]);
  }
});

// 3. ヒミツ1：半歩後ろの礼儀作法（origin）
SCENES.push({
  id: 'origin',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 1：昔の礼儀「半歩後ろ」と対等の証！', { fill: C.ochre, color: '#fff', size: 29, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(500, 410, { fill: '#fffcf2', stroke: C.ochre, sw: 4, rx: 28 }) +
      g(badge('昔の身分社会のルール', { fill: C.ochre, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
      ctext(0, -56, '目上の人の「半歩後ろ」！', { size: 30, w: 900, fill: C.ochre }) +
      ctext(0, 16, '師匠や先輩より前に出ないよう', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 62, '少し下がって歩くのが礼儀だった！', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 120, '横に並べるのは同じ実力の相手だけ！', { size: 23, w: 900, fill: C.redUi }),
      { x: 520, y: 470, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(arrowH(110, C.accent), { x: 865, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.4)) });
      o += g(
        card(540, 410, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('「肩を並べる」の本当の意味！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -175 }) +
        ctext(0, -56, '実力・地位が対等に追いつく！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 16, '同じ高さ・同じ列で並べる誇り！', { size: 25, w: 800, fill: C.ink }) +
        ctext(0, 62, 'しかも肩を並べて同じ方向を見ると', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 120, '脳がグッと安心する心理効果があるよ！', { size: 24, w: 900, fill: C.blueUi }),
        { x: 1220, y: 470, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('B', t, 1715, 1020, { s: 0.56, start: cue(3) - 0.2, n: 0 });
    return o;
  }
});

// 4. ヒミツ2：スティンザー効果（psychology）
SCENES.push({
  id: 'psychology',
  draw(t) {
    let o = paperBg();
    o += g(badge('ヒミツ 2：向かい合い vs 横並び「スティンザー効果」！', { fill: C.blueUi, color: '#fff', size: 27, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(540, 420, { fill: '#fff7f0', stroke: C.redUi, sw: 4.5, rx: 28 }) +
      g(badge('正面の向かい合わせ', { fill: C.redUi, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
      ctext(0, -64, '無意識に「競争モード」に！', { size: 29, w: 900, fill: C.redUi }) +
      ctext(0, 6, '視線がまっすぐぶつかりやすく', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 58, '反対意見や緊張が出やすい配置！', { size: 25, w: 900, fill: C.ink }) +
      ctext(0, 114, '討論や交渉の席は向かい合いが多いよ', { size: 23, w: 800, fill: C.muted }),
      { x: 560, y: 475, s: back(clamp((t - 0.2) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(620, 420, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 28 }) +
        g(badge('肩を並べる「横並び」の魔法！', { fill: C.accent, color: '#fff', size: 22, pad: 14 }), { x: 0, y: -180 }) +
        ctext(0, -64, '視線の圧が減り「仲間モード」！', { size: 29, w: 900, fill: C.accent }) +
        ctext(0, 6, '同じ景色を共有することで心がほぐれ', { size: 25, w: 900, fill: C.ink }) +
        ctext(0, 58, '悩み事や本音を話しやすくなるんだ！', { size: 25, w: 900, fill: C.blueUi }) +
        ctext(0, 114, 'お散歩しながら話すのが効果的な理由だよ！', { size: 24, w: 800, fill: C.redUi }),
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
    o += g(badge('はかせの まめちしき：カウンター席で話が弾む理由！', { fill: C.accent, color: '#fff', size: 28, pad: 22 }), { x: 960, y: 126, s: back(clamp(t / 0.5)) });
    o += g(
      card(1100, 430, { fill: '#f3fbf7', stroke: C.accent, sw: 4, rx: 30 }) +
      ctext(0, -135, 'カフェやラーメン屋の「カウンター席」で会話が弾むのも同じ法則！', { size: 28, w: 900, fill: C.accent }) +
      ctext(0, -52, '横並び・またはテーブルの角を挟む「90度の斜め」が一番リラックス！', { size: 25, w: 800, fill: C.ink }) +
      ctext(0, 22, '学校の面談やカウンセリングでも、斜めや横の配置が活用されているよ！', { size: 25, w: 900, fill: C.blueUi }) +
      ctext(0, 106, '昔の対等の証「肩を並べる」は、心と心をつなぐ最高のポジションだね！', { size: 24, w: 700, fill: C.muted }),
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
      ctext(0, -34, '③ 緊張がほぐれて本音で話しやすくなる！', { size: 34, w: 900, fill: C.redUi }) +
      ctext(0, 38, '昔の「半歩後ろ」礼儀＋横並びで安心する心理学スティンザー効果！', { size: 24, w: 800, fill: C.ink }),
      { x: 960, y: 315, s: back(clamp((t - 0.15) / 0.5)) }
    );
    if (t >= cue(1) - 0.1) {
      o += g(
        card(1160, 235, { fill: '#f3fbf7', stroke: C.accent, sw: 4.5, rx: 30 }) +
        g(badge('きょうの チャレンジ！', { fill: C.accent, color: '#fff', size: 26, pad: 20 }), { x: 0, y: -115 }) +
        ctext(0, -14, '相談したいことがあるときは、おうちの人と肩を並べて歩いてみよう！', { size: 29, w: 900, fill: C.ink }) +
        ctext(0, 52, '同じ景色を見ながら話すと、いつもより素直な気持ちが言えるのを体感してね！', { size: 22, w: 700, fill: C.accent }),
        { x: 960, y: 605, s: back(clamp((t - cue(1) + 0.1) / 0.5)) }
      );
    }
    o += kidShow('S', t, 200, 1025, { s: 0.55, start: 0.3, n: 0, bubble: false });
    o += kidShow('B', t, 1720, 1025, { s: 0.55, start: 0.5, n: 1, bubble: false });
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
    out += g(badge('かたをならべる', { fill: '#fffaf0', color: C.accent, size: 34, pad: 30 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
