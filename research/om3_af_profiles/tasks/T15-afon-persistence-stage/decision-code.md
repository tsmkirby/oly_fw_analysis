# T15 code decision (Opus)

Code ACCEPTED: v14 (`run-20261125-142212-review`, ACCEPT-CODE, no required corrections).
- **v13 review.** `run-20261125-141019-review` was ACCEPT-CODE-WITH-CHANGES, with five corrections. v14 is the
  correction round, and Sol confirmed all five DONE.
- **Freeze.** `785cabb9c775a942ac66f337e25bcb2bbae1a262530af5f1d8d3b7ce3c823ef0` (569 files).

Sol's optional items are deferred:
1. Stronger host-fold assertions: exact SCPU words, backup registers and clock status.
2. A direct test of B's final-exit store-counter increase, and of the callback-depth registration wrappers.

Next: the seven-process run-only stage, tags `t15r1-*`, authorized in `brief.md`.
