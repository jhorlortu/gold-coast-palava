# Special No. 3 — "One For Eight" · Voiceover cut notes

**Files:** `sp3/src/vo_final.wav` (master, **44.1 kHz / 24-bit**), `sp3/src/vo.mp3` (320 kbps), per-section stems in
`sp3/src/vo/`, before/after sample `sp3/src/vo_AB_before_after.mp3` (Q1 opening: raw cut, then the master).
**Length:** 9:50 (raw recording 18:37) · **Loudness:** −14.1 LUFS, true peak −1.4 dBTP
**Processing (v2, "pristine"):** best take of every line chosen against the script, cuts snapped to silence; DeepFilterNet3
speech enhancement (noise and room removal; weights: huggingface.co/fal/DeepFilterNet3, Apache-2.0); high-pass 75 Hz;
linear-phase matching EQ fitted toward the client's ElevenLabs VO from Edition 4 (80 % of the spectral difference after
processing, capped ±5 dB: less harshness at 2.5–8 kHz, leaner 80–300 Hz); de-esser; two gentle compressors; light limiter;
soxr resample to 44.1 kHz. Intelligibility check (Whisper confidence on 3 min): 0.961 raw cut → 0.965 master.
Spoken title ("One for Eight…") removed.

## Section start times in the cut
| Section | Starts | Section | Starts |
|---|---|---|---|
| Cold open | 0:00.5 | Q4 How do you trade a spy? | 5:06 |
| Welcome ("Chale…") | 1:12 | Q5 Who were the eight? | 6:38 |
| Q1 Who was the one man? | 1:41 | Q6 If it was secret… | 8:08 |
| Q2 How did the secrets walk out? | 2:43 | Verdict ("So, who won?") | 8:58 |
| Q3 How did it fall apart? | 4:06 | Close | 9:43 |

Sections are separated by 1.6 s in this file. In the video they are split at these points for the pinned cards.

## Must fix: needs a pickup recording
1. **4:01 — "spy for an *American* intelligence service."** The script (and the record) says ***African***. All three
   takes in the recording say "American", so it can't be fixed by cutting. Please record this one sentence:
   > "The CIA's own internal study later recorded that she was the first known CIA employee to spy for an African intelligence service."

   (The current cut joins "…she was first known" from take 1 to "CIA employee…" from take 3, and still has "American".)

## Please listen and confirm
2. **5:06 — "Amo, The *Discerning*".** Whisper hears "The *Descendant*" (low confidence either way). If it is "Descendant", that line needs a pickup too.
3. **3:08–3:12 — "…at her house | noticed a photograph…"** The joint lands mid-sentence (take 1 → take 2). Check that it sounds natural.
4. **3:57–4:01 — "first known | CIA employee"**: the same kind of joint. It goes away if you record the pickup above.

## Kept as recorded (small differences from the script; say if you want pickups)
- 3:01 "ready to make the best **out** of it" (script: "best of it")
- 3:19 "when Michael asked for the names" (script: "asked **her** for the names")
- 3:31 "she said she could not get them" (script: "**and** she said…")
- 6:19 "driven **off** by road to Lomé"
- 7:10 "by **Kwamena** Ahwoi's account" and the quote "The Americans, **they say** they want me?" (script quote: "they want me?")
- 8:15 "David **Queen**": I used the first pass because the second pass sounds like "Quinn".

## Takes removed
Spoken title (twice) · "the children's books" · first "the exchange of Americans" · first "Chale… I am Kofi, the Editor" ·
"same family as Jerry Rawlings" (incomplete) · "Although the Americans kept" · first "By 1983… debonair, fluent" ·
first "Kwame, The Combative refused to believe" · first "In May 1983… Sharon Scranage" · "not enthusiastic. She had written" ·
"noticed a photograph on her" (incomplete) · "was only told to be careful" · "and of Ghanaian reporting to them" ·
second "she said she could not get them, he answered" · two incomplete "The CIA's own internal study" takes ·
first "Sharon was arrested the next day" · "whose office oversaw the tribunals, who dealt" · "and the plane at Tamali" ·
"A spy's spin…" · four broken "American military plane…" starts · the whole first pass of "The final deal" (ends in
"driven by road to London") · "driven off by road to Lomé…" restarts · "Aba Edusei… and said" · "took a day… and then accept it" ·
"National Reconciliation Council" and "stripped of his citizens" takes · "talking drums… living off IMF" ·
"Then, as the…" · "had not been in Ghana in the 1985" · the duplicate second pass of Q6 up to "correct him" ·
"and Jerry Rawlings" (incomplete) · first close take ("back at the next").

Rebuild: `python3 sp3/work/edl_vo.py && python3 sp3/work/master_vo.py` (edit list and notes per span in `edl_vo.py`).
