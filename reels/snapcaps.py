# Snap reel caption words that start after a pause to the measured voice onset (Whisper misplaces some
# post-pause word starts by 0.1-0.2 s). usage: python3 -I snapcaps.py <reel> <edition-vo.wav>
import json, subprocess, sys, numpy as np
D = f"/home/user/gcp/reels/{sys.argv[1]}"; R = json.load(open(f"{D}/reel.json")); SR = 16000
vo = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[2],'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)
track = np.zeros(int(R['total']*SR)+SR, np.float32)
for p in R['pieces']:
    a,b = int(p['vo_in']*SR), int(p['vo_out']*SR); t = int(round(p['T0']*SR)); s = vo[a:b]; track[t:t+len(s)] += s
rms = np.sqrt(np.convolve(track**2, np.ones(160)/160, 'same')[::160] + 1e-9)
thr = np.percentile(rms[rms>1],20)*2.5; on = rms>thr
onsets = [j/100 for j in range(15,len(on)-5) if on[j] and on[j:j+5].all() and not on[j-15:j].any()]
words = [(c, w) for c in R['captions'] for w in c['words']]
n = 0
for o in onsets:
    c, w = min(words, key=lambda cw: abs(cw[1]['t'] - o))
    e = w['t'] - o
    if 0.05 < abs(e) < 0.35:
        print(f"  {w['w']:>12} {w['t']:7.2f} -> {o:7.2f}"); w['t'] = round(o, 3); n += 1
        if c['words'][0] is w: c['T0'] = round(o, 3)
for c in R['captions']:   # keep word order monotonic
    for a, b in zip(c['words'], c['words'][1:]): b['t'] = max(b['t'], round(a['t'] + 0.04, 3))
json.dump(R, open(f"{D}/reel.json", "w"), indent=1); print(n, "words snapped")
