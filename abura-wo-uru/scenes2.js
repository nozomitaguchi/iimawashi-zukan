// みぢかなことば図鑑 第7話：「油を売る」って、どうしてサボることになったの？
// 6歳のお子さまにもわかりやすく、親も「へえ！」と楽しめる絵本＋コード図解版
// 1. かならず cue(k) / cueE(k) に合わせて絵を動かす。
// 2. 大事な図解・文字・キャラは y 840 より上に置く（下は字幕エリア）。

// ---------- 第7話 専用のSVGパーツ ----------

// 江戸の木の油桶＋ひしゃく（つかみ・豆知識用）
function oilBarrelAndLadle(cx, cy, t, s = 1) {
  const dropPhase = (t * 0.55) % 1;
  const dropY = 8 + eo(dropPhase) * 38;
  const dropOp = dropPhase < 0.85 ? 1 : (1 - dropPhase) / 0.15;
  const wobble = Math.sin(t * 2.6) * 3;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 木の油桶 -->
    <ellipse cx="0" cy="64" rx="68" ry="16" fill="#d9c8a9" opacity="0.65"/>
    <path d="M -56 -22 L -46 60 Q 0 74 46 60 L 56 -22 Z" fill="#c78a42" stroke="#5c3a1e" stroke-width="5" stroke-linejoin="round"/>
    <!-- 木目のたて線 -->
    <line x1="-22" y1="-16" x2="-18" y2="62" stroke="#a66f30" stroke-width="3"/>
    <line x1="22" y1="-16" x2="18" y2="62" stroke="#a66f30" stroke-width="3"/>
    <!-- 竹のたが（2本） -->
    <path d="M -53 4 Q 0 18 53 4" fill="none" stroke="#6e471b" stroke-width="9" stroke-linecap="round"/>
    <path d="M -49 38 Q 0 52 49 38" fill="none" stroke="#6e471b" stroke-width="9" stroke-linecap="round"/>
    <!-- 桶の口と黄金色の油 -->
    <ellipse cx="0" cy="-22" rx="56" ry="16" fill="#8a5a28" stroke="#5c3a1e" stroke-width="5"/>
    <ellipse cx="0" cy="-20" rx="46" ry="11" fill="${C.gold}"/>
    <ellipse cx="-12" cy="-22" rx="18" ry="4" fill="#fff3c4" opacity="0.75"/>
    <!-- 白い木の札「あぶら」 -->
    <rect x="-32" y="10" width="64" height="30" rx="8" fill="#fffaf0" stroke="#6e471b" stroke-width="3"/>
    ${text(0, 26, 'あぶら', { size: 17, w: 900, fill: '#5c3a1e', ls: 0.02 })}
    <!-- ひしゃく（少し傾いてしずくがぽたっ） -->
    <g transform="translate(8 -52) rotate(${(-18 + wobble).toFixed(1)})">
      <line x1="16" y1="-4" x2="88" y2="-30" stroke="#8a5a28" stroke-width="9" stroke-linecap="round"/>
      <path d="M -28 -14 L 18 -14 L 14 14 Q -5 22 -24 14 Z" fill="#d8a25e" stroke="#5c3a1e" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="-5" cy="-14" rx="23" ry="6.5" fill="${C.gold}" stroke="#5c3a1e" stroke-width="3.5"/>
    </g>
    <!-- とろ〜り垂れる黄金のしずく -->
    <path d="M -18 -46 Q -21 -34 -18 -24" fill="none" stroke="${C.gold}" stroke-width="7" stroke-linecap="round" opacity="0.85"/>
    <g transform="translate(-18 ${(-42 + dropY * 0.45).toFixed(1)})" opacity="${dropOp.toFixed(2)}">
      <path d="M 0 -10 C 6 -2 9 4 0 11 C -9 4 -6 -2 0 -10 Z" fill="${C.gold}" stroke="#b87d14" stroke-width="2"/>
      <circle cx="-2.5" cy="2" r="2.2" fill="#fff8dc"/>
    </g>
  </g>`;
}

// クイズ1番アイコン：桶の横でZzzとお昼寝する人
function iconNap(cx, cy, t, s = 1) {
  const z1 = (t * 0.7) % 1;
  const z2 = (t * 0.7 + 0.5) % 1;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="54" rx="95" ry="15" fill="#e8dfc9"/>
    <!-- 小さな油桶 -->
    <path d="M -78 -10 L -70 48 Q -42 58 -14 48 L -6 -10 Z" fill="#c78a42" stroke="#5c3a1e" stroke-width="4"/>
    <ellipse cx="-42" cy="-10" rx="36" ry="10" fill="${C.gold}" stroke="#5c3a1e" stroke-width="4"/>
    <path d="M -75 12 Q -42 22 -9 12" fill="none" stroke="#6e471b" stroke-width="6"/>
    <!-- 桶にもたれてお昼寝するおじさん -->
    <g transform="translate(26 12)">
      <path d="M -26 36 Q -28 -6 0 -8 Q 32 -6 34 36 Z" fill="${C.accent}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="4" cy="-28" r="24" fill="#f6d6bd" stroke="${C.ink}" stroke-width="4"/>
      <!-- 手ぬぐいはちまき -->
      <path d="M -20 -36 Q 4 -48 28 -36" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
      <path d="M -20 -36 Q 4 -48 28 -36" fill="none" stroke="${C.blueUi}" stroke-width="3" stroke-dasharray="6 5"/>
      <!-- すやすや閉じた目と寝顔 -->
      <path d="M -10 -26 Q -5 -20 0 -26" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 8 -26 Q 13 -20 18 -26" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="4" cy="-14" rx="5" ry="4" fill="#d97b66"/>
    </g>
    <!-- ふわふわ浮かぶ Zzz -->
    ${text(66, -34 - z1 * 24, 'Z', { size: 30, w: 900, fill: C.blueUi, extra: `opacity="${(1 - z1 * 0.7).toFixed(2)}"` })}
    ${text(88, -50 - z2 * 22, 'z', { size: 22, w: 900, fill: C.blueUi, extra: `opacity="${(1 - z2 * 0.7).toFixed(2)}"` })}
  </g>`;
}

// クイズ2番＆正解アイコン：とろ〜り垂れるひしゃく＋おしゃべり吹き出し
function iconPourChat(cx, cy, t, s = 1) {
  const ph = (t * 0.65) % 1;
  const dy = ph * 46;
  const bob1 = Math.sin(t * 3.2) * 4;
  const bob2 = Math.cos(t * 3.2) * 4;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 受け皿（おわん） -->
    <path d="M -42 26 Q -40 58 0 58 Q 40 58 42 26 Z" fill="#e8d9be" stroke="#5c3a1e" stroke-width="4.5"/>
    <ellipse cx="0" cy="26" rx="42" ry="11" fill="#fffaf0" stroke="#5c3a1e" stroke-width="4"/>
    <ellipse cx="0" cy="28" rx="30" ry="7" fill="${C.gold}"/>
    <!-- とろ〜り糸としずく -->
    <path d="M -2 -26 C -5 -6 4 6 -1 24" fill="none" stroke="${C.gold}" stroke-width="8" stroke-linecap="round"/>
    <path d="M -1 ${(-18 + dy).toFixed(1)} C 6 ${(-10 + dy).toFixed(1)} 8 ${(-2 + dy).toFixed(1)} -1 ${(6 + dy).toFixed(1)} C -10 ${(-2 + dy).toFixed(1)} -8 ${(-10 + dy).toFixed(1)} -1 ${(-18 + dy).toFixed(1)} Z" fill="${C.gold}" stroke="#b87d14" stroke-width="2" opacity="${(ph < 0.85 ? 1 : (1 - ph) / 0.15).toFixed(2)}"/>
    <!-- 傾いたひしゃく -->
    <g transform="translate(14 -42) rotate(-26)">
      <line x1="16" y1="-2" x2="72" y2="-16" stroke="#8a5a28" stroke-width="8" stroke-linecap="round"/>
      <path d="M -24 -12 L 16 -12 L 12 14 Q -4 20 -20 14 Z" fill="#d8a25e" stroke="#5c3a1e" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="-4" cy="-12" rx="20" ry="6" fill="${C.gold}" stroke="#5c3a1e" stroke-width="3"/>
    </g>
    <!-- おしゃべり吹き出し（左右にぷかぷか） -->
    <g transform="translate(-68 ${(-12 + bob1).toFixed(1)})">
      <rect x="-32" y="-20" width="64" height="38" rx="16" fill="#fff" stroke="${C.accent}" stroke-width="4"/>
      <path d="M 10 18 L 22 30 L 24 16 Z" fill="#fff" stroke="${C.accent}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="-12" cy="-1" r="4" fill="${C.accent}"/><circle cx="0" cy="-1" r="4" fill="${C.accent}"/><circle cx="12" cy="-1" r="4" fill="${C.accent}"/>
    </g>
    <g transform="translate(72 ${(4 + bob2).toFixed(1)})">
      <rect x="-30" y="-19" width="60" height="36" rx="16" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="4"/>
      <path d="M -10 17 L -22 28 L -22 15 Z" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="3" stroke-linejoin="round"/>
      ${text(0, 0, '♪', { size: 22, w: 900, fill: C.ochre })}
    </g>
  </g>`;
}

// クイズ3番アイコン：油でつるっと滑るイラスト
function iconSlip(cx, cy, t, s = 1) {
  const tilt = Math.sin(t * 5.5) * 9;
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <!-- 黄金色の油だまり -->
    <ellipse cx="0" cy="48" rx="88" ry="18" fill="${C.gold}" opacity="0.88"/>
    <ellipse cx="-26" cy="45" rx="28" ry="6" fill="#fff3c4" opacity="0.75"/>
    <!-- 滑って傾く人 -->
    <g transform="translate(4 6) rotate(${(-24 + tilt).toFixed(1)})">
      <line x1="-8" y1="12" x2="-34" y2="38" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <line x1="8" y1="12" x2="36" y2="28" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="42" cy="30" rx="14" ry="7" fill="#c78a42" stroke="#5c3a1e" stroke-width="3"/>
      <path d="M -16 -18 L 16 -18 L 22 16 L -20 16 Z" fill="${C.redUi}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <line x1="-14" y1="-10" x2="-42" y2="-26" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <line x1="14" y1="-10" x2="42" y2="-24" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="0" cy="-34" r="18" fill="#f6d6bd" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="-6" cy="-36" r="3" fill="${C.ink}"/><circle cx="6" cy="-36" r="3" fill="${C.ink}"/>
      <ellipse cx="0" cy="-26" rx="5" ry="6" fill="${C.ink}"/>
    </g>
    <!-- つるっ！動き線 -->
    <path d="M -78 24 Q -62 34 -46 30" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
    <path d="M 52 -18 Q 74 -8 70 12" fill="none" stroke="${C.redUi}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

// 実験用：ひしゃく＋おわんの注ぎアニメーション（mode: 'water' | 'oil'）
function pourLabSvg(cx, cy, t, mode, pourProg) {
  const isWater = mode === 'water';
  const p = clamp(pourProg);
  const liqCol = isWater ? C.blueUi : C.gold;
  const liqLight = isWater ? '#9ed5ef' : '#fff3c4';
  const liqDark = isWater ? '#2c76a3' : '#b87d14';
  const tilt = p > 0 ? lerp(0, isWater ? -38 : -44, eo(clamp(p * (isWater ? 3.5 : 5)))) : 0;
  const fillLevel = isWater ? eo(p) : Math.pow(p, 0.85) * 0.78;
  const bowlLiquidY = lerp(112, 62, fillLevel);
  const bowlRx = lerp(24, 72, Math.sqrt(Math.max(0.02, fillLevel)));

  // 回転後のひしゃく注ぎ口（ローカル (-38, -20)）の正確な座標を計算
  const rad = tilt * Math.PI / 180;
  const ladleOx = 26, ladleOy = -44;
  const lipX = ladleOx + (-38 * Math.cos(rad) - (-20) * Math.sin(rad));
  const lipY = ladleOy + (-38 * Math.sin(rad) + (-20) * Math.cos(rad));

  let stream = '';
  if (isWater) {
    // 水：シャッ！と一気に太くてきれいな流れ＋水しぶき
    if (p > 0.04 && p < 0.96) {
      const sw = 18 * Math.sin(clamp((p - 0.04) / 0.92) * Math.PI);
      stream += `<path d="M ${lipX.toFixed(1)} ${lipY.toFixed(1)} Q ${(lipX - 6).toFixed(1)} 16 ${(lipX + 6).toFixed(1)} 78" fill="none" stroke="${liqCol}" stroke-width="${Math.max(6, sw).toFixed(1)}" stroke-linecap="round"/>`;
      stream += `<path d="M ${(lipX + 2).toFixed(1)} ${(lipY + 4).toFixed(1)} Q ${(lipX - 2).toFixed(1)} 18 ${(lipX + 8).toFixed(1)} 72" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`;
      // はじける水しぶき
      const sp = (t * 9) % 1;
      stream += `<circle cx="${(lipX - 22 - sp * 18).toFixed(1)}" cy="${(62 - Math.sin(sp * Math.PI) * 26).toFixed(1)}" r="6" fill="${liqLight}"/>`;
      stream += `<circle cx="${(lipX + 30 + sp * 20).toFixed(1)}" cy="${(64 - Math.sin(sp * Math.PI) * 24).toFixed(1)}" r="5" fill="${liqLight}"/>`;
      stream += text(96, 10, 'シャッ！', { size: 38, w: 900, fill: C.blueUi });
    }
  } else {
    // 昔の油：とろ〜り糸を引いて、ぽたっ…ぽたっ…とゆっくり落ちる（5滴サイクル）
    if (p > 0.02) {
      const cycle = (p * 5.0) % 1;
      const stretchLen = lerp(22, 62, eo(clamp(cycle * 1.4)));
      const neckW = lerp(13, 5, clamp(cycle * 1.3));
      // 伸びる粘りの糸
      stream += `<path d="M ${lipX.toFixed(1)} ${lipY.toFixed(1)} C ${(lipX - 2).toFixed(1)} ${(lipY + stretchLen * 0.45).toFixed(1)} ${(lipX + 3).toFixed(1)} ${(lipY + stretchLen * 0.75).toFixed(1)} ${(lipX + 1).toFixed(1)} ${(lipY + stretchLen).toFixed(1)}" fill="none" stroke="${liqCol}" stroke-width="${neckW.toFixed(1)}" stroke-linecap="round"/>`;
      stream += `<path d="M ${(lipX + 2).toFixed(1)} ${(lipY + 4).toFixed(1)} L ${(lipX + 2).toFixed(1)} ${(lipY + stretchLen * 0.75).toFixed(1)}" fill="none" stroke="${liqLight}" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>`;
      // 離れて落ちるしずく
      if (cycle < 0.55) {
        const bR = lerp(8, 14, cycle / 0.55);
        stream += `<ellipse cx="${(lipX + 1).toFixed(1)}" cy="${(lipY + stretchLen).toFixed(1)}" rx="${(bR * 0.78).toFixed(1)}" ry="${(bR * 1.15).toFixed(1)}" fill="${liqCol}" stroke="${liqDark}" stroke-width="2"/>`;
        stream += `<circle cx="${(lipX - 2).toFixed(1)}" cy="${(lipY + stretchLen - 3).toFixed(1)}" r="3" fill="#fff8dc"/>`;
      } else {
        const fallU = (cycle - 0.55) / 0.45;
        const dropY = lerp(lipY + stretchLen, bowlLiquidY - 4, fallU * fallU);
        const dx = lipX + 1;
        stream += `<path d="M ${dx.toFixed(1)} ${(dropY - 14).toFixed(1)} C ${(dx + 9).toFixed(1)} ${(dropY - 3).toFixed(1)} ${(dx + 11).toFixed(1)} ${(dropY + 7).toFixed(1)} ${dx.toFixed(1)} ${(dropY + 14).toFixed(1)} C ${(dx - 11).toFixed(1)} ${(dropY + 7).toFixed(1)} ${(dx - 9).toFixed(1)} ${(dropY - 3).toFixed(1)} ${dx.toFixed(1)} ${(dropY - 14).toFixed(1)} Z" fill="${liqCol}" stroke="${liqDark}" stroke-width="2"/>`;
        stream += `<circle cx="${(dx - 3).toFixed(1)}" cy="${(dropY + 2).toFixed(1)}" r="3.2" fill="#fff8dc"/>`;
      }
      // 擬音語ラベル
      const wordIdx = Math.floor(p * 5) % 3;
      const word = wordIdx === 0 ? 'とろ〜り…' : 'ぽたっ…';
      stream += text(106, 10 + Math.sin(t * 3) * 5, word, { size: 34, w: 900, fill: C.ochre });
    }
  }

  return `<g transform="translate(${cx} ${cy})">
    <!-- おわん（受け器） -->
    <ellipse cx="0" cy="128" rx="74" ry="14" fill="#e6dcc8" opacity="0.7"/>
    <path d="M -84 54 Q -78 126 0 126 Q 78 126 84 54 Z" fill="#efe4cf" stroke="#5c3a1e" stroke-width="5.5" stroke-linejoin="round"/>
    <ellipse cx="0" cy="54" rx="84" ry="20" fill="#fffaf0" stroke="#5c3a1e" stroke-width="5"/>
    <!-- おわんの中の液体（水位が上がる） -->
    <clipPath id="bowlclip_${mode}"><path d="M -78 56 Q -72 120 0 120 Q 72 120 78 56 Z"/></clipPath>
    <g clip-path="url(#bowlclip_${mode})">
      ${fillLevel > 0.02 ? `
        <rect x="-82" y="${bowlLiquidY.toFixed(1)}" width="164" height="75" fill="${liqCol}" opacity="0.92"/>
        <ellipse cx="0" cy="${bowlLiquidY.toFixed(1)}" rx="${bowlRx.toFixed(1)}" ry="14" fill="${liqLight}" opacity="0.75"/>
      ` : ''}
    </g>
    <!-- 液体ストリーム -->
    ${stream}
    <!-- ひしゃく（柄の長さを抑えて上部バッジと干渉しないようにする） -->
    <g transform="translate(${ladleOx} ${ladleOy}) rotate(${tilt.toFixed(1)})">
      <line x1="26" y1="-6" x2="108" y2="-20" stroke="#8a5a28" stroke-width="11" stroke-linecap="round"/>
      <path d="M -40 -20 L 28 -20 L 22 20 Q -6 29 -34 20 Z" fill="#d8a25e" stroke="#5c3a1e" stroke-width="5" stroke-linejoin="round"/>
      <ellipse cx="-6" cy="-20" rx="34" ry="9.5" fill="${p < 0.92 || !isWater ? liqCol : '#f6efe0'}" stroke="#5c3a1e" stroke-width="4"/>
    </g>
  </g>`;
}

// 江戸の油売りさん（右向き）
function edoMerchantSvg(x, y, t, s = 1) {
  const nod = Math.sin(t * 3.5) * 3;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 着物ボディ -->
    <path d="M -44 84 L -34 -6 Q 0 -20 34 -6 L 46 84 Z" fill="${C.accent}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- 帯と前掛け -->
    <rect x="-36" y="24" width="72" height="16" rx="4" fill="${C.ochre}" stroke="${C.ink}" stroke-width="3"/>
    <path d="M -26 40 L 26 40 L 32 84 L -32 84 Z" fill="#27476e" stroke="${C.ink}" stroke-width="3"/>
    <!-- 差し出す腕 -->
    <path d="M 24 4 L 82 -10" fill="none" stroke="${C.accent}" stroke-width="18" stroke-linecap="round"/>
    <circle cx="86" cy="-10" r="10" fill="#f6d6bd" stroke="${C.ink}" stroke-width="3"/>
    <!-- 頭（にこにこおしゃべり） -->
    <g transform="translate(0 -46) rotate(${nod.toFixed(1)})">
      <circle cx="0" cy="0" r="34" fill="#f6d6bd" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- まげ＋手ぬぐい -->
      <path d="M -34 -12 Q 0 -32 34 -12" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
      <path d="M -34 -12 Q 0 -32 34 -12" fill="none" stroke="${C.blueUi}" stroke-width="3.5" stroke-dasharray="7 6"/>
      <ellipse cx="-26" cy="-26" rx="10" ry="7" fill="${C.ink}"/>
      <!-- 笑顔 -->
      <path d="M -8 -2 Q -2 -9 4 -2" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 10 -2 Q 16 -9 22 -2" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 2 10 Q 10 20 18 10" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="-12" cy="8" r="5" fill="#f2a699" opacity="0.65"/>
    </g>
  </g>`;
}

// 江戸のお客さん（左向き）
function edoCustomerSvg(x, y, t, s = 1) {
  const nod = Math.sin(t * 3.5 + 1.4) * 3;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <!-- 着物ボディ -->
    <path d="M -42 84 L -32 -6 Q 0 -20 32 -6 L 44 84 Z" fill="#d97254" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- 帯 -->
    <rect x="-34" y="20" width="68" height="20" rx="5" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/>
    <!-- 腕 -->
    <path d="M -22 4 L -68 12" fill="none" stroke="#d97254" stroke-width="17" stroke-linecap="round"/>
    <circle cx="-72" cy="12" r="10" fill="#f6d6bd" stroke="${C.ink}" stroke-width="3"/>
    <!-- 頭（にこにこ） -->
    <g transform="translate(0 -46) rotate(${nod.toFixed(1)})">
      <ellipse cx="0" cy="-16" rx="37" ry="26" fill="${C.ink}"/>
      <circle cx="24" cy="-28" r="13" fill="${C.ink}"/>
      <circle cx="24" cy="-28" r="4.5" fill="${C.redUi}"/>
      <circle cx="0" cy="2" r="32" fill="#f6d6bd" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M -20 -2 Q -14 -9 -8 -2" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M -2 -2 Q 4 -9 10 -2" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M -16 10 Q -8 20 0 10" fill="none" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="12" cy="8" r="5" fill="#f2a699" opacity="0.65"/>
    </g>
  </g>`;
}

// ぐるぐる回る時計アイコン
function spinClockSvg(cx, cy, t, r = 46) {
  const minAng = (t * 165) % 360;
  const hrAng = (t * 24) % 360;
  let ticks = '';
  for (let i = 0; i < 12; i++) {
    const a = i * 30;
    ticks += `<line x1="0" y1="${-(r - 7)}" x2="0" y2="${-(r - 13)}" stroke="${C.ochre}" stroke-width="${i % 3 === 0 ? 4 : 2.5}" stroke-linecap="round" transform="rotate(${a})"/>`;
  }
  return `<g transform="translate(${cx} ${cy})">
    <circle r="${r + 12}" fill="${C.gold}" opacity="0.16"/>
    <circle r="${r}" fill="#fffaf0" stroke="${C.ochre}" stroke-width="6"/>
    ${ticks}
    <line x1="0" y1="0" x2="0" y2="${-(r * 0.48)}" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round" transform="rotate(${hrAng.toFixed(1)})"/>
    <line x1="0" y1="0" x2="0" y2="${-(r * 0.72)}" stroke="${C.redUi}" stroke-width="4" stroke-linecap="round" transform="rotate(${minAng.toFixed(1)})"/>
    <circle r="5" fill="${C.ink}"/>
  </g>`;
}

// チャレンジ用①：スプーン2本（みず・はちみつをのせた図）
function spoonPairIcon(cx, cy, t) {
  const bob = Math.sin(t * 3) * 3;
  return `<g transform="translate(${cx} ${cy})">
    <!-- 左スプーン（みず） -->
    <g transform="translate(-115 ${bob.toFixed(1)})">
      <line x1="-108" y1="6" x2="-34" y2="6" stroke="#9aa3ab" stroke-width="11" stroke-linecap="round"/>
      <ellipse cx="6" cy="8" rx="44" ry="20" fill="#d8dfe6" stroke="#6c7680" stroke-width="4"/>
      <ellipse cx="6" cy="4" rx="30" ry="12" fill="${C.blueUi}"/>
      <ellipse cx="-4" cy="1" rx="10" ry="4" fill="#fff" opacity="0.7"/>
      ${text(6, -34, 'みず', { size: 26, w: 900, fill: C.blueUi })}
    </g>
    <!-- 右スプーン（はちみつ） -->
    <g transform="translate(115 ${(-bob).toFixed(1)})">
      <line x1="34" y1="6" x2="108" y2="6" stroke="#9aa3ab" stroke-width="11" stroke-linecap="round"/>
      <ellipse cx="-6" cy="8" rx="44" ry="20" fill="#d8dfe6" stroke="#6c7680" stroke-width="4"/>
      <ellipse cx="-6" cy="4" rx="30" ry="12" fill="${C.gold}"/>
      <ellipse cx="-14" cy="1" rx="10" ry="4" fill="#fff3c4" opacity="0.85"/>
      ${text(-6, -34, 'はちみつ', { size: 26, w: 900, fill: C.ochre })}
    </g>
  </g>`;
}

// チャレンジ用②：傾けたスプーン2本の落ち方くらべ
function spoonTiltCompareIcon(cx, cy, t) {
  const wPh = (t * 2.4) % 1;
  const hPh = (t * 0.55) % 1;
  return `<g transform="translate(${cx} ${cy})">
    <!-- 左：水スプーン（シャッ！とすぐ落ちる） -->
    <g transform="translate(-115 -14)">
      <g transform="rotate(34)">
        <line x1="-88" y1="0" x2="-28" y2="0" stroke="#9aa3ab" stroke-width="10" stroke-linecap="round"/>
        <ellipse cx="4" cy="0" rx="36" ry="15" fill="#d8dfe6" stroke="#6c7680" stroke-width="4"/>
      </g>
      <path d="M 32 16 L 32 56" stroke="${C.blueUi}" stroke-width="7" stroke-linecap="round" stroke-dasharray="10 8"/>
      <circle cx="32" cy="${(22 + wPh * 44).toFixed(1)}" r="7" fill="${C.blueUi}"/>
      ${text(-24, 52, 'シャッ！', { size: 24, w: 900, fill: C.blueUi })}
    </g>
    <!-- 右：はちみつスプーン（とろ〜りゆっくり） -->
    <g transform="translate(115 -14)">
      <g transform="rotate(-34)">
        <line x1="28" y1="0" x2="88" y2="0" stroke="#9aa3ab" stroke-width="10" stroke-linecap="round"/>
        <ellipse cx="-4" cy="0" rx="36" ry="15" fill="#d8dfe6" stroke="#6c7680" stroke-width="4"/>
      </g>
      <path d="M -32 16 C -34 ${(28 + hPh * 18).toFixed(1)} -30 ${(38 + hPh * 18).toFixed(1)} -32 ${(42 + hPh * 20).toFixed(1)}" fill="none" stroke="${C.gold}" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="-32" cy="${(46 + hPh * 20).toFixed(1)}" rx="8" ry="11" fill="${C.gold}" stroke="#b87d14" stroke-width="2"/>
      ${text(34, 52, 'とろ〜り', { size: 24, w: 900, fill: C.ochre })}
    </g>
  </g>`;
}

// ---------- 1. つかみ ----------
SCENES.push({
  id: 'hook',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(
      card(1380, 354, { stroke: C.accentSoft, sw: 6 }) +
      g(badge('きょうの ことば', { fill: C.gold, color: C.ink, size: 32, pad: 28 }), { x: 0, y: -130 }) +
      oilBarrelAndLadle(-525, 16, t, 1.05) +
      rubyText(20, 22, '「油を売る」', 'あぶらをうる', { size: 96, rubySize: 34, fill: C.accent }) +
      text(20, 126, 'おしごとの はずなのに、どうして サボることに？', { size: 40, w: 900, fill: C.redUi }),
      t, cue(0), 960, 355);
    // しばいぬのまめが登場して質問！
    out += kidShow('B', t, 360, 835, { s: 0.56, start: cue(1), n: 0, bubble: false });
    out += talkBubble('B', 745, 675, 425, 680, 44);
    out += pop(g(bubble(130, 110, '？', { size: 70, tail: 'left', fill: C.goldSoft, color: C.redUi }), { r: Math.sin(t * 3) * 6 }),
      t, cue(2) + 0.25, 1555, 290);
    return out;
  },
});

// ---------- 2. 3択クイズ ----------
SCENES.push({
  id: 'guess',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('3たくクイズ：サボる いみに なった りゆうは？', { fill: C.accent, size: 40, pad: 36 }), t, 0.2, 960, 160);
    const cur = curLine();
    const cards = [
      ['1', 'おひるね ばかり', 'いつも ねていたから', iconNap(0, -34, t, 1.0)],
      ['2', 'まつあいだ おしゃべり', 'とろ〜り ながく はなした', iconPourChat(0, -34, t, 1.0)],
      ['3', 'あぶらで つるっ！', 'すべって おそかったから', iconSlip(0, -34, t, 1.0)],
    ];
    cards.forEach(([num, label, sub, ic], i) => {
      const active = cur === i + 1;
      const cx = 390 + i * 570, cy = 475;
      const inner = card(500, 420, { fill: active ? '#fffdf5' : '#fff', stroke: active ? C.redUi : C.line, sw: active ? 9 : 4 }) +
        `<circle cx="-188" cy="-150" r="38" fill="${active ? C.redUi : C.accent}"/>` +
        text(-188, -148, num, { size: 44, w: 900, fill: '#fff' }) +
        ic +
        text(0, 102, label, { size: 38, w: 900, fill: C.ink }) +
        text(0, 156, sub, { size: 28, w: 700, fill: C.muted });
      out += pop(inner, t, cue(i + 1) - 0.15, cx, cy);
    });
    const cd = prog(t, cueE(3), 3.4);
    if (cd > 0 && cd < 1) {
      out += countdownBar(960, 750, 960, 24, 1 - cd, { color: C.gold });
      out += text(960, 794, 'どれかな？ いっしょに かんがえてみよう！', { size: 32, w: 700, fill: C.muted });
    }
    return out;
  },
});

// ---------- 3. みず vs むかしのあぶら（とろ〜り実験） ----------
SCENES.push({
  id: 'pour_compare',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('えどじだい じっけん：おちる はやさ くらべ！', { fill: C.accent, size: 38, pad: 34 }), t, 0.15, 960, 150);

    // 左カード：みず（0.8秒でシャッ！と落ちきる）
    const wPour = prog(t, cue(3) + 0.15, 0.8);
    const leftCard = card(670, 475, { stroke: C.blueSoft, sw: 7 }) +
      g(badge('みず', { fill: C.blueUi, size: 34, pad: 36 }), { x: 0, y: -186 }) +
      pourLabSvg(0, 16, t, 'water', wPour) +
      (wPour >= 0.98
        ? g(badge('すぐ おちる！（0.8びょう）', { fill: C.blueUi, size: 28, pad: 24 }), { x: 0, y: 186, s: Math.max(back(prog(t, cue(3) + 0.95, 0.4)), 0.001) })
        : text(0, 186, 'さらさら してるよ', { size: 28, w: 700, fill: C.muted }));
    out += pop(leftCard, t, cue(2) - 0.1, 445, 460);

    // VS バッジ
    out += pop(`<circle r="38" fill="${C.redUi}" filter="url(#shadow)"/>` + text(0, 2, 'VS', { size: 32, w: 900, fill: '#fff' }), t, cue(2) + 0.2, 825, 460);

    // 右カード：むかしのあぶら（とろ〜り…ぽたっ…ゆっくり！）
    const oPour = prog(t, cue(4) + 0.15, 6.8);
    const rightCard = card(670, 475, { stroke: C.goldSoft, sw: 7 }) +
      g(badge('むかしの あぶら', { fill: C.gold, color: C.ink, size: 34, pad: 30 }), { x: 0, y: -186 }) +
      pourLabSvg(0, 16, t, 'oil', oPour) +
      (oPour > 0.15
        ? g(badge('ねばりけが つよくて ゆっくり！', { fill: C.ochre, size: 26, pad: 22 }), { x: 0, y: 186, o: prog(t, cue(4) + 0.8, 0.4) })
        : text(0, 186, 'どろっと してるよ', { size: 28, w: 700, fill: C.muted }));
    out += pop(rightCard, t, cue(2) + 0.1, 1205, 460);

    // 右上ミニ豆知識カード（親も「へえ！」の江戸時代の油紹介）
    const triviaCard = card(290, 290, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 6 }) +
      g(badge('えどじだいの あぶら', { fill: C.ochre, size: 21, pad: 16 }), { x: 0, y: -110 }) +
      oilBarrelAndLadle(0, -6, t, 0.56) +
      text(0, 74, '・びんつけあぶら（かみ）', { size: 20, w: 900, fill: C.ink }) +
      text(0, 110, '・なたねあぶら（あかり）', { size: 20, w: 900, fill: C.ink });
    out += pop(triviaCard, t, cue(0), 1735, 368);

    // うさぎのみみ登場！
    out += kidShow('S', t, 1735, 835, { s: 0.52, start: cue(4) + 1.2, n: 0, bubble: false });
    out += talkBubble('S', 1435, 765, 1680, 685, 36);
    return out;
  },
});

// ---------- 4. まちじかん おしゃべり図解（はかせ登場） ----------
SCENES.push({
  id: 'chat_clock',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    out += pop(badge('まちじかん おしゃべり ずかい（えどじだいの くらし）', { fill: C.ochre, size: 34, pad: 32 }), t, 0.15, 960, 150);

    // 左カード：江戸の油売りさんとお客さん＋くるくる時計＋おしゃべり吹き出し
    const dropPh = (t * 0.5) % 1;
    const chatBub = (x, y, txt, fill, stroke, tailDir, startT) => {
      const k = back(prog(t, startT, 0.45));
      const o = prog(t, startT, 0.2);
      const w = tw(txt, 24, 900, 0.04) + 44;
      const tail = tailDir === 'left'
        ? `<path d="M -20 26 L -34 44 L 4 26 Z" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/><line x1="-22" y1="26" x2="6" y2="26" stroke="${fill}" stroke-width="5"/>`
        : `<path d="M 20 26 L 34 44 L -4 26 Z" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/><line x1="-6" y1="26" x2="22" y2="26" stroke="${fill}" stroke-width="5"/>`;
      return g(
        `<g filter="url(#shadow)"><rect x="${-w / 2}" y="-28" width="${w}" height="56" rx="24" fill="${fill}" stroke="${stroke}" stroke-width="4"/>${tail}</g>` +
        text(0, 2, txt, { size: 24, w: 900, fill: C.ink }),
        { x, y, s: Math.max(k, 0.001), o }
      );
    };

    const leftScene = card(880, 560, { fill: '#fdf6e4', stroke: C.ochreSoft, sw: 7 }) +
      // くるくる回る時計
      spinClockSvg(0, -196, t, 44) +
      text(0, -130, 'ぐるぐる…', { size: 24, w: 900, fill: C.redUi }) +
      // おしゃべり吹き出し3つ（時計と重ならない配置、しっぽ付き）
      chatBub(-252, -196, 'きょうは いい てんき！', '#fff', C.accent, 'left', cue(1)) +
      chatBub(250, -196, 'そういえばね〜', C.goldSoft, C.gold, 'right', cue(1) + 1.1) +
      chatBub(250, -110, 'へえ そうなの！', C.accentSoft, C.accent, 'right', cue(1) + 2.2) +
      // 地面ライン
      `<ellipse cx="0" cy="184" rx="370" ry="22" fill="#e8dcc2"/>` +
      // 油売りさん（左）とお客さん（右）
      edoMerchantSvg(-220, 96, t, 1.05) +
      edoCustomerSvg(225, 96, t, 1.05) +
      // 中央：桶とおわんと垂れ続ける黄金の油
      `<g transform="translate(0 78)">
        <!-- 桶台 -->
        <path d="M -56 26 L -48 102 Q 0 116 48 102 L 56 26 Z" fill="#c78a42" stroke="#5c3a1e" stroke-width="4.5"/>
        <path d="M -53 54 Q 0 68 53 54" fill="none" stroke="#6e471b" stroke-width="7"/>
        <ellipse cx="0" cy="26" rx="56" ry="14" fill="#a87032" stroke="#5c3a1e" stroke-width="4"/>
        <!-- お客さんのおわん -->
        <path d="M -36 10 Q -32 34 0 34 Q 32 34 36 10 Z" fill="#fffaf0" stroke="#5c3a1e" stroke-width="4"/>
        <ellipse cx="0" cy="10" rx="36" ry="9" fill="${C.gold}" stroke="#5c3a1e" stroke-width="3.5"/>
        <!-- ひしゃく（油売りさんの手 (-130, 8) にぴったり握られる位置） -->
        <g transform="translate(-22 -52) rotate(-28)">
          <line x1="-124" y1="5" x2="-14" y2="2" stroke="#8a5a28" stroke-width="9" stroke-linecap="round"/>
          <path d="M -18 -14 L 26 -14 L 22 14 Q 2 20 -14 14 Z" fill="#d8a25e" stroke="#5c3a1e" stroke-width="4"/>
          <ellipse cx="4" cy="-14" rx="22" ry="6" fill="${C.gold}" stroke="#5c3a1e" stroke-width="3"/>
        </g>
        <!-- ゆっくり落ちる油のしずく -->
        <path d="M 0 -46 L 0 -10" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/>
        <ellipse cx="0" cy="${(-28 + dropPh * 34).toFixed(1)}" rx="6.5" ry="9.5" fill="${C.gold}" stroke="#b87d14" stroke-width="2"/>
      </g>` +
      // 下部ミニ解説（親も「へえ！」・ひらがなで読みやすく）
      `<rect x="-385" y="218" width="770" height="44" rx="18" fill="rgba(255,250,240,0.92)" stroke="${C.ochreSoft}" stroke-width="3"/>` +
      text(0, 241, 'かみあぶら・あかりようの あぶらを うりあるく ぎょうしょうにん', { size: 22, w: 700, fill: C.ochre });
    out += pop(leftScene, t, cue(0) - 0.1, 535, 490);

    // 右側：3ステップ因果フロー
    const step1 = card(730, 108, { fill: C.goldSoft, stroke: C.gold, sw: 5 }) +
      text(0, 2, '① まつ じかんの おしゃべり', { size: 36, w: 900, fill: C.ink });
    out += pop(step1, t, cue(1) + 0.2, 1425, 265);

    out += arrow(1425, 326, 1425, 368, { color: C.redUi, width: 10, head: 22, progress: eo(prog(t, cue(2) - 0.2, 0.5)) });

    const step2 = card(730, 118, { fill: '#fff', stroke: C.redUi, sw: 5 }) +
      text(0, -24, '② そとから みると…', { size: 28, w: 700, fill: C.muted }) +
      text(0, 22, '「ずっと おしゃべりしてる！」', { size: 36, w: 900, fill: C.redUi });
    out += pop(step2, t, cue(2), 1425, 430);

    out += arrow(1425, 496, 1425, 538, { color: C.accent, width: 10, head: 22, progress: eo(prog(t, cue(4) - 0.2, 0.5)) });

    const step3 = card(730, 112, { fill: C.accentSoft, stroke: C.accent, sw: 6 }) +
      text(0, 2, '③ サボる・むだばなし する いみに！', { size: 36, w: 900, fill: C.accent });
    out += pop(step3, t, cue(4), 1425, 598);

    // ふくろうのはかせ登場！
    out += kidShow('K', t, 1735, 845, { s: 0.60, start: cue(3) - 0.4, n: 0, bubble: false });
    out += talkBubble('K', 1320, 745, 1675, 728, 36);
    return out;
  },
});

// ---------- 5. 正解と「きょうのチャレンジ」 ----------
SCENES.push({
  id: 'answer',
  draw(t) {
    let out = `<rect width="1920" height="1080" fill="${C.paper}"/>` + topBadge();
    const aO = 1 - prog(t, cue(1) - 0.5, 0.45);
    if (aO > 0) {
      let a = pop(
        card(1400, 210) +
        `<circle cx="-605" cy="0" r="52" fill="${C.accent}"/>` +
        text(-605, 3, '2', { size: 58, w: 900, fill: '#fff' }) +
        iconPourChat(-452, 6, t, 0.72) +
        text(-335, -26, 'とろ〜り たれる あぶらを まつあいだ、', { size: 42, w: 900, anchor: 'start', fill: C.ink }) +
        text(-335, 34, 'おきゃくさんと ながく おしゃべり していたから', { size: 42, w: 900, anchor: 'start', fill: C.ink }),
        t, 0.2, 960, 365);
      const ring = prog(t, 0.7, 0.5);
      // 正解の赤丸は「2」の丸の中心 (960 - 605 = 355, 365) にぴったり重ねる
      a += g(`<circle r="68" fill="none" stroke="${C.redUi}" stroke-width="10"/>` +
        text(0, -138, 'せいかい！', { size: 54, w: 900, fill: C.redUi }),
        { x: 355, y: 365, o: ring, s: Math.max(back(ring), 0.001) });
      a += chipsRow([
        ['とろ〜り じかんが かかる', C.ochre],
        ['まちじかんに おしゃべり', C.blueUi],
        ['むだばなし＝あぶらをうる', C.accent],
      ], t, 960, 625, { size: 36, gap: 30, start: 1.3, step: 0.55 });
      out += g(a, { o: aO });
    }

    const bO = prog(t, cue(1) - 0.25, 0.45);
    if (bO > 0) {
      let b = pop(badge('きょうの チャレンジ！', { fill: C.gold, color: C.ink, size: 46, pad: 40 }), t, cue(1), 960, 148);
      b += g(text(0, 0, 'おうちで「みず」と「はちみつ」の おちる はやさを くらべてみよう！', { size: 34, w: 700, fill: C.muted }),
        { x: 960, y: 230, o: prog(t, cue(1) + 0.35, 0.4) });
      // チャレンジカード1：スプーンにのせてみよう
      b += pop(
        card(680, 355, { stroke: C.blueSoft, sw: 6 }) +
        spoonPairIcon(0, -72, t) +
        text(0, 32, '① スプーンに「みず」と「はちみつ」', { size: 33, w: 900, fill: C.ink }) +
        text(0, 82, 'を のせてみよう！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 134, 'ちょっとずつ すくうのが コツだよ', { size: 26, w: 700, fill: C.muted }),
        t, cue(2), 565, 465);
      // チャレンジカード2：そっとかたむけて比べよう
      b += pop(
        card(680, 355, { stroke: C.goldSoft, sw: 6 }) +
        spoonTiltCompareIcon(0, -72, t) +
        text(0, 32, '② そっと かたむけて', { size: 33, w: 900, fill: C.ink }) +
        text(0, 82, 'おちる はやさを くらべよう！', { size: 33, w: 900, fill: C.ink }) +
        text(0, 134, 'あぶらうりさんの きもちが わかるよ', { size: 26, w: 700, fill: C.muted }),
        t, cue(2) + 1.2, 1325, 465);
      // しばいぬのまめ登場！
      b += kidShow('B', t, 1715, 835, { s: 0.55, start: cue(2) + 0.4, n: 0, bubble: false });
      b += talkBubble('B', 1315, 715, 1660, 700, 38);
      out += g(b, { o: bO });
    }
    return out;
  },
});

// ---------- 6. おわり ----------
SCENES.push({
  id: 'end',
  draw(t) {
    const D = sceneDur(NOW.i);
    let out = `<rect width="1920" height="1080" fill="${C.accent}"/>`;
    out += pop(
      text(393, -76, 'ず か ん', { size: 28, w: 900, fill: '#cce7dc', ls: 0.16 }) +
      text(0, 0, 'みぢかなことば図鑑', { size: 108, w: 900, fill: '#fff' }),
      t, 0.3, 960, 355);
    out += g(badge(EPISODE_NO + ' ｜ あぶらをうる', { fill: C.gold, color: C.ink, size: 34, pad: 32 }), { x: 960, y: 458, o: prog(t, 0.7, 0.4) });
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
