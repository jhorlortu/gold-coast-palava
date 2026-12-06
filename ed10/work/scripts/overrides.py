# Edition 10: manual take choices heard in review of the transcript (the picker's alignment was wrong here).
# Each override replaces a clause's words by the words starting inside the given source windows (seconds).
import json
W = '/home/user/gcp/ed10/work'
M = [w for s in json.load(open(f'{W}/transcript_chunks.json'))['segments'] for w in s['words']]
OV = {
    17: [(79.1, 80.9)],                       # keep "cocoa" (Whisper: "Koko", dropped as a leftover between clauses)
    20: [(93.0, 99.8)],                       # keep "Our lead:" (Whisper: "I'll eat")
    35: [(267.3, 272.0)],                     # "Today Ghana is counted…" from the same (last) take as "and the thing be say…"
    61: [(468.2, 469.0), (496.3, 500.1)],     # "Smith and Cade;" + "Edwin Cade's company … with local chiefs," from the take that continues to "that June"
    99: [(747.0, 752.6)],                     # last full take ("…in one form or another"); the first dropped "every"
    129: [(935.4, 938.0), (951.7, 958.9)],    # "Tonight it weighs something heavier:" + the clean retake of "the same gold … for in 2026"
    147: [(1030.0, 1031.3), (1034.4, 1037.1)],# "on what we do next," + retake "and for the first time the decision was theirs,"
    162: [(1155.6, 1160.1)],                  # keep "fifty megabytes" (Whisper: "50MB")
}
R = json.load(open(f'{W}/takes.json'))
for k, wins in OV.items():
    idx = [i for i, w in enumerate(M) if any(a <= w['s'] <= b for a, b in wins)]
    R[k]['kept'], R[k]['ins'] = idx, []
    R[k]['heard'] = ' '.join(M[i]['w'].strip() for i in idx); R[k]['override'] = wins
    print(k, '|', R[k]['heard'])
json.dump(R, open(f'{W}/takes.json', 'w'), indent=1)
