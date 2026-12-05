# Edition 9 "The Last Time" — voiceover cut notes (v1, 5 Dec 2026)

Source: the client's raw recording `src/raw.m4a` (19:57, 48 kHz AAC, many retakes).
Delivered: `src/vo_final.wav` (44.1 kHz / 24-bit mono, −14.1 LUFS, −1.5 dBTP) and `src/vo.mp3` (320 kbps, to listen).
`src/vo_AB_before_after.mp3`: the opening 22 s raw, then the same lines mastered.
Length: 11:37.5 of voice (the client reads at ~172 words a minute; the script assumed 200, so 9:05 → 11:37).

## Pipeline (`work/`)
1. `scripts/transcribe_chunks.py` — utterance-by-utterance Whisper (large-v3-turbo) → `transcript_chunks.json`.
2. `scripts/pick_takes.py` — best take per script clause (`vo_sections/*.txt`) → `takes.json`.
3. `scripts/overrides.py` — takes chosen by hand where the picker was wrong (listed below).
4. `scripts/build_vo.py` — cuts at the quietest point outside each word's voiced sound (word endings protected),
   breaths turned down, 0.32 / 0.6 / 1.4 s pauses (clause / sentence / section); word splices → `vo_edit.wav`.
5. `scripts/dfn_enhance.py` (DeepFilterNet3, isolated venv) → `src/vo_dfn.wav`.
6. `scripts/master_vo.py` + `scripts/vochain.py`: HPF 75 Hz, tone-match EQ to the ElevenLabs reference below 2 kHz
   only (`eq_gains_smooth.json`; the full fit in `eq_gains_fitted.json` would have cut the highs), de-esser,
   presence +1.5 dB at 5 kHz and air shelf +3 dB at 9 kHz (client: "increase the high end"), two gentle compressors,
   limiter −3 dBFS, −14 LUFS, soxr to 44.1 kHz/24-bit.
7. `scripts/diffcheck.py transcript_cut.json` — word diff of the cut against the script (`diff.txt`).

## Take choices made by hand
- "Our lead:" kept (Whisper hears "Alit").
- "…with their goalkeeper stepping **up** to score…" from the retake (first take dropped "up").
- "On the opening day, the fifth of March…" both from the retake, so it flows.
- "It was sudden death, and Ghana won seven to six" — the false start "And Ghana won six" removed.
- "So the talent is there, and what has failed…" — "And that…" removed.
- "The Cup of Nations **has** been played…" retake (first take: "had … ever since won").
- "One for each title, and left space beside them…" — restart removed.
- "…he no longer says **we** will top the group" — retake ("he will top" removed).
- "four titles by 1982, none since, a missed tournament…" — "a tournament?" restart removed.
- "…or the system behind them, and what one change…" — "And what won't change?" removed.
- "fifty megabytes" kept in both price lines.

## Word splices (client's own voice)
- "in **forty-four** years" (the only take said "in forty years") ← "Forty-four" from "Forty-four years later" (The Wire).
  Whisper ends that word after "forty"; the splice uses times measured on the energy envelope.
- "That is the **team** we must beat" (the only take said "system") ← "team" from "…a youth system feeding the team".

## Said differently from the script (only one take exists; left as recorded — client to decide)
- "watch **their** hosts win" (script: the hosts) · "**It was** sudden death" (It went to) · "**the** war began" (a war)
- "Ghana **would** not just qualify" (will) · "Kwame says he is betting" (script: is **still** betting)
- "changed the **bets**" (bet) · "is in **our** hands" (in our **own** hands)
- "the national team**'s** assembled across Europe" (is assembled **from** across Europe) · "faster than jerseys" (than **the** jerseys)
- "borrowed from **a** women's team" (our women's team) · "even when the door is open**ed**" · "I'll pin" (I will pin)
- "how **Kwame** Nkrumah's state" (Nkrumah's state) · "the same kind of state**s**"
- Names to listen for: Luanda (Whisper hears "Lwanda"/"Rwanda"), Björkegren, Al-Beshari, Emerse Faé, "dispatched".
