# T15 code decision (Opus): v27

**ACCEPT-CODE** (`run-20261129-093803-review`, gpt-6.2-sol, model verified, round 19). No required corrections.

**What Sol confirmed.**
- **The run-9 diagnosis.** The stop was the art trace's `existsSync` on the child's own screenshot. The old
  comparator's reads of the child's own session and refresh files would have failed the same way. Sol found no other
  read of the child's output contents in the v27 child paths.
- **`session_v5`.** The frame hash covers the dimensions and the exact RGB buffer the PNG is written from. `lines()`
  is a copy of the serialized rows, including teardown emissions.
- **`real_v24`.** The rows are handed over before the failure throw.
- **`exec_v21`.** The comparator compares the same records, from memory. Absent data fails the comparison. The real-mode
  art guard is right.
- **The art comparison.** Both sides use the same frame hash, which preserves the screen equality of design v4/v5
  §5.5.
- **The rest.**
  - The cascade and the module policy.
  - The tests, including the sandboxed comparator test, the faithful adaptation of the two existing comparator tests,
    and the `n-dev11` disclosure.
  - Every hash, the fake launches, the refused real launch, and the run-10 brief (exactly seven `launch_v27`
    commands, `t15r10-*`, this freeze).

**Clarification (Sol: OVERSTATED).** The v27 result says that neither path runs "in the unsandboxed unit tests". That
overstates it for the run-4 regression: two v26 unit tests did call `compareRun4`. They ran it without the permission
model, so the refused read could not show. The result text is not edited, because it has been reviewed; this decision
records the correction.

**Optional improvements.**
- **Labelling the art digest** as a frame SHA-256 in future evidence, to separate it from the PNG file's manifest hash.
  Adopted for reporting: run-10 decisions will call it the frame hash. The relation text in `relations_t15_v9` is
  unchanged.
- **The result clarification.** Done above.

**Run 10 is approved.** It is the seven `launch_v27` processes in `brief.md` (run-only stage, run 10), with tags
`t15r10-*` and freeze `2ff87e87fba8e5cb43309a2d64f339e1f634682da85942ba73c24e61d0a61b3c`.
