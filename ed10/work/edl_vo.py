# Section spans in the master (unpadded time, like Ed8's edl_vo.json): global difflib alignment of vo_spoken.txt
# against Whisper on the padded master; first/last matched word of each section, minus the 0.5 s pad.
import json, re, difflib
RAW = json.load(open('transcript_raw.json')); WH = [w for s in RAW['segments'] for w in s['words']]
TXT, cur = {}, None
for l in open('vo_spoken.txt'):
    if l.startswith('# '): continue
    if l.startswith('## '): cur = l[3:].strip(); TXT[cur] = ''; continue
    if cur: TXT[cur] += ' ' + l.strip()
n = lambda x: re.sub(r'[^a-z0-9]', '', x.lower())
toks = [(sid, t) for sid, s in TXT.items() for t in s.split()]
sm = difflib.SequenceMatcher(None, [n(t) for _, t in toks], [n(w['w']) for w in WH], autojunk=False)
tm = {}
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == 'equal':
        for q in range(i2 - i1): tm[i1 + q] = (WH[j1 + q]['s'], WH[j1 + q]['e'])
out = []
for sid in TXT:
    idx = [i for i, (s, _) in enumerate(toks) if s == sid and i in tm]
    a = tm[idx[0]][0] - 0.5; b = tm[idx[-1]][1] - 0.5
    first = [i for i, (s, _) in enumerate(toks) if s == sid]
    print(f'{sid:12} {a:7.2f} {b:7.2f}  first matched idx +{idx[0]-first[0]}  last -{first[-1]-idx[-1]}')
    out.append({'section': sid, 'out_start': round(max(0, a - 0.05), 3), 'out_dur': round(b - a + 0.1, 3)})
json.dump(out, open('edl_vo.json', 'w'), indent=1)

# Ed10: Whisper stretches edge words ("my" over the pause, "Letters" heard as "us", "crosh" unmatched). Set every
# section edge from voice energy: start = onset of the voiced run at/before the first word, end = end of the voiced
# run at/after the last word (silence = 0.15 s below threshold). vo_in/vo_out in plan.py then land 0.08 s outside.
import numpy as np
p = np.fromfile('vo16k.raw', np.int16).astype(np.float32)
rms = np.sqrt(np.convolve(p ** 2, np.ones(160) / 160, 'same')[::160] + 1e-9); thr = np.percentile(rms[rms > 1], 20) * 2.5
on = rms > thr
def onset(t):   # walk back to 0.15 s of silence
    i = int(t * 100)
    while i > 15 and on[i - 15:i].any(): i -= 1
    while i < len(on) - 1 and not on[i]: i += 1
    return i / 100
def offset(t):
    i = int(t * 100)
    while i < len(on) - 15 and on[i:i + 15].any(): i += 1
    while i > 0 and not on[i - 1]: i -= 1
    return i / 100
EDGE = {'letters': (668.40, None), 'dispatch': (None, 712.92), 'welcome': (38.9, None)}   # first/last word (padded time) where Whisper was unsure
fixed = []
for r in out:
    a = r['out_start'] + 0.5 + 0.05; b = a + r['out_dur'] - 0.1
    ea, eb = EDGE.get(r['section'], (None, None))
    s0 = onset(ea or a + 0.05); s1 = offset(eb or b - 0.05)
    fixed.append({'section': r['section'], 'out_start': round(s0 - 0.46, 3), 'out_dur': round(s1 - s0 - 0.11, 3)})
    print(f"{r['section']:12} voice {s0:7.2f} → {s1:7.2f}")
json.dump(fixed, open('edl_vo.json', 'w'), indent=1)
