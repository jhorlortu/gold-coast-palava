# Edition 10 — "The Gold in the River" · Voiceover cut notes (v1, 6 Dec 2026)

**Files:** `ed10/src/vo_final.wav` (master, **44.1 kHz / 24-bit**), `ed10/src/vo.mp3` (320 kbps, for listening), and a
before/after sample `ed10/src/vo_AB_before_after.mp3` (the opening 25 s: raw recording at the same loudness, then the master).
**Length:** 11:53 of voice (the raw recording is 19:34). **Loudness:** −13.9 LUFS, true peak −1.6 dBTP; the floor between
sentences is −74 dBFS (silent).
You read at about 160 words a minute (the script's timing assumed 200), so with stings, COMBO1/2 and the Colophon the
edition will land near 13½ minutes, not 10. The Colophon will be a short hold, not a fill to 10:00.
**Pacing (as Editions 6–9):** 0.42 s between sentences, 0.22 s at comma joins, 0.65 s at paragraph breaks, natural
pauses capped at 0.55 s, 1.2 s between sections.

**Processing (the Edition 6–9 chain you approved):** best take of every line chosen against the script; cuts at the
quietest point outside each word's voiced sound (word endings and the last digits of years protected); breaths turned
down, clicks and mic checks removed; DeepFilterNet3 speech enhancement (background noise and room removed); high-pass
75 Hz; tone-match EQ toward the house voice (highs never cut more than 1.5 dB); **bass/warmth +3 dB at 120 Hz** (Ed9: +2.5;
you asked for a bit more bass), −1 dB at 280 Hz, presence +1.5 dB at 3.8 kHz, **air +5.5 dB above 9 kHz**; de-esser; two
gentle compressors; limiter; oversampled safety limiter; 44.1 kHz. Checked by transcribing the master and diffing it word
by word against the script (`work/diff.txt`): every sentence, name, year and number is present.

## Section start times in the cut
| Section | Starts | Section | Starts |
|---|---|---|---|
| The Nest (cold open) | 0:00 | Then v Now | 7:40 |
| "My people, what dey go on?" | 0:38 | The Team Aside | 9:48 |
| Front Page | 1:08 | The Editor's Note | 10:50 |
| Lead Story | 1:48 | Letters Page | 11:07 |
| The Wire | 4:05 | The Dispatch | 11:33 |
| The Palava Desk | 5:38 | | |

## Please listen and confirm (one word splice, your own voice)
1. **11:14 — "Britain demanded fifty thousand ounces of gold from Asante in 1874."** Your only take says "**five**
   thousand" (the waveform has one syllable before "thousand"; every "fifty thousand" elsewhere has two). I put in your
   own "fifty thousand" from the Lead Story ("Britain ordered Asante to pay fifty thousand ounces"). If you would rather
   re-record the line, send it and I will drop it in.

## Kept as recorded (small differences from the script; only one usable take — say if you want pickups)
- 6:49 "the ones who **run** the excavators" (script: **rent out**) — the only take; meaning shifts slightly.
- 9:10 "the item in the corner of **the page**" (script: of page one).
- 7:09 "**the** third idea" (a third idea) — the take that said "a third idea" ended "in one form or the other".
- 2:44 "more and more of **the** gold" (that gold) · 4:57 "**their** profits were listed in London" (the profits)
- 0:56 "on fifty thousand ounces, go back **to** it first" (on **the** fifty thousand…, go back **for** it)
- 5:10 "carrying miners back from Klondike" (from **the** Klondike) · 5:36 "one in **the** company's ledger" (a company's)
- 9:04 "The state simply decided" — fine; Whisper writes "states".
- Names Whisper mishears but that sound right: Obuasi, Fomena, Asantehene Prempeh, Biney, Jinapor, Kyebi, Birim,
  galamsey/galamseyer, GoldBod ("Ghana Gold Board, GoldBod"), Akan goldweight, Amo, Baaba, Aba, Bunkpurugu, Half Assini,
  "if e dey cost you data", "the thing be say", "Chale, we go crosh".

## Takes chosen / removed
Mic checks ("Chale, Chale…", "Kofi, Kofi…", "Okay", "Oh my God", "All right", "Check this out") · first "if e dey cost you data"
(kept the retake "…spend **it** on") · "Which two men from **the** Cape Coast" · "Asante was annexed" first pass · four
broken starts of "A debt that was never fully paid…" (kept the 4th) · "Today Ghana is counted among…" passes 1–3 (kept the
last full pass) · "military task forces and—" · "And yet in 2026 … CSIR's water—" · "With legal—" · Wire opening: first
pass up to "the harmattan", second pass from "The men of the new Ashanti Goldfields Corporation" · "Here's the part…" ·
"…with **the** local chiefs, floated the company" · "And with her son to—" · "Saturday the seventeenth of **June**" (kept
"July") · "carrying miners back from the Klondike in…" · two "Klondike's creeks" restarts · "Now, the Palava" (first) ·
"And the whole critics on—" · "a third idea that government since…" and "one form or the other" · "At the marketed site" ·
"Look to California…" first pass · "…into the rivers and hot— And hydraulic mining in—" · "It is an Akan goldweight" retake
used for "When gold dust was money…" · "The same gold that the British—" / "…trading our rivers." (kept the full retake) ·
"Amo, the Discerning, could not see the colour on the—" · "He dipped his—" · "And Aba, the Restless, the one who has always—" ·
"And for the first time, the decision—" (first) · first "Our rivers have been ringing…" · Dispatch takes 1–3 (kept the 4th, the
only full one with Half Assini and "Chale, we go crosh").

## Pipeline (`ed10/work/`)
`scripts/transcribe_chunks.py` → `scripts/pick_takes.py` (Ed10: finds lines whose first words Whisper mishears) →
`scripts/overrides.py` → `scripts/build_vo.py` (Ed10 fix: a stretched Whisper word gives its time back to the word before
it, so "nineteen eighty-**nine**" is never clipped; splice `SPL`/`SPLT`) → `scripts/dfn_enhance.py` (DeepFilterNet3 venv) →
`scripts/fit_eq.py` → `scripts/master_vo.py` + `scripts/vochain.py` → `transcribe.py` + `scripts/diffcheck.py`.
DeepFilterNet venv: `python3 -m venv --system-site-packages /tmp/claude-0/dfenv` (system torch), `pip install --no-deps
deepfilternet` + deepfilterlib loguru appdirs safetensors, torchaudio stub on PYTHONPATH, weights from huggingface fal/DeepFilterNet3
with a `checkpoints/model_120.ckpt.best` saved from the safetensors. Set `HF_HUB_DISABLE_XET=1` for Whisper downloads.
