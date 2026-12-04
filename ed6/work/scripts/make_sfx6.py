# Edition 6 sound effects, synthesized in code (house rule; never ElevenLabs). Writes ed6/media/sfx/*.wav (48 kHz).
#   needle      stylus drops into the groove (thump + surface crackle)       arm       tone arm lifts and returns to rest
#   vinyl       surface crackle bed (loops)                                  cassette  cassette clicks into a deck, play key
#   phone-tap   phone turned over / tapped on the table                      volume    volume-rocker clicks
#   padlock     a heavy padlock snapping shut                                reel      reel-to-reel tape machine spinning
#   prop        a 1950s propeller airliner winding down                       crowd     a big crowd cheering (tarmac, Polo Ground)
#   murmur2     a large outdoor crowd waiting                                 wind      sea wind gusting across an open mic
#   fader       a mixing-desk fader sliding up                                lamp      desk-lamp switch click
#   monitor     a monitor waking (soft electrical hum + tick)                 tap       two fingers tapping a rhythm on wood
#   gsting      the Front Page two-note highlife guitar sting                drone     suspense: a low drone with a slow beat
#   pulse       suspense: a ticking tension pulse (heartbeat-like)           hush      suspense: reversed swell into silence
#   testcard    1950s TV test tone + hum                                      stamp-ink rubber stamp on paper (Adinkra)
#   suspense    a 4 s suspense sting (low hit, string scrape, tail) under dramatic dates
import numpy as np, os, sys, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_music6 import SR, T, bp, lp, hp, rng, env, guitar, midi, write, shellac, NZ
OUT = "/home/user/gcp/ed6/media/sfx"; os.makedirs(OUT, exist_ok=True)
def st(x, d=180): x = np.asarray(x, np.float32); return np.stack([x, np.roll(x, d)], 1)
def norm(x, p=0.8): return (x / max(1e-6, np.abs(x).max()) * p).astype(np.float32)
def noise(n, seed=1): return (rng(seed).random(n) * 2 - 1).astype(np.float32)
def crackle(n, rate=60, seed=2, amp=1.0):
    r = rng(seed); c = np.zeros(n, np.float32); idx = r.integers(0, n, int(n / SR * rate)); c[idx] = (r.random(len(idx)) * 2 - 1)
    c = hp(c, 1200) * 6 + bp(noise(n, seed + 1), 300, 5000) * 0.03
    return c * amp
S = {}
n = int(1.6 * SR); t = T(n)
S["needle"] = st(norm(np.sin(2 * np.pi * 70 * t) * np.exp(-t * 18) * 0.8 + hp(noise(n), 800) * np.exp(-t * 40) * 0.4 + crackle(n, 90, 3) * np.clip(t / 0.1, 0, 1) * 0.5, 0.7))
n = int(1.4 * SR); t = T(n)
arm = bp(noise(n, 4), 500, 3000) * (np.exp(-((t - 0.15) / 0.05) ** 2) * 0.6 + np.exp(-((t - 1.1) / 0.04) ** 2)) + np.sin(2 * np.pi * 180 * t) * np.exp(-((t - 1.12) / 0.02) ** 2) * 0.5
S["arm"] = st(norm(arm, 0.6))
n = int(12 * SR); S["vinyl"] = st(norm(crackle(n, 70, 5) + bp(noise(n, 6), 100, 600) * 0.02 * (1 + np.sin(2 * np.pi * 0.55 * T(n))), 0.5))
n = int(1.2 * SR); t = T(n); c = np.zeros(n, np.float32)
for at, f, g in [(0.05, 2200, 1.0), (0.12, 1500, 0.7), (0.55, 1800, 0.9), (0.62, 900, 0.6)]:
    i = int(at * SR); m = int(0.05 * SR); c[i:i + m] += (np.sin(2 * np.pi * f * T(m)) * np.exp(-T(m) * 120) + hp(noise(m, int(f)), 2000) * np.exp(-T(m) * 150)) * g
c += bp(noise(n, 8), 200, 1200) * np.clip((t - 0.65) / 0.1, 0, 1) * 0.05      # the motor starts
S["cassette"] = st(norm(c, 0.7))
n = int(0.5 * SR); t = T(n)
S["phone-tap"] = st(norm(np.sin(2 * np.pi * 140 * t) * np.exp(-t * 40) + bp(noise(n, 9), 1500, 6000) * np.exp(-t * 60) * 0.6, 0.6))
n = int(0.9 * SR); c = np.zeros(n, np.float32)
for k in range(5): i = int(k * 0.15 * SR); m = int(0.03 * SR); c[i:i + m] += np.sin(2 * np.pi * 3200 * T(m)) * np.exp(-T(m) * 220)
S["volume"] = st(norm(c, 0.45))
n = int(1.6 * SR); t = T(n)
lock = (np.sin(2 * np.pi * 95 * t) * np.exp(-t * 14) * 0.9 + sum(np.sin(2 * np.pi * f * t) * a for f, a in [(1180, .5), (2650, .35), (4100, .2)]) * np.exp(-t * 11)
        + hp(noise(n, 10), 1500) * np.exp(-t * 70) * 0.9)
pre = np.zeros(n, np.float32); m = int(0.04 * SR); pre[:m] = hp(noise(m, 11), 2500) * 0.4
S["padlock"] = st(norm(np.concatenate([pre[:int(0.12 * SR)], lock[:n - int(0.12 * SR)]]), 0.9))
n = int(8 * SR); t = T(n)
reel = bp(noise(n, 12), 300, 2500) * 0.08 * (1 + 0.3 * np.sin(2 * np.pi * 1.6 * t)) + np.sin(2 * np.pi * 50 * t) * 0.03 + np.sin(2 * np.pi * 1.6 * 9 * t) * 0.01
S["reel"] = st(norm(reel * env(n, 0.4, r=0.6), 0.5))
n = int(7 * SR); t = T(n); f0 = 92 * (1 - 0.55 * np.clip(t / 6.0, 0, 1) ** 0.8)
ph = 2 * np.pi * np.cumsum(f0) / SR
prop = (np.sin(ph) * 0.5 + np.sin(2 * ph) * 0.3 + np.sin(4 * ph) * 0.12) * (0.6 + 0.4 * np.sign(np.sin(ph / 2)))
prop = lp(prop.astype(np.float32), 1800) + bp(noise(n, 13), 200, 3000) * 0.15 * (1 - t / 7)
S["prop"] = st(norm(prop * np.clip(1.2 - t / 6.5, 0, 1) * env(n, 0.2, r=0.5), 0.7), 400)
def crowd(n, seed, cheer=True):
    r = rng(seed); t = T(n); x = np.zeros(n, np.float32)
    for k in range(70):                      # many voices: band-limited noise with formant-ish wobble
        f = 300 + r.random() * 900; m = bp(noise(n, seed + k), f, f * 1.8, 1)
        a = 0.5 + 0.5 * np.sin(2 * np.pi * (0.3 + r.random() * 1.2) * t + r.random() * 6)
        x += m * a
    if cheer: x += hp(noise(n, seed + 200), 2500) * 0.4 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.4 * t))   # whistles/hiss of applause
    return x
n = int(8 * SR); S["crowd"] = st(norm(crowd(n, 20) * env(n, 0.5, r=1.5), 0.7), 600)
n = int(12 * SR); S["murmur2"] = st(norm(crowd(n, 40, cheer=False) * env(n, 1.0, r=1.5), 0.45), 600)
n = int(10 * SR); t = T(n); g = 0.3 + 0.7 * np.clip(np.sin(2 * np.pi * 0.17 * t) * np.sin(2 * np.pi * 0.43 * t + 1), 0, 1)
w = bp(noise(n, 50), 150, 1500) * g + lp(noise(n, 51), 90) * g * 2.5          # gusts + the low 'mic buffet'
S["wind"] = st(norm(w * env(n, 1.0, r=1.5), 0.6), 900)
n = int(1.3 * SR); t = T(n)
S["fader"] = st(norm(bp(noise(n, 60), 900, 4000) * np.clip(t / 0.05, 0, 1) * np.clip((1.0 - t) / 0.05, 0, 1) * 0.5 + np.sin(2 * np.pi * 120 * t) * np.exp(-((t - 1.02) / 0.01) ** 2) * 0.6, 0.6))
n = int(0.4 * SR); t = T(n)
S["lamp"] = st(norm(np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 200) + hp(noise(n, 61), 3000) * np.exp(-t * 180) * 0.8 + np.sin(2 * np.pi * 330 * t) * np.exp(-t * 60) * 0.4, 0.6))
n = int(3.0 * SR); t = T(n)
S["monitor"] = st(norm(np.sin(2 * np.pi * 15625 / 2 * t) * 0.02 * np.clip(t / 0.3, 0, 1) + np.sin(2 * np.pi * 100 * t) * 0.15 * np.clip(t / 0.5, 0, 1) + hp(noise(n, 62), 2000) * np.exp(-((t - 0.1) / 0.02) ** 2) * 0.8, 0.45))
n = int(4.0 * SR); c = np.zeros(n, np.float32)       # two-finger taps: a highlife rhythm on wood
for k, at in enumerate([0, 0.375, 0.75, 1.0, 1.375, 1.75, 2.0, 2.375, 2.75, 3.0, 3.375, 3.75]):
    i = int(at * SR); m = int(0.08 * SR); tt = T(m)
    c[i:i + m] += (np.sin(2 * np.pi * (420 + 30 * (k % 2)) * tt) * np.exp(-tt * 55) + bp(noise(m, 70 + k), 1000, 4000) * np.exp(-tt * 120) * 0.4) * (1 if k % 3 == 0 else 0.7)
S["tap"] = st(norm(c, 0.7))
n = int(1.5 * SR); g = np.zeros(n, np.float32)
for at, m_ in [(0.0, 76), (0.18, 79)]:
    i = int(at * SR); x = guitar(midi(m_), 1.3, 0.85, seed=m_); g[i:i + len(x)] += x[:n - i]
S["gsting"] = st(norm(g * env(n, 0.002, r=0.3), 0.7))
n = int(14 * SR); t = T(n)
dr = (np.sin(2 * np.pi * 41.2 * t) * 0.6 + np.sin(2 * np.pi * 61.7 * t) * 0.25 + bp(noise(n, 80), 60, 240) * 0.4) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.25 * t))
dr += np.sin(2 * np.pi * 329.6 * t + 2 * np.sin(2 * np.pi * 0.3 * t)) * 0.03 * np.clip(t / 6, 0, 1)
S["drone"] = st(norm(dr * env(n, 2.0, r=2.5), 0.6), 500)
n = int(12 * SR); c = np.zeros(n, np.float32)
for k in range(int(12 / 0.75)):
    i = int(k * 0.75 * SR); m = int(0.25 * SR); tt = T(m)
    hb = np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 20); c[i:i + m] += hb * (0.6 + 0.4 * k / 16)
    j = i + int(0.22 * SR); c[j:j + m] += hb[:n - j] * 0.55 if j + m <= n else 0
    c[i:i + int(0.02 * SR)] += hp(noise(int(0.02 * SR), 90 + k), 3000) * 0.1
S["pulse"] = st(norm(c, 0.7))
n = int(3.0 * SR); t = T(n)
sw = bp(noise(n, 95), 300, 6000) * (t / 3) ** 3 + np.sin(2 * np.pi * (60 + 500 * (t / 3) ** 2) * t) * (t / 3) ** 4 * 0.4
sw[-int(0.03 * SR):] *= np.linspace(1, 0, int(0.03 * SR))
S["hush"] = st(norm(sw, 0.6))
n = int(4 * SR); t = T(n)
S["testcard"] = st(norm(np.sin(2 * np.pi * 1000 * t) * 0.3 + np.sin(2 * np.pi * 50 * t) * 0.15 + bp(noise(n, 96), 1000, 6000) * 0.05, 0.4))
n = int(0.7 * SR); t = T(n)
S["stamp-ink"] = st(norm(np.sin(2 * np.pi * 85 * t) * np.exp(-t * 25) + bp(noise(n, 97), 300, 2500) * np.exp(-t * 35) * 0.7 + bp(noise(n, 98), 2000, 7000) * np.exp(-((t - 0.12) / 0.03) ** 2) * 0.3, 0.8))
n = int(4.2 * SR); t = T(n)
f = 60 * np.exp(-t * 2) + 30
hit = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.1) * 0.9
scrape = bp(noise(n, 99), 900, 2600) * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * t)) * np.clip((t - 0.2) / 1.2, 0, 1) * np.exp(-np.clip(t - 1.6, 0, 9) * 1.3) * 0.35
tail = sum(np.sin(2 * np.pi * fr * t + i) for i, fr in enumerate([233, 277, 349])) * np.exp(-t * 0.9) * 0.08
S["suspense"] = st(norm(hit + scrape + tail, 0.85), 300)

for k, v in S.items():
    write(f"{OUT}/{k}.wav", v); print(f"{k:10} {len(v)/SR:5.2f}s")
