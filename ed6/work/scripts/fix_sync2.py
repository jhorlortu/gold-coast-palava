# Second sync pass (Special No. 3): onsets that fix_sync.py could not snap because the previous word's end time was
# stretched across the pause. (A) a word starting late after an onset -> snap its start to the onset (-0.02 s);
# (B) a word placed too early with no word for the onset -> move it onto the onset. Then keep starts monotonic.
import json, numpy as np
W = '/home/user/gcp/ed6/work'
x = np.fromfile(f'{W}/vo16k.raw', np.int16).astype(np.float32)
rms = np.sqrt(np.convolve(x ** 2, np.ones(160) / 160, 'same')[::160] + 1e-9); thr = np.percentile(rms[rms > 1], 20) * 2.5; on = rms > thr
onsets = [j / 100 for j in range(15, len(on) - 5) if on[j] and on[j:j + 5].all() and not on[j - 15:j].any()]
TR = json.load(open(f'{W}/transcript.json')); WD = [w for s in TR['segments'] for w in s['words']]
na = nb = 0
for o in onsets:
    S = np.array([w['s'] for w in WD]); k = int(np.argmin(abs(S - o)))
    if 0.08 < S[k] - o < 0.6 and (k == 0 or S[k - 1] < o - 0.25):
        WD[k]['s'] = round(o - 0.02, 3); na += 1
        if k and WD[k - 1]['e'] > o: WD[k - 1]['e'] = round(o - 0.03, 3)
    elif 0.1 < o - S[k] < 0.9 and (k + 1 == len(WD) or S[k + 1] > o + 0.6):
        d = o - 0.02 - WD[k]['s']; WD[k]['s'] = round(o - 0.02, 3); WD[k]['e'] = round(max(WD[k]['e'] + d, WD[k]['s'] + 0.1), 3); nb += 1
        if k and WD[k - 1]['e'] > o: WD[k - 1]['e'] = round(o - 0.03, 3)
# (C) a word whose start sits before a silence (>= 80 ms) that ends at an onset: it starts at that onset
nc = 0
for o in onsets:
    for k, w in enumerate(WD):
        if 0.1 < o - w['s'] < 0.5 and not on[int(w['s'] * 100):int(o * 100)].all() and (~on[int(w['s'] * 100):int(o * 100)]).sum() >= 8 \
           and (k + 1 == len(WD) or WD[k + 1]['s'] > o):
            WD[k]['s'] = round(o - 0.02, 3); WD[k]['e'] = max(WD[k]['e'], WD[k]['s'] + 0.1); nc += 1
            if k and WD[k - 1]['e'] > o: WD[k - 1]['e'] = round(o - 0.03, 3)
            break
print('words moved past a silence onto their onset:', nc)
# (D) manual corrections checked by energy: (vo time of the word now, word, true onset)
for t0, word, onset in [(118.85, 'first', 119.15)]:
    for k, w in enumerate(WD):
        if w['w'].strip() == word and abs(w['s'] - t0) < 0.05:
            WD[k]['s'] = round(onset - 0.02, 3); WD[k]['e'] = max(WD[k]['e'], WD[k]['s'] + 0.1)
            if k and WD[k - 1]['e'] > onset: WD[k - 1]['e'] = round(onset - 0.03, 3)
            print('manual:', word, '->', WD[k]['s'])
for k in range(1, len(WD)):
    if WD[k]['s'] <= WD[k - 1]['s']: WD[k]['s'] = round(WD[k - 1]['s'] + 0.03, 3)
    WD[k]['e'] = max(WD[k]['e'], WD[k]['s'] + 0.06)
for s in TR['segments']: s['start'] = s['words'][0]['s']; s['end'] = s['words'][-1]['e']
json.dump(TR, open(f'{W}/transcript.json', 'w'), indent=1)
print(f'late starts snapped: {na}; early words moved onto their onset: {nb}')
