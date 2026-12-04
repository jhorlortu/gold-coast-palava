# Transcribe the raw recording utterance by utterance: split at pauses >= 0.3 s (energy), group into chunks of at most
# ~7 s, transcribe each chunk alone (no VAD, no carried context) with 0.15 s padding. Word times are then tight and a
# retake can never hide inside a stretched word. Writes transcript_chunks.json.
import json, numpy as np
from faster_whisper import WhisperModel
W = '/home/user/gcp/ed8/work'
p = np.fromfile(f'{W}/raw16k.raw', np.int16).astype(np.float32); a = p / 32768
e = np.sqrt(np.convolve(p ** 2, np.ones(160) / 160, 'same')[::160] + 1e-9); on = e > np.percentile(e, 20) * 2.5
runs, s = [], None
for i, v in enumerate(on):
    if v and s is None: s = i
    if not v and s is not None:
        if i - s >= 8: runs.append([s / 100, i / 100])
        s = None
utt = []                                   # merge runs separated by < 0.3 s
for r in runs:
    if utt and r[0] - utt[-1][1] < 0.3: utt[-1][1] = r[1]
    else: utt.append(r)
chunks = []                                # group utterances into chunks <= 7 s (split only at pauses)
for u in utt:
    if chunks and u[1] - chunks[-1][0] <= 7.0 and u[0] - chunks[-1][1] < 0.6: chunks[-1][1] = u[1]
    else: chunks.append(list(u))
print(len(utt), 'utterances ->', len(chunks), 'chunks', flush=True)
model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4)
prompt = open(f'{W}/transcribe.py').read().split('initial_prompt="')[1].split('"')[0]
import os
PART = f'{W}/chunks_part.jsonl'
done = {}
if os.path.exists(PART):
    for l in open(PART): r = json.loads(l); done[r['k']] = r['seg']
pf = open(PART, 'a')
segs = []
for k, (c0, c1) in enumerate(chunks):
    if k in done:
        if done[k]: segs.append(done[k])
        continue
    lo, hi = max(0, c0 - 0.15), c1 + 0.15
    out, _ = model.transcribe(a[int(lo * 16000):int(hi * 16000)], language="en", word_timestamps=True, vad_filter=False, condition_on_previous_text=False, initial_prompt=prompt, beam_size=5)
    words = [{'w': w.word, 's': round(w.start + lo, 3), 'e': round(min(w.end + lo, hi), 3), 'p': w.probability} for sg in out for w in sg.words]
    words = [w for w in words if w['e'] > c0 - 0.05 and w['s'] < c1 + 0.05]
    sg = {'start': words[0]['s'], 'end': words[-1]['e'], 'text': ' '.join(w['w'].strip() for w in words), 'words': words, 'chunk': [c0, c1]} if words else None
    if sg: segs.append(sg)
    pf.write(json.dumps({'k': k, 'seg': sg}) + '\n'); pf.flush()
    if k % 50 == 0: print(k, f'{c0:.1f}', segs[-1]['text'][:70] if segs else '', flush=True)
json.dump({'duration': len(p) / 16000, 'segments': segs}, open(f'{W}/transcript_chunks.json', 'w'), indent=1)
print('done', sum(len(s['words']) for s in segs), 'words')
