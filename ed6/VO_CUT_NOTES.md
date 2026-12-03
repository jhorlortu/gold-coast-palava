# Edition 6 — "The Soul of a Nation" · Voiceover cut notes

**Files:** `ed6/src/vo_final.wav` (master, **44.1 kHz / 24-bit**), `ed6/src/vo.mp3` (320 kbps), per-section stems in
`ed6/src/vo/`, before/after sample `ed6/src/vo_AB_before_after.mp3` (The Wire opening, "On Wednesday the twenty-third
of May 1956…": raw recording level-matched, then the master).
**Length:** 11:53 (raw recording 18:51) · **Loudness:** −14.1 LUFS, true peak −1.5 dBTP
**Pacing (as Special No. 4):** 0.42 s between sentences, 0.22 s at comma joins, 0.65 s at paragraph breaks, natural
pauses capped at 0.55 s, 1.2 s between sections. At a natural ~150 words a minute the read runs longer than the script's
9:18 estimate (written at 200 a minute); with the Colophon and stings the edition will land near 13 minutes.

**Processing:** best take of every line chosen against the script; cuts at the quietest point between words;
DeepFilterNet3 speech enhancement (background noise and room removed); high-pass 75 Hz; matching EQ toward the house
voice (Edition 4) as on Special No. 4 (trims 250–320 Hz boxiness and 4–5 kHz harshness); then, for this edition's ask,
**clarity and body**: +4 dB air shelf above 9 kHz, +1.5 dB presence at 3.8 kHz, +2.5 dB low shelf at 120 Hz, −1 dB at
280 Hz so the bass stays clean; de-esser; two gentle compressors; light limiter; 44.1 kHz soxr resample with a
4×-oversampled safety limiter. Against the Edition 4 voice the master now has 2–5 dB more air (4–12 kHz) and 2–5 dB more
body (80–200 Hz), mids matched; the raw take was 4–12 dB darker up top. Sibilance checked: "s" peaks no hotter than the
Edition 4 voice. Checked by transcribing the finished cut and diffing it word by word against the script.

## Section start times in the cut
| Section | Starts | Section | Starts |
|---|---|---|---|
| The Nest (cold open) | 0:00.5 | Then v Now | 7:53 |
| Welcome ("Chale, how the thing dey go?") | 0:35 | The Team Aside | 9:55 |
| Front Page | 1:03 | The Editor's Note | 10:52 |
| Lead Story | 1:40 | Letters Page | 11:12 |
| The Wire | 3:36 | The Dispatch | 11:31 |
| The Palava Desk | 5:42 | | |

## Please listen and confirm (only one usable take of each)
1. **10:37 — "Kwame listened, then again, and for once…"** The script has "listened, then **listened** again". The second
   "listened" is not in the recording. Pickup, or keep?
2. **10:33 — "tell me where *the* ends and the next begins".** Whisper hears "the" where the script has "**one** ends".
   If it is "the", that line needs a pickup.
3. **5:22 — "seven European countries *sang* into one live television broadcast".** Whisper hears "sunk" on both takes.
   Probably just the accent; please check.

## Kept as recorded (small differences from the script; say if you want pickups)
- 0:56 "that is where you **meet** Amo" (script: "met")
- 1:16 "Why did **the** young government" (script: "a young"; the take with "a" broke off)
- 5:39 "a nation that did not **exist yet**" (script: "did not yet exist")
- Words Whisper mishears but that sound right: Sekondi, Ussher Town, Tempos, Lys Assia, Mosks, Abrantee, Wizkid,
  Opoku-Agyemang, Hallyu, Olaiya, "E no be small thing", "Menners, vim dey".

## Splices worth a listen
- 2:10 "From 1950 the Tempos toured Nigeria…" uses the 2nd take (the 1st stalled before "swing and ballroom").
- 4:22 "before a crowd | counted at about a hundred thousand": 1st take, the stall between the halves tightened
  (the retake said "counted **as**").
- 6:38 "Ghana sent up Kwaa Mensah, Charlotte Dada and the Aliens; | and the Voices of East Harlem…": two takes joined.
- 8:31 "…to carry the music abroad | ahead of Ghana at Seventy": the 1st take said "ahead of Ghana's 70", so the retake's
  "ahead of Ghana at Seventy" is joined on.
- 8:38 "…Adinkra symbols | and our indigenous crafts be built into…": the 1st take said "built on".
- 9:36 "Fela gave it a name: **Afrobeat**." comes from the first pass of the 1% item: the final pass said
  "Afrobeat**s**", and the whole point of the item is the S added later.

## Takes removed
"…one you should hear" · "Why did a young…" · first "From 1950… swing and ballroom" · two "And by the…" starts ·
"In 1961, it even toured the" · "After the call of" · three incomplete "After the coup of February 1966" takes ·
"…played along on the brass" · "Before, a crowd counted as…" · three "Among the dancers…" restarts ·
"The world that week" second read and two broken "On that same Thursday" takes · "stitch nations together. After a war" ·
"…closed with a gospel," · "On the 10th of December," · "Vice President… launched a" (broken) ·
"…launched a revised national cultural policy at the" (broken) · "…built on" · first "In 1994… Hyundai cars" ·
the first two passes of the 1% item (Michael/Mike Olaiya, "corner of the page") · "Ganyan on the saxophone" ·
"Back at the Nest…" first two takes · the first "I will tell you more about Amo in good time" · the Editor's Note
false starts · first "Letters Page… Korea builds" · the first two passes of the Dispatch.

Rebuild: `python3 ed6/work/edl_vo.py && python3 ed6/work/master_vo.py 20.8` (needs `src/vo_raw_dfn.wav`, made by
`scripts/dfn_enhance.py` in the DeepFilterNet venv; edit list and per-span notes in `edl_vo.py`).
