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
            continue
        f = here / 'lines' / l['file']
        if not f.exists():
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
amb_buf = np.zeros(N)
IDENT = TL['scenes'][0]['dur']

BGM_PRESET, BGM_SEED = 'pluck', 9806
rng = np.random.default_rng(BGM_SEED)
mus += bgm.render(BGM_PRESET, BGM_SEED, N, SR, IDENT, TOTAL)


def smooth(x, sec):
    c = np.concatenate([[0], np.cumsum(x)])
    h = int(sec * SR / 2)
    i = np.arange(len(x))
    lo = np.clip(i - h, 0, len(x))
    hi = np.clip(i + h, 0, len(x))
    return (c[hi] - c[lo]) / np.maximum(hi - lo, 1)


gain_bgm = smooth(1.0 - 0.62 * speech, 0.35)
gain_amb = smooth(1.0 - 0.42 * speech, 0.25)
fade = np.ones(N)
fl = int(3 * SR)
end_i = int(TOTAL * SR)
fade[end_i - fl:end_i] = np.linspace(1, 0, fl)
fade[end_i:] = 0
mus *= gain_bgm * fade

sfxlib.opening_logo(lambda t0, y: add(sfx_buf, t0, y), SR, rng)

for sid in list(SC)[2:]:
    add(sfx_buf, SC[sid][0] + 0.04, sfxlib.page_turn(0.14, SR, rng))


def cue(sid, k, off=0.0):
    st, s = SC[sid]
    L = s['lines']
    return st + (L[k]['start'] if k >= 0 else s['dur']) + off


def cueE(sid, k, off=0.0):
    st, s = SC[sid]
    return st + s['lines'][k]['end'] + off


# ---- 場面ごとの情景音・効果音（さくらのひみつ深掘り版） ----
if 'hook' in SC and len(SC['hook'][1]['lines']) >= 4:
    add(amb_buf, SC['hook'][0] + 0.9, sfxlib.wind_gust(2.6, 0.13, SR, rng))
    add(sfx_buf, SC['hook'][0] + 2.4, sfxlib.sparkle(0.16, SR))
    add(sfx_buf, cueE('hook', 3, 0.2), sfxlib.sparkle(0.15, SR))

if 'guess' in SC and len(SC['guess'][1]['lines']) >= 5:
    add(sfx_buf, SC['guess'][0] + 0.15, sfxlib.quiz_start(0.20, SR))
    for k in range(1, 4):
        add(sfx_buf, cue('guess', k, -0.15), sfxlib.pop_soft(520 + k * 55, 0.20, SR))
    for k in range(3):
        add(sfx_buf, cueE('guess', 3, 0.35 + k * 0.95), sfxlib.quiz_tick(k, 0.19, SR))
    add(sfx_buf, cueE('guess', 3, 3.2), sfxlib.quiz_done(0.18, SR))

if 'origin' in SC and len(SC['origin'][1]['lines']) >= 3:
    add(sfx_buf, cue('origin', 0, 0.0), sfxlib.pop_soft(520, 0.17, SR))
    add(sfx_buf, cue('origin', 1, -0.1), sfxlib.pop_soft(580, 0.17, SR))
    add(amb_buf, cue('origin', 1, 1.3), sfxlib.wind_gust(2.2, 0.14, SR, rng))
    add(sfx_buf, cue('origin', 2, 0.0), sfxlib.sparkle(0.18, SR))

if 'clone' in SC and len(SC['clone'][1]['lines']) >= 2:
    add(sfx_buf, cue('clone', 0, 1.8), sfxlib.whoosh_soft(0.55, 0.15, SR, rng))
    add(sfx_buf, cue('clone', 1, 0.4), sfxlib.sparkle(0.18, SR))

if 'trivia' in SC and len(SC['trivia'][1]['lines']) >= 3:
    add(sfx_buf, cue('trivia', 0, 0.0), sfxlib.pop_soft(560, 0.17, SR))
    add(sfx_buf, cue('trivia', 2, -0.2), sfxlib.pop_soft(640, 0.17, SR))

if 'answer' in SC and len(SC['answer'][1]['lines']) >= 3:
    add(sfx_buf, cue('answer', 0, 0.7), sfxlib.correct_fanfare(0.24, SR))
    add(sfx_buf, cue('answer', 1, 0.0), sfxlib.pop_soft(560, 0.18, SR))
    add(sfx_buf, cue('answer', 2, 0.0), sfxlib.pop_soft(640, 0.18, SR))

if 'end' in SC:
    add(sfx_buf, cue('end', -1, -5.5), sfxlib.bell(sfxlib.hz(72), 1.5, 0.14, SR))
    add(sfx_buf, cue('end', -1, -5.3), sfxlib.bell(sfxlib.hz(79), 1.6, 0.12, SR))

for sid, (st, s_) in SC.items():
    for l in s_['lines']:
        if l['who'] != 'N':
            add(sfx_buf, st + l['start'], sfxlib.char_blip(l['who'], 0.22, SR))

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
print('ok', TOTAL)
