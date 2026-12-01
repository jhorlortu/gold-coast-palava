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
    a_, b_ = int(a * SR), int(b * SR); y = gate(a, b, x[a_:b_].copy()); f = int(0.012 * SR)
    if len(y) > 2 * f: y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    return y
sil = lambda s: np.zeros(int(s * SR), np.float32)
# --- client review fixes (Ed5 v2): cut by the voice, not by Whisper's word times ------------------------------------
# Whisper ends long words early ("nineteen eighty-TWO", "evi-DENCE" were clipped) and starts some late; breaths sat in
# front of paragraphs; a throat clear slipped in. Every used word now covers the CONTIGUOUS voiced sound around it
# (flood-fill through frames within 34 dB of the speech level, bridging gaps < 60 ms). Cuts sit just outside that.
# Inside a kept span, anything that is not part of a word is turned down: quiet sound (breaths) to -18 dB, loud sound
# not connected to any word (throat clear, clicks, knocks) to silence.
DB = 20 * np.log10(env + 1e-9); REF = np.percentile(DB, 95); THR = REF - 34
COV = np.zeros(len(DB), bool)
def cover(i):
    w = M[i]; f0, f1 = int(w['s'] * 100), max(int(w['s'] * 100) + 1, int(w['e'] * 100))
    if f1 - f0 > 90:                    # stretched word (hides a false start): keep only its last voiced stretch
        k = f1
        while k > f0 and DB[k] < THR: k -= 1
        while k > f0 and ((DB[k - 1] > THR) or (DB[max(f0, k - 12):k - 1] > THR).any()): k -= 1
        f0 = k
    lo_lim = int((M[i - 1]['e'] if i else 0) * 100); hi_lim = int((M[i + 1]['s'] if i + 1 < len(M) else w['e'] + 1) * 100)
    l = f0
    while not (f1 - int(w['s'] * 100) > 90) and l - 1 > lo_lim and (DB[l - 1] > THR or (DB[max(0, l - 7):l - 1] > THR).any()): l -= 1
    r = f1
    while r + 1 < hi_lim and (DB[r + 1] > THR or (DB[r + 2:r + 7] > THR).any()): r += 1
    COV[l:r + 1] = True; return l / 100, (r + 1) / 100
EXTRA_IDX = {k: [i for i, w in enumerate(M) if a0 - 0.1 <= w['s'] <= b0] for k, (a0, b0) in EXTRA_AFTER.items()}
USED = sorted({i for p in pieces for i in p['idx']} | set(JULY) | set(JUNE) | {i for v in EXTRA_IDX.values() for i in v})
SPAN = {i: cover(i) for i in USED}
def gate(a, b, y):
    f0 = int(a * 100); n = len(y); g = np.ones(int(np.ceil(n / 480)) + 1, np.float32)
    for k in range(len(g)):
        f = f0 + k
        if 0 <= f < len(DB) and not COV[f]: g[k] = 0.12 if DB[f] < THR + 6 else 0.0
    sm = np.convolve(g, np.ones(3) / 3, 'same')                  # ~15 ms ramps
    return y * np.interp(np.arange(n) / 480, np.arange(len(sm)), sm).astype(np.float32)
for pi, p in enumerate(pieces):
    idx = p['idx']; runs = [[idx[0]]]
    for i in idx[1:]:
        if i != runs[-1][-1] + 1 or M[i]['s'] - M[runs[-1][-1]]['e'] > 0.7: runs.append([i])
        else: runs[-1].append(i)
    for ri, run in enumerate(runs):
        w0, w1 = M[run[0]], M[run[-1]]
        a = SPAN[run[0]][0] - 0.03; b = SPAN[run[-1]][1] + 0.06
        if JULY and run[0] <= JULY[0] <= run[-1] and JUNE:
            # splice: [a .. before July] + June + [after July .. b]
            j, n = M[JULY[0]], M[JUNE[0]]
            cut1 = SPAN[JULY[0] - 1][1] + 0.01; cut2 = M[JULY[0] + 1]['s'] - 0.04   # not SPAN: its flood reaches back into "-ly"
            n0 = SPAN[JUNE[0]][0] - 0.02; n1 = min(SPAN[JUNE[0]][1] + 0.03, M[JUNE[0] + 1]['s'] - 0.01)   # stop before the next word ("and")
            out += [seg(a, cut1), sil(0.04), seg(n0, n1), sil(0.06), seg(cut2, b)]
            edl.append({'piece': pi, 'src': [round(a, 3), round(b, 3)], 'splice': {'replace': [round(cut1, 3), round(cut2, 3)], 'with': [round(n0, 3), round(n1, 3)]}})
        else:
            edl.append({'out_t': round(sum(len(o) for o in out) / SR, 3)}); out.append(seg(a, b)); edl[-1].update({'piece': pi, 'src': [round(a, 3), round(b, 3)], 'text': ' '.join(M[i]['w'].strip() for i in run)})
        if ri < len(runs) - 1: out.append(sil(0.45))
    for k in p['ks']:                    # words the recogniser missed but the client said (heard in review)
        if k in EXTRA_AFTER:
            a = SPAN[EXTRA_IDX[k][0]][0] - 0.03; b = SPAN[EXTRA_IDX[k][-1]][1] + 0.06
            out += [sil(0.32), seg(a, b)]; edl.append({'piece': pi, 'src': [round(a, 3), round(b, 3)], 'text': '(added) ' + EXTRA_TEXT[k]})
    nxt = pieces[pi + 1] if pi + 1 < len(pieces) else None
    out.append(sil(1.4 if nxt and nxt['sec'] != p['sec'] else 0.6 if p['end'] else 0.32))
y = np.concatenate(out)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_f32le', f'{W}/vo_edit.wav'], input=y.tobytes(), check=True)
json.dump(edl, open(f'{W}/edit_list.json', 'w'), indent=1)
print(f'{len(pieces)} pieces, {len(edl)} source cuts, {len(y) / SR:.1f} s')
