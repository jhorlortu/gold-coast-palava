# Edition 5 voiceover: cut the chosen takes (takes.json) out of the raw recording and join them in script order.
#  - within a take, remove only true stumbles: an inserted word that is repeated within the next three words
#    ("killed … Who killed"); other inserted words are Whisper splitting a word differently and are kept;
#  - if a take's first/last script words were not recognised, extend the cut to the neighbouring words up to a pause;
#  - consecutive clauses from the same take stay joined (no cut); hesitations inside a take longer than 0.7 s are
#    shortened to 0.45 s;
#  - cut points sit at the quietest 10 ms between words; every piece gets 12 ms fades;
#  - pauses between pieces: 0.32 s after a comma clause, 0.6 s after a sentence, 1.4 s between sections;
#  - one word replaced: "July" in "the thirtieth of July 2026" (a slip; Martyrs' Day is 30 June) by the client's own
#    "June" from "this June and July" a minute earlier.
# Writes vo_edit.wav (48 kHz mono float, unprocessed) and edit_list.json (source spans, for the record).
import json, re, subprocess, numpy as np
W = '/home/user/gcp/ed5/work'; SR = 48000
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', '/home/user/gcp/ed5/src/vo_raw.m4a', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
M = [w for s in json.load(open(f'{W}/transcript_chunks.json'))['segments'] for w in s['words']]
R = json.load(open(f'{W}/takes.json'))
norm = lambda t: re.sub(r'[^a-z0-9]', '', t.lower())
env = np.sqrt(np.convolve(x.astype(np.float64) ** 2, np.ones(480) / 480, 'same'))[::480]   # 10 ms frames
def quiet(a, b):
    """quietest 10 ms frame between a and b (seconds)"""
    i0, i1 = int(a * 100), max(int(a * 100) + 1, int(b * 100))
    return (i0 + int(np.argmin(env[i0:i1]))) / 100 + 0.005
# 1) word index sets per clause
def stumble(i):
    t = norm(M[i]['w']); return bool(t) and any(norm(M[j]['w']) == t for j in range(i + 1, min(len(M), i + 4)))
EXTRA_AFTER = {17: (74.2, 74.95)}      # "Our lead:" (Whisper heard "Alit") after "Page one … question."
EXTRA_TEXT = {17: 'Our lead'}
pieces = []   # list of lists of word indices that play contiguously
for r in R:
    idx = sorted(set(r['kept']) | set(r['ins']))
    idx = [i for i in idx if not (i in r['ins'] and stumble(i))]
    if r['kept']: idx = [i for i in idx if r['kept'][0] <= i <= r['kept'][-1]]     # no stray words outside the take
    ut = [norm(t) for t in r['text'].split() if norm(t)]
    first, last = idx[0], idx[-1]
    # extend over unrecognised leading/trailing script words (up to 3 words, stop at a pause >= 0.35 s)
    import difflib
    sim = lambda a, b: difflib.SequenceMatcher(None, a, b).ratio()
    if sim(ut[0], norm(M[first]['w'])) < 0.55:
        for _ in range(3):
            if first and M[first]['s'] - M[first - 1]['e'] < 0.35: first -= 1; idx.insert(0, first)
            else: break
    if sim(ut[-1], norm(M[last]['w'])) < 0.55:
        for _ in range(3):
            if last + 1 < len(M) and M[last + 1]['s'] - M[last]['e'] < 0.35 and M[last + 1]['s'] - M[last]['s'] < 1.5: last += 1; idx.append(last)
            else: break
    prev = pieces[-1] if pieces else None
    if prev and prev['ks'][-1] not in EXTRA_AFTER and idx[0] - prev['idx'][-1] <= 4 and idx[-1] > prev['idx'][-1] and idx[0] > prev['idx'][0] and r['sec'] == prev['sec']:
        # same take continues (or the takes overlap): join without a cut and never repeat a word
        # words between two clauses of the same take are leftovers (false starts like "On the 13th…"): never kept
        prev['idx'] += [i for i in idx if i > prev['idx'][-1]]; prev['end'] = r['end']; prev['ks'].append(r['k'])
    else:
        pieces.append({'idx': idx, 'sec': r['sec'], 'end': r['end'], 'ks': [r['k']], 'comma': not r['end']})
# 2) source spans per piece (split at removed words and long hesitations)
JULY = [i for i, w in enumerate(M) if 1235 < w['s'] < 1237 and norm(w['w']) == 'july']
JUNE = [i for i, w in enumerate(M) if 1212.5 < w['s'] < 1213.5 and norm(w['w']) == 'june']
out, edl = [], []
def seg(a, b):
    a_, b_ = int(a * SR), int(b * SR); y = x[a_:b_].copy(); f = int(0.012 * SR)
    if len(y) > 2 * f: y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    return y
sil = lambda s: np.zeros(int(s * SR), np.float32)
for pi, p in enumerate(pieces):
    idx = p['idx']; runs = [[idx[0]]]
    for i in idx[1:]:
        if i != runs[-1][-1] + 1 or M[i]['s'] - M[runs[-1][-1]]['e'] > 0.7: runs.append([i])
        else: runs[-1].append(i)
    for ri, run in enumerate(runs):
        w0, w1 = M[run[0]], M[run[-1]]
        a = quiet(max(w0['s'] - 0.25, (M[run[0] - 1]['e'] if run[0] else 0)), w0['s'] + 0.02)
        b = quiet(w1['e'] - 0.02, min(w1['e'] + 0.3, M[run[-1] + 1]['s'] if run[-1] + 1 < len(M) else w1['e'] + 0.3))
        if JULY and run[0] <= JULY[0] <= run[-1] and JUNE:
            # splice: [a .. before July] + June + [after July .. b]
            j, n = M[JULY[0]], M[JUNE[0]]
            cut1 = quiet(M[JULY[0] - 1]['e'] - 0.02, j['s'] + 0.03); cut2 = quiet(j['e'] - 0.03, M[JULY[0] + 1]['s'] + 0.02)
            n0 = quiet(n['s'] - 0.12, n['s'] + 0.03); n1 = quiet(n['e'] - 0.03, n['e'] + 0.12)
            out += [seg(a, cut1), sil(0.04), seg(n0, n1), sil(0.06), seg(cut2, b)]
            edl.append({'piece': pi, 'src': [round(a, 3), round(b, 3)], 'splice': {'replace': [round(cut1, 3), round(cut2, 3)], 'with': [round(n0, 3), round(n1, 3)]}})
        else:
            out.append(seg(a, b)); edl.append({'piece': pi, 'src': [round(a, 3), round(b, 3)], 'text': ' '.join(M[i]['w'].strip() for i in run)})
        if ri < len(runs) - 1: out.append(sil(0.45))
    for k in p['ks']:                    # words the recogniser missed but the client said (heard in review)
        if k in EXTRA_AFTER:
            a0, b0 = EXTRA_AFTER[k]; a = quiet(a0 - 0.1, a0 + 0.1); b = quiet(b0 - 0.1, b0 + 0.15)
            out += [sil(0.32), seg(a, b)]; edl.append({'piece': pi, 'src': [round(a, 3), round(b, 3)], 'text': '(added) ' + EXTRA_TEXT[k]})
    nxt = pieces[pi + 1] if pi + 1 < len(pieces) else None
    out.append(sil(1.4 if nxt and nxt['sec'] != p['sec'] else 0.6 if p['end'] else 0.32))
y = np.concatenate(out)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_f32le', f'{W}/vo_edit.wav'], input=y.tobytes(), check=True)
json.dump(edl, open(f'{W}/edit_list.json', 'w'), indent=1)
print(f'{len(pieces)} pieces, {len(edl)} source cuts, {len(y) / SR:.1f} s')
