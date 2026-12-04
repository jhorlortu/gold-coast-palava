# Edition 7 sound effects and score beds, synthesized in code (house rule: never ElevenLabs). Seeded noise only.
# Writes ed7/media/sfx/*.wav and ed7/media/music/*.wav (48 kHz).
import os, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000
SFX = "/home/user/gcp/ed7/media/sfx"; MUS = "/home/user/gcp/ed7/media/music"
os.makedirs(SFX, exist_ok=True); os.makedirs(MUS, exist_ok=True)
rng = np.random.default_rng(7)
t_ = lambda d: np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'highpass', fs=SR, output='sos'), x)
def env(n, a, r):
    e = np.ones(n); A = int(a * SR); e[:A] = np.linspace(0, 1, A) if A else 1
    e *= np.exp(-np.arange(n) / (r * SR)); return e
def save(dirn, name, x, peak=0.89, stereo=False):
    x = np.asarray(x, np.float64); x = x / (np.abs(x).max() + 1e-9) * peak
    if stereo and x.ndim == 1: x = np.stack([x, x], 1)
    wavfile.write(f"{dirn}/{name}.wav", SR, (x * 32767).astype(np.int16)); print(name, round(len(x) / SR, 2))
def place(buf, x, at):
    i = int(at * SR); j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i]

def drum(f0=170, f1=115, d=0.7, bright=1.0):
    t = t_(d); f = f1 + (f0 - f1) * np.exp(-t / 0.09)
    ph = 2 * np.pi * np.cumsum(f) / SR
    body = (np.sin(ph) + 0.35 * np.sin(2.01 * ph) + 0.15 * np.sin(3.2 * ph)) * env(len(t), 0.002, 0.22)
    slap = bp(noise(d), 900, 4000) * env(len(t), 0.0005, 0.02) * 0.5 * bright
    return body + slap
# talking drum: two hits, the second bent up (the drum "speaks")
x = np.zeros(int(1.4 * SR)); place(x, drum(160, 110), 0); place(x, drum(140, 190, 0.8) * 0.9, 0.42); save(SFX, "talkdrum", x)
save(SFX, "drum-hit", drum(150, 100, 0.6))
# radio tuning: a swept whistle through static, then a click
d = 1.6; t = t_(d); sw = 2 * np.pi * np.cumsum(600 + 2200 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * t + 1))) / SR
x = 0.25 * np.sin(sw) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t)) + 0.6 * bp(noise(d), 1500, 6000) * (1 - 0.6 * t / d)
save(SFX, "radio-tune", x * env(len(t), 0.05, 3))
# 1960s news jingle: four bright vibraphone notes (C E G C') with tremolo
x = np.zeros(int(2.2 * SR))
for k, (f, at) in enumerate([(523.25, 0), (659.25, 0.18), (783.99, 0.36), (1046.5, 0.6)]):
    tt = t_(1.5); n = (np.sin(2 * np.pi * f * tt) + 0.2 * np.sin(2 * np.pi * 4 * f * tt)) * env(len(tt), 0.003, 0.5 if k < 3 else 0.9) * (1 + 0.25 * np.sin(2 * np.pi * 6 * tt))
    place(x, n, at)
x = lp(x, 5000) + 0.03 * bp(noise(2.2), 300, 3000)   # a little valve-radio hiss
save(SFX, "jingle60", x)
# zipper: a run of tiny clicks, accelerating then slowing
x = np.zeros(int(0.9 * SR)); tt = 0.0; k = 0
while tt < 0.8:
    place(x, bp(noise(0.006), 2500, 9000) * np.hanning(int(0.006 * SR)) * (0.6 + 0.4 * rng.random()), tt); tt += 0.006 + 0.012 * abs(np.sin(k / 9)); k += 1
save(SFX, "zipper", x + 0.15 * bp(noise(0.9), 1500, 5000) * np.hanning(int(0.9 * SR)))
# lorry: diesel idle rumble moving off (firing pulses + body noise), 6 s
d = 6; t = t_(d); rate = 11 + 9 * np.clip((t - 1.5) / 3, 0, 1); ph = np.cumsum(rate) / SR
puls = (0.5 + 0.5 * np.sin(2 * np.pi * ph)) ** 6
x = lp(noise(d), 160) * (0.4 + puls) + 0.5 * np.sin(2 * np.pi * np.cumsum(rate * 3.0) / SR) * puls
save(SFX, "lorry", lp(x, 900) * np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 1.2))
# border barrier: a creak up, a clank
d = 1.6; t = t_(d); f = 380 + 260 * t / d + 40 * np.sin(2 * np.pi * 7 * t)
cre = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * bp(noise(d), 300, 2500) * 0.4 * (t < 1.1)
cl = np.zeros(len(t)); place(cl, (np.sin(2 * np.pi * 820 * t_(0.5)) + np.sin(2 * np.pi * 1310 * t_(0.5))) * env(int(0.5 * SR), 0.001, 0.12) + bp(noise(0.5), 1000, 6000) * env(int(0.5 * SR), 0.0005, 0.02), 1.12)
save(SFX, "barrier", bp(cre, 250, 3000) * 0.7 + cl)
# rope pulled tight: stick-slip creaks
x = np.zeros(int(1.2 * SR))
for k in range(9): place(x, bp(noise(0.05), 400 + 60 * k, 1400 + 90 * k) * np.hanning(int(0.05 * SR)), 0.1 + k * 0.11 + 0.02 * rng.random())
save(SFX, "rope", x)
# clinic door creak
d = 1.4; t = t_(d); f = 520 + 180 * np.sin(np.pi * t / d) + 30 * rng.standard_normal(len(t)).cumsum() / SR * 30
save(SFX, "door-creak", bp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (0.6 + 0.4 * np.sin(2 * np.pi * 13 * t)), 400, 3200) * np.hanning(len(t)) ** 0.5)
# tap water into a sink (noise + bubbles)
d = 3.0; x = bp(noise(d), 600, 7000) * 0.4
for k in range(60):
    fb = 600 + 1400 * rng.random(); dd = 0.04; place(x, np.sin(2 * np.pi * (fb + 3000 * t_(dd)) * t_(dd)) * env(int(dd * SR), 0.001, 0.012) * 0.6, rng.random() * (d - 0.1))
save(SFX, "tap-water", x * np.minimum(1, t_(d) / 0.2) * np.minimum(1, (d - t_(d)) / 0.5))
# Apollo "quindar" beep and radio hiss
x = np.zeros(int(0.9 * SR)); place(x, np.sin(2 * np.pi * 2525 * t_(0.25)) * 0.8, 0.05); x += 0.12 * bp(noise(0.9), 400, 3500)
save(SFX, "quindar", x)
# heat / cicadas at the border (high buzz, slow swells)
d = 8; t = t_(d); x = bp(noise(d), 4200, 7000) * (0.4 + 0.6 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.35 * t))) * (0.6 + 0.4 * np.sin(2 * np.pi * 48 * t) ** 2)
save(SFX, "cicadas", x * np.minimum(1, t / 1) * np.minimum(1, (d - t) / 1.5), peak=0.6)
# envelope / paper flick
save(SFX, "envelope", bp(noise(0.35), 1200, 8000) * env(int(0.35 * SR), 0.01, 0.09))
# ledger tally scratch
save(SFX, "tally", bp(noise(0.18), 2000, 9000) * np.hanning(int(0.18 * SR)))
# plane take-off (jet roar rising, passing)
d = 6; t = t_(d); x = bp(noise(d), 200, 5000) * (np.minimum(1, t / 3) ** 2) * np.minimum(1, (d - t) / 1.5) + 0.3 * np.sin(2 * np.pi * np.cumsum(900 + 500 * t / d) / SR) * (t / d)
save(SFX, "jet", lp(x, 3000))

# ---------------- score beds ----------------
def pad(freqs, d, det=0.6, lpf=1800):
    t = t_(d); y = np.zeros(len(t))
    for f in freqs:
        for dv in (-det, 0, det): y += np.sin(2 * np.pi * (f + dv) * t + rng.random() * 6) + 0.3 * np.sin(2 * np.pi * 2 * (f + dv) * t)
    return lp(y, lpf)
# tension (Lead Story bed, per script: low tense percussion with a slow talking-drum pulse), 100 s, 66 bpm
d = 100; t = t_(d); y = pad([55, 82.4, 110, 130.8], d, 0.4, 700) * (0.7 + 0.3 * np.sin(2 * np.pi * t / 17))
beat = 60 / 66
for k in range(int(d / beat)):
    at = k * beat
    if k % 4 == 0: place(y, drum(150, 105, 0.8) * 9, at)
    elif k % 4 == 2: place(y, drum(130, 175, 0.8) * 7, at)          # the bent "talking" note
    if k % 2 == 1: place(y, bp(noise(0.08), 2000, 8000) * env(int(0.08 * SR), 0.001, 0.02) * 2.0, at)   # shaker tick
y *= np.minimum(1, t / 3) * np.minimum(1, (d - t) / 4); save(MUS, "tension", y, peak=0.7, stereo=True)
# border wait: sparse, dry, sorrowful (A minor drone + slow kalimba-like notes), 60 s
d = 60; t = t_(d); y = pad([110, 164.8], d, 0.3, 600) * 0.8
notes = [440, 392, 329.6, 293.7, 329.6, 261.6, 220]
for k in range(int(d / 2.6)):
    f = notes[k % len(notes)]; n = np.sin(2 * np.pi * f * t_(2.4)) * env(int(2.4 * SR), 0.003, 0.7) + 0.4 * np.sin(2 * np.pi * 2.76 * f * t_(2.4)) * env(int(2.4 * SR), 0.002, 0.2)
    place(y, n * 3, 0.8 + k * 2.6)
y *= np.minimum(1, t / 3) * np.minimum(1, (d - t) / 4); save(MUS, "wait", y, peak=0.6, stereo=True)
# reflect (Then v Now / Editor's Note): warm D-major pad, slow chord changes, 90 s
d = 90; t = t_(d); y = np.zeros(len(t))
chords = [[146.8, 185, 220, 293.7], [123.5, 185, 246.9, 293.7], [98, 146.8, 196, 246.9], [110, 164.8, 220, 277.2]]
seg = 7.5
for k in range(int(d / seg) + 1):
    c = pad(chords[k % 4], seg + 3, 0.5, 1400) * np.hanning(int((seg + 3) * SR)); place(y, c, k * seg - 1.5 if k else 0)
y *= np.minimum(1, t / 3) * np.minimum(1, (d - t) / 4); save(MUS, "reflect", y, peak=0.6, stereo=True)
