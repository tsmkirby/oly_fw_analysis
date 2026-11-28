# T15f decision (Opus)

**ACCEPTED-WITH-CORRECTIONS.** Grok's run is `run-20261128-124433`. Sol's review is `run-20261128-140807-review`
(gpt-6.2-sol, model verified), verdict ACCEPT-WITH-CORRECTIONS. The run used four counted emulator starts, within the
cap of five, each with a shell record showing exit 0. The isolation audit found no violations.

**Sol's four corrections concern the records only.** They are recorded here; Grok's files are not edited.
1. **The saved AF Mode byte.** The saved M bytes for AF Mode (offset `0x38e1f`) are 0 after the reset and 2 in the
   control. Both reboots still read 1 at the first boot sample, because boot processing normalizes the value before
   that sample.
2. **The static claims.** The `0xFFFF` property-reset path (14 UI ids, through `FUN_604193ca`, without `0x5b82`) is
   a separate path. It is not proven to be the dialog's handler. The actual dialog handler and the task that processes
   it are unresolved; the lead is the call at `0x6082b818` in `FUN_6082b7d1`, `FUN_6004f3bd` with D0 `0x89` and
   D1 `0x11`. The records show zero entries on the monitored paths, and no more than that. The `0x8050` samples are
   the low halfword only. The call log was capped at 500 rows, and no watch rows were dropped.
3. **Scope.** Answer (b) holds for these stock E147 emulator sessions with the existing harness setup, through the
   measured waits, back and the seeded reboot (`INFERRED` from the observations).
4. **The ledger and manifest.** The dry imports `00` and `00b` have no retained shell transcript. The T15e
   `out/reset-trace.md` should have been in the manifest.

**Adopted** (`OBSERVED-EMU`, confirmed by Sol):
1. **The emulator's reset takes effect.** In the same boot, `Initialize All Settings → Yes` puts the working copy
   `0x8b54[163]` back from 5 to 2, and AF Mode `0xc021[0]` from 2 to 0, within 4 ms. Both hold at +1.5 s and +5 s,
   and after back.
2. **It is saved.** After a reboot from the reset session's NVRAM, `0x8b54[163]` reads 2. The no-reset control
   reboot reads 5.
3. **It leaves `0x5b82`.** The planted unnamed cell 0 = 5605 survives the reset and the reboot. The other 15 cells
   keep the fresh pattern, with named cells 5, 12 and 13 at 3200.
4. **Why T15e saw nothing.** The 63 half-press slots T15e sampled are not among the keys this reset changes.

**Consequence.** The `resetCells` relation (all 16 cells zero, from T10's static reading of `FUN_6006398b`) does not
match stock: the stock factory reset keeps the unnamed cells, and so would keep the AF-ON profile. The harness, as
written, requires the profile to be erased. Which of these the AF-ON build should do is a product requirement, so it
goes to the owner.
