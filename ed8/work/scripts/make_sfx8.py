# Edition 8 sound effects, synthesized in code (house rule: never ElevenLabs). Seeded noise only.
# Writes ed8/media/sfx/*.wav (48 kHz).
import os, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; OUT = "/home/user/gcp/ed8/media/sfx"; os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(8)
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
    i = int(at * SR); j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i]
def wobble(d, rate, depth, seed=0):
    t = t_(d); return 1 + depth * np.sin(2 * np.pi * rate * t + seed) * (0.6 + 0.4 * np.sin(2 * np.pi * rate * 0.37 * t))

# falling water: the spillway roar (broadband, low-heavy, slow surges)
d = 9.0; x = lp(noise(d), 900, 3) * 1.0 + bp(noise(d), 900, 4000) * 0.35 + lp(noise(d), 160, 2) * 1.6
save("water-roar", fade(x * wobble(d, 0.25, 0.18), 0.6, 1.5))
# a softer river under narration
d = 10.0; x = bp(noise(d), 300, 2500) * wobble(d, 0.6, 0.35, 1) + lp(noise(d), 200) * 0.6
save("river", fade(x, 1.0, 2.0), 0.6)
# sluice gate: a long metal groan + a heavy clank
d = 3.2; t = t_(d); f = 70 + 25 * np.sin(2 * np.pi * 0.7 * t)
groan = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.6 + bp(noise(d), 200, 1200) * 0.4
groan *= np.minimum(1, t / 0.4) * np.exp(-np.maximum(0, t - 2.3) / 0.2)
cl = np.zeros(len(t)); place(cl, (bp(noise(0.6), 300, 3000) + np.sin(2 * np.pi * 95 * t_(0.6)) * 2) * env(int(0.6 * SR), 0.001, 0.12), 2.3)
save("sluice", groan + cl)
# a big switch thrown (clunk) and a small light switch
d = 0.7; t = t_(d); x = (np.sin(2 * np.pi * 80 * t) * 2 + bp(noise(d), 500, 5000)) * env(len(t), 0.001, 0.08)
save("switch-big", x)
d = 0.15; x = bp(noise(d), 2000, 9000) * env(int(d * SR), 0.0005, 0.008); save("switch", x)
# electric hum (mains + harmonics) — turbines / grid
d = 6.0; t = t_(d); x = sum(np.sin(2 * np.pi * 50 * k * t) / k for k in (1, 2, 3, 4, 6)) + 0.08 * bp(noise(d), 800, 3000)
save("hum", fade(x, 0.4, 1.0), 0.5)
# spark / arc (crackles) and a transformer boom
d = 1.6; x = np.zeros(int(d * SR))
for k in range(26): place(x, hp(noise(0.02), 1500) * rng.uniform(0.3, 1), rng.uniform(0, 1.4))
x += bp(noise(d), 2000, 7000) * 0.15 * env(len(x), 0.01, 0.5); save("spark", x)
d = 3.0; t = t_(d); f = 55 * np.exp(-t / 0.8) + 28
x = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.002, 0.9) * 1.5 + lp(noise(d), 1200) * env(len(t), 0.001, 0.4)
save("boom-elec", x)
# lights flicker: buzz bursts
d = 1.4; x = np.zeros(int(d * SR)); tt = t_(d)
for a, b2 in [(0.0, 0.18), (0.3, 0.42), (0.55, 1.3)]:
    m = (tt >= a) & (tt < b2); x[m] = (np.sign(np.sin(2 * np.pi * 100 * tt[m])) * 0.3 + bp(noise(d), 1000, 5000)[m] * 0.2)
save("flicker", lp(x, 6000), 0.5)
# generator starting and running
d = 5.0; t = t_(d); f = np.minimum(1, t / 1.2) * 26 + 8
x = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.8 + bp(noise(d), 60, 400) * 0.6 * (0.6 + 0.4 * np.sin(2 * np.pi * np.cumsum(f) / SR))
save("generator", fade(x, 0.05, 0.8), 0.7)
# sonar ping
d = 2.4; t = t_(d); x = np.sin(2 * np.pi * 1450 * t) * env(len(t), 0.004, 0.35)
echo = np.zeros(len(t)); place(echo, x[: int(1.2 * SR)] * 0.25, 0.7); save("sonar", x + echo, 0.6)
# bubbles
d = 2.5; x = np.zeros(int(d * SR))
for k in range(30):
    dd = rng.uniform(0.03, 0.09); tt = t_(dd); f0 = rng.uniform(300, 1200)
    place(x, np.sin(2 * np.pi * np.cumsum(f0 * (1 + 2 * tt / dd)) / SR) * env(len(tt), 0.002, dd / 3), rng.uniform(0, d - 0.1))
save("bubbles", lp(x, 3000), 0.6)
# chainsaw, muffled under water
d = 3.0; t = t_(d); f = 95 + 10 * np.sin(2 * np.pi * 3 * t)
saw = (np.mod(np.cumsum(f) / SR, 1) - 0.5) * 2 + bp(noise(d), 200, 1500) * 0.5
save("saw-water", fade(lp(saw, 700) * wobble(d, 1.5, 0.2), 0.2, 0.6), 0.6)
# splash
d = 1.2; x = bp(noise(d), 300, 6000) * env(int(d * SR), 0.005, 0.25) + lp(noise(d), 300) * env(int(d * SR), 0.002, 0.15)
save("splash", x)
# crowd murmur outdoors (1966 inauguration) + a short brass-band fanfare figure (original)
d = 8.0; x = np.zeros(int(d * SR))
for k in range(40):
    dd = rng.uniform(0.3, 1.2); tt = t_(dd); f0 = rng.uniform(110, 240)
    v = bp(noise(dd), f0, f0 * 6) * np.sin(np.pi * tt / dd) ** 2
    place(x, v * rng.uniform(0.3, 1), rng.uniform(0, d - dd))
save("crowd-out", fade(x + lp(noise(d), 300) * 0.2, 0.8, 1.5), 0.6)
def brass(f, dd):
    tt = t_(dd); ph = 2 * np.pi * f * tt; v = sum(np.sin(k * ph) / k ** 0.9 for k in range(1, 9))
    return v * np.minimum(1, tt / 0.04) * np.exp(-np.maximum(0, tt - dd + 0.12) / 0.06)
notes = [(392, 0.25), (523, 0.25), (659, 0.25), (784, 0.6), (659, 0.2), (784, 0.9)]
x = np.zeros(int(3.2 * SR)); at = 0.05
for f, dd in notes:
    v = brass(f, dd) + 0.6 * brass(f * 0.75, dd); place(x, v, at); at += dd
place(x, (np.sin(2 * np.pi * 60 * t_(0.25)) + bp(noise(0.25), 100, 900)) * env(int(0.25 * SR), 0.001, 0.08), 0.05)
save("fanfare", lp(x, 5000))
# ribbon snip + crowd applause burst
d = 4.0; x = np.zeros(int(d * SR))
for k in range(900):
    place(x, bp(noise(0.012), 800, 6000) * rng.uniform(0.2, 1), min(d - 0.02, abs(rng.normal(1.3, 0.7))))
save("applause", fade(x, 0.05, 1.5), 0.6)
# plane: a 707 cruising drone (four jets) and a distant crash rumble
d = 6.0; t = t_(d); x = bp(noise(d), 300, 2500) * 0.6 + sum(np.sin(2 * np.pi * f * t) * 0.15 for f in (180, 182.5, 360.5)) + lp(noise(d), 150) * 0.5
save("jet-drone", fade(x * np.minimum(1, t / 2), 0.1, 1.5), 0.6)
d = 4.0; x = lp(noise(d), 120, 3) * env(int(d * SR), 0.05, 1.3) * 2 + bp(noise(d), 200, 2000) * env(int(d * SR), 0.01, 0.3)
save("rumble", x)
# ruler laid down / pencil on drafting paper
d = 0.5; x = (bp(noise(d), 1500, 6000) * 0.4 + np.sin(2 * np.pi * 420 * t_(d)) * 0.6) * env(int(d * SR), 0.001, 0.06); save("ruler", x)
d = 2.2; t = t_(d); x = bp(noise(d), 2500, 8000) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 2.2 * t))); save("pencil-line", fade(x, 0.05, 0.3), 0.5)
# clay pot tap (hollow) and set down on wood
d = 0.9; t = t_(d); x = sum(np.sin(2 * np.pi * f * t) * a for f, a in ((310, 1), (690, .5), (1240, .25))) * env(len(t), 0.001, 0.18) + bp(noise(d), 200, 2000) * env(len(t), 0.0005, 0.02)
save("clay", x)
d = 0.6; t = t_(d); x = (np.sin(2 * np.pi * 120 * t) + bp(noise(d), 150, 1200)) * env(len(t), 0.001, 0.07); save("set-down", x)
# a coin dropped into a tin (cents / price), a cash tick
d = 1.0; t = t_(d); x = sum(np.sin(2 * np.pi * f * t) * np.exp(-t / dc) for f, dc in ((2350, .25), (3900, .15), (5200, .1))); save("coin", x, 0.6)
# map pen: a quick ink line squeak
d = 0.8; t = t_(d); f = 900 + 500 * t; x = bp(noise(d), 1500, 5000) * 0.5 + np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.05; save("marker", fade(x, 0.02, 0.2), 0.4)
# water rising (low swell)
d = 5.0; t = t_(d); x = lp(noise(d), 400) * np.minimum(1, t / 3) + bp(noise(d), 400, 1500) * 0.3 * np.minimum(1, t / 4)
save("swell", fade(x, 0.2, 1.0), 0.7)
# camera flash pop (press cameras, 1966)
d = 0.7; t = t_(d); x = bp(noise(d), 1000, 8000) * env(len(t), 0.0005, 0.03) + np.sin(2 * np.pi * 2200 * t) * np.exp(-t / 0.2) * 0.2; save("flashbulb", x, 0.7)
# teleprinter news bell
d = 1.2; t = t_(d); x = np.sin(2 * np.pi * 1760 * t) * np.exp(-t / 0.4) + np.sin(2 * np.pi * 2640 * t) * np.exp(-t / 0.25) * 0.4; save("newsbell", x, 0.6)
# lantern click-on with a tiny hum
d = 1.0; x = np.zeros(int(d * SR)); place(x, bp(noise(0.05), 1500, 7000) * env(int(0.05 * SR), 0.0005, 0.01), 0)
place(x, np.sin(2 * np.pi * 120 * t_(0.9)) * 0.05 * np.minimum(1, t_(0.9) / 0.2), 0.05); save("lantern", x, 0.6)
