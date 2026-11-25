# T15 code decision (Opus)

Code ACCEPTED: v15 (`run-20261125-171446-review`, ACCEPT-CODE, no required corrections).
- **What v15 is.** The fix for run 1's store leak (T15b). `afon_hooks_v11` restores the working-copy cells
  `0x8b54[1338]`, `[1646]` and `[1648]` at the editor exit, and the store comparison allows M offset 4 (owner
  decision).
- **Freeze.** `f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725` (581 files).
- **Sol's qualification.** The run-4 regression detects changes that reach the compared states, the observations,
  the late-return rows and the refresh files. It does not detect every change to the working copy. The restore row's
  `other` lists the differences that remain after `restoreLeaks`. v15's emulator behaviour is untested until run 2.

Sol's optional items are deferred:
1. The regression wording and the `other` description: qualified here.
2. A setter-first snapshot test, with distinct entry values for each restored index.
3. An explicit failure when an alias write fails (such a failure is now recorded in the behaviour row).

Next: the seven-process run-only stage, tags `t15r2-*`, authorized in `brief.md`.
