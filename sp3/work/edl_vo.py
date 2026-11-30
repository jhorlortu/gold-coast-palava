# Special No. 3 "One For Eight" — voiceover edit from the client's raw recording (18:37, many retakes).
# Each span is a source range (seconds in src/vo_raw.m4a) of the best take, chosen against vo_script.txt
# from the phrase-by-phrase transcript (phrases.log). Cuts snap to the quietest 10 ms near each edge.
# Join gaps: explicit where a span starts mid-sentence, else 0.62 s after a sentence end.
# Long natural pauses inside a span are capped at MAXP. Sections are separated by SECTION_GAP in the
# continuous master; each section is also written as its own stem for the video build.
import json, subprocess, numpy as np, sys

SRC = "/home/user/gold-coast-palava/sp3/src/vo_raw.m4a"
OUT = "/home/user/gold-coast-palava/sp3/src"
SR = 48000
MAXP, SECTION_GAP, FADE = 1.0, 1.6, 0.012

# (start, end, gap_before, note). w: prefix = cut at a word boundary (tighter search window)
_n = len(subprocess.run(["ffmpeg", "-v", "error", "-i", SRC, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout) // 4
PICK0 = _n / SR + 2.0      # where the pickup starts in the combined source (decoded raw length + 2 s)
PICK_GAIN = 10 ** (1.7 / 20)   # pickup measured 1.7 dB quieter than the session
SECTIONS = [
 ("cold-open", [
  (26.69, "w54.67", None, "At nineteen minutes ... down to home addresses"),
  (60.20, 95.67, 0.16, "and the children's schools ... international espionage  [skips 'children's books' flub]"),
  (99.09, 106.44, 0.45, "the exchange of America's Ghanaian assets ... one Ghanaian citizen  [retake]"),
 ]),
 ("welcome", [
  (115.12, 142.34, None, "Chale, how the thing dey go? ... you can decide  [2nd take]"),
 ]),
 ("q1", [
  (148.39, "w161.06", None, "Baaba, The Ascendant ... one of the Agbotui sisters,"),
  (164.67, 169.73, 0.30, "the same family as Jerry Rawlings' mother, which made him ... first cousin  [retake]"),
  (172.72, 204.19, 0.35, "although the American newspapers ... would give him  [retake]"),
  (217.45, 228.20, 0.70, "By 1983 ... Captain Kojo Tsikata  [retake]"),
 ]),
 ("q2", [
  (235.65, 240.20, None, "Kwame, The Combative ... inside the CIA  [retake]"),
  (251.29, 260.56, 0.62, "In May 1983 ... embassy in Accra  [retake]"),
  (261.16, "w262.36", 0.30, "with top-secret clearance,"),
  (270.67, 276.93, 0.34, "not enthusiastic, she had written ... became lovers  [retake]"),
  (277.63, "w281.91", 0.62, "That same year ... dinner at her house"),
  ("w285.70", 292.13, 0.06, "noticed a photograph on her dressing table ... his chest  [retake]"),
  (303.11, 314.78, 0.55, "She later said ... told only to be careful. According to FBI ... CIA officers  [retake]"),
  (317.72, 322.02, 0.30, "and of the Ghanaians reporting to them ... he answered  [retake]"),
  (327.83, 347.65, 0.45, "Yes you can ... overthrow the government"),
  (PICK0 + 2.75, PICK0 + 10.75, 0.70, "The CIA's own internal study ... to spy for an African intelligence service  [client pickup, 30 Nov]"),
 ]),
 ("q3", [
  (374.33, 403.83, None, "Aba asked how it ended ... FBI agents arrested him"),
  (407.99, 436.06, 0.50, "Sharon was arrested the next day ... were arrested  [retake]"),
 ]),
 ("q4", [
  (442.48, 463.19, None, "Amo ... asked the real question ... and Ahwoi himself,"),
  (468.13, 476.88, 0.32, "whose office oversaw the tribunals ... a hundred names  [retake]"),
  (480.27, 489.73, 0.20, "and the plane at Tamale ... own intelligence  [retake]"),
  (496.39, 501.27, 0.45, "a spy's sins could not be visited ... his parents  [retake]"),
  (503.34, "w507.42", 0.40, "and an American military plane on Ghanaian soil was a danger because"),
  ("w519.84", 524.57, 0.16, "in the words Ahwoi records, what if five hundred US Marines ...  [take 4]"),
  (648.35, 665.03, 1.00, "The final deal ... London Heathrow  [2nd pass]"),
  (672.08, 689.42, 0.32, "the Ghanaians would be driven by road to Lomé ... stay secret  [retake]"),
 ]),
 ("q5", [
  (692.19, 708.23, None, "Of all those names ... two state corporations"),
  (756.49, 762.16, 0.70, "Abel Edusei ... being an asset,  [retake]"),
  (767.69, 769.66, 0.25, "said he believed Rawlings did not like him,"),
  (778.52, 783.94, 0.30, "took a day to consult his lawyer ... freedom back  [retake]"),
  (788.50, 798.09, 0.70, "Major John Kwaku Awuakye ... When can I leave?"),
  (809.64, 822.47, 0.65, "Years later ... hold both  [3rd take]"),
  (828.31, 849.64, 1.00, "In late November 1985 ... for his return"),
  (860.49, 869.84, 0.65, "That same week ... shout at Washington  [retake]"),
 ]),
 ("q6", [
  (877.60, 883.75, None, "Baaba asked how we know ... stayed sealed"),
  (886.90, 898.85, 0.55, "Then, as the Reconciliation Commission ... David Queen ... no such agreement  [retake]"),
  (903.37, 909.11, 0.35, "although he had not even been in Ghana in 1985. Ahwoi challenged ...  [retake]"),
  (1023.31, 1040.28, 0.25, "the embassy said nothing ... breaching state secrets,  [2nd pass]"),
  (1042.91, 1047.32, 0.30, "and Jerry Rawlings' office called ... grapevine accounts  [retake]"),
 ]),
 ("verdict", [
  (1050.04, 1093.66, None, "So, who won? ... broken by one denial"),
 ]),
 ("close", [
  (1109.00, 1113.82, None, "This has been a Gold Coast Palava Special ... back at the Nest. Cheers.  [2nd take]"),
 ]),
]

pcm = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", SRC, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                                   capture_output=True).stdout, np.float32).copy()
# the client's pickup line (src/pickup_african.m4a) is appended after the session, 2 s of silence apart
PICK = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", SRC.replace("vo_raw.m4a", "pickup_african.m4a"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                                    capture_output=True).stdout, np.float32)
pcm = np.concatenate([pcm, np.zeros(2 * SR, np.float32), PICK * PICK_GAIN])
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

ROOM = pcm[int(615 * SR):int(633 * SR)].copy()   # 18 s of the session's own room tone (long pause at 10:15)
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
json.dump(report, open("/home/user/gold-coast-palava/sp3/work/edl_vo.json", "w"), indent=1)
print(f"total {len(full)/SR:.1f}s")
for r in report:
    if "out_start" in r: print(f"  {r['section']:10} starts {r['out_start']+0.5:7.2f}s  dur {r['out_dur']:6.2f}s")
