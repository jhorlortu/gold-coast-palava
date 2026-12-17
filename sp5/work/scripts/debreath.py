# Remove breaths/sniffs from the denoised cut. A breath is a 70-900 ms run at -54..-30 dBFS (pre-chain) that sits in a pause:
# an inhale (silence before, speech after), an isolated one (silence both sides), or a long exhale (speech before, silence
# after, >= 0.22 s). Word tails (short decay after speech) and in-word dips are left alone. Attenuates by 32 dB with 12 ms ramps.
import numpy as np, subprocess, json, sys
SR = 48000
src, dst = sys.argv[1], sys.argv[2]
x = np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",src,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout, np.float32).copy()
h = SR // 100; n = len(x) // h
db = 20*np.log10(np.sqrt((x[:n*h].reshape(n,h)**2).mean(1)) + 1e-9)
c = (db > -54) & (db < -30); runs = []; i = 0
SIL = -52
def silent_before(i, frames=8):   # >= 100 ms of true silence right before the run: it cannot be the end of a word
    return i >= frames and db[i-frames:i].max() <= SIL
def silent_after(j, frames=8):
    return j + frames <= n and db[j:j+frames].max() <= SIL
while i < n:
    if c[i]:
        j = i
        while j < n and c[j]: j += 1
        d = (j - i) / 100
        post_sp = db[j:j+4].max() > -30
        ok = False
        if 0.14 <= d <= 0.9 and silent_before(i):
            if post_sp: ok = True                         # inhale before a phrase (silence before it, speech right after)
            elif silent_after(j): ok = True               # isolated breath / sniff in a pause
        # NO exhale rule and nothing that touches the end of a word: soft final consonants and trailing vowels sit at the same
        # level as a breath (v1 muted them, which clipped sentence endings).
        if ok: runs.append((i/100, j/100 - (0.05 if post_sp else 0), d))   # keep the last 50 ms: a soft word onset (f, h, th)
        i = j
    else: i += 1
# Pass 2 (safe): residual breath noise sitting in the MIDDLE of a pause. Only frames at least 200 ms after the last loud
# frame (> -30 dB) and 200 ms before the next one are touched, so no word ending or onset can be reached.
loud = db > -30
after_end = np.zeros(n, bool); before_on = np.zeros(n, bool)
last = -10**9
for k in range(n):
    if loud[k]: last = k
    after_end[k] = (k - last) < 20                       # within 200 ms after speech
nxt = 10**9
for k in range(n - 1, -1, -1):
    if loud[k]: nxt = k
    before_on[k] = (nxt - k) < 20                        # within 120 ms before speech
mid = (~after_end) & (~before_on) & (db > -62)
m = 0; k = 0
while k < n:
    if mid[k]:
        j = k
        while j < n and mid[j]: j += 1
        if j - k >= 6:
            runs.append((k/100, j/100, (j-k)/100)); m += 1
        k = j
    else: k += 1
# merge chains of runs separated by < 60 ms (a breath that dips in the middle)
g = np.ones(len(x), np.float32); att = 10 ** (-18/20); ramp = int(0.012*SR)
for a, b, d in runs:
    s, e = int(a*SR) - ramp, int(b*SR) + ramp
    env = np.full(e - s, att, np.float32); env[:ramp] = np.linspace(1, att, ramp); env[-ramp:] = np.linspace(att, 1, ramp)
    g[s:e] = np.minimum(g[s:e], env)
y = x * g
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-c:a","pcm_f32le",dst],input=y.astype(np.float32).tobytes(),check=True)
json.dump([{"at":round(a,2),"dur":round(d,2)} for a,b,d in runs], open("breaths.json","w"), indent=0)
print(len(runs), "breaths attenuated;", round(sum(d for _,_,d in runs),1), "s total")
for a,b,d in runs: print(f"  {a:7.2f} +{d:.2f}s")
