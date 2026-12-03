"""ナレーション・BGM・絵本風効果音を timeline.js に合わせて混ぜて mix.wav を作る。"""
import json, re, sys, wave, pathlib
import numpy as np

here = pathlib.Path(__file__).parent
sys.path.insert(0, str(here.parent))
import bgm
import sfx as sfxlib

TL = json.loads(re.sub(r'^window.TL = |;\s*$', '', open(here / 'timeline.js').read()))
SR = 44100
TOTAL = TL['total']
N = int(TOTAL * SR) + SR
starts = np.cumsum([0] + [s['dur'] for s in TL['scenes'][:-1]])
SC = {s['id']: (st, s) for st, s in zip(starts, TL['scenes'])}


def readwav(p):
    w = wave.open(str(p))
    sr = w.getframerate()
    a = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(np.float32) / 32768
    w.close()
    if sr != SR:
        a = np.interp(np.arange(0, len(a), sr / SR), np.arange(len(a)), a)
    return a


voice = np.zeros(N)
speech = np.zeros(N)
for sid, (st, s) in SC.items():
    for l in s['lines']:
        if l['who'] != 'N':
            continue  # キャラクターは吹き出しだけ（声なし）
        f = here / 'lines' / l['file']
        if not f.exists():  # ナレーションがまだない（下書き）：声は入れず、BGM を下げる区間だけ作る
            i = int((st + l['start']) * SR)
            j = min(N, int((st + l['end']) * SR))
            speech[max(0, i - int(0.15 * SR)):j + int(0.25 * SR)] = 1
            continue
        y = readwav(f)
        i = int((st + l['start']) * SR)
        j = min(N, i + len(y))
        voice[i:j] += y[:j - i]
        a0 = max(0, i - int(0.15 * SR))
        speech[a0:j + int(0.25 * SR)] = 1


def add(buf, start, y):
    i = int(round(start * SR))
    j = min(N, i + len(y))
    if 0 <= i < N and j > i:
        buf[i:j] += y[:j - i]


mus = np.zeros(N)
sfx_buf = np.zeros(N)
amb_buf = np.zeros(N)  # やさしい情景音（ナレーション中はやさしく下げる）
IDENT = TL['scenes'][0]['dur']

# BGM：動画ごとに変える（bgm.py の PRESETS から選ぶ。SEED でメロディが変わる）
BGM_PRESET, BGM_SEED = 'pluck', 1808
rng = np.random.default_rng(BGM_SEED)
mus += bgm.render(BGM_PRESET, BGM_SEED, N, SR, IDENT, TOTAL)


def smooth(x, sec):
    c = np.concatenate([[0], np.cumsum(x)])
    h = int(sec * SR / 2)
    i = np.arange(len(x))
    lo = np.clip(i - h, 0, len(x))
    hi = np.clip(i + h, 0, len(x))
    return (c[hi] - c[lo]) / np.maximum(hi - lo, 1)


# ナレーション中は BGM と環境音をやさしく下げる
gain_bgm = smooth(1.0 - 0.62 * speech, 0.35)
gain_amb = smooth(1.0 - 0.40 * speech, 0.25)
fade = np.ones(N)
fl = int(3 * SR)
end_i = int(TOTAL * SR)
fade[end_i - fl:end_i] = np.linspace(1, 0, fl)
fade[end_i:] = 0
mus *= gain_bgm * fade

# サウンドロゴ（みぢかなことば図鑑 オリジナル：絵本ひらき＋木琴＋すず）
sfxlib.opening_logo(lambda t0, y: add(sfx_buf, t0, y), SR, rng)

# 場面の切りかえ：絵本をめくるやさしい音
for sid in list(SC)[2:]:
    add(sfx_buf, SC[sid][0] + 0.04, sfxlib.page_turn(0.14, SR, rng))


def cue(sid, k, off=0.0):
    st, s = SC[sid]
    L = s['lines']
    return st + (L[k]['start'] if k >= 0 else s['dur']) + off


def cueE(sid, k, off=0.0):
    st, s = SC[sid]
    return st + s['lines'][k]['end'] + off


# ---- 場面ごとの絵本風効果音（第18話：塞翁が馬） ----
if 'hook' in SC and len(SC['hook'][1]['lines']) >= 4:
    add(sfx_buf, cue('hook', 0, 0.0), sfxlib.pop_soft(520, 0.18, SR))
    add(sfx_buf, cueE('hook', 3, 0.2), sfxlib.sparkle(0.15, SR))

if 'guess' in SC and len(SC['guess'][1]['lines']) >= 5:
    add(sfx_buf, SC['guess'][0] + 0.15, sfxlib.quiz_start(0.20, SR))
    for k in range(1, 4):
        add(sfx_buf, cue('guess', k, -0.15), sfxlib.pop_soft(520 + k * 55, 0.20, SR))
    for k in range(3):
        add(sfx_buf, cueE('guess', 3, 0.35 + k * 0.95), sfxlib.quiz_tick(k, 0.19, SR))
    add(sfx_buf, cueE('guess', 3, 3.2), sfxlib.quiz_done(0.18, SR))

if 'sim_wave' in SC and len(SC['sim_wave'][1]['lines']) >= 7:
    # 谷①（↓ 馬がにげた）：おっとっと…
    add(sfx_buf, cue('sim_wave', 0, 1.0), sfxlib.uhoh_wobble(0.19, SR))
    # おじいさんのひと言カード登場
    add(sfx_buf, cue('sim_wave', 1, -0.05), sfxlib.pop_soft(560, 0.16, SR))
    # 山②（↑ 2頭になって戻った）：木琴ピッ×2＋きらきら〜ん♪
    add(sfx_buf, cue('sim_wave', 2, 0.95), sfxlib.count_pip(2, 0.18, SR))
    add(sfx_buf, cue('sim_wave', 2, 1.15), sfxlib.count_pip(4, 0.19, SR))
    add(sfx_buf, cue('sim_wave', 2, 1.25), sfxlib.sparkle(0.17, SR))
    # 谷③（↓ 足をけがした）：おっとっと…
    add(sfx_buf, cue('sim_wave', 4, 1.0), sfxlib.uhoh_wobble(0.19, SR))
    # 山④（↑ たいへんなことに巻き込まれず無事！）：木琴ピッ＋きらきら〜ん♪
    add(sfx_buf, cue('sim_wave', 5, 1.15), sfxlib.count_pip(5, 0.18, SR))
    add(sfx_buf, cue('sim_wave', 5, 1.35), sfxlib.count_pip(7, 0.20, SR))
    add(sfx_buf, cue('sim_wave', 5, 1.45), sfxlib.sparkle(0.18, SR))

if 'daily_ex' in SC and len(SC['daily_ex'][1]['lines']) >= 4:
    # 雨の公園（↓）→ やさしい雨粒音 → 工作ができた（↑）→ きらきら！
    add(sfx_buf, cue('daily_ex', 1, 0.0), sfxlib.pop_soft(500, 0.17, SR))
    add(sfx_buf, cue('daily_ex', 1, 0.35), sfxlib.drip_slow(480, 0.15, SR))
    add(sfx_buf, cue('daily_ex', 1, 0.70), sfxlib.drip_slow(560, 0.14, SR))
    add(sfx_buf, cue('daily_ex', 1, 1.95), sfxlib.pop_soft(640, 0.18, SR))
    add(sfx_buf, cue('daily_ex', 1, 2.25), sfxlib.sparkle(0.17, SR))

if 'trivia' in SC and len(SC['trivia'][1]['lines']) >= 4:
    add(sfx_buf, cue('trivia', 1, -0.1), sfxlib.pop_soft(560, 0.18, SR))
    add(sfx_buf, cue('trivia', 2, -0.1), sfxlib.pop_soft(640, 0.18, SR))
    add(sfx_buf, cue('trivia', 2, 0.4), sfxlib.sparkle(0.14, SR))

if 'answer' in SC and len(SC['answer'][1]['lines']) >= 4:
    add(sfx_buf, cue('answer', 0, 0.7), sfxlib.correct_fanfare(0.24, SR))
    add(sfx_buf, cue('answer', 2, 0.0), sfxlib.pop_soft(560, 0.18, SR))
    add(sfx_buf, cue('answer', 3, 0.0), sfxlib.pop_soft(650, 0.18, SR))
    add(sfx_buf, cue('answer', 3, 0.4), sfxlib.sparkle(0.14, SR))

if 'end' in SC:
    add(sfx_buf, cue('end', -1, -5.5), sfxlib.bell(sfxlib.hz(72), 1.5, 0.14, SR))
    add(sfx_buf, cue('end', -1, -5.3), sfxlib.bell(sfxlib.hz(79), 1.6, 0.12, SR))

# キャラクター吹き出し音（みみ＝ぴょん♪、まめ＝ぽんっ、はかせ＝ほっほー♪）
for sid, (st, s_) in SC.items():
    for l in s_['lines']:
        if l['who'] != 'N':
            add(sfx_buf, st + l['start'], sfxlib.char_blip(l['who'], 0.22, SR))

# BGM・効果音・環境音をそれぞれ聴きやすく整えてから混ぜる
mus_out = mus / (np.abs(mus).max() + 1e-9) * 0.15 if np.abs(mus).max() > 1e-6 else mus
amb_out = amb_buf * gain_amb * fade
amb_out = np.tanh(amb_out * 1.1) / np.tanh(1.1) * 0.65
sfx_out = np.tanh(sfx_buf * 1.15) / np.tanh(1.15) * fade
if np.abs(sfx_out).max() > 0.30:
    sfx_out = sfx_out / np.abs(sfx_out).max() * 0.30

vox = voice / (np.abs(voice).max() + 1e-9) * 0.80 if np.abs(voice).max() > 1e-6 else voice
mixd = (mus_out + amb_out + sfx_out + vox)[:end_i]
mixd = mixd / max(1.0, np.abs(mixd).max() / 0.95)
st2 = np.stack([mixd, mixd], 1)
with wave.open(str(here / 'mix.wav'), 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((st2 * 32767).astype('<i2').tobytes())
print('ok', TOTAL, 'peak:', round(float(np.abs(mixd).max()), 4))
