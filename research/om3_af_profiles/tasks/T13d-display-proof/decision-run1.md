# T13d run-stage decision (Opus): the first run and its correction round

- **Run** `run-20261121-083634` (v7, freeze `8ddd4587…11ac`) stopped at `disp-seed-a:seed-a-e1` on the strict
  deadline: last sample 617.26 ms against a 599.61 ms bound. Before that, all core sessions and 19 operations of
  `disp-seed-a` passed (`OBSERVED-EMU`). Sol confirmed the diagnosis and stop-rule compliance
  (`run-20261121-085859-review`).
- **Correction round** (single round):
  - v8 (predict the shot time from `next_boundary()`) was ACCEPT-CODE-WITH-CHANGES.
  - v9 (keep actual times, log late returns, keep late samples) was ACCEPT-CODE-WITH-CHANGES again
    (`run-20261121-090751-review`). The prediction is still not a proven upper bound on the actual return time
    of `frame('boundary')`, and actual-only frame-grid records are not an invariant.
- **Decision.**
  - The correction round is spent. There will be no v10 written from the coordinator's reading.
  - The different approach is **T13e**: a Grok static audit of the pinned screenshot path. It establishes, or
    refutes, an upper bound on the actual return time against a quantity the harness can read before the shot.
  - T13d resumes from v9 (freeze `14414d46…df5b`, retained) once T13e is decided. A new six-process run then
    needs a new code review.
