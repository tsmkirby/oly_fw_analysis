# T15 code decision (Opus)

Code ACCEPTED: v20 (`run-20261128-102712-review`, gpt-6.2-sol, model verified, ACCEPT-CODE, no required corrections).
- **The path here.**
  1. Run 4 (v19) passed every C1 check with the T15d witness.
  2. It stopped at the reset, because the plan did not enter the `Reset/Initialize Settings` page
     (`decision-run4.md`).
  3. v20 adds `<p>-rs-enter`, following T8c's accepted reset path, and nests the fake's toy menu so the fake catches a
     missing entry.
- **Unchanged.** The hook (`afon_hooks_v13`), the relations and `expect_v3`.
- **Freeze.** `e969f4f190293c1555efc3ba263ba1621f1bbf66e4e88b099e2bbd6b5c1e226a` (635 files).
- **Sol's optional item** (deferred): use the same row pattern for the seek and the entry.
- **Sol's earlier qualification still applies.** The run-4 regression detects changes that reach the compared
  states, the observations, the late-return rows and the refresh files. It does not detect every working-copy change,
  transient changes, the seed and restore rows, or saved NVRAM for the nine accepted sessions.

Sol's optional items from v17 are still deferred:
1. Exercise the pending-snapshot cleanup through the actual shutdown observer.
2. Fail explicitly when an alias write fails (such a failure is now recorded in the behaviour rows).

Next: the seven-process run-only stage, tags `t15r5-*`, authorized in `brief.md`.
