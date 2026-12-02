# T27 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*`, `work/evidence-manifest.json`, the audit
files (including `om-emu.diff` and `om-emu-touch.diff`), and the sources they cite.

Two parts.

**A. Code review of Opus's OM-Emu change** (`ref/tasks/T27-e147-touch-gate/om-emu-touch.patch`; the tree is
`om-emu-touch/`, compare with `om-emu/`):
1. The change is exactly: E147 `touch: false` removed in `emu/src/fw/models.mjs`; the `fileURLToPath` fix in
   `emu/bin/run.mjs`; E147 in `TOUCH_ICON`, `START_SWITCHES`, `FRAME_MASK` and `masked()` in `emu/test/test_touch.mjs`.
   Everything else equals the pinned local patch.
2. Correctness: does removing `touch: false` leave any E147 path that the T24 decision (corrections 1–4) says needs a
   stand-in (the semaphore at `0x60042f0a`, flags `0x60043014`/`0x60043016`/`0x60043018`, orientation at
   `0x501f26d7`, `app_touch` forwarding)? Is the test's mask and start-switch logic sound, and does it leave the other
   bodies' behaviour unchanged? Is the comment in `models.mjs` accurate?
3. Is the test meaningful (a control that holds, a tap that changes a real control), or could it pass vacuously?

**B. The run.**
1. Rules: both OM-Emu trees, the harness and `ref` unchanged; at most ten emulator starts, each with four raw files and
   a well-formed exit status; passthrough instrumentation; labelled seed writes only.
2. Hashes: recompute the manifest.
3. Questions 1–4: each claim follows from the records; the regression comparison is complete; editor locations and
   entries are supported by gestures, states and screenshots; the write observations cover the stated window, with the
   watch armed before entry.
4. The conclusion marks entered/not entered and own-index-only honestly, and lists what stays open.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT, with part A and part B judged separately.
