# T29 review brief (Codex Sol, read-only)

Two parts, judged separately.

**A. Code review of Opus's prototype** (`ref/tasks/T29-quick-move-link-prototype/`: `design.md`,
`prototype/afon_hooks_qm.mjs`, `prototype/afon_hooks_qm.diff` against
`ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs`, `prototype/qm_v1.mjs`):
1. Does the diff do only what `design.md` says (the claim at `0x61081e41`/`0x61081e59`, the settle-time move with
   the `0x5871` step, 39 × 27 grid and edge stop, the link cache and `afonPos`, the linked move through `0x88b2`/`0x5962`)?
   Is anything in v14 changed beyond those blocks?
2. Correctness against the established findings (T25 and T28 decisions): direction codes, call sites, `*A1`
   semantics, grid and step, bank selection, the publication path (`applyWriter`), and getter use outside
   callbacks. Name any case the code handles wrongly or not at all (portrait banks, C1–C4 steps, Large-zone edges,
   release without press, a press while MODE is 1, persistence).
3. Do the three recorded behaviour defaults follow from the code, and are the open items in `design.md` complete?

**B. The run.**
1. Rules: the copied files match `ref`; at most four starts with four raw files each; OM-Emu, harness and `ref`
   unchanged.
2. Hashes: recompute the manifest.
3. Reproduction, stock control, claim log and screens: each claim follows from the records.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT, for A and for B.
