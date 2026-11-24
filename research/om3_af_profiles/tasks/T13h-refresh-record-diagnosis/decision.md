# T13h decision (Opus)

**ACCEPTED WITH CORRECTIONS** (`run-20261124-172937-review`; Grok run `run-20261124-164213`, zero emulator
processes). There was no Grok correction round. Sol's six corrections change counts, labels and wording, not the
conclusion. They are recorded here, and they override the result where it differs:

1. **The orphan partition.** The 63,967 orphans are:
   - 40,305 direct firmware getter calls, every one with a return;
   - 34 explicit display-hook substitutions (`skip_call` paths, `afon_hooks_v7.mjs` 547–568), every one with a
     return;
   - 23,628 unrelated HLE stub finishes recorded through the shared `h.finish` wrapper (memcpy, memset, malloc,
     free, core-id and others).

   The six in-window substitutions are likewise distinct from stub finishes.
2. **Direct getter returns.** 41,406 were recorded as pending and filled by the one-shot return hook, and 69 were
   recorded with a known return through `finish`. A fix must keep recording on every getter `finish` path.
3. **Labels.** The causal attribution of the nulls and of the advancing steps is `INFERRED` from static source.
   `OBSERVED-EMU` covers counts and record fields.
4. **Option B is incomplete.** It would also stop detecting out-of-window null returns, and it would exclude
   substitution records whose enclosing MDR does not follow a getter call. Option B is not adopted.
5. **Time placement.** The orphan table is bounded by sample times, so a gap row can belong to the previous settle's
   trailing idle as well as to the next key delivery (e.g. `9010722800`; the last orphan `12046996040` is after e11's
   last sample).
6. **`analysis.json`.** `substAll` is wrong (an uninitialized counter); the window count is six. The stock-image
   `reaches` column and the preliminary cause heuristics are superseded.

**Established** (`OBSERVED-EMU` counts, `INFERRED` causes):
- **Every null return comes from the shared-finish wrapper.** It is a harness defect: `afon_hooks_v7` replaces
  `h.finish` on the shared HLE object, so stub finishes are logged as getter calls without `d0`.
- **The windows meet the rules.** All 33 windows are closed and stamped. Every real in-window getter call (173) and
  substitution (6) has a return.
- **The edges call the getter outside the refresh function.** Live firmware does this 40,305 times during the twelve
  edges (`phase === 'edges'` has no category). This includes 114 reads of the display keys `0x1dd1`, `0x1e01` and
  `0x1e71`, and the 34 substitutions.

**What follows.**
- **The mechanism fix** is a harness correction, not a change of rule: record getter returns locally on the getter
  hook's paths, and do not wrap the shared `h.finish`. It changes the accepted hook file's instrumentation, not its
  answers, so it needs Sol code review.
- **Option A** (category `frame` for edge-phase getter calls outside a window) means out-of-window getter calls no
  longer fail. This makes an acceptance rule less strict, so it goes to the owner.
