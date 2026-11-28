# T15e decision (Opus)

**ACCEPTED-WITH-CORRECTIONS.** Grok's run is `run-20261128-113402`. Sol's review is `run-20261128-123531-review`
(gpt-6.2-sol, model verified), verdict ACCEPT-WITH-CORRECTIONS. All 56 manifest hashes match. The run used two
counted starts, within the cap of five. The isolation audit found no violations.

**Sol's three corrections concern the records only.** They are recorded here; Grok's files are not edited.
1. **The ledger.** The ledger lists two dry imports (`00a` and `00`); a further intermediate dry import was
   disclosed in the report but not listed. None of them started an emulator session, so none counts. The files
   `01-exit.txt` and `02-exit.txt` hold the numeric `0` the run report attributes to the launching shell. The shell
   transcript was not kept, so that attribution cannot be checked independently. The stdout and stderr files are
   the trace script's partial copies: they omit the session rows that `runZone` prints.
2. **The narrative.** The caution text `Caution Resetting All Settings` appears on the dialog after Up selects `Yes`
   and before OK. The timing origin is the moment the `Yes` walk returned. The three setter calls for cells 5, 12
   and 13 (value 3200, return `0x604193c7`) come 566.780 ms before that origin and 16.683 ms before the logged OK-down
   row. That row is logged after the key delivery returns, so the calls are not shown to precede the press. The eight
   captured stack words are raw stack data, not an unwound chain. The getter, raw and alias values were compared
   directly; there is no `rawMatch` field.
3. **The scope.** The conclusions hold for the two instrumented runs through back. The stock session shares the
   emulator's `0x120b` input-map override and scripted boot. Within the tested 5 s, a longer wait does not satisfy
   `resetCells`, and the candidate's mirror does not satisfy `unset`.

**Adopted** (`OBSERVED-EMU`, confirmed by Sol):
1. The path `Initialize All Settings` → Up to `Yes` → OK shows no further confirmation or progress screen. It returns
   to tab 6 with `Reset/Initialize Settings` highlighted.
2. `FUN_6006398b` is not entered in either session within 5 s of `Yes`, or after back.
3. **Stock.** A planted unnamed cell (cell 0 = 5605) survives the reset. The named cells 5, 12 and 13 stay 3200.
4. **Candidate.** Profile A's 16 cells and the mirror survive the reset. The hook does not store or reload after
   `Yes`, so the run-5 failure is not the hook.

**Why this does not yet answer the owner question** (`INFERRED`, Opus). There is no positive evidence that the
emulator's reset did anything:
- **No setting changed.** All 63 sampled live slots are unchanged across the reset in both sessions. The only writes
  seen are the three no-op pose-copier calls.
- **T8c doesn't show it either.** T8c's accepted "reset equals the fresh store" (Q2) compared a fresh boot with a
  reset of that same fresh boot. Its script (`observe_q2b.mjs` lines 180–235) changes nothing in between, so it would
  pass if the reset did nothing.
- **The remaining possibilities:**
  - the reset is deferred, for example applied at shutdown or at the next boot;
  - it posts work to a task the emulator does not run;
  - `Yes` in this dialog does something other than call `FUN_6006398b`.

A product question about the stock camera cannot rest on a reset that may be a no-op in the emulator.

**Decision.** Open **T15f**: a positive control for the reset, with a reboot from the saved NVRAM and a static trace of
the `Yes` handler (Grok, then Sol). The owner question on whether a factory reset should clear the AF-ON profile
waits for its answer. T15 stays CLOSED-PARTIAL. The `resetCells` and `unset` relations are unchanged until then.
