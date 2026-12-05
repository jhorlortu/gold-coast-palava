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
