# T27b decision (Opus)

**Verdict: CLOSED, ACCEPT-WITH-CORRECTIONS on the record; corrections recorded here; no Grok round. The cursor-editor
BOUNDARY stays open.** Date: 2026-12-01.

Run `run-20261201-220744` (seven emulator starts, 25 session opens, two dry imports; both trees and `ref` unchanged;
isolation clean) was reviewed in the `-review` run beside it (gpt-6.2-sol, model verified).

## Established (CONFIRMED by Sol, scoped to the recorded routes)

- `OBSERVED-EMU`: confirming Pin Hole III, Vintage III or Partial Color III (OK, a tap on the selected tile, or a
  half-press) returns to the shooting GUI `0x0108` with the ART numeral shown; no colour ring or slider is drawn, and
  the pixels in all three T24 rectangles are identical across the nine frames.
- `OBSERVED-EMU`: on the shooting screen, the dials change the status layout or exposure (Pin Hole: 0.0 → −0.3);
  arrows open `ID_ST_MENU_DIRECT` `0x0405` ("All"); OK opens the super control panel `0x0403`.
- `OBSERVED-EMU`: a tap at (739, 172) blanks the frame except `[66]` (byte-identical for the three filters); (739, 492)
  is route-dependent (blank in one pass; ART label and level gauge with `[66]` in the isolated pass).
- `OBSERVED-EMU`: every drag along the long rectangles faults the simulator at `0x60213c95` with no gesture logged.
- `OBSERVED-EMU`: the Partial Color ART-page Up still raises `PLANC_UNOBSERVED` (channel 2, `0x0624`, `0x1100`); the
  shooting-screen Up composes.
- `STATIC`: the hooked UI getter's return is at `0x60419360` (`df e0 14`).
- `OBSERVED-EMU`, up to the last collected watch sample per session: apart from the 13 labelled seed stores, no write to
  the 32 bytes, no `0x5b82` commit, and no setter call for UI 2017/2031/2034; profile A (CRC `0xa237`) is kept at every
  reopen.

## Sol's corrections, recorded here (the run files are not edited)

1. **Add Effects coverage.** Taps selected six distinct options on Vintage (White Edge twice); Vintage Off, Star Light
   and Shade Top and Bottom were seen by keys only; the chevrons and other visible options were not tapped. The failed
   first Right belongs to Picture Mode.
2. **Fn controls.** ISO, Drive/Flash, AF/Metering and both front buttons were rejected by E147's lab as unwired for all
   three filters. These are rejected attempts, not observed responses.
3. **Write window.** Claims end at the last collected watch sample. Seven sessions faulted without a final drain, and
   in completed sessions the final frame capture can advance execution after the watch is collected. Editor entry is
   unverified and own-index-only behaviour is unobserved for UI 2017, 2031 and 2034.
4. **Records.** Some cited sources are missing from the manifest; the touch tree's actual `0100` file and its
   equivalence to the supplied input should be stated; the live runner skips the explicit opcode walk while `Player`
   still imports `cpu.mjs`.
5. `result.md` §11's hardware recommendation is outside the brief and is not adopted.

## Assessment (`INFERRED`, Opus)

- **Where the gate stands.** Four tasks (T16, T16b, T27, T27b) have tried the selection page, Add Effects, the Partial
  Color surfaces, the SCP, the shooting screen after confirm, the dials, keys and touch. None entered a type-3 cursor
  editor for UI 2017/2031/2034, and none of those routes wrote the 32 bytes of `0x5b82` beyond the labelled seed.
- **New emulator gaps on touch routes:** the `[66]` blank frame and the drag fault at `0x60213c95`. The shooting screen
  was in touch-shutter mode (the camera-with-finger icon), so a live-view tap plausibly drives touch AF and the shutter
  rather than an editor; this is not established.
- **The consequence if an editor did overwrite the unnamed words is bounded by design:** the codec v3 CRC would fail and
  AF-ON would fall back to the safe "no profile" (All) path (T15 decisions). That is a lost profile, not an unsafe state.
- **Next.** The gate stays open and is not repeated by emulator exploration now; the remaining packaging question (T26)
  also needs an answer before any hardware step. T25 and T26 run next. Whether to close the gate on the bounded
  consequence, or to test the editors on the body, is an owner decision for the hardware stage and will be put with the
  packaging result.
