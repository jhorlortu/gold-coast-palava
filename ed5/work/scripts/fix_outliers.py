# Fix caption outliers found by verify_sync: snap the word whose caption reveal is >0.1 s off its voice onset to
# (onset - 0.02 s) in transcript.json. Uses the same onset detector as verify_sync.
import json, subprocess, numpy as np
W = '/home/user/gcp/ed5/work'; SR = 16000
plan = json.load(open(f'{W}/timeline.json')); TOTAL = plan['total']
vo_parts = [p for p in plan['parts'] if p['kind'] == 'vo']
dec = lambda f: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32)
vo = dec('/home/user/gcp/ed5/src/vo.mp3'); track = np.zeros(int(TOTAL * SR) + SR, np.float32)
for p in vo_parts:
    a, b = int(p['vo_in'] * SR), int(p['vo_out'] * SR); t = int(round(p['T0'] * SR)); seg = vo[a:b]; track[t:t + len(seg)] += seg
env = lambda x: np.sqrt(np.convolve(x ** 2, np.ones(160) / 160, 'same')[::160] + 1e-9)
rms = env(track); thr = np.percentile(rms[rms > 1], 20) * 2.5; on = rms > thr
onsets = [j / 100 for j in range(15, len(on) - 5) if on[j] and on[j:j + 5].all() and not on[j - 15:j].any()]
ts = lambda s: (lambda h, m, x: int(h) * 3600 + int(m) * 60 + float(x))(*s.split(':'))
reveal = np.array(sorted({ts(l.split(',', 9)[1]) for l in open(f'{W}/subs.ass') if l.startswith('Dialogue:')}))
def tovo(T):
    for p in vo_parts:
        if p['T0'] - 0.001 <= T < p['T0'] + p['dur'] + 0.001: return p['vo_in'] + (T - p['T0'])
tr = json.load(open(f'{W}/transcript.json')); words = [w for s in tr['segments'] for w in s['words']]
n = 0
for o in onsets:
    k = np.argmin(abs(reveal - o)); d = reveal[k] - o
    if abs(d) <= 0.1 or abs(d) >= 0.6: continue
    rv, ov = tovo(reveal[k]), tovo(o)
    if rv is None or ov is None: continue
    w = min(words, key=lambda w: abs(w['s'] - rv))
    if abs(w['s'] - rv) > 0.15: print('no word near', o); continue
    new = round(ov - 0.02, 3)
    print(f"T={o:7.2f} err {d:+.2f}  '{w['w'].strip()}' s {w['s']} -> {new}")
    w['s'] = new; w['e'] = max(w['e'], new + 0.05); n += 1
json.dump(tr, open(f'{W}/transcript.json', 'w'), indent=1); print('fixed', n)
