# Special No. 5 — "The Paper and the Throne" · Voiceover cut notes

**Files:** `src/vo.mp3` (320 kbps) and `src/vo_final.wav` (master, **44.1 kHz / 24-bit**), before/after sample `src/vo_AB_before_after.mp3`.
**Length:** 10:29 (raw recording 21:16) · **Loudness:** −14.1 LUFS, true peak −1.6 dBTP (YouTube −14 target, ≤ −1 dBTP)
**Chain:** best take per script line (phrase-by-phrase Whisper against the script, cuts snapped to the quietest 10 ms) →
DeepFilterNet3 noise/room removal → **breath removal** (`work/scripts/debreath.py` v2: only breath noise that sits in the middle of a pause is lowered by 18 dB —
nothing within 200 ms after a word or 200 ms before one, so endings and onsets cannot be touched) → HPF 75 Hz → matching EQ toward the house voice → bass +3 / presence +1.5 /
air +5.5 (Ed10 tone) → de-esser → two gentle compressors → limiter → soxr 44.1 kHz. Pacing tight (0.42 s after a sentence,
0.22 s mid-sentence, long silences capped at 0.55 s). Check against the script: re-transcribed master vs script 0.91 (all
differences are numerals, name spellings, or the items below). No word was lost to the breath pass.

## Section starts in the cut
| Section | Starts | Section | Starts |
|---|---|---|---|
| Cold open | 0:00.5 | Q4 Why did 1979 fail? | 6:42 |
| Welcome ("My people…") | 0:58.6 | Q5 How did we get to 1992? | 7:17 |
| Q1 Why did Nkrumah do it? | 1:16.9 | Q6 What if he never left? | 8:18 |
| Q2 How did the soldiers do it? | 3:30.3 | Q7 Is democracy what Ghana needs? | 9:09 |
| Q3 How do soldiers give power back? | 4:38.8 | Verdict | 9:52.6 |
| | | Close | 10:23.8 |

## Please confirm (differences between the recording and the script)
1. **~0:04 (cold open) — "…the twenty-sixth of *September*."** The script says *November*. Whisper heard "September" in the cold open.
2. **Q3, the Acheampong coup — "On the *thirtieth* of January 1972."** Script: *thirteenth*. Whisper heard "30th".
3. "the one party" — script: "the one *national* party" (Act 224 line, Q1).
4. "a three-*month* commission" — Whisper's hearing; script: three-*man*. (Probably a mishear.)
5. "public *offices*" — script: public *officers* (probably a mishear).
6. "an officers' amenity *school*" — script: "amenities *coup*". Heard that way on two takes; if he said "school", it needs a pickup.
7. Small additions: "the people around him", "became *a* law", "no court could *ever* force", "the Article 55".
If any of 1, 2 or 6 are really on the recording as heard, send a short pickup for the line.

## Takes removed
Retakes of the welcome (2), "Now his side of it" (3), the Kulungugu and Flagstaff sentences (3), "plots at home…" (4), the 1963
referendum (2), "On the twenty-third… manoeuvres" (2), "That afternoon in Peking" (1), "Meanwhile…" (2), the 1969 decree
paragraph (2), "It lasted under two and a half years…" (6), Sallah (1), the 1979 terms/"twenty-seven months" (3), "Then the pressure
came…" (1), the committee/referendum rule (3), the Q7 opening (4), "The case against…" (3), "…is its design" (5), "Whether it is good…" (1).
Rebuild: `python3 sp5/work/edl_vo.py && python3 sp5/work/scripts/debreath.py src/vo_dfn.wav src/vo_dfn_nb.wav && python3 sp5/work/scripts/master_vo.py`.
(DeepFilterNet3 venv notes: `ed10/VO_CUT_NOTES.md`; weights from huggingface `fal/DeepFilterNet3`.)

## v2 fix (client: "some words are cut off and the endings of most sentence words are cut")
Cause: v1 breath remover treated soft final consonants and trailing vowels (same level as a breath) as breaths and muted them (44 hits,
many at sentence ends). v2 never touches anything near speech. Checked: denoiser keeps 99% of tail energy (−0.2 to −0.9 dB); cut points all
land in silence (−62 to −78 dB); Whisper confidence on sentence-final words 0.96; no words lost. Tell me the time of any word that still sounds clipped.
