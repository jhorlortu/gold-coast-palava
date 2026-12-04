# Edition 7 "Ghana Must Go" — voiceover edit from the client's raw recording (21:50, many retakes).
# Spans are source ranges (seconds in src/vo_raw.m4a) of the best take per script line, chosen against vo_script.txt
# from the phrase-by-phrase transcript (phrases.log). Audio is taken from the DeepFilterNet3-enhanced copy of the raw
# (src/vo_raw_dfn.wav, same timing); cut points are found on the raw's energy. Cuts snap to the quietest 10 ms near
# each edge. "w" prefix = cut at a word boundary (tighter search). Sections are separated by SECTION_GAP.
# Tight pacing as Special No. 4: see pace().
import json, subprocess, numpy as np

ROOT = "/home/user/gold-coast-palava/ed7"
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
 ("the-nest", [
  (101.18, 103.80, None, "The harmattan has started its slow walk south.  [2nd pass]"),
  (104.73, 108.83, 0.50, "And this evening the light inside the Nest is the colour of dry sand."),
  (110.03, 127.08, 0.50, "In the corner by one desk ... almost nobody asks about."),
  (128.12, 134.54, 0.50, "On the shared table ... a nurse's white cap"),
  ("w141.95", 143.71, 0.22, "and a phone open on a flight booking.  [retake: 1st said 'the phone open']"),
  (149.32, 151.57, 0.50, "Whose bag is it? And where is it going?  [2nd read]"),
  (152.44, 153.84, 0.30, "I will tell you before we close."),
 ]),
 ("welcome", [
  (173.50, 201.81, None, "My people, what dey go on? ... meet on one dusty road."),
 ]),
 ("front-page", [
  (204.76, 246.33, None, "Page one ... crossed in anger from both sides?"),
 ]),
 ("lead-story", [
  (322.82, "w328.79", None, "On Monday the seventeenth ... Alhaji Ali Baba,  [3rd take: 'Nigeria's']"),
  ("w346.39", 350.47, 0.30, "went on air in Lagos ... Shehu Shagari's government:  [4th take]"),
  (364.79, 371.78, 0.50, "every foreigner ... or face arrest.  [retake]"),
  (378.22, 400.37, 0.50, "Nigeria had grown rich on oil ... threat to security and to jobs;  [retake]"),
  (406.26, 411.22, 0.40, "its critics, then and now ... could not fix.  [retake]"),
  (415.16, 442.51, 1.10, "Of the estimated two million ... took a new name."),
  (444.39, 451.37, 0.50, "On the twenty-fifth of January ... four more weeks,"),
  (456.45, 459.25, 0.30, "but by then the roads west were already full.  [retake: 1st said 'roots']"),
  (509.04, 512.56, 1.10, "The thing be say, as more of them go catch the border, then dem close am.  [ad-lib in Pidgin, final pass]"),
  (513.90, 547.68, 0.50, "Ghana's own borders ... rebuild their lives at home.  [final pass]"),
 ]),
 ("wire", [
  (552.45, 569.29, None, "Now turn the calendar back ... Aliens Compliance Order."),
  (583.73, "w589.05", 0.50, "Every foreigner in Ghana ... to get one or leave.  [3rd take; 'by Tuesday the 2nd of November' dropped: script says December]"),
  (592.50, 605.19, 0.50, "The government's case was economic ... outside the law."),
  (635.35, 671.15, 0.50, "Estimates of the number who left ... under Nkrumah.  [4th take]"),
  (672.93, 691.02, 1.10, "The world that week ... rainstorm over Florida."),
  (705.65, 713.07, 0.50, "The same week two men walked freely ... its own streets.  [4th take]"),
 ]),
 ("palava-desk", [
  (715.82, 718.91, None, "Now the palava, and it comes in two rounds."),
  (719.72, 763.62, 0.75, "Round one ... at home in the next."),
  (768.30, 773.33, 0.50, "The pattern is older than any one grudge ...  [retake]"),
  (779.08, 782.90, 1.10, "Round two: should Ghana send its nurses abroad on purpose?  [retake]"),
  (832.57, 851.67, 0.50, "The government's case ... sixty-one to Grenada in October,  [5th take, the only complete one]"),
  (857.04, 860.02, 0.30, "and the deal with Jamaica covers about four hundred more.  [retake]"),
  (861.26, 880.92, 0.50, "Ministers say ... leaving on their own,"),
  (889.20, 902.54, 0.30, "and a 2026 survey ... No verdict from this desk.  [3rd take]"),
 ]),
 ("then-v-now", [
  (905.65, 961.43, None, "Then, Ghanaians left Nigeria ... has not gone away:"),
  (972.95, 985.66, 0.40, "in June the Ghana Union of Traders Associations ... are legal.  [3rd take]"),
  (987.16, 1014.08, 1.10, "Look east ... returning their property."),
  (1020.59, 1030.61, 0.50, "The lesson is cheap to say ... losing them too.  [retake]"),
  (1032.89, 1035.13, 1.10, "And here is the item in the corner of page one."),
  (1042.37, 1050.99, 0.50, "Before Nigeria ever told Ghanaians to go ... again in 1969,  [retake]"),
  (1059.70, 1064.50, 0.30, "so the border at the heart of this story ... both sides.  [retake]"),
  (1065.52, 1084.93, 0.50, "And the bag itself has names ... named it after us."),
 ]),
 ("team-aside", [
  (1101.14, 1112.38, None, "Back at the Nest ... as long as she has worked here.  [4th take]"),
  (1118.69, 1123.06, 0.50, "She packed that bag in October ... her email,  [retake]"),
  (1128.25, 1134.15, 0.30, "and she has been carrying it ... always ready.  [retake: 1st missed 'and']"),
  (1145.01, 1155.47, 0.50, "This week she read ... she stopped reading.  [retake]"),
  (1164.71, 1190.37, 0.50, "Amo asked her one question ... more about Aba in good time.  [retake: 1st said 'asks']"),
 ]),
 ("editors-note", [
  (1209.33, 1213.13, None, "Before I edited a paper, I spent a year as a medic in a clinic,  [2nd take]"),
  (1200.20, 1204.28, 0.30, "and the nurses who trained me ... could have gone.  [1st take: the 2nd added 'and doctors']"),
  (1219.20, 1230.99, 0.50, "Nobody wrote their names ... board the plane."),
 ]),
 ("letters", [
  (1239.07, 1264.91, None, "Letters Page ... our own people who leave?  [retake]"),
  (1271.71, 1274.30, 0.50, "Write it in the comments, and I will pin the clearest lesson.  [last read]"),
 ]),
 ("dispatch", [
  (1277.75, 1282.53, None, "That is the seventh edition ... complete, checked, stamped,  [1st take: the 2nd said 'completes']"),
  (1291.40, 1303.82, 0.22, "priced at about fifty megabytes ... and to the world.  [2nd take]"),
  (1304.34, 1305.77, 0.50, "Chale, we go crosh."),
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
_w = int(2.0 * 100); _sm = np.convolve(db, np.ones(_w) / _w, "valid"); _i = int(np.argmin(_sm[:int(1300 * 100)]))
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
