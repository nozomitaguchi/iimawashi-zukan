// みぢかなことば図鑑 第11話：「塵も積もれば山となる」って、ちいさなツブでほんとうに山になるの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第11話 専用のSVGパーツ ----------

const BLOCK_COLS = ['#e5a42a', '#d95d39', '#4f9dc7', '#2e8b6e', '#ef8f57', '#67b597', '#f0bf4c', '#6fb1d6'];

// きらきら星マーク（4つ角）
function sparkle4(x, y, s = 1, col = C.gold, o = 1) {
  if (o <= 0.01) return '';
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(2)})" opacity="${clamp(o).toFixed(2)}">
    <path d="M 0 -18 Q 3 -3 18 0 Q 3 3 0 18 Q -3 3 -18 0 Q -3 -3 0 -18 Z" fill="${col}"/>
  </g>`;
}

// 5つ角の星パス
function star5(cx, cy, r, col = C.gold, stroke = '#9a6814') {
  let pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (-90 + i * 36) * Math.PI / 180;
    const rad = i % 2 === 0 ? r : r * 0.46;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${col}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>`;
}

// ちいさなキラキラのツブ（つかみ用）
function iconSpecks(cx, cy, t, s = 1) {
  const specks = [
    [-46, 18, 8, C.gold, 0.0],
    [-16, -20, 6.5, C.redUi, 1.1],
    [18, 22, 7.5, C.blueUi, 2.3],
    [42, -14, 6, C.accent, 0.7],
    [-6, 6, 9, C.gold, 1.8],
    [-34, -34, 5, '#ef8f57', 2.9],
    [30, 6, 5.5, '#67b597', 1.4],
  ];
  let out = `<g transform="translate(${cx} ${cy}) scale(${s})">`;
  out += `<circle cx="0" cy="0" r="66" fill="${C.goldSoft}" opacity="0.55"/>`;
  specks.forEach(([x, y, r, col, ph]) => {
    const dy = Math.sin(t * 2.8 + ph) * 5;
    out += `<circle cx="${x}" cy="${(y + dy).toFixed(1)}" r="${r}" fill="${col}" stroke="#fff" stroke-width="2"/>`;
  });
  out += sparkle4(-44, -12, 0.6 + 0.18 * Math.sin(t * 4), C.gold, 0.9);
  out += sparkle4(42, 24, 0.5 + 0.18 * Math.cos(t * 3.6), C.gold, 0.85);
  out += `</g>`;
  return out;
}

// 大きなみどりの山アイコン（つかみ用）
function iconGreenMountain(cx, cy, t, s = 1) {
  const wave = Math.sin(t * 4) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="56" cy="-54" r="24" fill="${C.gold}" opacity="0.9"/>
    <path d="M -98 58 L -32 -44 Q 0 -64 32 -44 L 98 58 Z" fill="${C.accent}" stroke="#216851" stroke-width="4" stroke-linejoin="round"/>
    <path d="M -98 58 L -52 -6 Q -32 -20 -12 -6 L 26 58 Z" fill="#3da382" opacity="0.7"/>
    <path d="M -30 -40 Q 0 -62 30 -40 L 42 -20 L 20 -28 L 4 -14 L -12 -28 L -28 -16 L -40 -22 Z" fill="#fffaf0"/>
    <circle cx="-36" cy="24" r="6" fill="${C.gold}"/>
    <circle cx="28" cy="18" r="6" fill="${C.redUi}"/>
    <circle cx="-2" cy="36" r="6.5" fill="${C.blueUi}"/>
    <circle cx="48" cy="38" r="5.5" fill="${C.gold}"/>
    <line x1="0" y1="-56" x2="0" y2="-92" stroke="#5c3a1e" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M 0 -92 L 34 ${-82 + wave} L 0 -70 Z" fill="${C.redUi}"/>
  </g>`;
}

// クイズ1番：まほうのつえ（キラキラ）
function iconWand(cx, cy, t, s = 1) {
  const twk = 0.72 + 0.28 * Math.sin(t * 4.5);
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <line x1="-64" y1="54" x2="26" y2="-28" stroke="#8a5a32" stroke-width="14" stroke-linecap="round"/>
    <line x1="-60" y1="50" x2="22" y2="-24" stroke="#b9834e" stroke-width="6" stroke-linecap="round"/>
    <g transform="translate(30 -32) rotate(${Math.sin(t * 2.5) * 10})">
      ${star5(0, 0, 38, C.gold, '#9a6814')}
      <circle cx="0" cy="0" r="10" fill="#fffaf0" opacity="0.7"/>
    </g>
    ${sparkle4(-28, -42, 0.9 * twk, C.gold, 0.95)}
    ${sparkle4(66, 8, 0.75 * (1.4 - twk), C.blueUi, 0.9)}
    ${sparkle4(8, 36, 0.65 * twk, C.redUi, 0.85)}
  </g>`;
}

// クイズ2番：ぽつんと ちいさなツブ（ずっと小さいまま）
function iconLoneSpeck(cx, cy, t, s = 1) {
  const dy = Math.sin(t * 2.5) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="46" rx="76" ry="16" fill="${C.paperSoft}" stroke="${C.line}" stroke-width="3"/>
    <circle cx="0" cy="${10 + dy}" r="50" fill="none" stroke="${C.muted}" stroke-width="4" stroke-dasharray="10 10" opacity="0.65"/>
    <circle cx="0" cy="${10 + dy}" r="11" fill="${C.ochre}" stroke="#fff" stroke-width="3"/>
    <circle cx="-16" cy="${26 + dy}" r="5" fill="${C.line}"/>
    <circle cx="18" cy="${22 + dy}" r="4.5" fill="${C.line}"/>
    <text x="0" y="-56" font-size="24" font-weight="900" fill="${C.muted}" text-anchor="middle">ちいさい まま…</text>
  </g>`;
}

// クイズ3番＆せいかい：カラフルなブロックが積み上がって山になるアイコン
function iconBlockMountain(cx, cy, t, s = 1) {
  const rows = [
    [4, 34, [C.accent, C.gold, C.blueUi, C.redUi]],
    [3, 8, [C.redUi, C.accent, C.gold]],
    [2, -18, [C.blueUi, C.redUi]],
    [1, -44, [C.gold]],
  ];
  let out = `<g transform="translate(${cx} ${cy}) scale(${s})">`;
  out += `<path d="M -86 54 L 0 -64 L 86 54 Z" fill="${C.accentSoft}" opacity="0.85"/>`;
  rows.forEach(([cnt, y, cols]) => {
    const bw = 34, gap = 6;
    const x0 = -((cnt * bw + (cnt - 1) * gap) / 2);
    for (let i = 0; i < cnt; i++) {
      const bx = x0 + i * (bw + gap);
      out += `<rect x="${bx}" y="${y}" width="${bw}" height="24" rx="7" fill="${cols[i]}" stroke="#fffaf0" stroke-width="2.5"/>`;
    }
  });
  out += sparkle4(0, -68, 0.85 + 0.15 * Math.sin(t * 4), C.gold, 1);
  out += sparkle4(-58, -22, 0.55, C.gold, 0.85);
  out += sparkle4(58, -14, 0.55, C.redUi, 0.85);
  out += `</g>`;
  return out;
}

// ゴール旗（山のてっぺん用）
function summitFlag(x, y, label, col, k = 1) {
  if (k <= 0.01) return '';
  const w = tw(label, 28, 900, 0.04) + 42;
  return g(`
    <line x1="0" y1="12" x2="0" y2="-76" stroke="#5c3a1e" stroke-width="6" stroke-linecap="round"/>
    <rect x="0" y="-82" width="${w}" height="48" rx="14" fill="${col}" filter="url(#shadow)"/>
    ${text(w / 2, -58, label, { size: 28, w: 900, fill: '#fff' })}
  `, { x, y, s: Math.max(back(k), 0.001), o: clamp(k * 2) });
}

// 積み上げ実験ステージ（左の大パネル x:85..1165, y:155..825）
function stackingStage(t) {
  const t1 = cue(1);                           // 1にちめ（1こ）
  const t10 = cue(2);                          // 10にち（10こ）
  const t100 = lerp(cue(2), cueE(2), 0.45);    // 100にち（100こ）
  const t365Start = cue(3);                    // 1ねん・降り始め
  const t365Boom = lerp(cue(3), cueE(3), 0.42);// 365こ！どーん！

  const p1 = prog(t, t1, 0.7);
  const p10 = prog(t, t10, 1.3);
  const p100 = prog(t, t100, 1.4);
  const p365 = prog(t, t365Start, 1.6);
  const pBoom = prog(t, t365Boom, 0.85);

  const stageStep = t >= t365Boom ? 3 : t >= t100 ? 2 : t >= t10 ? 1 : t >= t1 ? 0 : -1;

  let out = `<g>`;
  out += `<rect x="85" y="155" width="1080" height="670" rx="32" fill="#eef7fc" stroke="${C.line}" stroke-width="5" filter="url(#shadow)"/>`;
  out += `<clipPath id="stackclip"><rect x="89" y="159" width="1072" height="662" rx="28"/></clipPath><g clip-path="url(#stackclip)">`;

  // 空・太陽・雲・草原の背景
  out += `<rect x="89" y="159" width="1072" height="585" fill="#eaf5fb"/>`;
  out += cloud(240, 295, 0.62, '#fff', 0.85);
  out += cloud(980, 275, 0.56, '#fff', 0.8);
  const sunRot = t * 14;
  out += g(`<circle r="36" fill="${C.gold}" opacity="0.24" filter="url(#soft)"/>
    <g transform="rotate(${sunRot})">${[0,45,90,135,180,225,270,315].map(a => `<line x1="0" y1="-42" x2="0" y2="-52" stroke="${C.gold}" stroke-width="6" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}</g>
    <circle r="28" fill="${C.gold}"/>`, { x: 1068, y: 298 });
  // 草原の丘
  out += `<ellipse cx="360" cy="805" rx="460" ry="95" fill="#cde8d4"/>`;
  out += `<ellipse cx="920" cy="810" rx="430" ry="95" fill="#bfe2c9"/>`;
  out += `<rect x="89" y="742" width="1072" height="90" fill="#a8d8b7"/>`;

  const cx = 625, groundY = 746;

  // --- ステップ4：365こ！どーん！の大きな山（後ろからどーんとせり上がる） ---
  if (p365 > 0) {
    const grow = eo(p365) * 0.45 + eo(pBoom) * 0.55;
    const h = lerp(175, 365, grow);
    const halfW = lerp(220, 425, grow);
    // 太陽の祝福の光線（どーん！のあと）
    if (pBoom > 0.05) {
      out += `<g transform="translate(${cx} ${groundY - h + 40})" opacity="${(eo(pBoom) * 0.35).toFixed(2)}">`;
      for (let i = 0; i < 12; i++) {
        const a = i * 30 + t * 8;
        out += `<polygon points="0,0 -18,-320 18,-320" fill="${C.gold}" transform="rotate(${a})"/>`;
      }
      out += `</g>`;
    }
    // 大きな山のシルエット（緑＋カラフルなツブがいっぱい詰まった表現）
    out += `<path d="M ${cx - halfW} ${groundY} L ${cx - halfW * 0.18} ${groundY - h} Q ${cx} ${groundY - h - 32} ${cx + halfW * 0.18} ${groundY - h} L ${cx + halfW} ${groundY} Z" fill="${C.accent}" stroke="#206650" stroke-width="6" stroke-linejoin="round"/>`;
    // 山の明るい斜面アクセント
    out += `<path d="M ${cx - halfW} ${groundY} L ${cx - halfW * 0.18} ${groundY - h} Q ${cx - 10} ${groundY - h - 24} ${cx + 8} ${groundY - h + 10} L ${cx - halfW * 0.06} ${groundY} Z" fill="#3aa180" opacity="0.55"/>`;
    // 山頂の雪・ひかりキャップ
    const capY = groundY - h + h * 0.24;
    out += `<path d="M ${cx - halfW * 0.18} ${groundY - h} Q ${cx} ${groundY - h - 32} ${cx + halfW * 0.18} ${groundY - h} L ${cx + halfW * 0.34} ${capY} L ${cx + halfW * 0.14} ${capY - 18} L ${cx} ${capY + 8} L ${cx - halfW * 0.16} ${capY - 16} L ${cx - halfW * 0.34} ${capY} Z" fill="#fffaf0" opacity="0.92"/>`;

    // 山の中にびっしり詰まったカラフルなツブ・ブロック（70個以上のモザイク）
    const rows = 9;
    for (let r = 0; r < rows; r++) {
      const fracY = (r + 0.5) / rows;
      const py = groundY - 18 - fracY * (h - 75);
      const span = halfW * (1 - fracY * 0.78) * 0.82;
      const cnt = Math.max(2, Math.round(span / 28));
      for (let j = 0; j < cnt; j++) {
        const u = cnt === 1 ? 0.5 : j / (cnt - 1);
        const px = cx - span + u * span * 2 + (rnd(r * 17 + j, 2) - 0.5) * 14;
        const col = BLOCK_COLS[(r * 5 + j * 3) % BLOCK_COLS.length];
        const sz = 11 + (rnd(r, j) * 5);
        if ((r + j) % 3 === 0) {
          out += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(sz * 0.75).toFixed(1)}" fill="${col}" stroke="#fffaf0" stroke-width="2" opacity="0.92"/>`;
        } else {
          out += `<rect x="${(px - sz).toFixed(1)}" y="${(py - sz * 0.65).toFixed(1)}" width="${(sz * 2).toFixed(1)}" height="${(sz * 1.3).toFixed(1)}" rx="5" fill="${col}" stroke="#fffaf0" stroke-width="2" opacity="0.92"/>`;
        }
      }
    }
    // 降り注ぐキラキラ粒（成長中）
    if (p365 > 0 && pBoom < 0.95) {
      for (let k = 0; k < 14; k++) {
        const ph = (t * 1.7 + k * 0.19) % 1;
        const fx = cx + (rnd(k, 9) - 0.5) * 520;
        const fy = lerp(220, groundY - h * 0.5, ph);
        const col = BLOCK_COLS[k % BLOCK_COLS.length];
        out += `<circle cx="${fx.toFixed(1)}" cy="${fy.toFixed(1)}" r="9" fill="${col}" stroke="#fff" stroke-width="2" opacity="${Math.sin(ph * Math.PI).toFixed(2)}"/>`;
      }
    }
    // てっぺんの旗（どーん！でポップ）
    if (pBoom > 0.1) {
      out += summitFlag(cx, groundY - h - 22, 'おおきな やまに なった！', C.redUi, prog(t, t365Boom + 0.15, 0.55));
      // まわりのキラキラ星
      [[cx - 290, 410], [cx + 280, 380], [cx - 210, 290], [cx + 230, 275]].forEach(([sx, sy], idx) => {
        const sc = (0.75 + 0.25 * Math.sin(t * 5 + idx * 1.5)) * eo(pBoom);
        out += sparkle4(sx, sy, sc, idx % 2 === 0 ? C.gold : '#fff', eo(pBoom));
      });
    }
  } else if (p100 > 0) {
    // --- ステップ3：100にち（100こ）中くらいのカラフルな丘 ---
    const g100 = eo(p100);
    const h = lerp(118, 255, g100);
    const halfW = lerp(135, 295, g100);
    out += `<path d="M ${cx - halfW} ${groundY} Q ${cx - halfW * 0.35} ${groundY - h * 1.05} ${cx} ${groundY - h} Q ${cx + halfW * 0.35} ${groundY - h * 1.05} ${cx + halfW} ${groundY} Z" fill="#67b597" stroke="#2e8b6e" stroke-width="5"/>`;
    // ぎっしり積まれたブロック（約40個見せる）
    const rows = 6;
    for (let r = 0; r < rows; r++) {
      const fracY = (r + 0.45) / rows;
      const py = groundY - 16 - fracY * (h - 40);
      const span = halfW * (1 - fracY * 0.72) * 0.78;
      const cnt = Math.max(2, Math.round(span / 26));
      for (let j = 0; j < cnt; j++) {
        const u = cnt === 1 ? 0.5 : j / (cnt - 1);
        const px = cx - span + u * span * 2;
        const col = BLOCK_COLS[(r * 4 + j * 3) % BLOCK_COLS.length];
        out += `<rect x="${(px - 14).toFixed(1)}" y="${(py - 10).toFixed(1)}" width="28" height="20" rx="6" fill="${col}" stroke="#fffaf0" stroke-width="2"/>`;
      }
    }
    out += sparkle4(cx - 170, groundY - h + 30, 0.7 * g100, C.gold, g100);
    out += sparkle4(cx + 185, groundY - h + 50, 0.65 * g100, C.gold, g100);
  } else if (p10 > 0) {
    // --- ステップ2：10にち（10こ）4+3+2+1のカラフルピラミッド ---
    const pyr = [
      [4, 0], [3, 1], [2, 2], [1, 3],
    ];
    let idx = 0;
    const bw = 48, bh = 34, gap = 8;
    pyr.forEach(([cnt, row]) => {
      const x0 = cx - (cnt * bw + (cnt - 1) * gap) / 2;
      const targetY = groundY - (row + 1) * (bh + 4);
      for (let i = 0; i < cnt; i++) {
        const k = prog(t, t10 + idx * 0.085, 0.36);
        if (k > 0) {
          const dropY = lerp(targetY - 140, targetY, eo(k));
          const col = BLOCK_COLS[idx % BLOCK_COLS.length];
          out += `<g opacity="${clamp(k * 2.5).toFixed(2)}">
            <rect x="${(x0 + i * (bw + gap)).toFixed(1)}" y="${dropY.toFixed(1)}" width="${bw}" height="${bh}" rx="10" fill="${col}" stroke="#fffaf0" stroke-width="3"/>
            <circle cx="${(x0 + i * (bw + gap) + bw / 2).toFixed(1)}" cy="${(dropY + bh / 2).toFixed(1)}" r="4.5" fill="#fffaf0" opacity="0.65"/>
          </g>`;
        }
        idx++;
      }
    });
  } else if (p1 > 0) {
    // --- ステップ1：1にちめ（1こ）ぽとん！ ---
    const dropY = lerp(520, groundY - 40, eo(p1));
    out += `<g opacity="${clamp(p1 * 3).toFixed(2)}">
      <rect x="${cx - 26}" y="${dropY.toFixed(1)}" width="52" height="36" rx="11" fill="${C.gold}" stroke="#fffaf0" stroke-width="3.5"/>
      <circle cx="${cx}" cy="${(dropY + 18).toFixed(1)}" r="5" fill="#fffaf0" opacity="0.75"/>
    </g>`;
    if (p1 > 0.7) {
      out += pop(badge('たった 1こ！', { fill: C.ochre, size: 26, pad: 20 }), t, t1 + 0.5, cx, groundY - 88);
    }
  }

  // 上部の4ステップ進行バー（ステージ内 y=200）
  const steps = ['1にちめ（1こ）', '10にち（10こ）', '100にち（100こ）', '1ねん（365こ！）'];
  const xs = [230, 485, 745, 1010];
  steps.forEach((lbl, i) => {
    const active = stageStep === i;
    const done = stageStep > i;
    const fill = active ? (i === 3 ? C.redUi : C.accent) : done ? C.accentSoft : 'rgba(255,250,240,0.92)';
    const col = active ? '#fff' : done ? C.accent : C.muted;
    const bw = i === 3 ? 256 : i === 2 ? 248 : 228;
    out += `<g transform="translate(${xs[i]} 202)">
      <rect x="${-bw / 2}" y="-24" width="${bw}" height="48" rx="24" fill="${fill}" stroke="${active ? fill : C.line}" stroke-width="3"/>
      ${text(0, 1, lbl, { size: 22, w: 900, fill: col })}
    </g>`;
  });

  out += `</g></g>`;
  return out;
}

// えほんのおしろアイコン（sim_daily 左カード用）
function bookCastleSvg(cx, cy, t, p = 1) {
  const k = eo(clamp(p));
  if (k <= 0.01) return '';
  let out = `<g transform="translate(${cx} ${cy}) scale(${(0.75 + 0.25 * k).toFixed(3)})" opacity="${clamp(k * 1.8).toFixed(2)}">`;
  // 下段の本の壁（横積み）
  const baseBooks = [
    [-90, 56, 180, 24, C.blueUi],
    [-82, 32, 164, 24, C.gold],
    [-74, 8, 148, 24, C.accent],
  ];
  baseBooks.forEach(([x, y, w, h, col]) => {
    out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${col}" stroke="#fffaf0" stroke-width="3"/>`;
    out += `<line x1="${x + 14}" y1="${y + h / 2}" x2="${x + w - 14}" y2="${y + h / 2}" stroke="#fffaf0" stroke-width="3" opacity="0.5"/>`;
  });
  // 左右の塔（縦の本）
  out += `<rect x="-78" y="-44" width="38" height="54" rx="6" fill="${C.redUi}" stroke="#fffaf0" stroke-width="3"/>`;
  out += `<rect x="40" y="-44" width="38" height="54" rx="6" fill="${C.redUi}" stroke="#fffaf0" stroke-width="3"/>`;
  // 中央の高い塔
  out += `<rect x="-32" y="-66" width="64" height="76" rx="8" fill="#56a7d1" stroke="#fffaf0" stroke-width="3"/>`;
  // とんがり屋根3つ
  out += `<polygon points="-86,-42 -59,-76 -32,-42" fill="${C.gold}" stroke="#fffaf0" stroke-width="2.5" stroke-linejoin="round"/>`;
  out += `<polygon points="32,-42 59,-76 86,-42" fill="${C.gold}" stroke="#fffaf0" stroke-width="2.5" stroke-linejoin="round"/>`;
  out += `<polygon points="-42,-64 0,-112 42,-64" fill="${C.accent}" stroke="#fffaf0" stroke-width="3" stroke-linejoin="round"/>`;
  // お城のアーチ門と窓
  out += `<path d="M -16 80 L -16 48 A 16 16 0 0 1 16 48 L 16 80 Z" fill="#fffaf0"/>`;
  out += `<circle cx="0" cy="-32" r="11" fill="#fffaf0"/>`;
  // てっぺんの旗
  const fl = Math.sin(t * 5) * 3;
  out += `<line x1="0" y1="-110" x2="0" y2="-136" stroke="#5c3a1e" stroke-width="4" stroke-linecap="round"/>`;
  out += `<path d="M 0 -136 L 26 ${-128 + fl} L 0 -120 Z" fill="${C.redUi}"/>`;
  out += sparkle4(-86, -86, 0.7, C.gold, k);
  out += sparkle4(88, -76, 0.65, C.gold, k);
  out += `</g>`;
  return out;
}

// ピカピカのおへやアイコン（sim_daily 右カード用）
function cleanRoomSvg(cx, cy, t, p = 1) {
  const k = eo(clamp(p));
  if (k <= 0.01) return '';
  const twk1 = 0.7 + 0.3 * Math.sin(t * 4.2);
  const twk2 = 0.7 + 0.3 * Math.cos(t * 3.8);
  return `<g transform="translate(${cx} ${cy}) scale(${(0.75 + 0.25 * k).toFixed(3)})" opacity="${clamp(k * 1.8).toFixed(2)}">
    <rect x="-100" y="-82" width="200" height="162" rx="20" fill="#fffdf6" stroke="${C.accentSoft}" stroke-width="5"/>
    <rect x="-100" y="34" width="200" height="46" rx="0" fill="#f3dfc0"/>
    <clipPath id="rmclip"><rect x="-98" y="-80" width="196" height="158" rx="18"/></clipPath>
    <g clip-path="url(#rmclip)">
      <rect x="-100" y="34" width="200" height="48" fill="#ebd2aa"/>
    </g>
    <!-- 明るい窓 -->
    <rect x="-76" y="-62" width="66" height="58" rx="8" fill="#bce3f7" stroke="#c89a64" stroke-width="5"/>
    <line x1="-43" y1="-62" x2="-43" y2="-4" stroke="#c89a64" stroke-width="4"/>
    <line x1="-76" y1="-33" x2="-10" y2="-33" stroke="#c89a64" stroke-width="4"/>
    <circle cx="-26" cy="-48" r="8" fill="${C.gold}"/>
    <!-- きちんと片づいた棚 -->
    <rect x="8" y="-36" width="76" height="72" rx="8" fill="#d9a66c" stroke="#8a5a32" stroke-width="4"/>
    <line x1="8" y1="0" x2="84" y2="0" stroke="#8a5a32" stroke-width="4"/>
    <rect x="18" y="-26" width="14" height="24" rx="3" fill="${C.redUi}"/>
    <rect x="36" y="-22" width="14" height="20" rx="3" fill="${C.blueUi}"/>
    <rect x="54" y="-26" width="16" height="24" rx="3" fill="${C.accent}"/>
    <rect x="18" y="10" width="28" height="18" rx="4" fill="${C.gold}"/>
    <circle cx="64" cy="19" r="9" fill="${C.redUi}"/>
    <!-- ピカピカ星 -->
    ${sparkle4(-56, 54, 0.9 * twk1, C.gold, k)}
    ${sparkle4(22, -62, 0.85 * twk2, C.gold, k)}
    ${sparkle4(76, 56, 0.75 * twk1, C.blueUi, k)}
  </g>`;
}

// 巻物・古い教えアイコン（trivia 左カード用）
function iconScroll(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <rect x="-78" y="-32" width="156" height="64" rx="6" fill="#fff9e8" stroke="${C.ochre}" stroke-width="4"/>
    <rect x="-92" y="-38" width="18" height="76" rx="9" fill="${C.ochre}"/>
    <rect x="74" y="-38" width="18" height="76" rx="9" fill="${C.ochre}"/>
    <circle cx="-83" cy="-41" r="5" fill="${C.gold}"/><circle cx="-83" cy="41" r="5" fill="${C.gold}"/>
    <circle cx="83" cy="-41" r="5" fill="${C.gold}"/><circle cx="83" cy="41" r="5" fill="${C.gold}"/>
    <line x1="-48" y1="-16" x2="-48" y2="16" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="-24" y1="-18" x2="-24" y2="18" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="0" y1="-16" x2="0" y2="16" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="24" y1="-18" x2="24" y2="18" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="48" y1="-14" x2="48" y2="14" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>
  </g>`;
}

// 雨垂れ石を穿つ SVGアニメ（trivia 右カード用）
function raindropStoneSvg(cx, cy, t, active = 1) {
  const cyc = (t * 0.75) % 1; // 0..0.68 落下、0.68..1.0 はねる波紋
  const falling = cyc < 0.68;
  const f = clamp(cyc / 0.68);
  const dropY = lerp(-44, 16, f * f);
  const splash = falling ? 0 : clamp((cyc - 0.68) / 0.32);

  let out = `<g transform="translate(${cx} ${cy})" opacity="${clamp(active).toFixed(2)}">`;
  // 上の雨雲・ひさし
  out += `<path d="M -92 -56 Q -56 -78 -12 -64 Q 32 -84 82 -56 Z" fill="#9bcce8" stroke="${C.blueUi}" stroke-width="3.5" stroke-linejoin="round"/>`;
  // 石（上にくぼみ・穴がある）
  out += `<path d="M -112 62 Q -118 22 -74 14 L -24 14 Q 0 36 24 14 L 74 14 Q 118 22 112 62 Z" fill="#9ca3a8" stroke="#646b70" stroke-width="4.5" stroke-linejoin="round"/>`;
  out += `<path d="M -86 52 Q -78 26 -42 22 L -28 22 Q 0 42 28 22 L 46 24" fill="none" stroke="#c6ccd0" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`;
  // くぼみの影（穴ができた！）
  out += `<ellipse cx="0" cy="24" rx="22" ry="8" fill="#5e656a"/>`;
  // 落ちるしずく
  if (falling) {
    out += `<path d="M 0 ${(dropY - 18).toFixed(1)} Q 13 ${(dropY - 2).toFixed(1)} 10 ${(dropY + 8).toFixed(1)} A 10 10 0 1 1 -10 ${(dropY + 8).toFixed(1)} Q -13 ${(dropY - 2).toFixed(1)} 0 ${(dropY - 18).toFixed(1)} Z" fill="${C.blueUi}" stroke="#fff" stroke-width="2.5"/>`;
  } else {
    // ぽたっ！波紋としぶき
    const rr = lerp(10, 44, eo(splash));
    const op = 1 - splash;
    out += `<ellipse cx="0" cy="22" rx="${rr.toFixed(1)}" ry="${(rr * 0.32).toFixed(1)}" fill="none" stroke="${C.blueUi}" stroke-width="4" opacity="${op.toFixed(2)}"/>`;
    out += `<circle cx="${(-18 - splash * 22).toFixed(1)}" cy="${(12 - Math.sin(splash * Math.PI) * 26).toFixed(1)}" r="5" fill="${C.blueUi}" opacity="${op.toFixed(2)}"/>`;
    out += `<circle cx="${(18 + splash * 22).toFixed(1)}" cy="${(12 - Math.sin(splash * Math.PI) * 26).toFixed(1)}" r="5" fill="${C.blueUi}" opacity="${op.toFixed(2)}"/>`;
  }
  // 小さなラベル矢印
  out += `<text x="128" y="28" font-size="24" font-weight="900" fill="${C.blueUi}" text-anchor="start">ぽたっ！</text>`;
  out += `</g>`;
  return out;
}

// チャレンジ①：おはじき・ブロックタワーアイコン
function iconChallengeTower(cx, cy, t) {
  const bob = Math.sin(t * 3) * 2;
  let out = `<g transform="translate(${cx} ${cy})">`;
  // ブロックの塔
  const blocks = [
    [-58, 22, 68, 24, C.blueUi],
    [-54, -4, 60, 24, C.gold],
    [-50, -30, 52, 24, C.accent],
    [-46, -56, 44, 24, C.redUi],
  ];
  blocks.forEach(([x, y, w, h, col]) => {
    out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${col}" stroke="#fffaf0" stroke-width="3"/>`;
  });
  // 右となりにキラキラおはじき山
  const marbles = [[34, 34, C.redUi], [58, 34, C.gold], [82, 34, C.blueUi], [46, 14, C.accent], [70, 14, '#ef8f57'], [58, -6, C.gold]];
  marbles.forEach(([mx, my, col]) => {
    out += `<circle cx="${mx}" cy="${my}" r="13" fill="${col}" stroke="#fffaf0" stroke-width="2.5"/>`;
    out += `<circle cx="${mx - 4}" cy="${my - 4}" r="3.5" fill="#fff" opacity="0.7"/>`;
  });
  // 上向き矢印
  out += `<path d="M -84 40 L -84 ${-46 + bob} M -94 ${-34 + bob} L -84 ${-48 + bob} L -74 ${-34 + bob}" fill="none" stroke="${C.accent}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  out += `</g>`;
  return out;
}

// チャレンジ②：シールカレンダーアイコン
function iconStickerCalendar(cx, cy, t, start = 0) {
  let out = `<g transform="translate(${cx} ${cy})">`;
  out += `<rect x="-86" y="-58" width="172" height="114" rx="16" fill="#fffdf6" stroke="${C.accent}" stroke-width="5"/>`;
  out += `<rect x="-86" y="-58" width="172" height="30" rx="12" fill="${C.accent}"/>`;
  out += `<rect x="-86" y="-40" width="172" height="14" fill="${C.accent}"/>`;
  out += `<circle cx="-48" cy="-58" r="7" fill="${C.gold}"/><circle cx="48" cy="-58" r="7" fill="${C.gold}"/>`;
  out += text(0, -41, 'まいにち シール', { size: 18, w: 900, fill: '#fff' });
  // 5x2 マスに星シールがぽんぽん貼られる
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 5; c++) {
      const idx = r * 5 + c;
      const sx = -60 + c * 30, sy = -6 + r * 36;
      out += `<rect x="${sx - 12}" y="${sy - 12}" width="24" height="24" rx="6" fill="${C.paperSoft}" stroke="${C.line}" stroke-width="2"/>`;
      const sk = prog(t, start + idx * 0.22, 0.3);
      if (sk > 0 && idx < 7) {
        out += g(star5(0, 0, 11, idx % 2 === 0 ? C.gold : C.redUi, '#9a6814'), { x: sx, y: sy, s: Math.max(back(sk), 0.001) });
      }
    }
  }
  out += `</g>`;
  return out;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    // 上の大きなことわざカード
    out += pop(card(1420, 330, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことわざ', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -120 }) +
      rubyText(0, 14, '「塵も積もれば山となる」', 'ちりもつもればやまとなる', { size: 78, rubySize: 30, fill: C.accent }) +
      text(0, 112, 'ちいさな ツブで ほんとうに やまが できるの？', { size: 40, w: 900, fill: C.redUi }),
      t, cue(0), 960, 345);

    // 左下：しばいぬのまめ(B) が登場して質問！
    out += kidShow('B', t, 330, 840, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 685, 680, 395, 685, 42);

    // 右下：ちいさなツブ → おおきなみどりの山 ビジュアルカード
    const viz = card(640, 265, { fill: '#fffdf7', stroke: C.goldSoft, sw: 6 }) +
      iconSpecks(-190, -10, t, 0.92) +
      text(-190, 88, 'ちいさな ツブ', { size: 28, w: 900, fill: C.ochre }) +
      arrow(-92, -6, 36, -6, { color: C.gold, width: 12, head: 26, progress: eo(prog(t, cue(1) + 0.3, 0.8)) }) +
      iconGreenMountain(168, 4, t, 0.96) +
      text(168, 92, 'おおきな やま！？', { size: 28, w: 900, fill: C.accent });
    out += pop(viz, t, cue(1) - 0.1, 1365, 675);

    out += pop(g(bubble(118, 102, '？', { size: 66, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(2), 1715, 520);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：「ちりも つもれば やまとなる」の いみは？', { fill: C.accent, size: 36, pad: 34 }), t, 0.2, 960, 155);
    const cur = curLine();
    const cards = [
      ['1', 'まほうの つえで', 'いっきに やまに する', iconWand(0, -40, t, 1.0)],
      ['2', 'ちいさな ツブは', 'ずっと ちいさい まま', iconLoneSpeck(0, -34, t, 1.0)],
      ['3', 'ちいさな ことでも', 'つづけると おおきな ちから！', iconBlockMountain(0, -40, t, 1.02)],
    ];
    cards.forEach(([num, label, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 472;
      const inner = card(510, 425, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-192" cy="-152" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-192, -150, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 96, label, { size: 36, w: 900, fill: C.ink }) +
        text(0, 150, sub, { size: 30, w: 700, fill: active ? C.redUi : C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 748, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 794, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. まいにち 1こ つみあげ じっけん！ ----------
SCENES.push({
  id: 'sim_stack',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += stackingStage(t);

    // 現在のカウンター値と高さゲージの進み具合
    const t1 = cue(1);
    const t10 = cue(2);
    const t100 = lerp(cue(2), cueE(2), 0.45);
    const t365Start = cue(3);
    const t365Boom = lerp(cue(3), cueE(3), 0.42);

    let countVal = 0, gaugeH = 0, stepTag = 'じゅんびちゅう', tagCol = C.muted, numCol = C.ink;
    if (t >= t365Start) {
      const k = eo(prog(t, t365Start, Math.max(0.6, t365Boom - t365Start)));
      countVal = Math.round(lerp(100, 365, k));
      gaugeH = lerp(0.64, 1.0, k);
      stepTag = countVal >= 365 ? '1ねん（どーん！）' : 'ぐんぐん 1ねんへ！';
      tagCol = C.redUi;
      numCol = countVal >= 365 ? C.redUi : C.accent;
    } else if (t >= t100) {
      const k = eo(prog(t, t100, 1.2));
      countVal = Math.round(lerp(10, 100, k));
      gaugeH = lerp(0.32, 0.64, k);
      stepTag = '100にちめ！';
      tagCol = C.accent;
      numCol = C.accent;
    } else if (t >= t10) {
      const k = eo(prog(t, t10, 1.1));
      countVal = Math.round(lerp(1, 10, k));
      gaugeH = lerp(0.10, 0.32, k);
      stepTag = '10にちめ！';
      tagCol = C.blueUi;
      numCol = C.blueUi;
    } else if (t >= t1) {
      const k = eo(prog(t, t1, 0.5));
      countVal = k > 0.2 ? 1 : 0;
      gaugeH = 0.10 * k;
      stepTag = '1にちめ';
      tagCol = C.ochre;
      numCol = C.ochre;
    }

    // 右パネル：タイトルバッジ＋高さゲージ＆カウンターカード
    out += pop(badge('まいにち 1こ つみあげ じっけん！', { fill: C.accent, size: 30, pad: 24 }), t, 0.2, 1525, 185);

    const barMax = 232;
    const fillH = Math.max(0, barMax * gaugeH);
    const barCol = countVal >= 365 ? C.redUi : countVal >= 100 ? C.accent : countVal >= 10 ? C.blueUi : C.gold;
    const ticks = [[0.10, '1'], [0.32, '10'], [0.64, '100'], [1.0, '365']];
    let gaugeSvg = `<g transform="translate(-195 16)">
      <rect x="-24" y="${-barMax / 2}" width="48" height="${barMax}" rx="24" fill="${C.line}"/>
      <rect x="-24" y="${(barMax / 2 - fillH).toFixed(1)}" width="48" height="${fillH.toFixed(1)}" rx="24" fill="${barCol}"/>
      ${ticks.map(([v, lbl]) => {
        const ty = barMax / 2 - barMax * v;
        return `<line x1="28" y1="${ty.toFixed(1)}" x2="42" y2="${ty.toFixed(1)}" stroke="${C.muted}" stroke-width="3"/>
                ${text(48, ty + 1, lbl, { size: 22, w: 900, fill: C.muted, anchor: 'start' })}`;
      }).join('')}
      ${text(0, -barMax / 2 - 22, 'たかさ', { size: 22, w: 900, fill: C.muted })}
    </g>`;

    const countText = countVal >= 365 ? '365！' : String(countVal);
    const rightCard = card(635, 342, { stroke: countVal >= 365 ? C.redSoft : C.accentSoft, sw: 6 }) +
      gaugeSvg +
      `<g transform="translate(95 0)">
        ${g(badge(stepTag, { fill: tagCol, size: 26, pad: 22 }), { x: 0, y: -102 })}
        ${text(0, 6, countText, { size: 108, w: 900, fill: numCol, ls: 0.02 })}
        ${text(0, 92, 'こ つみあげたよ！', { size: 32, w: 900, fill: C.ink })}
      </g>`;
    out += pop(rightCard, t, cue(0), 1525, 396);

    // 右下：うさぎのみみ(S) がおおきな山にびっくり！
    out += kidShow('S', t, 1735, 845, { s: 0.52, start: cue(3) + 0.3, n: 0, bubble: false });
    out += talkBubble('S', 1385, 705, 1680, 690, 36);
    return out;
  },
});

// ---------- 4. 6さいの まいにちの じっけん！ ----------
SCENES.push({
  id: 'sim_daily',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('6さいの まいにちの じっけん！', { fill: C.gold, color: C.ink, size: 38, pad: 34 }), t, 0.2, 960, 142);

    // 左カード：まいにち えほんを 1さつ → 1ねんで 365さつ！（ほんのおしろ！）
    const pBook = prog(t, cue(1) + 0.4, 2.0);
    const leftCard = card(810, 440, { stroke: C.blueSoft, sw: 7 }) +
      g(badge('まいにち えほんを 1さつ', { fill: C.blueUi, size: 30, pad: 26 }), { x: 0, y: -172 }) +
      // 1さつ絵本
      g(storyBookIcon(), { x: -245, y: -18, s: 0.78 }) +
      text(-245, 62, '1にち 1さつ', { size: 24, w: 900, fill: C.muted }) +
      // 矢印
      arrow(-130, -18, 18, -18, { color: C.gold, width: 12, head: 26, progress: eo(prog(t, cue(1) + 0.2, 0.9)) }) +
      g(badge('× 365にち', { fill: C.goldSoft, color: C.ochre, size: 24, pad: 16 }), { x: -58, y: -62, o: prog(t, cue(1) + 0.4, 0.4) }) +
      // ほんのおしろ（上のバッジと重ならないよう少し下げて配置）
      `<g transform="translate(188 2) scale(0.88)">${bookCastleSvg(0, 0, t, pBook)}</g>` +
      text(0, 130, '1ねんで 365さつ！（ほんの おしろ！）', { size: 36, w: 900, fill: C.blueUi }) +
      text(0, 180, 'たのしい おはなしが いっぱい たまるよ', { size: 26, w: 700, fill: C.muted });
    out += pop(leftCard, t, cue(1) - 0.1, 515, 412);

    // 右カード：まいにち 1ぷん おかたづけ → ずっと ピカピカのおへや！
    const pRoom = prog(t, cue(2) + 0.4, 2.0);
    const hopPh = (t * 1.4) % 1;
    const toyX = lerp(-318, -212, hopPh);
    const toyY = 8 - Math.sin(hopPh * Math.PI) * 38;
    const tidyIcon = `<g>
      <!-- 1ぷん時計 -->
      <circle cx="-294" cy="-78" r="24" fill="#fffdf6" stroke="${C.accent}" stroke-width="5"/>
      <line x1="-294" y1="-78" x2="-294" y2="-93" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
      <line x1="-294" y1="-78" x2="-283" y2="-78" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      ${text(-258, -78, '1ぷん！', { size: 24, w: 900, fill: C.accent, anchor: 'start' })}
      <!-- おもちゃ箱 -->
      <rect x="-252" y="14" width="96" height="54" rx="12" fill="#d9a66c" stroke="#8a5a32" stroke-width="4"/>
      <rect x="-260" y="6" width="112" height="15" rx="6" fill="#e5b880" stroke="#8a5a32" stroke-width="4"/>
      ${text(-204, 46, 'おもちゃ', { size: 20, w: 900, fill: '#fffaf0' })}
      <!-- ぴょんと入るブロック（時計にかぶらない低い軌道） -->
      <rect x="${(toyX - 11).toFixed(1)}" y="${(toyY - 11).toFixed(1)}" width="22" height="22" rx="6" fill="${C.redUi}" stroke="#fff" stroke-width="2.5"/>
      <circle cx="${(toyX - 24).toFixed(1)}" cy="${(toyY + 14).toFixed(1)}" r="8" fill="${C.gold}" stroke="#fff" stroke-width="2"/>
    </g>`;
    const rightCard = card(810, 440, { stroke: C.accentSoft, sw: 7 }) +
      g(badge('まいにち 1ぷん おかたづけ', { fill: C.accent, size: 30, pad: 26 }), { x: 0, y: -172 }) +
      tidyIcon +
      arrow(-125, -14, 20, -14, { color: C.accent, width: 12, head: 26, progress: eo(prog(t, cue(2) + 0.2, 0.9)) }) +
      g(badge('まいにち', { fill: C.accentSoft, color: C.accent, size: 24, pad: 16 }), { x: -55, y: -56, o: prog(t, cue(2) + 0.4, 0.4) }) +
      cleanRoomSvg(190, -10, t, pRoom) +
      text(0, 130, 'ずっと ピカピカの おへや！', { size: 38, w: 900, fill: C.accent }) +
      text(0, 180, 'ちらかるまえに ちょっとずつ きれいになるよ', { size: 26, w: 700, fill: C.muted });
    out += pop(rightCard, t, cue(2) - 0.1, 1405, 412);

    // 右下：しばいぬのまめ(B) が登場！
    out += kidShow('B', t, 1710, 850, { s: 0.52, start: cue(2) + 0.5, n: 0, bubble: false });
    out += talkBubble('B', 1315, 735, 1655, 718, 38);
    return out;
  },
});

// ---------- 5. はかせの まめちしき（親も「へえ！」） ----------
SCENES.push({
  id: 'trivia',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('はかせの まめちしき（おうちの ひとにも「へえ！」）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.2, 960, 148);

    // 左カード：仏教の古い教え『大般涅槃経』
    const leftCard = card(820, 445, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 8 }) +
      g(badge('むかしからの たいせつな おしえ', { fill: C.ochre, size: 28, pad: 24 }), { x: 0, y: -168 }) +
      iconScroll(0, -82, 0.90) +
      rubyText(0, 44, '大般涅槃経', 'だいはつねはんぎょう', { size: 54, rubySize: 22, fill: C.ink }) +
      text(0, 114, 'ぶっきょうの ふるい おしえに ゆらいする ことば', { size: 28, w: 700, fill: C.muted }) +
      text(0, 164, '「ちいさな つみかさねが たいせつ」という ちえだよ', { size: 28, w: 900, fill: C.accent });
    out += pop(leftCard, t, cue(0), 520, 440);

    // 右カード：にたことわざ「雨垂れ石を穿つ」＋しずくアニメ
    const rightCard = card(800, 420, { fill: '#fff', stroke: C.blueSoft, sw: 7 }) +
      g(badge('にた ことわざ', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: -164 }) +
      rubyText(0, -68, '雨垂れ石を穿つ', 'あまだれ いしを うがつ', { size: 46, rubySize: 22, fill: C.blueUi }) +
      raindropStoneSvg(-25, 66, t, prog(t, cue(2), 0.5)) +
      text(0, 166, 'ちいさな しずくも ずっと おちると いしに あなが あく！', { size: 26, w: 900, fill: C.ink });
    out += pop(rightCard, t, cue(2) - 0.15, 1400, 426);

    // 右下：ふくろうのはかせ(K) 登場！
    out += kidShow('K', t, 1735, 848, { s: 0.60, start: cue(0) + 0.4, n: 0, bubble: false });
    out += talkBubble('K', 1300, 745, 1675, 730, 36);
    return out;
  },
});

// ---------- 6. 正解と「きょうの チャレンジ！」 ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const aO = 1 - prog(t, cue(1) - 0.5, 0.45);
    if (aO > 0) {
      let a = pop(card(1420, 200) +
        `<circle cx="-610" cy="0" r="52" fill="${C.accent}"/>` +
        text(-610, 3, '3', { size: 58, w: 900, fill: '#fff' }) +
        iconBlockMountain(-450, 4, t, 0.78) +
        text(-342, -24, 'ちいさな ことでも まいにち つづけると、', { size: 42, w: 900, fill: C.ink, anchor: 'start' }) +
        text(-342, 34, 'おおきな ちからに なるよ', { size: 48, w: 900, fill: C.accent, anchor: 'start' }),
        t, 0.2, 960, 355);
      // 3番の丸（960 - 610 = 350, 355）にぴったり重なる赤い丸と「せいかい！」
      const ring = prog(t, 0.7, 0.5);
      a += g(`<circle r="66" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -124, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 350, y: 355, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([['ちいさな 1ぽを つづける', C.blueUi], ['365にちで おおきな やま', C.accent], ['こつこつが すごい！', C.gold]], t, 960, 620, { start: 1.4, step: 0.55 });
      out += g(a, { o: aO });
    }
    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 160);
      // チャレンジ①：おはじきやブロックを1こずつ積もう
      b += pop(card(720, 365, { stroke: C.blueSoft, sw: 6 }) +
        iconChallengeTower(0, -64, t) +
        text(0, 46, '① おはじきや ブロックを 1こずつ つもう', { size: 31, w: 900, fill: C.ink }) +
        text(0, 102, '10こ・20こで たかさを くらべてみよう！', { size: 28, w: 700, fill: C.muted }),
        t, cue(2), 570, 425);
      // チャレンジ②：まいにち「1つだけ」つづけることをきめてみよう！
      b += pop(card(720, 365, { stroke: C.accentSoft, sw: 6 }) +
        iconStickerCalendar(0, -64, t, cue(3)) +
        text(0, 46, '② まいにち「1つだけ」つづけてみよう！', { size: 31, w: 900, fill: C.ink }) +
        text(0, 102, 'できたら シールを ぺたっと はろう！', { size: 28, w: 700, fill: C.muted }),
        t, cue(3), 1350, 425);
      // みみ＆まめが両サイドからにっこり応援！（吹き出しなし）
      b += kidShow('S', t, 175, 845, { s: 0.45, start: cue(2) + 0.3, n: 0, pose: 'cheer', eyes: 'smile', bubble: false });
      b += kidShow('B', t, 1745, 848, { s: 0.48, start: cue(3) + 0.3, n: 1, pose: 'cheer', eyes: 'smile', bubble: false });
      out += g(b, { o: bO });
    }
    return out;
  },
});

// ---------- 7. おわり ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge(EPISODE_NO + ' ｜ ちりもつもればやまとなる', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
