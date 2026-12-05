# Edition 9 — "The Last Time" · Voiceover cut notes (v1, 5 Dec 2026)

**Files:** `ed9/src/vo_final.wav` (master, **44.1 kHz / 24-bit**), `ed9/src/vo.mp3` (320 kbps, to listen),
before/after sample `ed9/src/vo_AB_before_after.mp3` (the opening 22 s: raw recording level-matched, then the master).
**Length:** 11:28 of voice (raw recording 19:57) · **Loudness:** −14.1 LUFS, true peak −1.5 dBTP.
You read at ~172 words a minute (the script's timing assumed 200), so with stings, COMBO1/2 and the Colophon the
edition will land near 13 minutes rather than 10.
**Pacing (as Editions 6–8):** 0.42 s between sentences, 0.22 s at comma joins, 0.65 s at paragraph breaks, natural
pauses capped at 0.55 s, 1.2 s between sections.

**Processing (Edition 6–8 chain, which you approved):** best take of every line chosen against the script; cuts at the
quietest point outside each word's voiced sound (word endings and the last digits of years protected); breaths turned
down, clicks removed; DeepFilterNet3 speech enhancement (background noise and room removed); high-pass 75 Hz; tone-match
EQ toward the house voice (highs never cut more than 1.5 dB); warmth +2.5 dB at 120 Hz, −1 dB at 280 Hz, presence
+1.5 dB at 3.8 kHz, **air +5.5 dB above 9 kHz** (Ed6–8 used +4; you asked for more high end); de-esser; two gentle
compressors; limiter; oversampled safety limiter; 44.1 kHz. Checked by transcribing the finished master and diffing it
word by word against the script (`work/diff.txt`): every name, year and number is present.

## Section start times in the cut
| Section | Starts | Section | Starts |
|---|---|---|---|
| The Nest (cold open) | 0:00 | Then v Now | 7:15 |
| "My squad, how you dey?" | 0:40 | The Team Aside | 9:08 |
| Front Page | 1:06 | The Editor's Note | 10:22 |
| Lead Story | 1:42 | Letters Page | 10:42 |
| The Wire | 3:38 | The Dispatch | 11:05 |
| The Palava Desk | 5:26 | | |

## Please listen and confirm (two word splices, your own voice)
1. **9:00 — "we have not won the newer ones in forty-four years."** Your only take said "in **forty** years". I put in
   your "forty-four" from "Forty-four years later" in The Wire.
2. **8:31 — "That is the team we must beat on the twenty-fourth of March."** Your only take said "That is the
   **system** we must beat". I put in "the team" from "…a youth system feeding the team" two seconds earlier.
   (If you prefer your original wording — it also makes sense — say so and I will restore it.)

## Kept as recorded (small differences from the script; only one take exists — say if you want pickups)
- 4:38 "**It was** sudden death" (It went to) · 5:16 "and **the** war began" (a war)
- 3:36 "borrowed from **a** women's team" (our women's team; the other take said "the women's national team")
- 6:47 "qualification is in our hands" (script: in our **own** hands)
- 7:49 "the national team's assembled across Europe" (is assembled **from** across Europe) · 7:54 "faster than jerseys" (than **the** jerseys)
- 9:15 "Ghana **would** not just qualify" (will) · 10:07 "Kwame says he is betting" (is **still** betting) · "changed the **bets**"
- 0:58 "how **Kwame** Nkrumah's state" · 1:05 "the same kind of state**s**" · 10:31 "the door is open**ed**" · 11:04 "I'll pin"
- Names Whisper mishears but that sound right: Luanda, Otto Addo, Hughton, Queiroz, Björkegren, Opoku Nti, Alhassan,
  Al-Beshari, Ohene Djan, Emerse Faé, Baaba, Amo, Bunkpurugu, Half Assini, "Chale, the thing pain me oo", "Menners, vim dey".

## Takes removed / chosen
"Who cut them out? And why the—" and "…no fifth star yet?" (kept the 3rd pass) · "every question is a headline"
(kept "every headline is a question", with "Our lead:") · "How did four-time champions… African Cup of Nations" ·
"Why do the Black Stars reach the—" · "And look closely at who took them" · "stepping to score" (kept "stepping **up**
to score") · two broken "Then the slide" starts and a practice run of names · "Along the way…" first pass ·
"borrowed from the women's national team" · "The last time… in front of Obwald" · "Flight Luton… the kefi was on…
the team's trip itself" (kept the 2nd pass) · "Ghana needed a goal in the 80th" · "…George Alhassan's extra—" ·
"And Ghana won six" · "The same Black Stars qualify for two—" · "And that…" · "Two teams go through from—" ·
"…the Gambia in Banjul. On the 28th" · "Drop points and we are counting—" and the first "tie-breakers" line ·
"…responsibility for **the** campaign's start" · "the originals" · "had been played… ever since won" ·
"We own the first Cup of Nations football" · "No Cup of Nations knockouts win." (first) · "And left space." ·
"He no longer says he will top" · "Nonsense. A tournament?" restart · "And what won't change?".

## Pipeline (`ed9/work/`)
`scripts/transcribe_chunks.py` → `scripts/pick_takes.py` → `scripts/overrides.py` (hand-picked takes) →
`scripts/build_vo.py` (cuts, gating, pacing, splices `SPL`/`SPLT`) → `scripts/dfn_enhance.py` (DeepFilterNet3 venv) →
`scripts/master_vo.py` + `scripts/vochain.py` → `transcribe.py` + `scripts/diffcheck.py`.
