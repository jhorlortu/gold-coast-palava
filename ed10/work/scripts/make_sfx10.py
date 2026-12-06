# Edition 10 (gold, rivers) sound effects, synthesized in code (house rule: never ElevenLabs). Seeded noise only.
# Writes ed10/media/sfx/*.wav (48 kHz).
import os, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; OUT = "/home/user/gcp/ed10/media/sfx"; os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(10)
t_ = lambda d: np.arange(int(d * SR)) / SR
noise = lambda d: rng.standard_normal(int(d * SR))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'highpass', fs=SR, output='sos'), x)
def env(n, a, r):
    e = np.ones(n); A = int(a * SR)
    if A: e[:A] = np.linspace(0, 1, A)
    return e * np.exp(-np.arange(n) / (r * SR))
def fade(x, fi=0.05, fo=0.3):
    n = len(x); a, b = int(fi * SR), int(fo * SR); x = x.copy()
    if a: x[:a] *= np.linspace(0, 1, a)
    if b: x[-b:] *= np.linspace(1, 0, b) ** 2
    return x
def save(name, x, peak=0.89):
    x = np.asarray(x, np.float64); x = x / (np.abs(x).max() + 1e-9) * peak
    wavfile.write(f"{OUT}/{name}.wav", SR, (x * 32767).astype(np.int16)); print(name, round(len(x) / SR, 2))
def place(buf, x, at):
    i = max(0, int(at * SR)); j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i]
from scipy.signal import lfilter
def wobble(d, rate, depth, seed=0):
    t = t_(d); return 1 + depth * np.sin(2 * np.pi * rate * t + seed) * (0.6 + 0.4 * np.sin(2 * np.pi * rate * 0.37 * t))
def reson(x, f, bw):
    r = np.exp(-np.pi * bw / SR); th = 2 * np.pi * f / SR
    return lfilter([1 - r], [1, -2 * r * np.cos(th), r * r], x)
def partials(d, fs, decays, amps):
    t = t_(d); return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / dc) for f, dc, a in zip(fs, decays, amps))

# glass clink: two glasses touching (inharmonic glass partials, short)
save('clink', np.concatenate([partials(1.4, [2210, 3420, 5130, 6980], [0.5, 0.3, 0.18, 0.1], [1, .6, .35, .2]) * env(int(1.4 * SR), 0.001, 0.6)]))
# a glass set down on wood
save('glass-down', fade(lp(noise(0.25), 900) * env(int(.25 * SR), 0.001, 0.03) + 0.4 * partials(0.25, [1900, 3100], [0.08, 0.05], [1, .5]), 0, 0.05))
# water poured into a glass: bubbly band noise with a rising resonance as it fills
d = 2.6; n = int(d * SR); t = t_(d); x = np.zeros(n)
for k in range(260):
    at = rng.uniform(0, d - 0.1); f = 500 + 900 * (at / d) + rng.uniform(-120, 160)
    b = np.sin(2 * np.pi * f * t_(0.04) * (1 + 0.8 * t_(0.04) / 0.04)) * np.exp(-t_(0.04) / 0.012); place(x, b * rng.uniform(.2, 1), at)
x += 0.35 * bp(noise(d), 700, 4000) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t))
save('pour', fade(x, 0.08, 0.5))
# alarm bell: an old electric fire bell (striker at ~22 Hz on a bell with metallic partials)
d = 4.0; t = t_(d); bell = np.zeros(int(d * SR)); strike = partials(0.2, [1420, 2350, 3810, 5200], [0.15, 0.1, 0.07, 0.05], [1, .7, .4, .25])
for k in range(int(d * 22)): place(bell, strike * (0.85 + 0.15 * rng.random()), k / 22)
save('alarm-bell', fade(np.tanh(1.6 * bell / np.abs(bell).max()), 0.01, 0.4))
# a far alarm (filtered, quieter tail) for under the Editor's Note
save('alarm-far', fade(lp(np.tanh(1.6 * bell / np.abs(bell).max()), 1800) + 0.3 * lp(noise(d), 300) * 0.2, 0.6, 1.2))
# shovel into gravel
x = np.zeros(int(0.9 * SR)); place(x, bp(noise(0.5), 300, 5000) * env(int(.5 * SR), 0.01, 0.12), 0.05); place(x, partials(0.3, [740, 1650], [0.06, 0.04], [0.5, .3]), 0.05)
save('shovel', fade(x, 0, 0.1))
# excavator / dredge engine: low diesel thrum with a hydraulic whine
d = 6.0; t = t_(d); ph = np.cumsum(28 * wobble(d, 0.3, 0.06)) / SR
eng = np.sign(np.sin(2 * np.pi * ph)) * 0.5 + 0.5 * np.sin(4 * np.pi * ph); eng = lp(eng, 400) + 0.25 * lp(noise(d), 200)
whine = 0.08 * np.sin(2 * np.pi * np.cumsum(620 + 140 * np.sin(2 * np.pi * 0.25 * t)) / SR)
save('engine', fade(eng + whine, 0.6, 0.8))
# steamer whistle: two detuned breathy tones
d = 3.0; t = t_(d); e = np.minimum(1, t / 0.15) * np.minimum(1, (d - t) / 0.6)
wh = sum(np.sin(2 * np.pi * f * t) for f in (262, 330, 392)) + 0.4 * bp(noise(d), 250, 900)
save('steamer', fade(lp(wh, 1400) * e, 0.05, 0.4))
# train on rails: clickety-clack, chuff
d = 6.0; x = 0.25 * lp(noise(d), 500)
for k in range(int(d / 0.45)):
    for dt in (0, 0.11): place(x, bp(noise(0.08), 900, 4000) * env(int(.08 * SR), 0.001, 0.015), k * 0.45 + dt)
for k in range(int(d / 0.3)): place(x, 0.5 * bp(noise(0.2), 200, 1200) * env(int(.2 * SR), 0.01, 0.06), k * 0.3)
save('train', fade(x, 0.5, 1.0))
# cash register / ledger: a quill scratch then a ledger thump
x = np.zeros(int(1.0 * SR)); place(x, 0.4 * hp(noise(0.5), 3000) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t_(0.5))), 0); place(x, lp(noise(.2), 400) * env(int(.2 * SR), .001, .05), 0.6)
save('ledger', fade(x, 0.01, 0.1))
# gavel: wood knock with a hall tail
k = lp(noise(0.12), 2500) * env(int(.12 * SR), .0005, .012) + partials(0.12, [420, 980], [0.03, 0.02], [0.8, .4])
x = np.zeros(int(1.6 * SR)); place(x, k, 0); place(x, 0.9 * k, 0.32)
x = x + 0.25 * lfilter([1], [1] + [0] * 2399 + [-0.45], x); save('gavel', fade(x, 0, 0.3))
# a crowd stampede (feet in snow, voices far)
d = 5.0; x = 0.4 * lp(noise(d), 700)
for k in range(400): place(x, 0.3 * bp(noise(0.05), 200, 1500) * env(int(.05 * SR), .001, .01), rng.uniform(0, d))
save('stampede', fade(x, 0.6, 1.0))
# a mudslide / pit wall collapse
d = 3.0; t = t_(d); x = lp(noise(d), 260) * np.minimum(1, t / 0.2) * np.exp(-t / 1.4)
for k in range(60): place(x, 0.5 * lp(noise(0.12), 900) * env(int(.12 * SR), .001, .03), rng.uniform(0.1, 2))
save('collapse', fade(x, 0, 0.6))
# water stream (clear river) and a heavy brown flow
save('stream', fade(bp(noise(6), 900, 6000) * wobble(6, 1.3, 0.25) + 0.3 * bp(noise(6), 200, 800), 0.8, 1.2))
save('mudflow', fade(lp(noise(6), 500) * wobble(6, 0.4, 0.3) + 0.15 * bp(noise(6), 400, 1500), 0.8, 1.2))
# a balance scale: two light metal pans chinking
save('scale', fade(partials(1.2, [2900, 4400, 6100], [0.25, 0.15, 0.1], [1, .5, .3]) + 0.6 * partials(1.2, [3300], [0.2], [1]) * (t_(1.2) > 0.12), 0, 0.3))
# a finger rubbing grit (thumb on finger)
x = np.zeros(int(1.4 * SR))
for k in range(5): place(x, hp(noise(0.18), 2000) * env(int(.18 * SR), .02, .06) * (rng.standard_normal(int(.18 * SR)) > 1.2), k * 0.24)
save('grit', fade(x + 0.2 * hp(noise(1.4), 3500) * 0.3, 0.02, 0.2))
# a clay pot set down
save('pot', fade(lp(noise(0.4), 600) * env(int(.4 * SR), .001, .05) + partials(0.4, [210, 520], [0.12, 0.06], [0.7, .3]), 0, 0.1))
# a drone helicopter (command centre)
d = 4.0; t = t_(d); x = sum(np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) for f in (180, 184, 361, 543)) * (0.7 + 0.3 * np.sin(2 * np.pi * 12 * t))
save('drone-uav', fade(x + 0.2 * bp(noise(d), 1000, 5000), 0.5, 0.8))
# a TV switched on (thunk + hum)
x = np.zeros(int(1.5 * SR)); place(x, lp(noise(.08), 1500) * env(int(.08 * SR), .0005, .01), 0); place(x, 0.2 * np.sin(2 * np.pi * 15600 * t_(1.4)) + 0.3 * np.sin(2 * np.pi * 60 * t_(1.4)), 0.05)
save('tv-on', fade(x, 0, 0.3))
