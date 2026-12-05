# Edition 9 (football) sound effects, synthesized in code (house rule: never ElevenLabs). Seeded noise only.
# Writes ed9/media/sfx/*.wav (48 kHz).
import os, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; OUT = "/home/user/gcp/ed9/media/sfx"; os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(9)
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
def wobble(d, rate, depth, seed=0):
    t = t_(d); return 1 + depth * np.sin(2 * np.pi * rate * t + seed) * (0.6 + 0.4 * np.sin(2 * np.pi * rate * 0.37 * t))
def place(buf, x, at):
    i = max(0, int(at * SR)); j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i]
from scipy.signal import lfilter
def reson(x, f, bw):
    r = np.exp(-np.pi * bw / SR); th = 2 * np.pi * f / SR
    return lfilter([1 - r], [1, -2 * r * np.cos(th), r * r], x)
VOW = [(730, 1090), (530, 1840), (270, 2290), (570, 840), (440, 1020), (660, 1720)]
def voice(d, f0, shout=0.0):
    """one crowd voice: jittered glottal pulses through moving vowel formants, syllable envelope"""
    n = int(d * SR); t = np.arange(n) / SR
    f = f0 * (1 + 0.04 * np.sin(2 * np.pi * rng.uniform(3, 6) * t + rng.uniform(0, 6))) * (1 + shout * 0.25 * np.minimum(1, t / 0.6))
    ph = np.cumsum(f) / SR; src = (np.diff(np.floor(ph), prepend=0) > 0).astype(float) + 0.15 * rng.standard_normal(n)
    out = np.zeros(n); k = 0
    while k < n:
        L = int(rng.uniform(0.12, 0.35) * SR); a, b = VOW[rng.integers(len(VOW))]
        seg = src[k:k + L]; y = reson(seg, a, 90) + 0.6 * reson(seg, b, 120)
        e = np.sin(np.linspace(0, np.pi, len(seg))) ** 0.6 * (rng.uniform(0.3, 1) if rng.random() > 0.15 else 0)
        out[k:k + L] = y * e; k += L
    return out
def crowd(d, nv=70, shout=0.0, seed=0):
    x = np.zeros(int(d * SR))
    for i in range(nv):
        f0 = rng.uniform(95, 170) if rng.random() < 0.75 else rng.uniform(180, 300)
        x += voice(d, f0, shout) * rng.uniform(0.4, 1.0)
    return x / nv * 6 + bp(noise(d), 250, 3500) * 0.08
# --- stadium murmur bed (walla, distant)
save('crowd-bed', fade(lp(crowd(10, 80), 3000) * wobble(10, 0.2, 0.15), 1.5, 2.0), 0.5)
# --- goal roar: murmur that swells into a shout, long tail
d = 6.0; t = t_(d); c = crowd(d, 110, shout=1.0)
ev = np.minimum(1, 0.25 + t / 0.5) * np.exp(-np.maximum(0, t - 3.2) / 1.4)
roar = (hp(c, 150) + bp(noise(d), 400, 3000) * 0.25 * ev) * ev
save('crowd-roar', fade(roar, 0.02, 1.0))
# --- groan: falling 'ohhh'
d = 3.0; t = t_(d); x = np.zeros(int(d * SR))
for i in range(60):
    f0 = rng.uniform(100, 190); f = f0 * (1.25 - 0.35 * np.minimum(1, t / 2.2)); ph = np.cumsum(f) / SR
    src = (np.diff(np.floor(ph), prepend=0) > 0).astype(float)
    x += (reson(src, 570, 100) + 0.5 * reson(src, 840, 120)) * rng.uniform(0.4, 1)
x = x / 60 * 6 * np.minimum(1, t / 0.15) * np.exp(-np.maximum(0, t - 1.2) / 0.7)
save('crowd-groan', fade(x + bp(noise(d), 200, 2000) * 0.05, 0.01, 0.6))
# --- 'ooh' near miss
d = 1.8; t = t_(d); x = np.zeros(int(d * SR))
for i in range(50):
    f0 = rng.uniform(110, 220); f = f0 * (1 + 0.2 * np.sin(np.pi * np.minimum(1, t / 1.2))); ph = np.cumsum(f) / SR
    src = (np.diff(np.floor(ph), prepend=0) > 0).astype(float)
    x += reson(src, 400, 80) * rng.uniform(0.4, 1)
save('crowd-ooh', fade(x * np.sin(np.pi * np.minimum(1, t / 1.6)) ** 0.8, 0.01, 0.3))
# --- referee whistle (pea whistle: ~3.1 kHz carrier with fast pea trill)
def whistle(d, f=3150):
    t = t_(d); fm = f * (1 + 0.012 * np.sin(2 * np.pi * 38 * t)); ph = 2 * np.pi * np.cumsum(fm) / SR
    am = 0.75 + 0.25 * np.sin(2 * np.pi * 38 * t + 1)
    y = (np.sin(ph) + 0.18 * np.sin(2 * ph) + bp(noise(d), 2600, 4200) * 0.08) * am
    e = np.minimum(1, t / 0.02) * np.minimum(1, (d - t) / 0.04)
    return y * e
save('whistle', whistle(0.45))
fw = np.zeros(int(2.6 * SR)); place(fw, whistle(0.35), 0); place(fw, whistle(0.35), 0.5); place(fw, whistle(1.3), 1.0)
save('whistle-final', fw)
# --- ball kick (thump + leather slap) and net ripple
d = 0.4; t = t_(d)
k = np.sin(2 * np.pi * (90 + 160 * np.exp(-t / 0.02)) * t) * env(len(t), 0.001, 0.05) + bp(noise(d), 800, 5000) * env(len(t), 0.0005, 0.012) * 0.8
save('kick', k)
d = 1.0; t = t_(d); net = bp(noise(d), 1500, 7000) * np.exp(-t / 0.25) * (0.6 + 0.4 * np.sin(2 * np.pi * 22 * t)) + hp(noise(d), 5000) * np.exp(-t / 0.08) * 0.5
save('net', net, 0.7)
# --- penalty heartbeat (two low thumps)
d = 1.0; t = t_(d); hb = np.zeros(len(t))
for at in (0.0, 0.28): place(hb, np.sin(2 * np.pi * 52 * t_(0.25)) * env(int(0.25 * SR), 0.004, 0.06), at)
save('heartbeat', lp(hb, 200))
# --- stadium air horn (two blasts) — fans' horn, not a vuvuzela drone
def horn(d, f=233):
    t = t_(d); ph = 2 * np.pi * f * t * (1 + 0.003 * np.sin(2 * np.pi * 5 * t))
    y = sum(np.sin(ph * h) / h ** 0.8 for h in range(1, 12))
    return lp(y, 2500) * np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.08)
hb2 = np.zeros(int(1.5 * SR)); place(hb2, horn(0.45), 0); place(hb2, horn(0.7), 0.6); save('horn', hb2, 0.6)
# --- clapping chant: 3 claps + roar-ish accent, crowd rhythm (Black Stars clap)
d = 4.0; cl = np.zeros(int(d * SR))
for bar in range(2):
    for b in (0, 0.25, 0.5, 1.0, 1.25, 1.5):
        at = bar * 2.0 + b
        for v in range(40): place(cl, bp(noise(0.05), 900, 4000) * env(int(0.05 * SR), 0.0005, 0.012) * rng.uniform(0.3, 1), at + rng.normal(0, 0.012))
save('clap-chant', cl + lp(crowd(d, 30), 2500) * 0.3, 0.8)
# --- old transistor radio: tuning sweep + AM-band commentary walla (no words)
d = 4.0; t = t_(d); sw = np.sin(2 * np.pi * np.cumsum(800 + 1500 * np.sin(2 * np.pi * 0.4 * t)) / SR) * 0.15 * (t < 1.2)
st = bp(noise(d), 500, 3500) * (0.5 * (t < 1.3) + 0.08)
voxx = bp(voice(d, 125) + 0.7 * voice(d, 140), 400, 3000) * (t > 1.0) * 2.5
save('radio-tune', fade(sw + st + voxx, 0.02, 0.4), 0.7)
d = 10.0; t = t_(d); rv = bp(voice(d, 122) + 0.8 * voice(d, 131) + 0.35 * crowd(d, 30), 450, 3200) + bp(noise(d), 300, 4000) * 0.05
save('radio-match', fade(rv * wobble(d, 0.3, 0.2), 0.5, 1.0), 0.6)
# --- scoreboard flap (one flip) and a chain of flips
d = 0.12; t = t_(d); fl = bp(noise(d), 1500, 6000) * env(len(t), 0.0005, 0.02) + np.sin(2 * np.pi * 900 * t) * env(len(t), 0.0005, 0.01) * 0.4
save('flap', fl); ch = np.zeros(int(0.9 * SR))
for i in range(8): place(ch, fl * rng.uniform(0.6, 1), i * 0.1 + rng.normal(0, 0.006))
save('flaps', ch)
# --- scissors through card (for the stars) and a card stick
d = 0.7; t = t_(d); sc = np.zeros(len(t))
for i in range(5): place(sc, bp(noise(0.08), 2500, 9000) * env(int(0.08 * SR), 0.001, 0.02), i * 0.12)
save('scissors', sc)
# --- trophy clink (metal cup)
d = 2.0; t = t_(d); tr = sum(np.sin(2 * np.pi * f * t) * np.exp(-t / dd) for f, dd in ((1320, 0.9), (2870, 0.5), (4410, 0.3), (5980, 0.2)))
save('trophy', tr * np.minimum(1, t / 0.002), 0.7)
# --- distant military drum roll (1981 coup / curfew tension)
d = 2.5; t = t_(d); dr = np.zeros(len(t))
for i in range(int(d / 0.06)): place(dr, bp(noise(0.05), 150, 2500) * env(int(0.05 * SR), 0.001, 0.015) * (0.4 + 0.6 * i * 0.06 / d), i * 0.06)
save('drumroll', lp(dr, 3000), 0.7)
print('done')
