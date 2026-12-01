# Make one complete word list for the raw recording: the no-VAD transcript as the base, words from the VAD run where
# the base has nothing, then every stretch of speech still not covered is transcribed on its own (with 1.5 s context)
# and its words added. Writes transcript_merged.json (one segment per word run).
import json, numpy as np
from faster_whisper import WhisperModel
W = '/home/user/gcp/ed5/work'
p = np.fromfile(f'{W}/raw16k.raw', np.int16).astype(np.float32)
e = np.sqrt(np.convolve(p ** 2, np.ones(160) / 160, 'same')[::160] + 1e-9); on = e > np.percentile(e, 20) * 2.5
words = lambda f: [w for s in json.load(open(f))['segments'] for w in s['words']]
A, B = words(f'{W}/transcript_raw.json'), words(f'{W}/transcript_raw_vad.json')
def overlaps(w, L): return any(x['s'] < w['e'] and w['s'] < x['e'] for x in L)
M = A + [w for w in B if not overlaps(w, A)]
M.sort(key=lambda w: w['s'])
def uncovered(M):
    cov = np.zeros(len(on), bool)
    for w in M: cov[int(w['s'] * 100):int(w['e'] * 100) + 1] = True
    miss = on & ~cov; runs = []; s = None
    for i, v in enumerate(miss):
        if v and s is None: s = i
        if not v and s is not None:
            if i - s > 40: runs.append((s / 100, i / 100))
            s = None
    return runs
runs = uncovered(M); print('after merge, uncovered:', len(runs))
model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4)
a = p / 32768
for s0, s1 in runs:
    lo, hi = max(0, s0 - 1.5), s1 + 1.5
    segs, _ = model.transcribe(a[int(lo * 16000):int(hi * 16000)], language="en", word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
    new = [{'w': w.word, 's': round(w.start + lo, 3), 'e': round(w.end + lo, 3), 'p': w.probability} for sg in segs for w in sg.words]
    add = [w for w in new if w['e'] > s0 - 0.1 and w['s'] < s1 + 0.1 and not overlaps(w, M)]
    print(f'{s0:7.1f}-{s1:7.1f}:', ' '.join(w['w'].strip() for w in add))
    M += add
M.sort(key=lambda w: w['s'])
print('still uncovered:', [(round(a_, 1), round(b_, 1)) for a_, b_ in uncovered(M)])
json.dump({'duration': len(p) / 16000, 'segments': [{'start': w['s'], 'end': w['e'], 'text': w['w'], 'words': [w]} for w in M]}, open(f'{W}/transcript_merged.json', 'w'), indent=1)
print(len(M), 'words')
