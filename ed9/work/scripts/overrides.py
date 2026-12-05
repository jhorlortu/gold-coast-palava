# Edition 9: manual take choices heard in review of the transcript (the picker's alignment was wrong here).
# Each override replaces a clause's words by the words starting inside the given source windows (seconds).
import json
W = '/home/user/gcp/ed9/work'
M = [w for s in json.load(open(f'{W}/transcript_chunks.json'))['segments'] for w in s['words']]
OV = {
    12: [(62.4, 65.6)],                       # keep "fifty megabytes"
    18: [(120.8, 129.0)],                     # keep "Our lead:" (Whisper: "Alit")
    37: [(214.1, 214.9), (221.0, 224.5)],     # retake "stepping UP to score the winning kick himself"
    58: [(411.2, 413.2), (425.2, 426.5)],     # "On the opening day," from the retake, so it flows into "the fifth of March"
    65: [(463.9, 465.3), (468.0, 469.8)],     # drop false start "And Ghana won six"
    69: [(485.7, 489.5)],                     # "The world that day:" (Whisper: "The World .D.")
    80: [(781.6, 782.9), (785.6, 787.6)],     # drop "And that…"
    125: [(1016.8, 1020.6)],                  # retake "has been played … ever since." (first take: "had … since won")
    136: [(1078.9, 1079.9), (1082.3, 1084.6)],# drop "And left space." restart
    142: [(1107.2, 1109.0), (1112.1, 1113.8)],# "he no longer says WE will top the group" (retake)
    154: [(1150.2, 1153.3), (1155.3, 1157.9)],# drop "A tournament?" restart
    156: [(1160.7, 1162.6), (1165.6, 1169.0)],# drop "And what won't change?"
    159: [(1177.9, 1181.6)],                  # keep "fifty megabytes"
}
R = json.load(open(f'{W}/takes.json'))
for k, wins in OV.items():
    idx = [i for i, w in enumerate(M) if any(a <= w['s'] <= b for a, b in wins)]
    R[k]['kept'], R[k]['ins'] = idx, []
    R[k]['heard'] = ' '.join(M[i]['w'].strip() for i in idx); R[k]['override'] = wins
    print(k, '|', R[k]['heard'])
json.dump(R, open(f'{W}/takes.json', 'w'), indent=1)
