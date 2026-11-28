# T15 code decision (Opus)

Code ACCEPTED: v19 (`run-20261128-092520-review`, gpt-6.2-sol, model verified, ACCEPT-CODE, no required corrections).
- **The path here.**
  1. Run 3 (v17) stopped at the C1 Recall witness.
  2. T15d showed that stock C1 saves and restores the working-copy cell `0x8b54[163]`, but not the live key.
  3. v18 moved the witness to that cell and was ACCEPT-CODE-WITH-CHANGES (`run-20261128-091539-review`): the
     capture masked the 32-bit cell to 16 bits, and `work` was missing from sealed reproduction.
  4. v19 is the correction round: `real_v16` `captureWork` reads the full getter word, and `expect_v3` reproduces
     `work`. Sol confirmed both DONE, with no new defect.
- **Unchanged since v17.** The hook (`afon_hooks_v13`), with the T15b/T15c working-copy seed and stock restore.
- **Freeze.** `9d7de0f61dac1494389f3351b1b7549b74be7c157d389f824dc080ed9bb709b6` (625 files).
- **Sol's earlier qualification still applies.** The run-4 regression detects changes that reach the compared
  states, the observations, the late-return rows and the refresh files. It does not detect every working-copy change,
  transient changes, the seed and restore rows, or saved NVRAM for the nine accepted sessions.

Sol's optional items from v17 are still deferred:
1. Exercise the pending-snapshot cleanup through the actual shutdown observer.
2. Fail explicitly when an alias write fails (such a failure is now recorded in the behaviour rows).

Next: the seven-process run-only stage, tags `t15r4-*`, authorized in `brief.md`.
