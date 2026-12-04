# Edition 7 — "Ghana Must Go" · Voiceover cut notes

**Files:** `ed7/src/vo_final.wav` (master, **44.1 kHz / 24-bit**), `ed7/src/vo.mp3` (320 kbps), per-section stems in
`ed7/src/vo/`, before/after sample `ed7/src/vo_AB_before_after.mp3` (The Wire opening, "Now turn the calendar back…":
the raw recording level-matched, then the master).
**Length:** 11:52 (raw recording 21:50) · **Loudness:** −13.9 LUFS, true peak −1.5 dBTP
**Pacing (as Edition 6):** 0.42 s between sentences, 0.22 s at comma joins, 0.65 s at paragraph breaks, natural pauses
capped at 0.55 s, 1.2 s between sections. With stings, COMBO1/2 and the Colophon the edition will land near 13 minutes.

**Processing (same chain you approved on Edition 6):** best take of every line chosen against the script; cuts at the
quietest point between words; DeepFilterNet3 speech enhancement (background noise and room removed); high-pass 75 Hz;
matching EQ toward the house voice; clarity and body (+4 dB air above 9 kHz, +1.5 dB presence at 3.8 kHz, +2.5 dB warmth
at 120 Hz, −1 dB at 280 Hz); de-esser; two gentle compressors; light limiter; 44.1 kHz resample. Checked by transcribing
the finished cut and diffing it word by word against the script.

## Section start times in the cut
| Section | Starts | Section | Starts |
|---|---|---|---|
| The Nest (cold open) | 0:00.5 | Then v Now | 7:21 |
| Welcome ("My people, what dey go on?") | 0:40 | The Team Aside | 9:41 |
| Front Page | 1:10 | The Editor's Note | 10:39 |
| Lead Story | 1:49 | Letters Page | 11:02 |
| The Wire | 3:50 | The Dispatch | 11:30 |
| The Palava Desk | 5:29 | | |

## Please listen and confirm
1. **4:13 — the deadline date was dropped.** Every take says "by Tuesday the second of **November**"; the script (and the
   history) is the second of **December**. I cut the phrase, so the line now ends "…had fourteen days to get one or
   leave." The fourteen days still carry the meaning. Send a pickup of "by Tuesday, the second of December" if you want it back.
2. **3:13 — Pidgin ad-lib at the border.** You read "The thing be say, as more of them go catch the border, then dem
   close am" instead of "…many of them reached the border and found it shut." I kept your final pass (it sounds natural).
3. **1:37 — "send home money more than foreign companies invest here"** (script: "more money than"). Only one take.

## Kept as recorded (small differences from the script; say if you want pickups)
- 0:35 "Whose bag **is it**? And where is it going?" (script: "Whose bag it is, and where it is going")
- 6:08 "the lines … drawn by people who never asked who **live on the other
  side**" (script: "lived on either side")
- 5:45 "historians who studied" (script: "who have studied")
- 6:33 "nurses, midwives and allied **workers**" (script: "allied health workers"; all five takes said "workers")
- 6:44 "**the** deal with Jamaica" (script: "a deal"); 7:16 "quitting **their** profession", "on record", "No verdict**s**"
- 7:49 "In April **of** this year"; 8:07 "far more than roughly two and a half billion" (no "the")
- 9:17 "the border at the heart of **the** story"
- 9:28 "Germans **call it** Türkenkoffer"; 11:23 "the strangers **amongst** us"
- 11:29 "**This** is the seventh edition" (script: "That is"; both takes)
- Words Whisper mishears but that sound right: harmattan, Alhaji Ali Baba, Kano, holdall, Abrefa Busia, Nigeriens,
  Aflao, Amo, Türkenkoffer, Chinatown tote, Sandpiper, Bunkpurugu, Half Assini, "Chale, we go crosh".

## Splices worth a listen
- 1:49 "On Monday … Alhaji Ali Baba, | went on air in Lagos … Shehu Shagari's government": the 3rd take (says
  "Nigeria's") joined to the 4th (the only one that reaches "Shagari's government").
- 10:39 Editor's Note: "Before I edited **a** paper … in **a** clinic" (2nd take) | "and the nurses who trained me…"
  (1st take; the 2nd take added "and doctors").
- 11:30 Dispatch: "…complete, checked, stamped," (1st take; the 2nd said "completes") | "priced at about fifty
  megabytes…" (2nd take).

## Takes removed
First cold-open pass ("there is a bug…", stalled at the newspaper) · "And the phone open" · first "Whose bag is it?" ·
three broken "On Monday the seventeenth…" starts · "Every foreigner living the night" and the first deadline line ·
"Nigeria had grown rich in an" · the broken "Its critics…" · "the roots west" · two broken Pidgin border lines and the
first border pass (stopped at "until Accra") · three broken "Every foreigner in Ghana…" · four "Estimates of the
number…" restarts · "The same week, two men … A West African" and two more starts · "The pattern is older than any" ·
"Should Ghana send its…" · four broken "The government's case…" passes · "covers about four" · "more than fourteen" ·
two broken "In June…" · "and expensive to" · "Ghana had expelled Nigeria" · "So the borders are the heart…" · three
"Back at the Nest…" starts · "She packed that bag…" first read · "to work back" · "The way… she always does" ·
"Amo asks" · "Before I edit" · first "Letters page… asks" · "Write this in the comments" and one repeat · first Dispatch pass.

Rebuild: `python3 ed7/work/edl_vo.py && python3 ed7/work/master_vo.py 20.8` (needs `src/vo_raw_dfn.wav`, made by
`work/scripts/dfn_enhance.py` in the DeepFilterNet venv; edit list and per-span notes in `edl_vo.py`).
