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
SIL = -50
while i < n:
    if c[i]:
        j = i
        while j < n and c[j]: j += 1
        d = (j - i) / 100
        pre = db[max(0,i-4):i].min() if i else -99; post = db[j:j+4].min() if j < n else -99
        pre_sil, post_sil = pre <= SIL, post <= SIL
        pre_sp = db[max(0,i-6):i].max() > -30; post_sp = db[j:j+6].max() > -30
        ok = False
        if 0.07 <= d <= 0.9:
            if pre_sil and post_sp: ok = d >= 0.18                      # inhale before a phrase
            elif pre_sil and post_sil: ok = d >= 0.14                        # isolated sniff / breath
            elif pre_sp and post_sil: ok = d >= 0.25                     # long exhale (short ones are word tails)
        if ok: runs.append((i/100, j/100, d))
        i = j
    else: i += 1
# merge chains of runs separated by < 60 ms (a breath that dips in the middle)
g = np.ones(len(x), np.float32); att = 10 ** (-32/20); ramp = int(0.012*SR)
for a, b, d in runs:
    s, e = int(a*SR) - ramp, int(b*SR) + ramp
    env = np.full(e - s, att, np.float32); env[:ramp] = np.linspace(1, att, ramp); env[-ramp:] = np.linspace(att, 1, ramp)
    g[s:e] = np.minimum(g[s:e], env)
y = x * g
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-c:a","pcm_f32le",dst],input=y.astype(np.float32).tobytes(),check=True)
json.dump([{"at":round(a,2),"dur":round(d,2)} for a,b,d in runs], open("breaths.json","w"), indent=0)
print(len(runs), "breaths attenuated;", round(sum(d for _,_,d in runs),1), "s total")
for a,b,d in runs: print(f"  {a:7.2f} +{d:.2f}s")
