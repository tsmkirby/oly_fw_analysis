# T15 code decision (Opus)

Code ACCEPTED: v17 with `test_v18` (`run-20261127-100654-review`, ACCEPT-CODE, no required corrections).
- **The path here.**
  1. v16, the T15c fix (hook v12: seed the editor's working-copy cells at the entry and restore stock at the exit,
     plus the `p-b-save` store comparison), was ACCEPT-CODE-WITH-CHANGES (`run-20261125-185744-review`): a raw MODE
     clear bypassed the restore.
  2. v17 (hook v13 `flushWork`) was the correction round. It was ACCEPT-CODE-WITH-CHANGES
     (`run-20261125-190839-review`): the hook was correct, but one test was incomplete.
  3. The owner allowed one test-only round (`decision-owner-testround.md`). `test_v18` completed the test, and Sol
     accepted it with no production change.
- **Freeze.** `54266d1aebcbfb1539b6a5ca660f436ede0687ab73e3a39e64480a5ad0b476e3` (606 files).
- **Sol's qualification.** The run-4 regression detects changes that reach the compared states, the observations,
  the late-return rows and the refresh files. It does not detect every working-copy change, transient changes, the
  seed and restore rows, or saved NVRAM for the nine accepted sessions. The emulator behaviour of v17 is untested
  until run 3.

Sol's optional items are deferred:
1. Exercise the pending-snapshot cleanup through the actual shutdown observer.
2. Fail explicitly when an alias write fails (such a failure is now recorded in the behaviour rows).

Next: the seven-process run-only stage, tags `t15r3-*`, authorized in `brief.md`.
