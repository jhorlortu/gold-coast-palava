# Edition 5 v3 sound (seeded, synthesized):
#  shot-echo.wav  one rifle shot on an open range: hard crack, blast, low thump, saturated so it reads loud, then the
#                 echo coming back off the hills in three slaps and a long tail
#  volley2.wav    a firing squad: five rifles on one command (spread ~45 ms) with the same range echo
#  rain-soft.wav  natural rain: thousands of drops, very little hiss (12 s, loopable)
#  score-sorrow.wav   slow string pad in A minor (Am–F–Dm–E, 6 s per chord), low cello line, soft high violin; 96 s
#  score-tension.wav  low drone with a slow heartbeat pulse and a tremolo high cluster; 60 s
import numpy as np, wave, os
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; OUT = '/home/user/gcp/ed5/media/sfx'; rng = np.random.default_rng(1983)
def save(n, x, peak=0.95, stereo=None):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    with wave.open(os.path.join(OUT, n), 'wb') as w:
        if stereo is None: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
        else:
            st = np.stack([x, stereo / (np.max(np.abs(stereo)) + 1e-9) * peak], 1); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lpf(x, f, o=4): return sosfilt(butter(o, f, 'lowpass', fs=SR, output='sos'), x)
def hpf(x, f, o=2): return sosfilt(butter(o, f, 'highpass', fs=SR, output='sos'), x)
t = lambda d: np.arange(int(SR * d)) / SR

def dry_shot():
    tt = t(0.6); n = rng.standard_normal(len(tt))
    crack = hpf(n, 2000) * np.exp(-tt * 900) * 3.0
    blast = bp(n, 250, 5000) * np.exp(-tt * 45) * 1.6
    thump = np.sin(2 * np.pi * (95 - 40 * tt) * tt) * np.exp(-tt * 18) * 1.4
    x = crack + blast + thump
    return np.tanh(x * 2.2) / np.tanh(2.2)            # saturate: loud, dense, still sharp
def range_echo(dry, d=4.0, big=1.0):
    out = np.zeros(int(SR * d)); out[:len(dry)] += dry
    for delay, g, cut in [(0.31, 0.42, 3500), (0.68, 0.28, 2500), (1.15, 0.17, 1800), (1.7, 0.09, 1400)]:
        e = lpf(dry, cut) * g * big; i = int(delay * SR); out[i:i + len(e)] += e[:len(out) - i]
    tail_t = t(d); ir = rng.standard_normal(len(tail_t)) * np.exp(-tail_t * 1.6); ir[:int(0.12 * SR)] = 0
    out += lpf(fftconvolve(dry, ir)[:len(out)], 2200) * 0.012 * big
    return out
save('shot-echo.wav', range_echo(dry_shot(), 4.5, 1.25))
V = np.zeros(int(SR * 0.2))
for off in np.sort(rng.uniform(0, 0.045, 5)):
    s = dry_shot() * rng.uniform(.75, 1); i = int(off * SR); V = np.pad(V, (0, max(0, i + len(s) - len(V)))); V[i:i + len(s)] += s
save('volley2.wav', range_echo(np.tanh(V * 0.9), 4.5, 1.0))

# natural rain: drops of many sizes, each a tiny resonant tick; very low broadband bed
D = 12.0; N = int(SR * D); r = np.zeros(N)
for p in rng.uniform(0, D, 9000):
    i = int(p * SR); L = 600; f = rng.uniform(1500, 7000); a = rng.uniform(.05, .5) ** 1.5
    k = np.arange(min(L, N - i)); r[i:i + len(k)] += a * np.sin(2 * np.pi * f * k / SR) * np.exp(-k / rng.uniform(40, 160))
bed = lpf(rng.standard_normal(N), 900) * 0.04
x = bp(r, 800, 9000) + bed; f_ = int(SR * 0.8); x[:f_] *= np.linspace(0, 1, f_); x[-f_:] *= np.linspace(1, 0, f_)
save('rain-soft.wav', x, 0.7)

# --- score ---------------------------------------------------------------------------------------------------------
def note(f, d, amp=1.0, att=1.6, rel=2.2, bright=2400, vib=4.8, voices=4):
    tt = t(d); y = np.zeros_like(tt)
    for v in range(voices):
        det = 1 + (v - (voices - 1) / 2) * 0.004; ph = rng.uniform(0, 2 * np.pi)
        fm = f * det * (1 + 0.0035 * np.sin(2 * np.pi * (vib + v * 0.3) * tt + ph))
        phase = 2 * np.pi * np.cumsum(fm) / SR
        y += sum(np.sin(k * phase) / k for k in range(1, 12))   # band-limited saw
    env = np.minimum(1, tt / att) * np.minimum(1, (d - tt) / rel).clip(0)
    return lpf(y * env, bright, 2) * amp / voices
mid = lambda n: 440 * 2 ** ((n - 69) / 12)
def place(buf, x, at):
    i = int(at * SR); buf[i:i + len(x)] += x[:len(buf) - i]
def hall(x, wet=0.35, d=3.2):
    tt = t(d); ir = rng.standard_normal(len(tt)) * np.exp(-tt * 1.9); ir[:int(0.03 * SR)] = 0
    w = fftconvolve(x, ir)[:len(x)]; return x + lpf(w, 3000) / (np.max(np.abs(w)) + 1e-9) * np.max(np.abs(x)) * wet
CH = [([57, 60, 64, 69], 45), ([53, 57, 60, 65], 41), ([50, 57, 62, 65], 38), ([52, 56, 59, 64], 40)]   # Am F Dm E
L = 96.0; S = np.zeros(int(SR * L)); C = 6.0
melody = [76, 74, 72, 71, 72, 74, 72, 69, 77, 76, 74, 76, 72, 71, 69, 68]
for k in range(int(L / C)):
    notes, bass = CH[k % 4]; at = k * C
    for n in notes: place(S, note(mid(n), C + 2.0, 0.55, bright=1800), at)
    place(S, note(mid(bass - 12), C + 2.0, 0.8, bright=700, voices=3), at)
    if k >= 4: place(S, note(mid(melody[k % 16]), C + 1.5, 0.35 if k < 8 else 0.45, att=2.2, bright=3200, vib=5.5, voices=3), at + 0.5)
S = hall(S, 0.45); fade = int(SR * 3); S[:fade] *= np.linspace(0, 1, fade); S[-fade:] *= np.linspace(1, 0, fade)
save('score-sorrow.wav', S, 0.8)
# tension: drone on A1+E2, heartbeat every 1.1 s, tremolo cluster (A5 Bb5 E6) swelling
L = 60.0; T = np.zeros(int(SR * L)); tt = t(L)
T += note(mid(33), L, 1.0, att=4, rel=4, bright=300, voices=3) + note(mid(40), L, 0.6, att=6, rel=4, bright=400, voices=3)
hb = np.zeros_like(tt)
for b in np.arange(2.0, L - 2, 1.1):
    for dd, a in [(0, 1.0), (0.22, 0.6)]:
        i = int((b + dd) * SR); k = np.arange(int(0.25 * SR)); hb[i:i + len(k)] += a * np.sin(2 * np.pi * 52 * k / SR) * np.exp(-k / (0.05 * SR))
T += hb * 0.9 * np.minimum(1, tt / 10)
trem = sum(note(mid(n), L, 0.25, att=8, rel=5, bright=5000, voices=2) for n in [81, 82, 88]) * (0.55 + 0.45 * np.sin(2 * np.pi * 7 * tt))
T += trem * (0.3 + 0.7 * (0.5 - 0.5 * np.cos(2 * np.pi * tt / 30)))
T = hall(T, 0.3); fade = int(SR * 3); T[:fade] *= np.linspace(0, 1, fade); T[-fade:] *= np.linspace(1, 0, fade)
save('score-tension.wav', T, 0.8)
print('ok')
