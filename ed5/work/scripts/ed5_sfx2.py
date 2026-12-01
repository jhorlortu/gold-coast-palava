# Edition 5 revision effects (seeded, synthesized): jeep engine (loopable), muffled wordless voices inside the moving
# car, a firing-squad volley with range echo, a single far shot, 16 mm projector clatter, open-range night wind.
import numpy as np, wave, os
SR = 48000; OUT = '/home/user/gcp/ed5/media/sfx'; rng = np.random.default_rng(82)
def save(n, x, peak=0.89):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    with wave.open(os.path.join(OUT, n), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
def onepole(x, a):
    from scipy.signal import lfilter
    return lfilter([a], [1, a - 1], x)
from scipy.signal import butter, sosfilt, fftconvolve
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lpf(x, f, o=4): return sosfilt(butter(o, f, 'lowpass', fs=SR, output='sos'), x)
def hpf(x, f, o=2): return sosfilt(butter(o, f, 'highpass', fs=SR, output='sos'), x)
t = lambda d: np.arange(int(SR * d)) / SR
def edges(x, a=0.3, b=0.3):
    i, o = int(SR * a), int(SR * b); x[:i] *= np.linspace(0, 1, i); x[-o:] *= np.linspace(1, 0, o); return x

# --- jeep engine: 4-cylinder firing pulses ~ 2400 rpm wobbling, gearbox whine, tyre/road noise, body rattle
D = 12.0; tt = t(D)
rpm = 2300 + 180 * np.sin(2 * np.pi * 0.11 * tt) + 90 * np.sin(2 * np.pi * 0.37 * tt + 1)
fire = rpm / 60 * 2                                  # firing frequency (4 cyl, 4 stroke)
ph = 2 * np.pi * np.cumsum(fire) / SR
pulses = np.maximum(0, np.sin(ph)) ** 6 * (1 + 0.15 * rng.standard_normal(len(tt)))
eng = lpf(pulses, 420) * 1.0 + 0.25 * lpf(np.sin(ph / 2), 120)
whine = 0.05 * np.sin(np.cumsum(2 * np.pi * fire * 5.3) / SR)
road = 0.35 * bp(rng.standard_normal(len(tt)), 80, 900)
bumps = np.zeros_like(tt)
for p in rng.uniform(0, D, 40):
    i = int(p * SR); L = 2400; bumps[i:i + L] += rng.uniform(.2, .7) * np.exp(-np.arange(min(L, len(bumps) - i)) / 300) * rng.standard_normal(min(L, len(bumps) - i))
x = eng + whine + road + 0.3 * bp(bumps, 200, 2000)
save('jeep-engine.wav', edges(x, 0.6, 0.6))

# --- muffled wordless voices in the car: 4 talkers, glottal pulses through moving vowel formants, syllable rhythm,
# then the car body: everything above ~550 Hz is gone, so no words can be made out.
D = 12.0; tt = t(D); voices = np.zeros_like(tt)
for k, (f0, rate, start) in enumerate([(110, 3.6, 0.2), (95, 3.1, 2.6), (180, 4.0, 5.1), (130, 3.4, 7.4)]):
    pitch = f0 * (1 + 0.12 * np.sin(2 * np.pi * 0.6 * tt + k) + 0.05 * np.sin(2 * np.pi * 2.3 * tt + 2 * k))
    phs = np.cumsum(2 * np.pi * pitch / SR)
    glot = (np.mod(phs, 2 * np.pi) / (2 * np.pi)) ** 3 - 0.25
    # syllables: smooth on/off gates at the talker's rate, phrases of 1.5–3.5 s with pauses
    syl = (0.5 + 0.5 * np.sin(2 * np.pi * rate * tt + rng.uniform(0, 6))) ** 2
    gate = np.zeros_like(tt); s = start
    while s < D:
        L = rng.uniform(1.5, 3.5); a, b = int(s * SR), int(min(D, s + L) * SR); gate[a:b] = 1; s += L + rng.uniform(1.2, 3.5)
    gate = onepole(gate, 0.0008)
    v = bp(glot, 250, 750) + 0.6 * bp(glot, 900, 1300)
    voices += v * syl * gate * (0.7 if k == 2 else 1.0)
laugh = np.zeros_like(tt)
muff = lpf(voices, 520, 6)
save('car-voices.wav', edges(muff, 0.5, 0.8))

# --- one rifle shot: supersonic crack + muzzle boom + open-range echo (no walls: a long thin tail)
def shot(d=2.6, room=1.0):
    tt = t(d); n = rng.standard_normal(len(tt))
    crack = hpf(n, 1500) * np.exp(-tt * 260)
    boom = lpf(n, 300) * np.exp(-tt * 22) * 2.2
    body = bp(n, 300, 2500) * np.exp(-tt * 60)
    dry = crack + boom + body
    ir_t = t(1.8); ir = rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 3.2) * room
    ir[:int(0.09 * SR)] = 0                              # first reflection from the treeline arrives late
    wet = lpf(fftconvolve(dry, ir)[:len(tt)], 2500) * 0.025
    return dry + wet
save('shot-far.wav', lpf(shot(3.0), 2200) * 0.6 + 0.0)
# firing squad: five rifles, fired on one command, spread over ~70 ms
V = np.zeros(int(SR * 3.4))
for k, off in enumerate(np.sort(rng.uniform(0, 0.07, 5))):
    s_ = shot(3.2); i = int(off * SR); V[i:i + len(s_)] += s_[:len(V) - i] * rng.uniform(.7, 1)
save('volley.wav', V, 0.97)

# --- 16 mm projector: shutter clatter at 24 fps, motor hum, sprocket ticks
D = 6.0; tt = t(D)
clat = np.zeros_like(tt)
for f_ in range(int(D * 24)):
    i = int(f_ / 24 * SR); L = 500; clat[i:i + L] += np.exp(-np.arange(min(L, len(clat) - i)) / 60) * rng.standard_normal(min(L, len(clat) - i)) * (0.8 + 0.4 * (f_ % 2))
hum = 0.4 * np.sin(2 * np.pi * 50 * tt) + 0.2 * np.sin(2 * np.pi * 100 * tt)
save('projector.wav', edges(bp(clat, 600, 6000) + 0.5 * hum + 0.08 * bp(rng.standard_normal(len(tt)), 2000, 8000), 0.2, 0.4))

# --- open-range night wind (soft, for the silence before the shots)
D = 8.0; tt = t(D); n = rng.standard_normal(len(tt))
wind = bp(n, 150, 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * tt) ** 2)
crick = sum(0.05 * np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 9 * tt) > 0.6) * (np.sin(2 * np.pi * 0.5 * tt + j) > 0.3) for j in range(2))
save('range-night.wav', edges(wind + crick, 1.0, 1.0), 0.6)
print('ok')
