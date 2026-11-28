# T15d decision (Opus)

**ACCEPTED.**
- **Round 1.** Grok's run `run-20261127-105133`; Sol's review `run-20261127-114118-review` was REJECT, because the
  replacement witness was not demonstrated.
- **Round 2, the only correction round.** Grok's run `run-20261127-114822`; Sol's review
  `run-20261127-122847-review` is ACCEPT, with all five corrections DONE.
- **The process cap.** Four counted starts in round 1 (within five) and two in round 2 (within two), per the ledger.
  Round 1's exit files are the exit codes the script wrote itself. Round 2's are statuses reported by the launching
  shell; Sol could not verify the shell's capture independently.

**Adopted** (`OBSERVED-EMU` unless labelled; Sol confirmed each from the records):
1. **The old witness wrote only the live setting.** The direct setter calls of `0x99a1[0]` (the old C1 witness) store
   5 and 10 into the live byte `0x6295946c` (and its alias) only. `0x8b54[163]` stays 2.
2. **Assign saves from the working copy.** It reads `0x8b54[163]` through the getter and saves it into the C1 copies
   `0x85d4[4675]` (`0x629258dc`) and `0x8b64[163]`. The bank layout of `0x85d4` is `INFERRED` from the scan spacing.
3. **Recall restores the working copy.** It calls the setter for `0x8b54[163]` with the saved value. The live
   `0x99a1[0]` is then written by the mapped setter (return `0x604193c7`); the upstream source of that value is not
   traced.
4. **The stock control** (stock image, no AF-ON hook, no overlay) recalls live 2 for the old witness, as the
   candidate does. The run-3 failure is a defect of the witness, not of the AF-ON hook. The old witness assumption in
   design §4 and `decision-design-v5.md` is wrong. The witness was written while MODE was 255, not 0 as
   `decision-run3.md` says.
5. **A valid stock witness** (session 06, stock):
   1. `0x8b54[163]` is written to 5 through the setter with key `0x8b54`, and reads back 5;
   2. Assign saves 5;
   3. the cell is changed to 10, and reads back 10;
   4. Recall restores 5, and the live key then reads 5.

   This is one boot and one value pair. C2–C4 and other values are not covered.
6. **The profile through C1.** With the stored profile A loaded (session 07), the `0x5b82` cells and the 71-byte
   mirror are equal before Assign, after Assign and after Recall. This is an endpoint check only. The fresh, unset
   state was sampled as well.

**Open (not blocking):**
- `0x8b64[163]` was not observed storing 5 in session 06;
- working-copy index 240 changed from 2 to 5 during Recall, while the recorded setter calls carry 2;
- transient changes of the profile or mirror inside an operation are not excluded.

**The change decided (Opus), T15 v18.**
- **The witness.** The C1 witness becomes `0x8b54[163]` with values 5 and 10, set through the setter with key
  `0x8b54`. It is read back by the firmware getter, as a new persistence-state field, after each operation.
- **The `slot` relations** of `<p>-c1-v1`, `-c1-v2` and `-c1-recall-ok` read that field.
- **Kept.** The profile-cell and mirror checks (`unchangedSince` after Assign, after Recall and at home).
- **Why the owner is not needed.** The relation is no weaker: it now checks a value that stock C1 does save and
  restore, which the old witness never did. It is a correction of an invalid witness, not a relaxation.
