# Snap caption reveals that start late after a pause to the measured voice onset (Whisper misplaces some post-pause
# word starts by 0.1-0.35 s). Rewrites subs.ass in place: the reveal and the end of the event before it move together.
import json, re, subprocess, numpy as np
W = '/home/user/gcp/ed10/work'; SR = 16000
plan = json.load(open(f'{W}/timeline.json'))
vo = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', '/home/user/gcp/ed10/src/vo_final_pad.wav', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32)
track = np.zeros(int(plan['total'] * SR) + SR, np.float32)
for p in plan['parts']:
    if p['kind'] != 'vo': continue
    a, b = int(p['vo_in'] * SR), int(p['vo_out'] * SR); t = int(round(p['T0'] * SR)); s = vo[a:b]; track[t:t + len(s)] += s
rms = np.sqrt(np.convolve(track ** 2, np.ones(160) / 160, 'same')[::160] + 1e-9)
thr = np.percentile(rms[rms > 1], 20) * 2.5; on = rms > thr
onsets = [j / 100 for j in range(15, len(on) - 5) if on[j] and on[j:j + 5].all() and not on[j - 15:j].any()]
ts = lambda s: (lambda h, m, x: int(h) * 3600 + int(m) * 60 + float(x))(*s.split(':'))
fmt = lambda x: f"{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}"
lines = open(f'{W}/subs.ass').read().split('\n')
starts = sorted({ts(l.split(',', 9)[1]) for l in lines if l.startswith('Dialogue:')})
move = {}
for o in onsets:
    r = min(starts, key=lambda x: abs(x - o)); e = r - o
    if 0.06 < e < 0.4: move[fmt(r)] = fmt(round(o, 2))
out = []
for l in lines:
    if l.startswith('Dialogue:'):
        f = l.split(',', 9); f[1] = move.get(f[1], f[1]); f[2] = move.get(f[2], f[2]); l = ','.join(f)
    out.append(l)
open(f'{W}/subs.ass', 'w').write('\n'.join(out)); print(len(move), 'reveals snapped')
