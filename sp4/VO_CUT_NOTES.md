# Special No. 4 — "The Men Who Founded Ghana" · Voiceover cut notes

**Files:** `sp4/src/vo_final.wav` (master, **44.1 kHz / 24-bit**), `sp4/src/vo.mp3` (320 kbps), per-section stems in
`sp4/src/vo/`, before/after sample `sp4/src/vo_AB_before_after.mp3` (Q1, "The Gold Coast of the 1940s…": raw recording, then the master).
**Length:** 9:32 (raw recording 19:11) · **Loudness:** −14.1 LUFS, true peak −1.4 dBTP · silences sit at −73 to −78 dB.
**Processing:** best take of every line chosen against the script; cuts at the quietest point between words; tight pacing
(0.42 s between sentences, 0.22 s at comma joins, natural pauses capped at 0.55 s, 1.2 s between sections);
DeepFilterNet3 speech enhancement (all background noise and room removed); high-pass 75 Hz; matching EQ fitted to this
recording toward the house reference voice (Edition 4), capped ±5 dB (mostly −3 to −5 dB at 3–5 kHz harshness and
250–320 Hz boxiness); de-esser; two gentle compressors; light limiter; soxr resample to 44.1 kHz / 24-bit.
Checked by transcribing the finished cut and diffing it word by word against the script.

## Section start times in the cut
| Section | Starts | Section | Starts |
|---|---|---|---|
| Cold open | 0:00.5 | Q3 Now, or in the shortest possible time? | 3:38 |
| Welcome ("My squad, how you dey?") | 0:38 | Q4 How did one die in the other's prison? | 5:29 |
| Q1 What was here before them? | 1:03 | Q5 So who founded Ghana? | 7:17 |
| Q2 Who brought Nkrumah home? | 2:05 | Verdict | 8:30 |
| | | Close | 9:26 |

## Please listen and confirm
1. **2:37 — "…recommended his friend, Paa Grant paid the fare,"** First pass (clear "paid the fare"; the retake sounded
   like "pay the fee"), joined to the retake's "and on the twenty-eighth of December 1947". Check the joint.
2. **3:41 — "why did Nkrumah leave them?"** Whisper hears "why *didn't* Nkrumah leave them" (only one take). If it is
   "didn't", that line needs a pickup.
3. **8:44 — "turned a lawyers' convention"** heard as one run of syllables; only one usable take.

## Kept as recorded (small differences from the script; say if you want pickups)
- 0:07 "the Bank of Ghana **announced** its new Heritage Series notes" (script: "unveiled")
- 0:57 "I am not picking **any** side tonight"
- 1:15 "ruled from **the** Christiansborg Castle"
- 1:54 "and **the** Ga chief" (the retake has "of **the** European trading firms" and "Bonne **the Third**", as scripted)
- 2:29 "**turned down the job**" is the first pass's "turned the job down": as scripted
- 3:57 "the **leaders** moved him" (script: "the leadership")
- 6:13 "at **the** Nsawam Prison" · 6:30 "His statue at **Old** Parliament House" · "torn from walls"
- 7:03 "Ghana's **memories** split" (script: "memory")
- 8:27 "his outlet **had** since called it contrived" (script: "has")

## Takes removed
First "My squad… I am Kofi" · "Casely Hayford's… carry the
flight" · first "And in 1929" · "A young doctor." (cut off) · first "a Ga chief… boycott of European trading firms" ·
two incomplete "Baaba, The Ascendant" starts · "On the 4th of –" · first Saltpond take ("Gold Coast Conversion") ·
"Paa Grant… pay the fee" retake · "And on the 20th" (cut off) · "And the Superintendent called" · first arrests list
("Aku Fuadu, Aku Ojei") · first "According to the historian" (cut off) · "When the government…" and an incomplete
"When the Governor" · first "On the 12th of June 1949, before a crowd put at" · seven broken "From a cell in James
Fort" starts and two incomplete runs · "And that's about…" · four "Even the name carries both men" restarts and two
broken "Danquah was arguing" / "Critics credit us older researcher" · "A year and 26" · "His books went into…" ·
first and third "The same new rulers…" passes (the third dropped "new") · first two "From those years…" passes ·
first Founders' Day pass (cut off at "the 19th") · first and second "The fight now travels…" passes (broken at
"Who?" / "the Bixis") · first "Close to one in the morning…" (broken) · "Then the free nation detained **Nkrumah**" (slip).
Not speech: 1:24–1:42 in the raw file (noise only).

Rebuild: `python3 sp4/work/edl_vo.py`, DeepFilterNet (`sp4/work/scripts/dfn_enhance.py`, isolated venv), then
`python3 sp4/work/master_vo.py`.
