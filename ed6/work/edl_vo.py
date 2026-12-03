# Edition 6 "The Soul of a Nation" — voiceover edit from the client's raw recording (18:51, many retakes).
# Spans are source ranges (seconds in src/vo_raw.m4a) of the best take per script line, chosen against vo_script.txt
# from the phrase-by-phrase transcript (phrases.log). Audio is taken from the DeepFilterNet3-enhanced copy of the raw
# (src/vo_raw_dfn.wav, same timing); cut points are found on the raw's energy. Cuts snap to the quietest 10 ms near
# each edge. "w" prefix = cut at a word boundary (tighter search). Sections are separated by SECTION_GAP.
# Tight pacing as Special No. 4: see pace().
import json, subprocess, numpy as np

ROOT = "/home/user/gold-coast-palava/ed6"
RAW, SRC, OUT = f"{ROOT}/src/vo_raw.m4a", f"{ROOT}/src/vo_raw_dfn.wav", f"{ROOT}/src"
SR = 48000
MAXP, SECTION_GAP, FADE = 0.55, 1.2, 0.012
# Pacing as Special No. 4 (client liked it): the gap values written below are mapped to sentence joins 0.42 s,
# comma joins 0.22 s (or the tighter value written), paragraph breaks 0.65 s.
S, C, PARA = 0.42, 0.22, 0.65
def pace(g):
    if g is None: return None
    if g >= 1.0: return PARA
    if g >= 0.4: return S
    return min(g, C)

SECTIONS = [
 ("cold-open", [
  (2.12, 36.21, None, "This evening the first harmattan haze ... I will tell you before we close."),
 ]),
 ("welcome", [
  (38.82, "w51.79", None, "Chale, how the thing dey go? ... instead of your brightness,"),
  (55.86, 57.71, 0.50, "because tonight's story is one you hear.  [retake: 1st said 'one you should hear']"),
  (59.43, 70.52, 0.75, "And if you missed ... both of them are at the table."),
 ]),
 ("front-page", [
  (72.90, 75.83, None, "Page one, and every headline is a question."),
  (76.91, 86.51, 0.55, "Our lead: what did a trumpeter ... where he came from?"),
  (90.59, 97.22, 0.75, "Why did the young government ... Black Star Line?  [retake after false start]"),
  (98.68, 113.40, 0.75, "What kept a hundred thousand ... in Ghanaian company?"),
 ]),
 ("lead-story", [
  (117.39, 148.14, None, "Start with the sound before the state ... gave highlife its jazz touch."),
  (165.82, 174.89, 0.70, "From 1950 the Tempos toured Nigeria ... swing and ballroom,  [2nd take, 1st had a long stall]"),
  (176.98, 183.46, 0.35, "and by the mid-fifties ... to keep their dancers.  [after two false starts]"),
  (185.52, 225.96, 1.10, "Then politics found the music ... Ghana Dance Ensemble at Legon."),
  (231.60, 238.67, 0.60, "In 1961 it even poured the concrete ... the Queen's visit.  [retake: 1st said 'toured']"),
  (239.67, 244.39, 0.60, "But the thing be say ... locked by the next."),
  (281.42, 295.95, 0.60, "After the coup of February 1966 ... Nkrumah's court jester.  [4th take, the only complete one]"),
 ]),
 ("wire", [
  (299.05, 339.36, None, "On Wednesday the twenty-third of May 1956 ... a tune renamed for the day,"),
  (340.18, 341.31, 0.25, "All for You, Louie,"),
  (347.01, 351.80, 0.30, "and Armstrong pulled out his trumpet ... to the cars.  [retake]"),
  (352.92, "w363.33", 0.60, "Within hours ... before a crowd"),
  (364.22, 366.40, 0.20, "counted at about a hundred thousand,  [1st take: 'at'; retake said 'as']"),
  (370.31, 374.62, 0.30, "and the next day he jammed with E.T. at Mensah's own Paramount club."),
  (376.85, 383.63, 1.10, "At Achimota the dancers came out ... while Louis played."),
  (407.79, 417.03, 0.65, "Among the dancers he saw a woman ... from here, way back.  [4th take, the only complete one]"),
  (418.34, 429.77, 0.65, "On Thursday the twenty-fourth ... so black and blue,"),
  (432.89, 438.89, 0.45, "and Murrow's cameras caught Nkrumah visibly moved. Armstrong flew out on the twenty-fifth."),
  (440.39, 441.31, 1.10, "The world that week:"),
  (460.15, 472.14, 0.45, "on that same Thursday ... the host country's Lys Assia  [3rd take]"),
  (473.68, 475.57, 0.12, "won with a song called Refrain."),
  (481.35, 488.43, 0.65, "Europe was using music ... a nation that did not exist yet.  [retake]"),
 ]),
 ("palava-desk", [
  (491.71, 494.52, None, "Now the palava, and it comes in two rounds."),
  (494.98, 497.84, 0.75, "Round one: can a government make a culture?"),
  (499.01, 543.48, 0.65, "Fifteen years after Armstrong ... had fans charging the stage;"),
  (544.44, 550.20, 0.45, "Ike and Tina Turner ... after two in the morning;"),
  (551.92, 556.25, 0.45, "Ghana sent up Kwaa Mensah, Charlotte Dada and the Aliens;  [1st take]"),
  ("w565.80", 573.10, 0.30, "and the Voices of East Harlem closed with gospel ... after the start.  [2nd take]"),
  (573.98, 576.73, 0.55, "The Daily Graphic called it Ghana's answer to Woodstock."),
  (581.16, 605.18, 0.80, "The case for the state ... phones and YouTube."),
  (607.07, 640.85, 1.10, "Round two: who owns the story of Afrobeats? ... No verdict from this desk."),
 ]),
 ("then-v-now", [
  (643.52, 649.60, None, "Then, the state built the stage ... trying something else."),
  (653.11, 662.44, 0.60, "On the tenth of December 2025 ... heritage of humanity.  [retake]"),
  (669.94, 673.87, 0.65, "On the eighth of June this year, Vice President Jane Naana Opoku-Agyemang  [retake]"),
  (678.67, 688.78, 0.20, "launched a revised national Cultural Policy ... more as infrastructure.  [retake]"),
  (690.05, "w696.22", 0.65, "On the second of August ... to carry the music abroad  [ends before 'ahead of Ghana's 70']"),
  (699.09, 700.37, 0.22, "ahead of Ghana at Seventy,  [retake]"),
  (701.17, "w705.37", 0.40, "and in July voices in the arts were urging that Adinkra symbols"),
  ("w710.24", 714.10, 0.10, "and our indigenous crafts be built into the anniversary's very brand.  [retake]"),
  (715.93, 717.52, 1.10, "Look east for the other model."),
  (718.36, 729.40, 0.55, "In 1994, a report ... one and a half million Hyundai cars."),
  (743.46, 758.00, 0.65, "That same year Korea ... what kind of stage it builds this time."),
  (868.13, 870.09, 1.20, "And here is the item in the corner of page one.  [3rd pass]"),
  (870.99, 876.09, 0.55, "Follow one trumpet line. E.T. Mensah's Tempos toured Nigeria from 1950,"),
  (879.56, 883.78, 0.30, "and a Lagos trumpeter named Victor Olaiya built his Cool Cats in the Tempos' style,"),
  (886.91, 888.28, 0.20, "with a Ghanaian on saxophone.  [retake]"),
  (889.16, 898.34, 0.60, "A young Fela Kuti ... filed under James Brown's soul,"),
  (840.72, 843.14, 0.30, "Fela gave it a name: Afrobeat.  [1st pass: the 3rd pass said 'Afrobeats']"),
  (901.55, 909.58, 0.65, "Then in April 2011 ... for his new radio show."),
  (910.49, 915.37, 0.60, "Both names ... in Ghanaian company. E no be small thing."),
 ]),
 ("team-aside", [
  (936.26, 947.50, None, "Back at the Nest ... tonight it was his ears.  [3rd take]"),
  (948.19, 995.40, 0.65, "Aba, The Restless ... I will tell you more about Amo in good time."),
 ]),
 ("editors-note", [
  (1014.82, 1033.72, None, "Before I edited a paper ... strike with its culture.  [retake]"),
 ]),
 ("letters", [
  (1047.96, 1066.45, None, "Letters Page ... pin the strongest argument.  [retake]"),
 ]),
 ("dispatch", [
  (1107.26, 1124.58, None, "That is the sixth edition ... and to the world.  [3rd pass]"),
  (1125.14, 1127.64, 0.55, "Menners, vim dey. Make we chat later."),
 ]),
]

def dec(p):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                                        capture_output=True, check=True).stdout, np.float32).copy()
raw, pcm = dec(RAW), dec(SRC)
n = min(len(raw), len(pcm)); raw, pcm = raw[:n], pcm[:n]
hop = SR // 100
db = 20 * np.log10(np.sqrt(np.convolve(raw ** 2, np.ones(hop) / hop, "same")[::hop] + 1e-12) + 1e-12)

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

# room tone: the enhanced recording's own quietest stretch (after DeepFilterNet it is close to silence)
_w = int(2.0 * 100); _sm = np.convolve(db, np.ones(_w) / _w, "valid"); _i = int(np.argmin(_sm[:int(1100 * 100)]))
ROOM = pcm[_i * hop:_i * hop + 2 * SR].copy()
def sil(t):
    k = int(t * SR); x = np.resize(ROOM, k).copy()
    f = min(int(0.02 * SR), k // 2)
    if f: x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    return x

master, stems, report = [], {}, []
for si, (name, spans) in enumerate(SECTIONS):
    sec = []
    for (a, b, gap, note) in spans:
        A, B = cut_in(a), cut_out(b)
        gap = pace(gap)
        if gap is not None: sec.append(sil(gap))
        here = 0.5 + sum(len(m) for m in master) / SR + (SECTION_GAP if si else 0) + sum(len(p) for p in sec) / SR
        for (x, y) in cap_pauses(A, B): sec.append(piece(x, y))
        report.append({"section": name, "src_in": A, "src_out": B, "out_at": round(here, 2), "note": note})
    s = np.concatenate(sec); stems[name] = s
    if si: master.append(sil(SECTION_GAP))
    secstart = sum(len(m) for m in master) / SR
    master.append(s)
    report.append({"section": name, "out_start": round(secstart, 3), "out_dur": round(len(s) / SR, 3)})
full = np.concatenate([sil(0.5)] + master + [sil(1.0)])
def wr(path, x):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_f32le", path],
                   input=x.astype(np.float32).tobytes(), check=True)
wr(f"{OUT}/vo_cut_pre.wav", full)
json.dump(report, open(f"{ROOT}/work/edl_vo.json", "w"), indent=1)
print(f"total {len(full)/SR:.1f}s  (room tone from {_i/100:.1f}s)")
for r in report:
    if "out_start" in r: print(f"  {r['section']:13} starts {r['out_start']+0.5:7.2f}s  dur {r['out_dur']:6.2f}s")
