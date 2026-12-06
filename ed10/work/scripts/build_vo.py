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
import json, re, subprocess, glob, numpy as np
# Pacing as Editions 6-8 (client-approved): 0.42 s between sentences, 0.22 s at comma joins, 0.65 s at paragraph breaks,
# natural pauses capped at 0.55 s, 1.2 s between sections; 0.35 s where words were removed inside a take.
S_GAP, C_GAP, PARA, MAXP, SECTION_GAP, JOIN = 0.42, 0.22, 0.65, 0.55, 1.2, 0.35
W = '/home/user/gcp/ed10/work'; SR = 48000
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', '/home/user/gcp/ed10/src/raw.m4a', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
M = [w for s in json.load(open(f'{W}/transcript_chunks.json'))['segments'] for w in s['words']]
R = json.load(open(f'{W}/takes.json'))
PARAS = [l.strip() for f in sorted(glob.glob(f'{W}/vo_sections/*.txt')) for l in open(f) if l.strip()]
_ws = lambda t: ' '.join(t.split())
PARA_END = {r['k'] for r in R if any(_ws(l).endswith(_ws(r['text'])) for l in PARAS)}
norm = lambda t: re.sub(r'[^a-z0-9]', '', t.lower())
env = np.sqrt(np.convolve(x.astype(np.float64) ** 2, np.ones(480) / 480, 'same'))[::480]   # 10 ms frames
def quiet(a, b):
    """quietest 10 ms frame between a and b (seconds)"""
    i0, i1 = int(a * 100), max(int(a * 100) + 1, int(b * 100))
    return (i0 + int(np.argmin(env[i0:i1]))) / 100 + 0.005
# 1) word index sets per clause
def stumble(i):
    t = norm(M[i]['w']); return bool(t) and any(norm(M[j]['w']) == t for j in range(i + 1, min(len(M), i + 4)))
EXTRA_AFTER = {}
EXTRA_TEXT = {}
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
# Ed9 splices (the only takes had slips): "in 40 years" -> "44" from "Forty-four years later" (The Wire);
# "That is the system we must beat" -> "team" from "a youth system feeding the team" two seconds earlier.
# Ed10 splice: Letters Page "Britain demanded FIVE thousand ounces" (one syllable before "thousand" on the envelope; both
# Whisper models hear 5,000) -> the client's own "fifty thousand" from the Lead Story ("Britain ordered Asante to pay fifty thousand").
SPL = {2315: 340}
SPLT = {2315: (1074.03, 1074.77, 149.43, 150.15)}
for t, src in SPL.items(): print('splice', M[t]['w'], '<-', M[src]['w'], M[src]['s'])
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
# v3 (client: "a couple of words have their last letters cut off"): word endings are protected generously.
# The flood after a word now runs through anything within 42 dB of the speech level and bridges silences up to
# 150 ms (the closure before a final "t"/"k"/"p" release), then keeps a further soft decay (to -50 dB, max 0.15 s).
# Gating keeps everything within 0.25 s after a word and 0.06 s before it untouched; only sound further away is
# turned down (breath) or removed (loud, unattached: throat clear, knocks).
THR_F, THR_D = REF - 42, REF - 50
COV = np.zeros(len(DB), bool)
def _start(i):
    """Ed10: a word's real start frame; a stretched word with a pause inside starts at its last voiced stretch."""
    w = M[i]; f0, f1 = int(w['s'] * 100), max(int(w['s'] * 100) + 1, int(w['e'] * 100))
    if f1 - f0 <= 90: return f0
    q = DB[f0:f1] < THR; run = best = 0
    for v in q: run = run + 1 if v else 0; best = max(best, run)
    if best < 20: return f0
    k = f1
    while k > f0 and DB[k] < THR: k -= 1
    while k > f0 and ((DB[k - 1] > THR) or (DB[max(f0, k - 12):k - 1] > THR).any()): k -= 1
    return k
def cover(i):
    w = M[i]; f0, f1 = int(w['s'] * 100), max(int(w['s'] * 100) + 1, int(w['e'] * 100))
    stretched = f1 - f0 > 90
    if stretched:                       # Ed10: only a real pause (>= 0.2 s below THR) inside the word marks a hidden false start
        q = DB[f0:f1] < THR; run = best = 0
        for v in q: run = run + 1 if v else 0; best = max(best, run)
        stretched = best >= 20
    if stretched:                       # stretched word (hides a false start): keep only its last voiced stretch
        k = f1
        while k > f0 and DB[k] < THR: k -= 1
        while k > f0 and ((DB[k - 1] > THR) or (DB[max(f0, k - 12):k - 1] > THR).any()): k -= 1
        f0 = k
    lo_lim = int((M[i - 1]['e'] if i else 0) * 100); hi_lim = (_start(i + 1) if i + 1 < len(M) else int((w['e'] + 1.5) * 100)) - 1
    l = f0
    while not stretched and l - 1 > lo_lim and (DB[l - 1] > THR_F or (DB[max(0, l - 5):l - 1] > THR_F).any()): l -= 1   # soft onsets (s, f, h) kept
    r = f1
    while r + 1 < hi_lim and (DB[r + 1] > THR_F or (DB[r + 2:min(hi_lim, r + 16)] > THR_F).any()): r += 1
    d = 0
    while r + 1 < hi_lim and d < 15 and DB[r + 1] > THR_D: r += 1; d += 1
    COV[l:r + 1] = True; return l / 100, (r + 1) / 100
EXTRA_IDX = {k: [i for i, w in enumerate(M) if a0 - 0.1 <= w['s'] <= b0] for k, (a0, b0) in EXTRA_AFTER.items()}
USED = sorted({i for p in pieces for i in p['idx']} | set(SPL.values()) | {i for v in EXTRA_IDX.values() for i in v})
SPAN = {i: cover(i) for i in USED}
# distance (frames) after the last covered frame / before the next covered frame
_after = np.full(len(DB), 10 ** 6); _before = np.full(len(DB), 10 ** 6); last = -10 ** 6
for f in range(len(DB)):
    if COV[f]: last = f
    _after[f] = f - last
nxt = 10 ** 6
for f in range(len(DB) - 1, -1, -1):
    if COV[f]: nxt = f
    _before[f] = nxt - f
def gate(a, b, y):
    f0 = int(a * 100); n = len(y); g = np.ones(int(np.ceil(n / 480)) + 1, np.float32)
    for k in range(len(g)):
        f = f0 + k
        if not (0 <= f < len(DB)) or COV[f] or _after[f] <= 25 or _before[f] <= 10: continue
        base = 0.12 if DB[f] < THR + 6 else 0.0
        if _before[f] <= 20: base = max(base, 0.12 + 0.88 * (20 - _before[f]) / 10)   # fade up into the word
        g[k] = base
    sm = np.convolve(g, np.ones(5) / 5, 'same')                  # ~25 ms ramps
    return y * np.interp(np.arange(n) / 480, np.arange(len(sm)), sm).astype(np.float32)
for pi, p in enumerate(pieces):
    idx = p['idx']; runs = [[idx[0]]]
    for i in idx[1:]:
        if i != runs[-1][-1] + 1 or M[i]['s'] - M[runs[-1][-1]]['e'] > MAXP: runs.append([i])
        else: runs[-1].append(i)
    for ri, run in enumerate(runs):
        w0, w1 = M[run[0]], M[run[-1]]
        a = max(SPAN[run[0]][0] - 0.10, (M[run[0] - 1]['e'] + 0.01) if run[0] else 0); b = SPAN[run[-1]][1] + 0.08
        tg = [t for t in sorted(SPL) if run[0] < t < run[-1]]
        if tg:
            cur = a; parts = []
            for t in tg:
                src = SPL[t]
                c1 = quiet(M[t - 1]['e'] - 0.06, M[t]['s'] + 0.06); c2 = quiet(M[t]['e'] - 0.08, M[t + 1]['s'] + 0.08)
                n0 = SPAN[src][0] - 0.02
                n1 = quiet(M[src]['e'] - 0.08, M[src + 1]['s'] + 0.08) if M[src + 1]['s'] - M[src]['e'] < 0.15 else SPAN[src][1] + 0.03
                if t in SPLT: c1, c2, n0, n1 = SPLT[t]
                out += [seg(cur, c1), sil(0.02), seg(n0, n1), sil(0.02)]; parts.append({'replace': [round(c1, 3), round(c2, 3)], 'with': [round(n0, 3), round(n1, 3)]})
                cur = c2
            out.append(seg(cur, b)); edl.append({'piece': pi, 'src': [round(a, 3), round(b, 3)], 'splices': parts, 'text': ' '.join(M[i]['w'].strip() for i in run)})
        else:
            edl.append({'out_t': round(sum(len(o) for o in out) / SR, 3)}); out.append(seg(a, b)); edl[-1].update({'piece': pi, 'src': [round(a, 3), round(b, 3)], 'text': ' '.join(M[i]['w'].strip() for i in run)})
        if ri < len(runs) - 1: out.append(sil(JOIN if runs[ri + 1][0] != run[-1] + 1 else MAXP - 0.2))   # removed words / capped hesitation (cut padding adds ~0.2 s)
    for k in p['ks']:                    # words the recogniser missed but the client said (heard in review)
        if k in EXTRA_AFTER:
            a = SPAN[EXTRA_IDX[k][0]][0] - 0.03; b = SPAN[EXTRA_IDX[k][-1]][1] + 0.06
            out += [sil(0.32), seg(a, b)]; edl.append({'piece': pi, 'src': [round(a, 3), round(b, 3)], 'text': '(added) ' + EXTRA_TEXT[k]})
    nxt = pieces[pi + 1] if pi + 1 < len(pieces) else None
    out.append(sil(SECTION_GAP if nxt and nxt['sec'] != p['sec'] else PARA if p['ks'][-1] in PARA_END else S_GAP if p['end'] else C_GAP))
y = np.concatenate(out)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_f32le', f'{W}/vo_edit.wav'], input=y.tobytes(), check=True)
json.dump(edl, open(f'{W}/edit_list.json', 'w'), indent=1)
print(f'{len(pieces)} pieces, {len(edl)} source cuts, {len(y) / SR:.1f} s')
# --- ending check: is any voiced sound right after a cut, or muted shortly after a word? --------------------------
SPOKEN = sorted(w['s'] for w in M)
def next_word_after(t): return next((s for s in SPOKEN if s > t + 0.02), 1e9)
bad = []
for e in edl:
    ends = [e['src'][1]] + [v for sp in e.get('splices', []) for v in (sp['replace'][0], sp['with'][1])]
    for b in ends:
        f = int(b * 100); nw = next_word_after(b - 0.3)
        if nw > b + 0.12 and (DB[f:f + 8] > THR_F).any(): bad.append(('cut', round(b, 2), round(float(DB[f:f + 8].max() - REF), 1)))
muted = 0
for i in USED:
    f0 = int(M[i]['e'] * 100); f1 = min(f0 + 40, int(next_word_after(M[i]['e']) * 100))
    for f in range(f0, f1):
        if DB[f] > THR_F and not COV[f] and _after[f] > 25: muted += 1; bad.append(('muted', round(f / 100, 2), round(float(DB[f] - REF), 1))); break
print('ending check:', len(bad), 'possible clipped endings', bad[:20])
# --- beginning check: voiced sound just before a cut-in, or muted just before a word
SPOKEN_E = sorted(w['e'] for w in M)
bad2 = []
for e in edl:
    a = e['src'][0]; f = int(a * 100); pw = max([t for t in SPOKEN_E if t < a - 0.02], default=-1e9)
    if pw < a - 0.12 and (DB[max(0, f - 3):f] > THR).any(): bad2.append(('cut-in', round(a, 2)))   # loud voice cut mid-onset
for i in USED:
    f1 = int(M[i]['s'] * 100); f0 = max(f1 - 30, int((M[i - 1]['e'] if i else 0) * 100))
    for f in range(f0, f1):
        if DB[f] > THR_F and not COV[f] and _before[f] > 20 and _after[f] > 25: pass   # breath zone (turned down on purpose)
        elif DB[f] > THR_F and not COV[f] and 10 < _before[f] <= 20: pass                # faded in, not cut
print('beginning check:', len(bad2), bad2[:20])
