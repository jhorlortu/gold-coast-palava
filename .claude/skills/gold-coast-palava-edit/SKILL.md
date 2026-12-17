---
name: gold-coast-palava-edit
description: House style and production pipeline for Gold Coast Palava (Optimum Digital) editions — the bright-newsprint motion-graphics look, cartoon B-roll and sticker icons, word-by-word subtitles, soundtrack ducking, stings and SFX rules. Use whenever editing, building or revising a Gold Coast Palava video or a new edition of it.
---

# Gold Coast Palava — house style and pipeline

Pilot final: v8 (2K), "The Headline Edition" (9:29). Edition 1 first delivery: 17:05, 2K (`ed1/`); 1080p final + 720p preview from now on. 16:9 YouTube. Every rule below was asked for by the
client; keep them unless the client changes them. New editions should reuse this pipeline and only swap content.

## Look
- **No marker underlines on headlines (client, Ed8 review):** don't underline headline phrases as they are spoken —
  the underline hides the words. Headline text stays plain (`mk()` is a no-op in Ed8).
- **Fill every stretch of voice (client, Ed8 review: "let's get the flow to be seamless"):** no near-empty screen while
  the narrator speaks; hold it with a real photo, a drawn prop or a chip keyed to the words. Check the final picture,
  not only `empties.mjs` (empty cards waiting for their words count as empty).
- **DELIVERY = 1080p ONLY, EVERY TIME (client, reaffirmed Ed6 v3: "I do not need the 720p versions. Just go straight to the
  1080p everytime").** Never make or send a 720p preview, for editions, specials or reels. (Old rule: final 1080p + 720p preview.)
- **Delivery resolution (client rule from Ed1 onward, to save time): final = 1080p (1920×1080), preview = 720p.**
  No 2K renders unless the client asks again. Sections and stings default to 1920×1080 (`GCP_OUT_W` default 1920 in
  `lib.mjs`/`stings.mjs`, zoom 1); `assemble.py` defaults `GCP_RES=1920:1080`. (2K is still possible: `GCP_OUT_W=2560`,
  `GCP_RES=2560:1440` — the 1920 layout is zoomed ×1.333.)
  `#root` is pinned to `1920px × 1080px !important`: HyperFrames resizes the root to data-width at render time, which
  pushes every centred element (left:0;right:0 / flex centring) off-centre. Never remove that pin. Stamps and long text must
  stay inside 1920 layout px.
  Deliver the 1080p final only (H.264, keep under 400 MB). No 720p preview.
- **Refined channel banner** (`src/banner2/banner-refined.png`): the 5120-px original recoloured to it with a 3D LUT
  (`work/banner2/recolour.py`), cut into real layers (`work/banner2/layers.py` → `build/assets/banner2`: 10 overlapping sheet
  pieces, 8 cards, kente strips, wordmark glyphs, places, rule, tagline). It assembles in the intro, at the masthead
  ("This is the Gold Coast Palava", 1:00) and in the outro.
- **Palette (from the refined banner):** cream `#F3EBD7`, card `#FCF5E8`, ink `#1A1612`, red `#A4241B`, gold `#C8962F`;
  the top kente strip uses the banner's real kente.
- **Depth:** every cream screen (and the stings) carries the banner's newspapers at 10% opacity (`papers-bg.jpg`);
  banner screens use `bg: 'plain'` so the papers never double up.
- **Bright newsprint.** Paper `#F7F1E3`, ink `#1A1612`, one accent red `#A3242B`, banner gold `#C9962F`, kente strip on top.
  Fonts: Playfair Display (display), IBM Plex Mono (labels), GCP Round (chips). Imagery gets a light colour boost
  (`saturate(1.22) contrast(1.06)`) — vibrant, never washed out.
- **Opening:** symbol draws on paper during the soundtrack's built-in silence, "OPTIMUM DIGITAL PRESENTS" types under it,
  then the channel banner assembles live: newspaper sheets fly in, the 8 desk cards fly in on wide arcs and keep drifting,
  wordmark rises letter by letter. Banner holds ~2 s longer at start and end. Outro reverses it and folds into the symbol.
- **Text over footage always sits on a cream card** (dark ink, 5 px ink border, hard shadow). Never white text on imagery.
- **Show, don't write.** Anything the narrator lists becomes a **cartoon sticker** (cut-out illustration that springs in
  with its own sound), not a word chip. Keep on-screen words to headlines, kickers and a few chips. If a stretch has more
  than ~3 chips, redesign it as pictures (e.g. the band-vs-drums duel with loudness meters).
- **All B-roll is cartoon**, never raw real-world footage (real footage looked shaky). Real footage is redrawn as a
  16:9 illustration and animated with a smooth eased camera move (`work`'s `mk` ffmpeg recipe), optionally freezing
  part-way; weather is baked in (falling rain overlay). Archive engravings/portraits from Wikimedia Commons are fine as prints.
- **No credit labels or watermarks on screen.** Attribution goes in `YouTube_description_credits.txt`.
- Section stings (Remotion `SectionSting`, light theme): icon iris, masked letter rise on springs, no big numerals,
  title upper-case except a lower-case "v" (THEN v NOW).
- Big numbers / masked text need room: `.big-num` line-height ≥ 1 with bottom padding, so glyphs are never clipped.
- Nothing appears before it is said: every element is keyed to a transcript cue `c('phrase')`.

## Motion (from the motion-reel kit)
Springs only (`sp-snappy/default/heavy/playful`), no fades as enters/exits, no crossfades; something new every 2–4 s;
camera drift on every shot; every screen change is a swipe/push/iris. Timelines move: line drifts, ticks scroll,
events slide in along the line with a travelling pulse (keep drift small enough that labels stay on screen).

## Voiceover, music, subtitles
- Voiceover is cut at sentence ends at the quietest 20 ms: +0.8 s per sentence, +1.2 s at paragraph breaks,
  3 s hold after "This is the Gold Coast Palava." (`work/plan.py`).
- Soundtrack: plays its opening to the built-in silence, ducks to −21 dB under narration (must not compete), lifts to
  −4 dB in the 3 s breath after the masthead, out for the main business, returns at −24 dB (quiet) under the
  Editor's Note/Letters/Dispatch, rises to full for the outro banner, then fades low to the end.
- Section stings: brief pause, sting, pause, voice continues.
- Subtitles run the whole video, small (40 px), low, words revealed as spoken in short phrases with fixed positions
  (unspoken words transparent). UK spellings and name fixes live in `work/subs.py`.
- **CAPTION SYNC IS A HARD RULE (client, Edition 4, after earlier editions' captions lagged the voice):** captions must
  be exactly in sync with the voiceover, never late and never early; the voice must never run ahead of the captions,
  and captions must never show a word before it is spoken. On every recording: measure Whisper's word-start bias
  against energy onsets (it differs per recording: Sp1 +0.38 s late, Sp2 −0.15 s early), set `SUB_LEAD` / reel
  `cap_lead` from that measurement, then verify on the FINAL assembled MP4 (not the timeline) by sampling caption
  word-reveal times against the audio's word onsets across the whole video; median error within ±0.04 s and no word
  off by more than 0.1 s. Fix drift section by section (sting/heading gaps shift timing) before delivering.
- **Pronunciation:** "Chale" is said "Cha-ley" (two syllables, NOT "Charlie"); for TTS write "Cha-ley" (captions keep "Chale").
- **Voice (client, Edition 4):** Chatterbox one-off voice matching (Creative Claw) was tried and rejected: stale, flat,
  rushed, slightly hoarse, less clear than the original. Cartesia cloning needs a paid Creative Claw plan. Default: the
  client records the voiceover himself.
- Loudness −14 LUFS, true peak ≤ −1 dBTP after AAC (limiter at −3 dBFS before encode).

## Sound effects
- Every visual hit has a sound: chips pop, stickers boop/thematic sound (phone ring, horns, message dings, rain,
  take-off, printing press, generator, mud squelch, paper tear on reveals), cards thud as they land, headlines
  swish+tick, rules swish, every swipe swooshes, section stings get the **heavy swoosh** (`heavy-swoosh.mp3`, loud,
  prolonged) in and out.
- Effects are subtle under the voice: whole SFX bus −3 dB; fade in ≈40 ms, fade out on an S-curve over up to ~2 s.
- Real recorded effects (Masonry `elevenlabs-sfx-v2`, ~0.5–1.2 credits) for anything human or organic (e.g. the
  two-man grumble); synthesized ones (`work/synth/make_sfx.py`) are fine for UI hits.
- Suspense sting (4 s) under dramatic dates.

## Pipeline (paths)
- `work/transcribe.py` (faster-whisper large-v3-turbo, word timestamps) → `work/transcript.json`
- `work/plan.py` → `work/timeline.json` (parts, pauses, stings, soundtrack envelope)
- `build/lib.mjs` (Part class: scene, words, chip, stamp, icon/sticker, vprint, broll, numbered, spoken, gaps),
  `build/banner.mjs`, `build/parts.mjs` (intro, cold open), `build/sections.mjs` (all sections)
- `node build/build.mjs [--render --quality draft|looks] <sections>` → HyperFrames render per section in `build/renders/`
  (lints first; HyperFrames forbids inline-style attribute selectors and CSS transforms on GSAP-animated elements)
- `node build/stings.mjs` → Remotion stings
- `python3 -I work/assemble.py <name>` → conform, concat, SFX mix (`build_audio.py`), subtitles (`subs.py`), final MP4
- `bash work/review.sh <round> <video>` → contact sheets, phone sheets, blank-frame and loudness checks
- Deliver: 1080p final (under 400 MB). No 720p preview.

## Asset sources and accounts
- Cartoon stickers and scenes: Masonry `gpt-image-2.5-flare` (~0.75 credit each), prompt prefix
  "Flat cartoon sticker illustration, bold dark ink outlines, warm saturated colours, centred on a plain flat cream
  background (#F7F1E3), no text"; cut out with the border flood-fill script into `media/icons/cut/`.
- **Do NOT use ElevenLabs for anything in this project** (client, reaffirmed at Special No. 1: "anywhere").
- **Canva AI** (client's choice at Ed1) for stickers: `generate-image` → `create-design` (one page per pick) →
  `export-design` PNG 1400 px from export-download.canva.com (get-assets only gives 200 px thumbs). Multi-page
  exports can come back reordered/duplicated — match to previews by eye or export singly. Moderation blocks some
  colonial-violence scenes; use archive engravings instead. Cut out to 1000 px into `media/stickers_cut/`.
  Allowlist: `media.canva.com`, `export-download.canva.com`.
- Masonry ran out of credits (0.59) at Ed1.
- ElevenLabs (images/video/SFX) was out of credits at v3. `masonry.so` must be on the environment allowlist to download.
- Wikimedia Commons: use thumbnails / transcodes (originals rate-limit), and list attribution in the credits file.

## Edition structure (from Edition 1)
- Editions are numbered from 1 after the pilot. Each edition lives in its own tree `gcp/ed<N>/` (`src/vo.mp3`,
  `work/`, `media/`, `build/`) and reuses the shared engine `gcp/build/lib.mjs`, `banner.mjs`, `combo1.mjs`, `stings.mjs`.
  Point the shared code at the edition with env vars: `GCP_WORK=/home/user/gcp/ed<N>/work` (transcript, timeline),
  `GCP_RENDERS` and `GCP_STING_META` (sting renders + per-edition sting kickers JSON) for `stings.mjs`.
  **Set `GCP_EDITION="EDITION <N>"`** when building — it is the masthead strip label (defaults to the pilot's
  "HEADLINE EDITION"; Ed1 shipped a first assembly with the wrong label).
- Long SFX lists (600+ cues) overflow the ffmpeg command line: `build_audio.py` writes the graph to
  `mix.filter` and uses `-filter_complex_script`.
- **Order:** cold open — the voice starts at once with NO music, up to the hook question (Ed1: "…why is Ghana a powerful
  nation?") — then **COMBO1** — then "Chale, how things dey go…" and the segments.
- **COMBO1** (client's name for it) = "Optimum Digital presents" + the opening banner montage, 14 s, the soundtrack's
  identity (`build/combo1.mjs`, `combo1(seg)`). When the client says COMBO1, this is it.
- **Traditional segments** (get a Remotion sting with pauses): The Nest (no sting, follows COMBO1), Front Page, The Wire,
  The Palava Desk, Then v Now, The Editor's Note, The Dispatch.
- **Not segments:** Lead Story, The Team Aside, Letters Page. No sting — just a big heading written at the top
  (`heading()` in `ed1.mjs`: title + red underline, whoosh + paper slap, 1.6 s breath) and the content continues.
- Chop the spoken segment titles/timestamps out of the voiceover (`work/edl.py` → `edl.json`: VO spans with
  `gap_after` = `combo1` | `sting:<title>` | `head:<title>` | `outro`, cut at RMS silence points).
- Soundtrack: silent under the cold open, starts with COMBO1, ducks −21 under "Chale…", out before Front Page,
  returns at −24 under the Editor's Note onward, full for the outro.

## Layout discipline (Ed1 review lessons)
- Many short scenes per section (Lead Story had 27), never one long screen that accumulates clutter.
- Headline top-left, max 940 px wide; chips stacked one per line in the left column (x 150, y 400, 92 px pitch,
  `stack()`); the picture or sticker in the right column (`RIGHT = {x:1150, y:170, w:620}`). Stamps ≤ ~44–72 px so they
  never collide; small labels go in `chips-sm` divs.
- Stickers get a **life loop** after landing (`icon(..., {life:'bob'|'sway'|'pulse'|'jiggle'|'sail'|'float'|'spin'})`)
  so images feel alive during holds. Static gaps ≤ ~8 s (`build/gaps.mjs` lists them with the words spoken).
- Counters: GSAP `innerText` tween with `snap:{innerText:1}`. Lint: no IDs starting with a digit.
- Review with exact stills, not low-res renders: `build/snap.cjs` / `review_snaps.sh` open `hf/<sec>/index.html` in
  Playwright at 2560×1440, seek `window.__timelines.main`, screenshot each scene end. (Never render below 1920: under 1920 output
  the root pin crops the frame — use the 720p downscale of the 1080p assembly for previews.)
- More SFX on every pop-up (client ask): pop-1/2/3, knock, glass, paper slap, whip, bell, coins, murmur, rocket,
  wind, heartbeat (synthesized WAVs in `ed<N>/media/sfx/`, `fx()` helper).

## People images (client rule)
- **Ed6 update (client):** every prominent name gets a face, as a **real photograph** (not the drawn treatment), framed on a
  cream card with a name card, when that person is named. Accuracy is crucial: verify each photo shows the right person
  (Commons category/caption, date, event) before use; no image is better than a wrong one. Sources **free-licence only**
  (Wikimedia Commons, public-domain archives), credited in the description.
- **Flags (client, Ed6):** whenever a country is named, its flag appears on screen near the name or person.
- **Real places and footage (client, Ed6):** prefer real photos of named places and short silent free-licence video
  snippets playing inside picture frames at key moments, over static cartoon stand-ins. More SFX throughout.
- Search comprehensively (Wikimedia Commons first) for every named person; render them **drawn but extremely close to
  the real photo**: `work/scripts/drawn.py` (NLM denoise → mean-shift paint + bilateral → XDoG ink lines,
  sigma 1.2, p 30, eps 0.04, phi 18; sepia wash on B/W archive photos). Engravings and maps stay as prints.
- Never invent a face. If no authentic image exists (Ed1: Osei Tutu, Okomfo Anokye, Osei Bonsu, McCarthy, Nana Afia
  Dokuaa, Hodgson, Armitage), use a name card. Check every download is the right subject (Ed1 had a staircase filed as
  "Osu Castle" and a crowd filed as "Hodgson").
- Commons downloads: only standard thumbnail widths (1280/960/500/330 px, `work/scripts/getthumbs.py`) avoid HTTP 429;
  originals and the API rate-limit. Record file/author/licence in `media/real/CREDITS.json` as you go.

## The Introduction (one-off cut of the pilot — its choices do NOT apply to editions)
- `intro/work/cut2.py` (16:9) and `reels/intro.mjs` (9:16): COMBO1 with "This is the Gold Coast Palava" spoken as the
  banner assembles → "In our part of the world … light about everything else." → "This is the introduction to the
  Gold Coast Palava…" (the word "introduction" spliced from Kofi's own recordings: `intro/work/splice.py`) → COMBO2.
- Only here: one continuous soundtrack melting into the COMBO2 ending, and the reel opens with OPTIMUM DIGITAL
  PRESENTS and carries music. Editions keep the standing rules (social reels: no music, ~2:00).

## Signature combos (client names — never change them)
- **INTRO1** = the opening seconds before COMBO1: the soundtrack's opening beat, the symbol drawing itself and "OPTIMUM DIGITAL
  PRESENTS" typing in, until it leaves the screen (0 → ~7.0 s; it exits 6.55–6.9 s, before the banner downbeat at
  7.67 s). Standalone clip: `project/media/final/INTRO1_1080.mp4` (rebuild with `intro/work/intro1.py`).
- **COMBO1** = the Gold Coast Palava banner assembly with its motion, standing alone (7.0 → 14.0 s of the opening: newspaper
  sheets fly in, desk cards arc in, the wordmark rises on the downbeat at 7.67 s, the push-through). Standalone clip:
  `project/media/final/COMBO1_1080.mp4` (`intro/work/intro1.py`). The full opening after the cold open = INTRO1 + COMBO1.
- **COMBO2** = the closing montage meeting the soundtrack's ending: the banner assembles for the outro and the
  soundtrack's final beat drop lands on it, exactly as in the pilot and Edition 1 v1. In `plan.py` the second
  soundtrack segment is aligned so it ENDS where the outro ends (`END = credits.T0`): `seg2_src = ST_LEN_END − (END −
  back_at)`, envelope full from `end_vo + 2.5` to `end_vo + 10`, fade to −60 at `END − 0.2`. Anything appended after
  the outro must not move this alignment (Ed1 v2 broke it by aligning to TOTAL after adding credits — fixed in v3).
- **COMBO3** = the end credits (THE COLOPHON) after COMBO2, **in silence**: one block at a time, each alone on the
  page (rise in through a mask, swish out), all within ~5 s, then fade to black. ALL CAPS; headings red (IBM Plex
  Mono), lines black (Playfair). No typeface line. © year = the year of publication (Ed1: 2026).

## Clash check (client: no text clashing or hiding under other text/pictures)
- **DISPATCH ENDING 1** = the classic Dispatch close (Ed3–Ed5, e.g. `ed5/build/ed5b.mjs` dispatch): the stops
  "to Accra, to Kumasi, to Bunkpurugu, to Half Assini, and to the world" pop as chips in a zigzag row joined by a red
  dashed route line that draws as they are named, under the big sign-off line, folded-paper sticker beside it.
- **DISPATCH ENDING 2** = the map close (client named it at Ed6, "add a bit of colour and flair"; `ed6/build/ed6b.mjs`
  dispatch): a real Ghana map; Accra, Kumasi, Bunkpurugu and Half Assini pins land with labels as named, then
  "…and to the world" on a DISPATCHED card; then the night Nest with the sign-off note. Either ending may be used per edition.
- `node ed1/build/clash.cjs <section>` samples the composition every 0.5 s and lists text-vs-text and
  text-vs-picture overlaps (captions of prints count as text) lasting ≥ 2 samples. Fix every hit before rendering;
  prefer motion: swish the older element away (`away()` helper) when a new one takes its place.
- Voice cuts must never fall before a word's end (`plan.py` searches the quiet point from word end + 30 ms; whisper
  ends sibilants early — Ed1 "suspen|se").
- Dynamise the Nest into short video moves more often in future editions (moving clips + camera travel on the still).

## The Nest team (client, canonical titles — use in mastheads and on-screen labels)
- Kofi — the Editor (narrator)
- Aba — **The Restless** (introduced in the pilot)
- Baaba — **The Ascendant** (not yet introduced as of Edition 1)
- Kwame — **The Combative** (introduced in Edition 1)
- Amo — **The Discerning** (not yet introduced as of Edition 1)
Masthead lists only members already introduced; the rest stay "Empty desk … To be announced" until their edition.

## The Nest (client rule — very important)
- **The Nest's authentic image is the pilot's illustration `project/media/final/nest-light.png`** (+ its moving versions
  `broll/nest-windows.mp4`, `broll/nest-push.mp4`). Bring it in **every time The Nest is mentioned**, in every edition.
- **The Nest is ALWAYS full-frame (client, Ed8 review): "Let the full image of the nest show … rather than putting it in a
  frame."** Never shrink it into a framed print on the paper (Ed8 v1 did, `nestPrint`). Cards and chips sit over it.
- Tell stories with the camera on it: zoom in and out to specific objects/desks as they are named (pilot: jacket,
  tea, headphones; Ed1: open newsroom → no doors → the desks meant to work harder → the editor's desk → push into the
  laptop for the sticky note). Use the moving clip for a brief "video" of the room, then let the camera travel the
  still. Points on the 1920×1080 picture: back desks (930,470), left desks/chair (520,430), back-right lamp desk
  (1320,440), editor's typewriter desk (760,720), laptop (1200,690), jacket (430,640), tea (1575,790), headphones
  (1340,875). The picture is a night scene; grade it warm (soft-light dawn glow) for morning scripts.

## Every edition (client rules from Ed1 revisions)
- **No plain screens.** While the voice sets up a scene, hold the screen with an early line (`pre()`: a headline that
  flies off before the scene's own headline lands), a sticker or a chip. Check every section with
  `node build/empties.mjs <sections>` (late-starting scenes + gaps > 4.5 s, with the words spoken) and fix them.
- **The Lead Story heading lands with a BOOM** (`ed1/media/sfx/boom.wav`, synthesized: pitch-dropping sub + noise
  burst + room tail) and a small shake.
- **Section numbers count only the traditional segments with a sting sound**, in order (Ed1: Front Page 01, The Wire
  02, The Palava Desk 03, Then v Now 04, Editor's Note 05, Dispatch 06). Lead Story, Team Aside, Letters Page and The
  Nest are not numbered. Set them in `work/sting_meta.json`.
- **Show the reference book's cover** beside the line that names it (Ed1: Stephen Manning, *Britain at War with the
  Asante Nation 1823–1900*, Pen & Sword 2021 — `ed1/media/book/manning-cover.jpg`; a typeset stand-in is used until
  the real cover file exists).
- People with no authentic image may get a **cartoon representation when the client asks** (Ed1: Ntim Gyakari, Canva
  AI, labelled "(illustration)"); otherwise a name card.
- **End credits = THE COLOPHON**, after the closing montage: blocks roll in one after the other (~5 s), small, centred,
  on the blurred newspapers background; headings red (IBM Plex Mono), text ink (Playfair); then fade to black (see COMBO3 below: now one block at a time, in silence).
  Template (fill every placeholder from the edition):
  THE COLOPHON — Edition No. [#] · Price: ~[N]MB / CORRECTIONS & CLARIFICATIONS [None this edition. / Last edition we
  said X; it was Y.] / SOURCES & FURTHER READING [Author. Title. Publisher, year.] [Publication, "headline" (date).] /
  THE MASTHEAD Editor … Kofi; The [Adjective] … [Name] (only team members already introduced; Ed1: The Combative …
  Kwame); [Empty desk] … To be announced; "No desks assigned. Every story belongs to everyone at The Nest." /
  PRODUCTION Written, Edited and Narrated by Joshua Horlortu; Theme Music by Gonje Group, Legon / FINE PRINT The Nest
  newsroom is a fictional device. Set in Playfair Display, Libre Baskerville and Special Elite. Printed at The Nest,
  266 Sandpiper Loop, Onipa Enclave. © [year] Gold Coast Palava. (`credits()` in `ed1/build/ed1.mjs`; `plan.py` adds a
  6.6 s `credits` part after the outro.)

## Social reels (Instagram / TikTok / X — one file for all three)
- **From the next edition on (client): reels run ~2:00** and end with a spoken YouTube call to action in Kofi's voice,
  e.g. "Chale, check our YouTube channel for the full video" or "Chale, we go see for the next one, but go spy the
  YouTube channel, inside everything dey there" — cut it from that edition's voiceover (ask for the line if the VO lacks
  it), then the end card. The pilot and Edition 1 reels (v2, 2:04 / 2:54) are final as delivered — do not change them.
- **One 1080×1920 (9:16) H.264 MP4 per edition** (Instagram's Reel limit; X free accounts cap at 2:20 —
  the pilot reel is 2:04 so it fits everywhere). **Max resolution is 1080** (client rule). Never a cropped 16:9:
  every scene is re-blocked for portrait with the same engine (`GCP_FORMAT=9x16` in `build/lib.mjs`, zoom 1).
- **NO MUSIC on any social version** (client rule). Voice + SFX only, with extra SFX for engagement (`enrichSfx`:
  three alternating pop sounds on chips, paper slaps on landings, ticking counters, slap on name cards).
- **The opening montage is kept, re-designed for portrait** (`reels/bannerP.mjs`): same banner layers — newspaper
  sheets drop in top and bottom, side strips slide in, the eight desk cards arc in (four above, four below the lockup)
  and drift, symbol, places, wordmark glyph by glyph, rule, tagline. Edition reels: hook → question → montage → story.
  The end card is the montage (top cards) + "Watch the full edition on YouTube".
- **Pilot reel = an introduction to the initiative** (client): hook "A country that does not know its own story…",
  montage, what palava means, the segments (Lead Story, The Wire, Then v Now, four desks, Front Page), the tone, the
  five things in it for you, the Letters Page, subscribe. Edition reels: straight content, catchiest beats in order,
  opening on the most arresting line.
- **Spacing (client: no bunching or clashing):** single-line masthead at y 108; kicker 220; headline 280; picture /
  stickers spread 500–1450 (`reels/remap.py` spreads a layout drafted in the old zones: y ≥ 450 → 500 + 1.15·(y−450),
  frame heights ×1.15); captions at 1490; platform UI below. Check every scene with `snap.cjs` sheets for overlaps.
- **Pipeline (`gcp/reels/`):** `<reel>/spec.json` (voice lines by first/last phrase, gaps, beats `brand`/`endcard`) →
  `python3 -I cut.py <reel>` → `<reel>.mjs` (helpers in `rlib.mjs`: `hl`, `kick`, `sub`, `nameCard`, `counter`,
  `tallVid`, `tallPic`, `bannerP`, `endCard`, `captions`, `enrichSfx`) → `GCP_FORMAT=9x16 GCP_WORK=<edition work>
  GCP_EDITION=… node build.mjs <reel> --render` → `python3 -I mix.py <reel> <out.mp4>` (−14 LUFS, ≤ −1 dBTP, H.264).
- Videos sit above scene content: keep stamps/stickers out from under video frames. ≤ 5.5 s without a new element.
- **Reel captions:** whole phrase visible (upcoming words dimmed), spoken word in red, cream card, 60 px.

## Edition 2 (cocoa) — what changed (client asks)
- **Everything stays at 1080p**, COMBO3 included (client: "just keep everything at 1080").
- **COMBO1 comes after the Nest intro**: cold open (the Nest scene + the hook question) → COMBO1 → "My squad, how you dey?…".
- **The living Nest** (`ed2/build/nestlive.mjs`, `livingNest(p, t0, t1, opts)`): the Nest still plays like a real shot. Layers
  in `ed2/media/nest/`: `nest-bg.jpg` (fan blades painted out), `nest-fg.png` (desk, separate layer → parallax truck),
  `fan-hub.png`, `glass-alpha.png` (window mask), `clouds.png`. Pure GSAP: ceiling fan turning (SVG blades in a squashed
  circle), clock second hand ticking, clouds drifting behind the louvres, moon glow, lagoon glints, tea steam, lamp
  breathing + seeded flickers, dust in the lamplight, handheld breathing, warm evening grade; `aim(spot, scale, at)`
  moves the camera on springs. Pair it with `nestBed()` (room tone + clock tick each second). Use it every time the Nest
  is on screen for more than a beat; a still print is fine for a passing mention.
- **Canva stickers, full size without a design export:** generate-image → open ONE scratch design transaction
  (read-design open_transaction) → add a 1024² page → `insert_fill` the media once → then `update_fill` the same element
  with each media id: every edit-design result returns a 600 px render that is saved under tool-results; copy those,
  then `cancel` the transaction (nothing saved). create-design with references ignores them (stock template).
  Canva rate limits: ~5 generations per burst, then a cooldown. Cut-outs: `ed2/work/scripts/cutout.py` (fixed-range
  flood fill keeps the white sticker outline).
- **Whisper drifts after long digital silences** (first word after a spoken title starts 1–2 s early, and it invents
  "7." / "8." over silence): snap word starts to energy onsets and delete invented tokens before planning.
- **SFX:** `ed2/work/scripts/ed2_sfx.py` (synth: nest room tone, tick, typewriter key, snap, crinkle, shutter, register,
  ship, waves, fire, chant, drop, snip, bike bell, grind, thump, blip, kachunk, riser, crackle, hit, sparkle, scribble,
  bundle, swoop) + raw-take / mastered pair cut from the theme. SFX bus raised to −1 dB (was −3) for clearer effects.
- Masthead from Ed2: Kofi, Aba (The Restless), Kwame (The Combative), Baaba (The Ascendant, introduced Ed2), one empty desk.
## Edition 3 notes
- Voiceover: the client supplies the voiceover file. Respell "Ewe" as "Ay-vay" if it is ever synthesised. When the
  voice is generated from a known script, take words from the script and times from Whisper (ed3/work/align.py).
- Canva: generate in **Olahub's Team** (the connector must be connected with that team selected; the old team's AI
  credits are used up). Ed3 shipped with code-drawn stickers (ed3/build/art.mjs); Canva stickers resume from Ed4.
  Saved for the next edition: media_next/canva_stickers.json.
- Maps: ed3/build/maps.mjs (Natural Earth shapes, string-map look). Never paste flat graphics onto the Nest photo
  (client: no artificial-looking objects on the table); show such objects as full-frame close-ups instead.

## Edition 4 ("What Is a Cedi?", Nov 2026) — what changed
- Voiceover: the client's file (`ed4/src/vo.mp3`, ElevenLabs-generated by the client in his own voice, supplied as a file;
  we still never call ElevenLabs). Voice cloning via Creative Claw: Cartesia clone needs a paid Creative Claw plan;
  Chatterbox one-off matching was rejected (stale, rushed, hoarse). Never present another voice as the client's.
- Script alignment: `work/align.py` (script words, Whisper times) then `work/scripts/fix_sync.py` snaps every phrase start to
  the voice onset (−0.02 s) and pulls inner words −0.06 s; `work/scripts/bias.py` measures; `subs.py` reveals words at their
  exact start (no lead). Final check on the delivered MP4: `work/scripts/verify_sync.py <final.mp4>` (voice placement by
  cross-correlation + caption-vs-onset error). Graphics cue with `GCP_CUE_LEAD=0.05`.
- Banknotes: client photos keep full colour; `work/scripts/notes.py` splits front/back, denoises, upscales ×4, sharpens.
  `crumple.py` makes a worn, creased note. Commons: upload.wikimedia.org rate-limits this host (429); fetch through
  `https://commons.wikimedia.org/w/thumb.php?f=<File_name>&w=<px>` instead — it works.
- Code-drawn stickers for Ed4 in `ed4/build/art4.mjs` (cowrie, wallet, goldweight, pesewa, tap/bucket, plantain …); a Canva
  PNG of the same name in `ed4/media/stickers_cut/` replaces one automatically.
- Team Aside: hands and objects only — no Kwame face sticker (script rule).
- **SYNC BUGS FOUND AND FIXED AT ED4 (they explain the earlier "captions late" complaints):**
  (1) `build_audio.py`: an amix group re-timed itself to its first clip, so the whole narration played 0.4 s (= COLD_IN)
  EARLY against the picture and captions. Every amix now gets a silent `anullsrc` anchor from t=0 (`anchor()`).
  (2) `subs.py`: a word starting a few ms before a sentence cut was mapped to the previous piece and lost the inserted
  pause (caption up to 1.2 s early). `toT` now gives words within 0.08 s before a cut to the next piece.
  (3) `fix_sync.py` and `verify_sync.py` use the same onset detector. Ed4 result: 286/286 phrase starts within 0.1 s,
  median −0.02 s. Port (1) and (2) to any older edition's scripts before re-using them.
- Delivery for Ed4 (client): the 1080p final only, no 720p preview. Reel ends on the on-screen CTA
  "Watch the full edition on YouTube — link in bio" (no extra spoken line); `endCard(..., { html })`.

## Specials (from Special No. 1, "The Eyes of Ghana: Rev. Chris Hesse", Nov 2026)
- A Special is not an edition: no price line, no Dispatch, no Nest scenes, no segment stings. Tree `sp<N>/` (same layout
  as `ed<N>/`); `GCP_WORK=/home/user/gcp/sp<N>/work GCP_EDITION="SPECIAL No. <N>"`.
- **Order (client):** cold open (no music) → INTRO1 + COMBO1 (`combo1()`, 14 s) → "My people, what dey go on…" with the
  live title card → each question opened by its **pinned card** (supplied design rebuilt live: header + stamp, typewriter
  kicker, question rising, red pin dropping with `wa-pin` + heavy swoosh, 4.2 s) → the lesson → closing card (+ the Nest
  print on "back at the Nest") → **COMBO2** (outro banner on the soundtrack's ending) → **COMBO3** (colophon, silence).
  The client asked for COMBO2 + COMBO3 even though the script said "no Colophon".
- **Client rule: EVERY Special uses the WhatsApp-themed style** (the team's late-night group chat on Kofi's iPhone,
  pinned question cards, chat SFX) — in the YouTube cut and in its 9:16 reel. Reuse `sp1/build/phone.mjs` and the
  Special. 1 structure; only content, messages and timestamps change.
- **The team chat device:** an iPhone 17 Pro Max (cosmic orange) running WhatsApp dark mode, Kofi's phone, always in the
  right third (`sp1/build/phone.mjs`, `Phone` class: `msg`, `typing`, `divider`, `focus` = push in "up close", status-bar
  clock follows the chat's timestamps, pinned bar per question, prior messages carried into the next section). The left
  two-thirds (x 110–1230) carry the story; captions move under the left zone while the phone is up (`phonewin/*.json`).
- Chat SFX are synthesized (`sp1/work/scripts/make_sfx.py`): two incoming pops, sent swoosh + blue ticks, typing taps,
  notification chime, phone buzz, pin click; plus crickets bed under the chat, projector, fire, cabin hum, curtain, car.
- **Sync (client, Special No. 1):** Whisper's word starts ran ~0.38 s late on this recording (measured against RMS
  onsets). Graphics cue with `GCP_CUE_LEAD=0.4` (lib `cuer`), subtitles with `SUB_LEAD=0.35` (`subs.py`), reel captions with
  `cap_lead` in the reel spec; reel cut points search for the real silence. Measure the bias on every new recording.
- No blank screens: a scene's first element must land as the scene opens (`sp1/build/empties.mjs`, phone pops excluded).
- Chop spoken section labels and read-out timestamps ("Question one … 0:45", "The lesson 6:45", "Close 7:35") in `edl.py`.
- **Never use ElevenLabs anywhere in this project (client, Special No. 1).** Canva AI's image quota ran out after 5
  generations at Special No. 1; draw the rest in code (signposts, cinema screen, eye chart, flames, film strips, route
  lines, curtain, sprout) or reuse the sticker libraries.

## Special No. 2 ("Nineteen Years: The Rawlings Question", Nov 2026) — what changed
- Tree `sp2/`. The voiceover is the client's own recording (`src/vo.mp3`); `work/edl.py` cuts the spoken section
  labels and read-out timestamps at measured silence (search windows must reach past the real onset: the onset finder
  returns the window edge if the silence runs on). The client cut the Twi proverb from the voice (English meaning only;
  the Akan name stays on the page) and recorded no closing line: `plan.py` then adds a 5.5 s voiceless close card.
- **Sync, measure every recording:** on this one Whisper's word starts ran ~0.15 s EARLY (median vs energy onsets), the
  opposite of Special No. 1. `fix_transcript.py` shifts words +0.15 s and clamps each span's first word into the span;
  `GCP_CUE_LEAD=0.1`, `SUB_LEAD=0`.
- `work/fix_transcript.py` corrects Whisper at word level (names, Twi proverb, UK spelling), matching on joined
  characters (Whisper splits "A-Chi" into tokens) and keeping each word in one segment. Cue phrases use the corrected
  words; possessives drop the apostrophe in cues ("world banks", "south koreas", "two thirds").
- **Remotion data cards** (client: let Remotion do heavy lifting): `video-studio/src/remotion/compositions/GcpCharts.jsx`
  — `GcpTimeline`, `GcpBars` (vertical/horizontal), `GcpGrid`, `GcpLedger` (balance beam = one spring per entry).
  `rclip()` in `sp2.mjs` asks for a card with cue-timed props; `build.mjs` renders missing ones (cached by props hash in
  `build/remotion/`) and places them with `vprint`. Playwright stills show them blank; check in a real render.
- **Suspense score synthesized in code** (`work/scripts/make_score.py`: drone + clock under the cold open, a bed per
  question — tense/dark — risers into hits on each pinned card), planned by `plan.py` into `score_cues.json` and mixed
  with the effects. The client wanted a plugin for music: HeyGen (HyperFrames media-use) needs a
  sign-in via `auth login --device` that the client approves in a browser; the code expired at Special No. 2.
- Supplied photographs are used as originals (client: "preserve the originals"), not the drawn treatment.
- Cue misses: `CUE_SOFT=1 node build.mjs …` lists every missing cue phrase at once.

## Special No. 3 ("One For Eight", Nov 2026) — what changed
- Tree `sp3/`. Raw client recording (18:37, many retakes) → `work/edl_vo.py`: best take per script line from a
  phrase-by-phrase transcript (`phrases.py`: split at ≥0.3 s pauses, Whisper each phrase alone — the one-pass transcript
  hides restarts), cuts at silence (word ends run to the first real silence: sibilants), room tone in every gap, the
  client's pickup line spliced in. Deliver the cut VO for approval BEFORE any video (client rule).
- "Pristine, like ElevenLabs" (client): `scripts/dfn_enhance.py` (DeepFilterNet3 in an isolated venv, weights from
  huggingface fal/DeepFilterNet3 safetensors; GitHub downloads are blocked; torchaudio stubbed) → `master_vo.py` with
  `scripts/vochain.py`: matching EQ fitted THROUGH the whole chain toward the client's ElevenLabs VO (ed4/src/vo.mp3),
  80 % of the gap, ±5 dB; 2 gentle compressors + light limiter; 44.1 kHz/24-bit; −14 LUFS. Never install deepfilternet
  into system Python (it downgrades numpy and breaks scipy/OpenCV).
- Sections play as continuous pieces of the approved VO (plan.py adds no sentence pauses).
- Sync: Whisper +0.11 s late on the master → fix_sync.py (−0.09) + `scripts/fix_sync2.py` (onsets the first pass misses
  when the previous word's end is stretched across a pause). Sp2's build_audio/subs lacked the Ed4 anchor/toT fixes —
  ported here; voice was 0.17 s late before. Final MP4: median −0.03 s, worst 0.07 s (PASS).
- Name cards slide from x −(x+1400): xPercent −130 left right-placed cards visible before their cue.
- Visual kit (sp3.mjs HELPERS): manila file (opens/closes), ONE FOR EIGHT stamp (boom), redacted list, C-130 in SVG,
  people grid (400 → 8), clippings, typed documents, maps via ed3/build/maps.mjs (npm i world-atlas topojson-client).
- Client photos (Scranage, Soussoudis) used as originals, cropped clear of a stock watermark.

## Edition 5 ("Who Killed the Judges?", Dec 2026) — client revision notes
- **Rain is outside.** Never lay rain over the Nest interior. livingNest takes `glassExtra` (rendered inside the window-glass mask): put rain there. Rain beds sit about -27 dB; they must never compete with the voice.
- **Real people get real photos, in black and white**, where a usable image exists (client supplies or Wikimedia Commons). `photoCard` (ed5/build/ed5c.mjs) is a typed file card with a B&W portrait. Where no image is found, say so and keep the typed card.
- **Show a vehicle only where the script names it.** A jeep on screen with no line about it confused the client. Use real vehicles (a cut-out photo), never a cartoon, and give them real motion: `jeepShot` is a tracking shot with parallax, spring bounce and a headlight beam, wrapped in `film82` (B&W grain, flicker, gate weave, scratches, projector sound) for 1982.
- **Places get a sign.** When the voice names a place, show a roadside name board with a pulsing location pin (`roadSign`). Journeys move: a small real vehicle drives the map route (`routeCar`), with engine sound and muffled, wordless voices inside.
- **Violence is figurative, never graphic.** Use blindfolded cartoon figures (on chairs, or tied to stakes). For a killing, hold a tense silence (cut the rain and music, keep wind and a heartbeat; plan.py can insert a voice pause), then break it with the volley. The silence is the effect.
- **Pidgin asides get their own visual.** "The thing pain me oo" was a yellow note in Kofi's hand with a drop running down it. A spoken feeling line must never play over nothing new.
- **Memorials: use the real thing.** For Martyrs' Day, use the photo of the actual busts, not a drawn wreath.
- **Section boundaries.** A sting placed mid-sentence ("…the junta's own commanders on trial") is a boundary bug. Check sections.txt ends against the transcript before rendering.

## Depictions over words (client, Ed5 v3 — standing rule for every edition)
- **Show it, don't write it.** If the voice names something that can be drawn, animated, photographed or represented by an object, put that on screen instead of a text chip. Places get a sign or a scene; events get a depiction; people get their real photo (black and white for history). Words on screen are the exception: one headline card per scene, and at most one short chip.
- **No keyword lanes, almost no stamps.** The red-outline red-text stamps read as disorganized when they slam in at random spots. Use at most one per scene, and only where it means something, placed tidily (on a card's corner or in clear space), never several scattered.
- **Vary the backgrounds.** Never sit on a plain dark night background. The ed5/build/ed5d.mjs library has code-drawn, animated scenes: streetNight (curfew roadblock), gateSoldiers (torch sweep), diningRoom, vanGate, plainsStorm (lightning, dying fire), councilRoom (bulb, smoke), tribunalHall (fans, crowd), prisonWall (searchlight), rangeDawn (stake, recorder man), portYard, rainyGate. Add new scenes the same way for new stories. `beats()` gives a backdrop gentle spring push-ins every ~3.5 s, so long sentences keep moving and the cards stay put.
- **Everything inside the frame.** No camera zoom may push a card off-frame (the old front-page zooms did). Run `node build/bounds.cjs <section>` on every section before rendering: it must print nothing.
- **Sound:**
  - A long synthesized noise bed reads as a fault ("static floor noise"). Map the mix's noise floor per second and keep beds short, natural (rain-soft.wav: drops, not hiss) and low.
  - Gunshots need their transient: `bang()` (no fade-in), saturated, with a range echo (shot-echo.wav, volley2.wav). Give them a held silence before (plan.py can insert a voice pause).
- **Emotion score.** For sad or suspense passages, synthesize a score (score-sorrow.wav: string pad in A minor with a slow melody; score-tension.wav: drone, heartbeat, tremolo) and place it with `music()`: long fades, about -22 dB, dropping out before a shot.
- **Image generation.** Creative Claw can generate backdrops, but it needs credits (12 per image). Ask the client before using it; this time they chose code-drawn scenes.

## Special No. 4 ("The Men Who Founded Ghana", Dec 2026) — client notes
- **The Colophon (COMBO3) is always included**, even when the script says "No Colophon" (asked again at Sp4).
- **Delivery (client, Sp4): the 1080p YouTube cut + the 9:16 reel. No 720p preview.**
- Client-supplied B-roll plays **muted** (its own audio is not relevant); our SFX sit under it. Placed with `p.broll()` in
  the YouTube cut and `tallVid()` in the reel (`sp4/media/broll/release-1951.mp4`, cropped to 16:9, 30 fps, no audio).
- Real banknote images from the client replace any stand-in illustration (`sp4/media/art/note200.jpg`).
- Captions: `subs.py` snaps phrase-start words to measured voice onsets (±0.4 s, only after a new onset) — fixed 9
  phrase starts that were 0.11–0.23 s off; final 236/236 within 0.04 s.

## Edition 10 ("The Gold in the River", Season 1 finale, Dec 2026) — voiceover notes
- Tree `ed10/`; VO pipeline copied from Ed9 (`ed10/VO_CUT_NOTES.md`). Raw take 19:34 → 11:53 cut. Client: bass +3 dB (was 2.5), air +5.5.
- `build_vo.py` fix: Whisper stretched a word back over the previous word's end ("made" over "nineteen eighty-NINE"), and the
  cutter muted the year's last syllable. `_start()` gives a trimmed word's time back to the word before it. Port to older scripts.
- `pick_takes.py`: a line whose first two words Whisper mishears ("Our lead" → "I'll eat") had no take; starts now also
  match on words 3–4.
- Fresh container setup: `HF_HUB_DISABLE_XET=1` (xethub is blocked); DeepFilterNet venv on the system torch (see notes).

## Edition 10 — video notes (client asks)
- Score: suspenseful, sad and sorrowful, with pauses where the music drops out and swells back (`make_score10.py`).
- Every named person gets a real free-licence photo (verify identity, credits only in the description, never on screen),
  else a name card (e.g. the Catholic Bishops' Conference). Politicians shown side by side are the SAME size.
- Stamps: at most one per scene, placed in clear space, never over a face or text, never out of frame.
- Breaks (`plan.parts` kind `break`): full-bleed photo/prop shots with a slow push and no text, for the music to breathe.
- Nest team portraits (Canva, approved, kept for Season 2): `project/nest-team/CHARACTERS.md`. Shown only in a short
  closing gallery before the outro (group shot "as it is", then one portrait each with a name card). Never on screen
  elsewhere; the Team Aside stays hands-only.
- Client wants the 1080p final only — no 720p preview.
- Show flags when a country is named (Canada fetched with `ed9/work/scripts/fetch2.py`). Filter `flags/CREDITS.json` to the
  flags actually used when writing the description (the ed10 copy holds stale ed9 entries).
- Commons API rate-limits per-file queries (429): batch all titles in one `titles=` query.

## Next

## Open items carried forward
- Subtitles still use the trial font "Haas Grot Disp R Trial" — swap for a licensed or free font before publishing.
- Each new edition: expect iterative client notes; build, run review sheets, fix, then deliver master + preview.

## YouTube thumbnails (client, Nov 2026)
- **Editions** (The Introduction, The Headline Edition, every numbered edition) use the **client's front-page template**:
  tilted front page (places line, masthead, dateline "EDITION NO. N · PRICE: ~NMB", all-caps Playfair headline with a red
  last line, Libre Baskerville italic deck, hatched Ghana line map with typewriter labels) + red Special Elite pill + a feature card
  (oval print, red date, name, italic line) + "THE NEST · FIVE DESKS" card showing desks revealed so far (newest outlined
  red). `thumbnails/src/editions.html` (add an entry to `T`), `render-editions.cjs`, maps from `edmaps.mjs`.
  **Bottom-right card (client, Dec 2026):** no more "THE NEST · FIVE DESKS" card (repetitive). It is now a large, compelling image
  of the edition's story (real photo, banknote fan, portraits + flags, or stickers) — add it to `SHOT` in `editions.html`. Editions only; Specials keep their style.
  **Headlines are one size across all editions** (client): three short lines, sized from the widest line of ALL editions
  (now 99 px). Keep each line about as wide as "STOOL?" or "ON THE"; rephrase a longer line rather than shrink one edition.
- **Specials** use the Specials style: cream newsprint, print cards, stamp, WhatsApp chat bubble from a team member
  (`thumbnails/src/thumbs.html`, `render.cjs`).
- `project/media/img/mccarthy.png` is NOT McCarthy (a later photograph; he died in 1824). Use the profile engraving from the
  client's template (`thumbnails/src/mccarthy-profile.png`).

## Social post covers (client, Nov 2026)
- 1080×1920 PNG per edition and Special, on the client's **9:16 front-page template** (portrait of the YouTube edition
  thumbnail): red Special Elite pill, tilted front page (places, masthead with symbol, dateline, three-line all-caps
  headline with a red last line, italic deck, Ghana line map), feature card (oval print, red date, name, italic line),
  bottom card. The Introduction keeps symbol card + "IN EVERY EDITION". `covers/src/covers.html` (add an entry to `T`,
  content mirrors `thumbnails/src/editions.html`), `node covers/src/render.cjs [ids]`.
- Bottom card: editions show "THE NEST · FIVE DESKS"; Specials (no Nest desks) show the team chat bubble.
  The client has a newer rule for the bottom card (an image of what happens in the edition) — ask for it, not yet applied.
- Deck wraps left of the map at full size; the cards move down if the page grows. Red last line ≈ "STOOL?" wide.
