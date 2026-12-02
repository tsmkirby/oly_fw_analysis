# T27 decision (Opus)

**Verdict: CLOSED, ACCEPT-WITH-CORRECTIONS on the record (part A and part B). Part A's code correction is made
(r2 below); part B's corrections are recorded here; no Grok round. The cursor-editor BOUNDARY stays open and continues
as T27b.** Date: 2026-12-01.

Run `run-20261201-200054` (eight emulator starts, ten session opens, one dry import; both trees and `ref` unchanged;
isolation clean) was reviewed in the `-review` run beside it (gpt-6.2-sol, model verified; all 378 manifest entries
match, both audit diffs match their pins, the normalized touch diff equals the delivered patch).

## Established

- **The touch change (part A), CONFIRMED by Sol.** `om-emu-touch` differs from the pinned `om-emu` in exactly three
  files: E147 `touch: false` removed (`models.mjs`), the `fileURLToPath` fix (`bin/run.mjs`), and the E147 test case
  (`test_touch.mjs`). The existing hooks cover the tested TFT route: the init's semaphore wait has timeout 0 and the
  task signals it; the mapped write and read hooks bypass the serial waits on `0x60043014`/`0x60043016`; `S-TPREG`
  replaces the read; touch input sets the mapped `0x60043018` bit; HFW coordinates match the tapped pixel through the
  orientation branch at `0x501f26d7`; `app_touch` is on and the ART controls respond. No further stand-in is indicated
  for this route. Other bodies are unaffected (no switches, unmasked digest).
- `OBSERVED-EMU`: `touchSession` passes on E147 (7/7 in the run).
- `OBSERVED-EMU`: on the key-and-dial route, touch off and touch on agree at every paired step (110 rows) in GUI,
  texts, the masked frame digest and the 32 bytes of `0x5b82`. All 59 paired screenshots are byte-identical. Both trees
  reach Menu › `2.` `AF` and the AF Button page (two Downs, OK).
- `OBSERVED-EMU`: all 26 candidate taps reach HFW as PRESS and CLICK at the requested pixel, with controller reads at
  `0x501f3254`. Taps operate real ART controls (Add Effects from (55, 185); filter selection from (590, 556)).
- `OBSERVED-EMU`: Partial Color III's Up and SCP OK surfaces still raise `PLANC_UNOBSERVED` (channel 2, offset
  `0x0624`, value `0x1100`); taps still reach HFW there.
- `OBSERVED-EMU`, within the watch windows (post-open arm through the final recorded drain of each session): profile
  A's 13 labelled seed words (CRC `0xa237`) survived every action and the session-3 reopen; no write to the 32 bytes
  other than the seed was observed.

## Open (the BOUNDARY)

No entry into the cursor editors for UI 2017 (index 5), 2031 (index 12) or 2034 (index 13) was verified, so their
own-index-only behaviour is unobserved. The 11 `editor-entered` markers in the run are generic GUI transitions to
`0x0108` (the shooting display), not editor entries. The Partial Color surface remains unidentified.

## Sol's corrections

**Part A (code), made by Opus as r2** (`om-emu-touch-r2.patch`; new pin
`1b2a2dea2420b41161fd18b4fa2a5def14a9bd02ed34c7d0e0277b58185165e1` in `New-TaskWorkspace.ps1` and `Test-Pins.ps1`):
1. The start-switch comment no longer claims a movie start. The model starts at stills; the first frame's failure to
   compose is recorded as unexplained.
2. E147's pass condition now also requires a change inside the touch-mode icon's rect `[0, 438, 76, 58]` (`ICON_RECT`;
   the icon box is drawn at x 2–71, y 442–491). Opus's run: `touch in play: 8/8`.

**Part B (records), recorded here; the run files are not edited:**
1. Resource provenance: both checkouts load their own `0101` block (sha256
   `6d2bef74b4b2fa089f271529482f96505a170b91e79ab9b1a13f3ce8f7918226`; its 10,197,472-byte prefix hashes to the model's
   `119370d5…d724`). The supplied `0106` research input is a different file (`result.md` §2 conflated them).
2. All three editors: no verified entry; own-index-only unobserved. The Pin Hole III and Vintage III Add Effects
   screenshots show option tiles below the title that were not tapped; the (865, 478) tap started on Add Effects; the
   (450, 477) taps hit the title.
3. The watch window is post-open arm through each session's final recorded drain. The seed CRC is on the
   `seed-profile-a` and reopen rows, not `seed-check`. The Q2 walker overran by 41 Left presses. The page-27
   identification is an inference; the Priority chooser was not opened.

## Why no Grok round (`INFERRED`, Opus)

Part B's corrections are record fixes that do not change any established result, and the open question needs new
inputs, not a re-report. The next task tests where the editors actually are.

## Next

T27b: the editors on the shooting screen after a filter is confirmed (the stock adjustment overlays, e.g. Partial
Color's colour ring), plus the untested Add Effects tiles, with the T27 watch armed. Queued after it: T25 (quick move
and the position link, stock mechanisms) and T26 (the image tail past section 10).
