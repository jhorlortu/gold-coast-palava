# Edition 8 "The Dam That Made a Lake" — voiceover edit from the client's raw recording (24:44, many retakes).
# Spans are source ranges (seconds in src/vo_raw.m4a) of the best take per script line, chosen against the script
# (work/vo_sections) from the utterance-by-utterance transcript (transcript_chunks.json). Audio is taken from the
# DeepFilterNet3-enhanced copy of the raw (src/vo_raw_dfn.wav, same timing); cut points are found on the raw's energy.
# Cuts snap to the quietest 10 ms near each edge. "w" prefix = cut at a word boundary (tighter search).
# Pacing as Editions 6 and 7: see pace(). Sections are separated by SECTION_GAP.
import json, subprocess, numpy as np

ROOT = "/home/user/gold-coast-palava/ed8"
RAW, SRC, OUT = f"{ROOT}/src/vo_raw.m4a", f"{ROOT}/src/vo_raw_dfn.wav", f"{ROOT}/src"
SR = 48000
MAXP, SECTION_GAP, FADE = 0.55, 1.2, 0.012
S, C, PARA = 0.42, 0.22, 0.65
def pace(g):
    if g is None: return None
    if g >= 1.0: return PARA
    if g >= 0.4: return S
    return min(g, C)

SECTIONS = [
 ("the-nest", [
  (59.49, 69.33, None, "Chale, this gbeker tee the lights in the Nest flicker(ed twice) ... work through a flicker.  [2nd pass]"),
  (70.20, 83.93, 0.50, "On the shared table tonight ... kept by the door.  [2nd pass]"),
  (84.77, "w86.25", 0.50, "The lantern explains itself.  [2nd pass]"),
  (92.92, 95.18, 0.50, "The drawing and the bulb are tonight's story.  [3rd try]"),
  (98.10, 102.86, 0.50, "Whose pot that is ... before we close.  [2nd take]"),
 ]),
 ("welcome", [
  (104.74, 110.44, None, "Chale, how the thing dey go? ... and this"),
  (1453.11, 1453.43, 0.0, "eighth  [spliced from the Dispatch: 'the eighth edition']"),
  (110.44, 114.58, 0.0, "edition costs about fifty megabytes ... in case."),
  (138.88, 152.06, 0.50, "If you missed our second edition ... argued against.  [3rd take]"),
 ]),
 ("front-page", [
  (156.44, 160.52, None, "Page one, and every headline is a question. Our lead:"),
  (170.37, 175.91, 0.30, "why did Ghana build the largest man-made lake ... built for?  [retake: 1st said 'mermaid']"),
  (180.83, 185.01, 0.50, "How many villages did the water swallow ...  [retake]"),
  (186.40, 189.52, 0.50, "Why did the whole Akosombo go dark for days this April?"),
  (200.72, 205.54, 0.50, "What do the people of Mepe still say ... October 2023?  [4th take]"),
  (206.96, 209.14, 0.50, "And tucked in the corner like a classified ad:"),
  (212.93, 216.07, 0.30, "what is still standing at the bottom of the Volta Lake, sixty years on?  [retake]"),
 ]),
 ("lead-story", [
  (235.36, 237.38, None, "The idea is older than Ghana.  [2nd pass]"),
  (238.29, "w251.58", 0.50, "A British geologist ... power for one industry above all:"),
  ("w254.22", 255.68, 0.22, "turning our bauxite into aluminium.  [retake: 'turning all our' removed]"),
  (260.48, 270.41, 0.50, "Nkrumah took that colonial plan ... not queuing."),
  (271.50, 287.07, 0.50, "The buyer he found ... a smelter in Tema worth building."),
  (318.26, 328.10, 0.50, "With that contract signed ... Impregilo began work.  [4th take]"),
  (336.73, 342.43, 0.50, "Twenty-eight workers died ... Akosombo town.  [retake]"),
  (364.04, 379.35, 0.50, "What they built is a rock-fill wall ... West Africa.  [3rd take]"),
  (428.55, 440.21, 1.00, "As the gates closed ... four hundred kilometres long,  [2nd pass]"),
  (447.09, 453.03, 0.30, "and it took with it about seven hundred and forty villages ... eighty thousand people.  [retake]"),
  (454.69, 471.47, 0.50, "Nkrumah had promised ... could feed them."),
  (479.29, 484.84, 0.50, "The thing pain me oo: the people who gave up the most ... the light.  [retake]"),
 ]),
 ("the-wire", [
  (539.21, 548.21, None, "On Saturday the twenty-second of January 1966 ... the Volta River dam,  [5th take]"),
  (556.94, 563.10, 0.30, "and he paid tribute that day ... in the interests of the nation.  [retake]"),
  (589.04, 604.87, 0.50, "He called it the start of Ghana's industrial age ... sugar, soap and milk.  [2nd pass]"),
  (606.64, 618.69, 0.50, "Thirty-three days later ... never ran the country it lit."),
  (624.19, 629.85, 0.50, "The smelter that the dam was built for ... under the generals.  [retake]"),
  (631.57, 637.21, 1.00, "The world that week: two days after Akosombo, on Monday the twenty-fourth of January,"),
  (645.00, 651.38, 0.22, "Indira Gandhi was sworn in ... big dams and big power.  [retake]"),
  (681.58, 699.78, 0.50, "That same morning, an Air India Boeing 707 ... atomic energy programme.  [5th take]"),
  (724.83, 728.71, 0.50, "Three stories in three days, and each one was about the same thing:  [1st take]"),
  (739.08, 741.40, 0.30, "who controls the power that a young nation needs?  [2nd take]"),
 ]),
 ("palava-desk", [
  (752.59, 760.24, None, "Now the palava, and it comes in two rounds. Round one: was the dam built for Ghana or for the smelter?"),
  (786.77, 801.46, 0.50, "The case for the deal ... from the early seventies.  [retake: 1st said 'for the early 70s']"),
  (802.98, 803.80, 0.50, "The case against:"),
  (809.36, 827.56, 0.30, "VALCO usually took around sixty per cent ... from Côte d'Ivoire at five;  [retake]"),
  (837.22, 844.04, 0.30, "and for decades the smelter melted imported alumina ... left the country raw.  [retake]"),
  (871.71, 879.42, 0.50, "Ghana took VALCO over in the 2000s ... a fraction of its size.  [5th take]"),
  (881.06, 900.12, 1.00, "Round two ... a water highway to the north."),
  (913.35, 926.46, 0.50, "The communities' case ... stalled in 2010,  [retake]"),
  (937.07, 945.47, 0.30, "and sixty years on, some of them still say ... forgotten by it.  [3rd take]"),
  (946.24, 949.58, 0.50, "Both cases are on the record. No verdict from this desk."),
 ]),
 ("then-v-now", [
  (953.26, 961.00, None, "Then, the dam was the pride ... only when it fails."),
  (962.00, 972.45, 0.50, "In September and October 2023 ... spilled water from (their) Akosombo and Kpong,  [1st pass; 'from their' is joined speech, no clean cut]"),
  (1005.32, 1012.85, 0.30, "and more than thirty thousand people downstream ... lost their homes to the flood.  [3rd pass]"),
  (1013.95, 1017.53, 0.50, "The VRA has said the spill was necessary to protect the dam;"),
  (1029.49, 1039.72, 0.30, "a parliamentary committee later called it technically justified ... still waiting.  [3rd take]"),
  (1040.72, "w1045.50", 0.50, "Then on Thursday the twenty-third of April this year, at about two in the afternoon,"),
  (1048.02, 1060.49, 0.22, "fire tore through the GRIDCo substation ... from Accra to Tamale.  [retake]"),
  (1061.62, "x1062.82", 0.50, "The President visited"),
  ("x1063.91", 1068.09, 0.12, "and called it an act of God; the cause is still under investigation.  ['on the thirteenth' removed: script says thirtieth]"),
  (1084.62, 1102.37, 1.00, "Look south for a mirror ... drowned their homes.  [2nd pass]"),
  (1103.15, "w1105.41", 0.50, "Big dams light the cities first;"),
  (1109.32, 1112.44, 0.30, "the people beside the water are too often the last in the queue.  [retake]"),
  (1209.33, 1215.39, 1.00, "And here is the item in the corner of page one. When the lake rose ...  [2nd pass]"),
  (1218.51, 1232.64, 0.50, "About three and a half thousand square kilometres ... over the years.  [2nd pass]"),
  (1240.54, 1256.03, 0.50, "Today divers from a Ghanaian company ... Notre-Dame in Paris."),
  (1261.06, 1263.32, 0.50, "Ghana's greatest forest is at the bottom of a lake.  [retake]"),
 ]),
 ("team-aside", [
  (1268.68, "x1286.34", None, "Back at the Nest, the clay pot is Baaba's ... they were moved"),
  ("x1286.68", 1297.27, 0.06, "to one of the fifty-two resettlement towns ... over thirty years.  ['on' removed]"),
  (1303.33, 1307.51, 0.50, "The pot is the only thing ... still survives.  [retake]"),
  (1315.24, 1320.28, 0.50, "Baaba did the research ... asked to do it,  [retake: 1st said 'anybody']"),
  (1326.96, 1335.44, 0.30, "and when Kwame, The Combative ... went back to her desk.  [retake: 1st said 'prize']"),
  (1336.82, 1337.76, 0.50, "He did not argue."),
  (1338.59, 1343.91, 0.50, "Baaba says she studies so hard ... for a nation once,"),
  (1352.83, 1356.57, 0.30, "and she intends to make sure the nation pays them back in her.  [2nd take]"),
  (1357.86, 1359.88, 0.50, "I will tell you more about Baaba in good time."),
 ]),
 ("editors-note", [
  (1386.90, "w1394.81", None, "In technical drawing class, every structure we drew that looked like a dam had a spillway,  [2nd take]"),
  (1410.63, 1416.67, 0.30, "the part designed for the day the pressure gets too high ... without breaking the wall.  [3rd take]"),
  (1417.53, 1420.37, 0.50, "Engineers plan for that day from the first line."),
  (1421.09, 1426.42, 0.50, "Nations should too. They should tell the people downstream before they open the gates."),
 ]),
 ("letters-page", [
  (1429.43, 1450.71, None, "Letters Page ... Answer both (questions) ... I will pin the best answer.  ['questions in' is joined speech]"),
 ]),
 ("dispatch", [
  (1452.55, "w1457.43", None, "That is the eighth edition ... complete, checked, stamped,  [1st take: the 2nd said 'completes']"),
  (1467.14, 1481.57, 0.22, "priced at about fifty megabytes ... Chale, I go see you for the next one.  [2nd take]"),
 ]),
]

def dec(p):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                                        capture_output=True, check=True).stdout, np.float32).copy()
raw, pcm = dec(RAW), dec(SRC)
n = min(len(raw), len(pcm)); raw, pcm = raw[:n], pcm[:n]
hop = SR // 100
db = 20 * np.log10(np.sqrt(np.convolve(raw ** 2, np.ones(hop) / hop, "same")[::hop] + 1e-12) + 1e-12)

# --- v2 (client: word endings and the last digits of years were cut; "edition, edition"; unwanted sounds) ----------
# Cut points follow the voice, not Whisper's word times: every span edge is snapped to a transcribed word (span start ->
# the word starting nearest it, span end -> the word ending nearest it). The end then flood-fills forward through the
# enhanced audio (anything within 42 dB of the speech level, bridging gaps up to 150 ms: the closure before a final
# t/k/p, then a soft decay down to -50 dB for up to 150 ms), never past the next transcribed word. The start floods back
# up to 150 ms through soft onsets (s, f, h), never before the previous word. So mid-phrase joins (the "eighth" splice,
# removed words) cannot carry a fragment of the neighbouring word.
WORDS = [w for sg in json.load(open(f"{ROOT}/work/transcript_chunks.json"))["segments"] for w in sg["words"]]
WORDS.sort(key=lambda w: w["s"])
DBE = 20 * np.log10(np.sqrt(np.convolve(pcm.astype(np.float64) ** 2, np.ones(hop) / hop, "same")[::hop] + 1e-12) + 1e-12)
REF = float(np.percentile(DBE[DBE > -70], 95)); THR_F, THR_D = REF - 42, REF - 50
def tv(x): return float(x[1:]) if isinstance(x, str) else x
def wi_start(t): return min(range(len(WORDS)), key=lambda i: abs(WORDS[i]["s"] - t))
def wi_end(t): return min(range(len(WORDS)), key=lambda i: abs(WORDS[i]["e"] - t))
def flood_end(i):
    e = WORDS[i]["e"]; nxt = WORDS[i + 1]["s"] if i + 1 < len(WORDS) else e + 1
    hi = int(((nxt - 0.02) if nxt - e < 2.0 else e + 0.7) * 100); r = int(e * 100)
    hi = max(hi, r + 1)
    while r + 1 < hi and (DBE[r + 1] > THR_F or (DBE[r + 2:min(hi, r + 16)] > THR_F).any()): r += 1
    d = 0
    while r + 1 < hi and d < 15 and DBE[r + 1] > THR_D: r += 1; d += 1
    return min((r + 1) / 100 + 0.03, hi / 100)
def flood_start(i):
    s0 = WORDS[i]["s"]; prv = WORDS[i - 1]["e"] if i else s0 - 1
    lo = int(((prv + 0.02) if s0 - prv < 2.0 else s0 - 0.5) * 100); l = int(s0 * 100); lo = min(lo, l)
    lim = max(lo, l - 15)
    while l - 1 > lim and (DBE[l - 1] > THR_F or (DBE[max(lim, l - 6):l - 1] > THR_F).any()): l -= 1
    return max(lo / 100, l / 100 - 0.02)
USED = set()
# "x" prefix = an exact time measured on the energy (used where Whisper's word boundaries are wrong)
def cut_in(x):
    if isinstance(x, str) and x[0] == "x": t = float(x[1:]); return t, min(range(len(WORDS)), key=lambda i: abs(WORDS[i]["s"] - t) if WORDS[i]["s"] >= t - 0.3 else 99)
    i = wi_start(tv(x)); return flood_start(i), i
def cut_out(x):
    if isinstance(x, str) and x[0] == "x": t = float(x[1:]); return t, min(range(len(WORDS)), key=lambda i: abs(WORDS[i]["e"] - t))
    i = wi_end(tv(x)); return flood_end(i), i

def cap_pauses(a, b):
    i0, i1 = int(a * 100), int(b * 100); sil = DBE[i0:i1] < THR_D; segs = []; start = a; k = 0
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

# Gate: inside a kept span, sound that is not part of a word (breaths, lip smacks, clicks, a throat clear) is turned
# down to -20 dB. A word's protected zone runs from 80 ms before its start to 250 ms after its flooded end.
COV = np.zeros(len(DBE), bool)
def protect(i):
    a = int((min(WORDS[i]["s"], flood_start(i)) - 0.08) * 100); b = int((flood_end(i) + 0.25) * 100)
    COV[max(0, a):b] = True
def gate(a, x):
    f0 = int(a * 100); n = len(x); nf = int(np.ceil(n / hop)) + 1
    g = np.ones(nf, np.float32)
    for k in range(nf):
        f = f0 + k
        if 0 <= f < len(DBE) and not COV[f] and DBE[f] > THR_D: g[k] = 0.1
    g = np.convolve(np.pad(g, 3, mode="edge"), np.ones(7) / 7, "valid")
    return x * np.interp(np.arange(n) / hop, np.arange(len(g)), g).astype(np.float32)

def piece(a, b):
    x = gate(a, pcm[int(a * SR):int(b * SR)].copy()); f = int(FADE * SR)
    x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x

# room tone: the enhanced recording's own quietest stretch (after DeepFilterNet it is close to silence)
_w = int(2.0 * 100); _sm = np.convolve(db, np.ones(_w) / _w, "valid"); _i = int(np.argmin(_sm[:int(1480 * 100)]))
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
        (A, ia), (B, ib) = cut_in(a), cut_out(b)
        for k in range(ia, ib + 1): protect(k)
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
# diagnostic: loud sound gated inside kept spans (a word Whisper missed would show up here)
_bad = []
for r in report:
    if "src_in" not in r: continue
    for f in range(int(r["src_in"] * 100), int(r["src_out"] * 100)):
        if not COV[f] and DBE[f] > REF - 18: _bad.append(f / 100)
runs = []
for t in _bad:
    if runs and t - runs[-1][1] < 0.05: runs[-1][1] = t
    else: runs.append([t, t])
print("gated loud runs:", len(runs), [(round(a, 2), round(b - a + 0.01, 2)) for a, b in runs][:40])
