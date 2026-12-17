# Special No. 5 "The Paper and the Throne" — voiceover edit from the client's raw recording (21:16, many retakes).
# Each span is a source range (seconds in src/vo_raw.m4a) of the best take, chosen against vo_script.txt from the
# phrase-by-phrase transcript (phrases.log). Cuts snap to the quietest 10 ms near each edge. Client asked for tight
# pacing ("take away all the spaces and pauses"): sentence joins 0.42 s, comma joins 0.22 s, natural pauses capped at MAXP.
import json, subprocess, numpy as np, sys

SRC = "/home/user/gold-coast-palava/sp5/src/vo_raw.m4a"
OUT = "/home/user/gold-coast-palava/sp5/src"
SR = 48000
MAXP, SECTION_GAP, FADE = 0.55, 1.2, 0.012
S, C = 0.42, 0.22   # join after a sentence end / mid-sentence

SECTIONS = [
 ("cold-open", [
  (14.52, 52.07, None, "At thirteen minutes to ten ... soldiers took the country  [single take; check 'November']"),
  (70.50, 91.58, S, "Look around us tonight ... How did we get here?  [2nd pass, runs on into Benin / Ghana lines]"),
 ]),
 ("welcome", [
  (131.34, 148.66, None, "My people, what dey go on? ... you judge  [3rd take, the complete one]"),
 ]),
 ("q1", [
  (155.18, 190.86, None, "Baaba, The Ascendant ... as he stays in office"),
  (209.74, 210.57, S, "Now his side of it  [last take]"),
  (212.12, 227.06, 0.12, "On the first of August 1962 ... people around him did not  [retake]"),
  (228.11, 233.24, C, "In January 1964, a police constable fired on him at Flagstaff House"),
  (267.77, 280.66, S, "Nkrumah and his defenders ... would strangle  [last take, complete run]"),
  (290.86, 307.84, S, "His critics answer with a date ... of a totalitarian kind  [retake]"),
  (316.87, 330.17, S, "On the ninth of December 1963 ... plotting Kulungugu  [retake]"),
  (336.07, 339.67, S, "Within days Korsah was dismissed ... stayed in detention  [retake]"),
  (358.42, 369.90, S, "Then came the referendum ... hundreds of places  [retake]"),
  (375.14, 388.66, S, "The amendment it produced ... middle stripe to white"),
 ]),
 ("q2", [
  (401.03, 411.21, None, "Amo, The Discerning ... by way of Peking"),
  (434.79, 441.93, S, "On the twenty-third ... on manoeuvres  [3rd take]"),
  (443.16, 454.03, S, "Before dawn on Thursday ... Operation Cold Chop"),
  (458.32, 465.14, C, "Flagstaff House held out ... had been broken"),
  (470.31, 477.36, S, "That afternoon in Peking ... govern  [2nd take]"),
  (478.46, 489.53, S, "Here is the one per cent ... back on the flag"),
  (524.20, 534.94, 0.7, "Meanwhile ... Sukarno ... his generals  [last take]"),
 ]),
 ("q3", [
  (537.53, 543.41, None, "Aba, The Restless ... the answer is a decree"),
  (564.88, 577.79, S, "The National Liberation Council ... until the new Parliament sat  [retake]"),
  (578.85, 595.53, S, "Their last big decree ... Ghana"),
  (613.65, 631.06, S, "The new constitution answered 1964 clause by clause ... could stretch it  [retake]"),
  (740.95, 755.18, 0.7, "It lasted under two and a half years ... new transitional clauses  [last full take]"),
  (762.21, 775.67, C, "One of them, E. K. Sallah ... employ anybody  [retake]"),
  (780.33, 791.15, S, "On the thirteenth of January 1972 ... amenities coup  [check 'thirteenth']"),
  (803.01, 811.42, 0.7, "The next soldiers ... no parties at all"),
  (815.44, 833.61, S, "At the referendum ... removed him  [retake]"),
 ]),
 ("q4", [
  (837.39, 846.70, None, "Baaba asked about 1979 ... June 1979"),
  (852.42, 858.83, C, "and on the eighteenth of September ... into force  [retake]"),
  (866.85, 876.65, S, "It banned the one-party state ... abolish it  [retake]"),
  (879.97, 885.91, S, "It lasted twenty-seven months ... Rawlings came back  [retake]"),
 ]),
 ("q5", [
  (892.86, 907.42, None, "Amo asked who pushed ... appointed"),
  (910.08, 921.81, S, "Then the pressure came from both sides ... since 1983"),
  (976.43, 982.54, S, "A Committee of Experts ... wrote the text  [retake]"),
  (987.95, 997.35, C, "and the referendum on the twenty-eighth of April 1992 ... 35% turnout  [retake]"),
  (1003.46, 1020.29, S, "It got ninety-two point six ... from the courts"),
 ]),
 ("q6", [
  (1026.37, 1079.09, None, "Kwame asked the forbidden question ... not a prophecy"),
 ]),
 ("q7", [
  (1133.55, 1169.06, None, "Aba saved the hardest one for last ... a return to the IMF in 2023  [3rd take]"),
  (1221.41, 1228.29, S, "And the PNDC's model is not all gone ... its design  [last take]"),
 ]),
 ("verdict", [
  (1231.76, 1257.76, None, "Here is what the record allows ... everyone has kept it"),
  (1261.17, 1265.12, S, "Whether it is good enough ... Keep it in the open  [retake]"),
 ]),
 ("close", [
  (1268.40, 1272.73, None, "This has been a Gold Coast Palava Special ... Cheers."),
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

ROOM = pcm[int(3.5 * SR):int(14 * SR)].copy()   # 10 s of the session's own room tone (silent lead-in)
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
json.dump(report, open("/home/user/gold-coast-palava/sp5/work/edl_vo.json", "w"), indent=1)
print(f"total {len(full)/SR:.1f}s")
for r in report:
    if "out_start" in r: print(f"  {r['section']:10} starts {r['out_start']+0.5:7.2f}s  dur {r['out_dur']:6.2f}s")
