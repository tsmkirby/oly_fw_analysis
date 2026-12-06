# T42 decision (Opus)

**Verdict: CLOSED, REJECT on the record. Three of Sol's five corrections were settled by Opus development runs
(below). The design moves to code, which Sol reviews against the T15 bar.** Date: 2026-12-05.

Run `run-20261205-221923` was reviewed in `run-20261205-233628-review` (gpt-6.2-sol, model verified).

## Established by the run (Sol: supported, bounded)

- **The consumer record** (10 bytes):
  - +0 position u16;
  - +2 kind;
  - +3 size key;
  - +4 vertical u16;
  - +6 horizontal u16;
  - +8 priority;
  - +9 the `0x1e01` byte.
  - The writer is `FUN_609b3c79`. Kind 2 forces the position to 526. Priority is cleared for kinds 2 and 0, and for
    kind 3 with vertical 3.
  - Bounded as an instrumented layout check, with the dirty byte and the cached-override conditions.
- **Stock editor route.** A free arrow on the direct screen commits `0x8b54[1338]`, then `0x5962[0]`, then
  `0x88b2[0]`. Those three cells are final before OK. Scoped to the measured cells and the C1 setup.
- **Custom zones.** C2–C4 are reachable with `0x5a11[5..8] = 1`. On a stock dial the live `0x5871` is 1,1 on C1–C4 and
  3,3 on the presets. Custom steps come from `0x1de1`.

## Settled by Opus development runs (`tasks/T30-v29-harness/dev/t42-followup/`)

1. **Native publication.**
   - In the harness bring-up (the T8 setup ops), AF-ON down publishes the AF-ON point to the consumer: `q93` shows
     consumer 400 at `a-afon-down`. The T15 identity runs accepted S1-down consumer references on that bring-up.
   - The T42 probe's bring-up lacked those setup ops; there S1 did not publish.
   - v29 therefore uses the harness bring-up for every reference.
2. **The active T33 skip** (`q93`, v15 hook, the T30 edge sequence).
   1. (b): a free Right opens direct; AF-ON down returns to shooting; Right up; AF-ON up.
   2. (c): AF-ON down, held Right: one `mode-skip` (key `0x02000008`, d0 `0x3b`), the claims, and AF-ON 403 → 406.
   3. The next free Right opens direct and moves 529 → 532.

   This is the route R5(b) and R12 use. The skip is reached only after (b), not on a plain held Right, which matches T42
   finding 9.
3. **Position Link highlight** (`c1`, frames). After On is committed, the reopen draws **On** highlighted. Left, OK
   commits Off: the store count goes 1 → 2 and the record decodes link false. The next reopen draws **Off**
   highlighted. The witness is the rendered highlight, the frames, as Sol advised. There is no chooser defect; T42
   finding 11 read the cursor byte.

## Still open (carried into the code)

- **Sol correction 2, R7 with C3 unequal pairs.** Stock's custom step comes from `0x1de1`, so the R7 control uses a
  `0x1de1` pair set before selection, with matched starts. If a matched unequal-pair stock move cannot be shown, PLAN
  R7 is amended to equal pairs, and that is recorded.
- **R12 producer comparison.** It runs on the (b)+(c) route. The stock arm's held Right after (b) opens the direct
  screen, so the comparison is of the producer state after the matched sequence. It is not a per-call equality.
- **Sol correction 5 (provenance)** is recorded here.
