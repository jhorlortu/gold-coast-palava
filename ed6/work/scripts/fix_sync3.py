# Third sync pass (Edition 6): the verifier's own onsets (voice after >=0.15 s silence, on the placed voice track) whose
# nearest caption reveal is more than 0.06 s off: move the word that reveals there so it starts at the onset - 0.02 s.
# Works through timeline.json (final time <-> source time), writes transcript.json in place.
import json, subprocess, numpy as np
W = '/home/user/gcp/ed6/work'; SR = 16000
plan = json.load(open(f'{W}/timeline.json')); TOTAL = plan['total']
vo = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', '/home/user/gcp/ed6/src/vo_final.wav', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32)
track = np.zeros(int(TOTAL * SR) + SR, np.float32); vp = [p for p in plan['parts'] if p['kind'] == 'vo']
for p in vp:
    a, b = int(p['vo_in'] * SR), int(p['vo_out'] * SR); t = int(round(p['T0'] * SR)); seg = vo[a:b]; track[t:t + len(seg)] += seg
env = lambda x: np.sqrt(np.convolve(x ** 2, np.ones(160) / 160, 'same')[::160] + 1e-9)
rms = env(track); thr = np.percentile(rms[rms > 1], 20) * 2.5; on = rms > thr
onsets = [j / 100 for j in range(15, len(on) - 5) if on[j] and on[j:j + 5].all() and not on[j - 15:j].any()]
def toF(s):
    for p in vp:
        if p['vo_in'] <= s < p['vo_out']: return p['T0'] + s - p['vo_in'], p
    return None, None
TR = json.load(open(f'{W}/transcript.json')); WD = [w for s in TR['segments'] for w in s['words']]
F = [toF(w['s']) for w in WD]
moved = 0
for o in onsets:
    c = [(abs(f - o), i) for i, (f, p) in enumerate(F) if f is not None and abs(f - o) < 0.6]
    if not c: continue
    d, i = min(c)
    if d <= 0.06: continue
    p = F[i][1]; new = p['vo_in'] + (o - 0.02 - p['T0'])
    lo = WD[i - 1]['s'] + 0.05 if i else 0; hi = WD[i]['e'] - 0.05
    new = min(max(new, lo), hi)
    if i and WD[i - 1]['e'] > new: WD[i - 1]['e'] = new
    print(f"{o:8.2f}  '{WD[i]['w'].strip()}'  {WD[i]['s']:.3f} -> {new:.3f}")
    WD[i]['s'] = round(new, 3); F[i] = toF(WD[i]['s']); moved += 1
json.dump(TR, open(f'{W}/transcript.json', 'w'), ensure_ascii=False)
print('moved', moved)
