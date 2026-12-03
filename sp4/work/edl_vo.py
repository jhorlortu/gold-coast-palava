# Special No. 4 "The Men Who Founded Ghana" — voiceover edit from the client's raw recording (19:11, many retakes).
# Each span is a source range (seconds in src/vo_raw.m4a) of the best take, chosen against vo_script.txt from the
# phrase-by-phrase transcript (phrases.log). Cuts snap to the quietest 10 ms near each edge. Client asked for tight
# pacing ("take away all the spaces and pauses"): sentence joins 0.42 s, comma joins 0.22 s, natural pauses capped at MAXP.
import json, subprocess, numpy as np, sys

SRC = "/home/user/gold-coast-palava/sp4/src/vo_raw.m4a"
OUT = "/home/user/gold-coast-palava/sp4/src"
SR = 48000
MAXP, SECTION_GAP, FADE = 0.55, 1.2, 0.012
S, C = 0.42, 0.22   # join after a sentence end / mid-sentence

SECTIONS = [
 ("cold-open", [
  (46.23, 84.09, None, "At fourteen minutes past ten ... one man or six?"),
 ]),
 ("welcome", [
  (109.97, 133.58, None, "My squad, how you dey? ... so that you can judge.  [2nd take]"),
 ]),
 ("q1", [
  (165.10, 196.51, None, "Amo, The Discerning ... taking their lands; in 1920,"),
  (204.82, 209.80, C, "Casely Hayford's National Congress ... across the region  [retake]"),
  (212.98, 214.16, C, "and in 1929,  [retake]"),
  (217.51, 231.55, C, "a young doctor of philosophy named Danquah ... prices were climbing  [retake]"),
  (239.95, 249.97, C, "and a Ga chief, Nii Kwabena Bonne the Third ... ever met  [retake]"),
 ]),
 ("q2", [
  (269.83, 276.43, None, "Baaba, The Ascendant ... who brought Nkrumah home?  [3rd take]"),
  (290.59, 296.69, S, "On the fourth of August 1947, at Saltpond ... Convention was born  [retake]"),
  (298.15, 318.71, C, "funded by the merchant ... Paa Grant paid the fare  [1st pass]"),
  (336.74, 346.34, C, "and on the twenty-eighth of December 1947 ... across the colony  [2nd pass]"),
  (352.44, 362.92, 0.7, "Then came Saturday ... Christiansborg crossroads"),
  (369.40, 380.18, C, "and Superintendent Colin Imray opened fire ... Accra burned for days  [retake]"),
  (401.95, 419.64, S, "On the twelfth of March ... sent them north. Here is the one per cent ... national title  [retake]"),
  (424.15, 434.85, S, "According to the historian Yaw Anokye Frimpong ... the swoop  [retake]"),
 ]),
 ("q3", [
  (442.56, 471.90, None, "Kwame was not having it ... third of September 1948"),
  (483.84, 491.63, S, "When the governor set up a committee ... left out  [3rd take]"),
  (503.32, 515.05, S, "On the twelfth of June 1949 ... Self-Government Now  [retake]"),
  (522.92, 531.76, 0.7, "In January 1950 ... three years"),
  (595.21, 616.61, S, "From a cell in James Fort ... to lead the government  [5th take, complete run]"),
  (631.19, 646.58, S, "He became Prime Minister ... declared Ghana free"),
  (696.70, 698.09, S, "Even the name carries both men  [last take]"),
  (701.02, 713.04, C, "Danquah was arguing for New Ghana ... put the name on the map  [last take]"),
 ]),
 ("q4", [
  (718.27, 770.14, None, "Aba, The Restless ... without ever facing a trial"),
  (778.86, 798.07, 0.7, "A year and twenty days later ... torn from the walls  [retake]"),
  (803.16, 817.11, C, "his books went onto bonfires ... The End of Tyranny  [retake]"),
  (834.28, 844.83, S, "The same new rulers gave Danquah a national funeral ... only in 1998  [2nd take]"),
  (885.97, 900.75, S, "From those years ... championed in government today by the NDC  [3rd take]"),
 ]),
 ("q5", [
  (906.31, 922.30, None, "Then Baaba found the detail ... one founder"),
  (941.01, 962.09, S, "In 2019, under President Akufo-Addo ... Kwame Nkrumah Memorial Day  [retake]"),
  (967.61, 981.82, S, "In June 2025 ... back and forth"),
  (1009.49, 1018.45, 0.7, "The fight now travels ... wasn't built by one man  [2nd pass]"),
  (1039.28, 1051.49, S, "the next day the Nigerian journalist David Hundeyin ... called it contrived  [3rd pass]"),
 ]),
 ("verdict", [
  (1064.79, 1087.17, None, "Close to one in the morning ... declared the nation free  [retake]"),
  (1092.70, 1120.74, S, "Then the free nation detained Danquah until he died ... onto a banknote  [retake; first said 'detained Nkrumah']"),
  (1129.62, 1133.38, 0.8, "Move the apostrophe as you like; the facts do not move.  [held beat before the last line]"),
 ]),
 ("close", [
  (1136.74, 1141.11, None, "This has been a Gold Coast Palava Special ... Cheers."),
 ]),
]

pcm = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", SRC, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                                   capture_output=True).stdout, np.float32).copy()
hop = SR // 100
e = np.sqrt(np.convolve(pcm ** 2, np.ones(hop) / hop, "same")[::hop] + 1e-12)
db = 20 * np.log10(e + 1e-12)

def quiet(a, b):
    i0, i1 = max(0, int(a * 100)), int(b * 100)
    return (i0 + int(np.argmin(db[i0:i1]))) / 100

def cut_in(x):
    if isinstance(x, str): t = float(x[1:]); return quiet(t - 0.09, t + 0.02)
    return quiet(x - 0.22, x - 0.02)

def cut_out(x):
    if isinstance(x, str):   # word end: run on to the first real silence (sibilants trail off below Whisper's end time)
        t = float(x[1:]); i = int(t * 100)
        while db[i] > -55 and i < int((t + 0.4) * 100): i += 1
        return i / 100 + 0.02
    return quiet(x + 0.03, x + 0.28)

def cap_pauses(a, b):
    """split [a,b] around silences longer than MAXP, keeping MAXP/2 each side"""
    i0, i1 = int(a * 100), int(b * 100); sil = db[i0:i1] < -52; segs = []; start = a; k = 0
    while k < len(sil):
        if sil[k]:
            j = k
            while j < len(sil) and sil[j]: j += 1
            if (j - k) / 100 > MAXP:
                s0, s1 = (i0 + k) / 100, (i0 + j) / 100
                segs.append((start, s0 + MAXP / 2)); start = s1 - MAXP / 2
            k = j
        else: k += 1
    segs.append((start, b)); return segs

def piece(a, b):
    x = pcm[int(a * SR):int(b * SR)].copy(); f = int(FADE * SR)
    x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x

ROOM = pcm[int(2 * SR):int(20 * SR)].copy()   # 18 s of the session's own room tone (silent lead-in)
def sil(t):
    """a pause filled with room tone, so the background never drops to digital silence at a joint"""
    n = int(t * SR); x = ROOM[:n].copy() if n <= len(ROOM) else np.resize(ROOM, n)
    f = min(int(0.02 * SR), n // 2)
    if f: x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    return x

master, stems, report, t = [], {}, [], 0.0
for si, (name, spans) in enumerate(SECTIONS):
    sec = []
    for (a, b, gap, note) in spans:
        A, B = cut_in(a), cut_out(b)
        if gap is not None: sec.append(sil(gap))
        here = 0.5 + sum(len(m) for m in master) / SR + (SECTION_GAP if si else 0) + sum(len(p) for p in sec) / SR
        for (x, y) in cap_pauses(A, B): sec.append(piece(x, y))
        report.append({"section": name, "src_in": A, "src_out": B, "out_at": round(here, 2), "note": note})
    s = np.concatenate(sec); stems[name] = s
    if si: master.append(sil(SECTION_GAP))
    secstart = sum(len(m) for m in master) / SR
    master.append(s)
    report.append({"section": name, "out_start": round(secstart, 3), "out_dur": round(len(s) / SR, 3)})
lead = sil(0.5)
full = np.concatenate([lead] + master + [sil(1.0)])
def wr(path, x):
    subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-c:a","pcm_f32le",path],input=x.astype(np.float32).tobytes(),check=True)
wr(f"{OUT}/vo_cut_pre.wav", full)
for n, s in stems.items(): wr(f"{OUT}/vo/{n}_pre.wav", np.concatenate([sil(0.25), s, sil(0.4)]))
json.dump(report, open("/home/user/gold-coast-palava/sp4/work/edl_vo.json", "w"), indent=1)
print(f"total {len(full)/SR:.1f}s")
for r in report:
    if "out_start" in r: print(f"  {r['section']:10} starts {r['out_start']+0.5:7.2f}s  dur {r['out_dur']:6.2f}s")
