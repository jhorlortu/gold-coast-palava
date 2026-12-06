# Edition 9 take picker (copied from Edition 5). The client's raw recording holds several takes of most lines (false starts, stumbles,
# restarts mid-sentence). The script is split into clauses; every clause is located in the Whisper transcript as all
# of its takes (fuzzy local alignment: names are spelled differently by Whisper, numbers come as digits). A dynamic
# programme then picks one take per clause, in script order and moving forward in time, maximising match quality and
# preferring (a) the take that continues the previous clause without a cut and (b) the later take when two are equally
# clean, because a retake follows the mistake. Output: takes.json (one row per clause: src start/end, score, text).
import json, re, difflib, sys
import numpy as np
W = '/home/user/gcp/ed10/work'
RAW = json.load(open(f'{W}/transcript_chunks.json'))
TW = [w for s in RAW['segments'] for w in s['words']]
NUMW = {'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',
        'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety', 'hundred',
        'thousand', 'first', 'second', 'third', 'fourth', 'fifth', 'twentieth', 'thirtieth', 'fifteenth', 'ninth', 'twelfth', 'seventeenth', 'twentyfirst',
        'thirtyfirst', 'fortyfourth', 'twentyseventh'}
norm = lambda x: re.sub(r'[^a-z0-9]', '', x.lower())
def isnum(t): return bool(re.fullmatch(r'\d+(st|nd|rd|th|s)?', t)) or t in NUMW or any(t.startswith(n) and t[len(n):] in NUMW for n in NUMW)
def sim(a, b):
    if a == b: return 1.0
    if isnum(a) and isnum(b): return 0.75
    if not a or not b: return 0.0
    return difflib.SequenceMatcher(None, a, b).ratio()
TT = [norm(w['w']) for w in TW]
# split a number written as digits in Whisper into the same number of slots is hard; we let numbers match as one token
# and let gaps absorb the difference (a year "1982" vs "nineteen eighty-two" is one token on each side here anyway).
FILES = ['01-nest', '02-front', '03-lead', '04-wire', '05-palava', '06-thennow', '07-team', '08-editor', '09-letters', '10-dispatch']
units = []
for si, f in enumerate(FILES):
    text = open(f'{W}/vo_sections/{f}.txt').read().strip()
    # clauses: split after , ; : . ? ! but keep clauses at least 4 words (merge short ones forward)
    parts = re.findall(r'[^,;:.?!]+[,;:.?!]?', text)
    cur = ''
    for p in parts:
        cur = (cur + ' ' + p).strip() if cur else p.strip()
        if len(cur.split()) >= 7 or p.strip()[-1:] in '.?!':
            units.append({'sec': si + 1, 'text': cur, 'end': cur[-1:] in '.?!'}); cur = ''
    if cur: units[-1]['text'] += ' ' + cur
for u in units: u['tok'] = [norm(t) for t in u['text'].split() if norm(t)]

def align(ut, lo, hi):
    """Best local alignment of all unit tokens against TT[lo:hi]; returns (score, t_start, t_end, coverage)."""
    seg = TT[lo:hi]; n, m = len(ut), len(seg)
    # DP: unit must be fully consumed (global on unit), local on transcript
    NEG = -1e9; D = np.full((n + 1, m + 1), NEG); D[0, :] = 0; B = np.zeros((n + 1, m + 1, 2), int)
    for i in range(1, n + 1):
        for j in range(0, m + 1):
            best, arg = D[i - 1, j] - 0.9, (i - 1, j)              # unit word missing in the take
            if j:
                s = sim(ut[i - 1], seg[j - 1]); v = D[i - 1, j - 1] + (s * 2 - 1 if s >= 0.55 else -1.2)
                if v > best: best, arg = v, (i - 1, j - 1)
                v = D[i, j - 1] - 0.8                               # extra word in the take (stumble, repeat)
                if v > best: best, arg = v, (i, j - 1)
            D[i, j] = best; B[i, j] = arg
    j_end = int(np.argmax(D[n])); score = D[n, j_end]
    i, j = n, j_end; matched = 0
    while i > 0:
        pi, pj = B[i, j]
        if pi == i - 1 and pj == j - 1 and sim(ut[i - 1], seg[j - 1]) >= 0.55: matched += 1
        i, j = pi, pj
    return score / max(1, n), lo + j, lo + j_end, matched / n

def ops_for(ut, a, b):
    """Alignment path of the unit against transcript words a..b: lists of matched transcript indices and of
    inserted ones (spoken but not in the script: stumbles, repeats) — the cutter removes insertions."""
    seg = TT[a:b]; n, m = len(ut), len(seg)
    D = np.full((n + 1, m + 1), -1e9); D[0, 0] = 0; B = {}
    for j in range(1, m + 1): D[0, j] = D[0, j - 1] - 0.8; B[(0, j)] = (0, j - 1)
    for i in range(1, n + 1):
        for j in range(0, m + 1):
            best, arg = D[i - 1, j] - 0.9, (i - 1, j)
            if j:
                sv = sim(ut[i - 1], seg[j - 1]); v = D[i - 1, j - 1] + (sv * 2 - 1 if sv >= 0.55 else -1.2)
                if v > best: best, arg = v, (i - 1, j - 1)
                v = D[i, j - 1] - 0.8
                if v > best: best, arg = v, (i, j - 1)
            D[i, j] = best; B[(i, j)] = arg
    i, j = n, m; kept, ins = [], []
    while i > 0 or j > 0:
        pi, pj = B[(i, j)]
        if pi == i - 1 and pj == j - 1: kept.append(a + j - 1)
        elif pi == i and pj == j - 1: ins.append(a + j - 1)
        i, j = pi, pj
    return sorted(kept), sorted(ins)

# manual pins (heard in review): clause k may only use takes inside this source window (seconds)
PIN = {}
cands = []
for k, u in enumerate(units):
    ut = u['tok']; n = len(ut); found = []
    starts = [j for j in range(len(TT)) if sim(ut[0], TT[j]) >= 0.6 or (n > 1 and sim(ut[1], TT[j]) >= 0.6)]
    starts += [max(0, j - 2) for j in range(len(TT)) if n > 3 and sim(ut[2], TT[j]) >= 0.8 and sim(ut[3], TT[min(j + 1, len(TT) - 1)]) >= 0.8]   # Ed10: first words misheard ('Our lead' -> 'I'll eat')
    seen = set()
    for j in starts:
        lo = max(0, j - 2); hi = min(len(TT), j + n + 8)
        sc, a, b, cov = align(ut, lo, hi)
        if (cov < 0.6 or sc < 0.1) and not (k in PIN and PIN[k][0] <= TW[a]['s'] <= PIN[k][1]) or (a, b) in seen: continue
        seen.add((a, b)); found.append({'score': round(float(sc), 3), 'a': int(a), 'b': int(b), 'cov': round(float(cov), 2)})
    # keep the best alignment per distinct region
    if k in PIN: found = [f for f in found if PIN[k][0] <= TW[f['a']]['s'] <= PIN[k][1]]
    found.sort(key=lambda x: -x['score']); keep = []
    for f in found:
        if all(abs(f['a'] - g['a']) > 3 for g in keep): keep.append(f)
    cands.append(sorted(keep, key=lambda x: x['a']))
    if not keep: print('NO TAKE:', k, u['text'][:80], file=sys.stderr)

# DP over units: pick one take each, monotonic in transcript index, prefer contiguity and later takes
INF = -1e18
best = [dict() for _ in units]
for k, cs in enumerate(cands):
    for ci, c in enumerate(cs):
        q = c['score'] * 10 + c['cov'] * 4 + c['a'] * 1e-4               # tiny tie-break towards later takes
        if k == 0: best[k][ci] = (q, None); continue
        bv, bp = INF, None
        for pj, (pv, _) in best[k - 1].items():
            p = cands[k - 1][pj]
            if c['a'] < p['b'] - 1: continue                              # must move forward in time
            jump = 0 if c['a'] - p['b'] <= 3 else 1.5                      # a cut between takes costs a little
            v = pv + q - jump
            if v > bv: bv, bp = v, pj
        if bp is not None: best[k][ci] = (bv, bp)
    if not best[k] and cs:   # nothing reachable in order: best take regardless of order
        ci = max(range(len(cs)), key=lambda i: cs[i]['score'])
        best[k][ci] = (cs[ci]['score'] * 10 + (max(v for v, _ in best[k - 1].values()) if k and best[k - 1] else 0), max(best[k - 1], key=lambda x: best[k - 1][x][0]) if k and best[k - 1] else None)
for k in range(len(units)):
    if not cands[k]: print('EMPTY', k, units[k]['text'], file=sys.stderr)
pick = [None] * len(units)
ci = max(best[-1], key=lambda x: best[-1][x][0])
for k in range(len(units) - 1, -1, -1):
    pick[k] = ci; ci = best[k][ci][1]
rows = []
for k, (u, ci) in enumerate(zip(units, pick)):
    c = cands[k][ci]
    kept, ins = ops_for(u['tok'], c['a'], c['b'])
    rows.append({'k': k, 'sec': u['sec'], 'text': u['text'], 'end': u['end'], 'score': c['score'], 'cov': c['cov'], 'ntakes': len(cands[k]), 'kept': kept, 'ins': ins,
                 'a': c['a'], 'b': c['b'], 's': TW[c['a']]['s'], 'e': TW[c['b'] - 1]['e'], 'heard': ' '.join(TW[i]['w'].strip() for i in range(c['a'], c['b']))})
json.dump(rows, open(f'{W}/takes.json', 'w'), indent=1)
for r in rows: print(f"{r['k']:3} s{r['sec']} {r['s']:7.2f}-{r['e']:7.2f} q{r['score']:.2f} c{r['cov']:.2f} t{r['ntakes']} | {r['heard'][:90]}")
