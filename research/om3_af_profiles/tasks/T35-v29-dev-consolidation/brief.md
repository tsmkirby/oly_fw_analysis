# T35: reproduce the consolidated quick-move and position-link dev build (run-only, emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-03 · Workspace: `om-emu\` (pinned OM-Emu), `ref\`, `inputs\`

## 0. Context and rules

Opus consolidated the T30 development (quick move, the position link, the Position Link menu row, codec v4, and the
fixes from T32, T33 and T34) in `ref\tasks\T35-v29-dev-consolidation\bundle\`:
- `afon_hooks_qm.mjs` (diff against the sealed v14 in `afon_hooks_qm.vs-v14.diff`);
- `session_v6dev.mjs` (against v5);
- `codec_v4.mjs` (against v3) and `codec_v4.test.mjs`;
- the drivers `qm_v1.mjs`, `qm_row_v1.mjs` and `t34.mjs`;
- `SHA256SUMS`.

The design and the results are in the T29–T34 decisions and `ref\tasks\T30-v29-harness\README.md`. This task
reproduces the key runs independently before the sealed v29 harness is built. It changes nothing.

**Rules.**
- Copy the bundle's `.mjs` files unchanged into `work\scripts\`, and verify each against `SHA256SUMS` before any
  start. Do not edit them. Do not modify OM-Emu, the run-11 harness or anything under `ref\`.
- Run from the workspace root, with `OM_EMU_MODEL` and `OM_EMU_NVRAM` as the drivers set them.
- **Exactly these runs** (four raw files each; ledger `work\out\cmd\ledger.md`; `node26` by name):
  1. `node26 work/scripts/codec_v4.test.mjs` (pure; not an emulator start).
  2. `node26 work/scripts/qm_v1.mjs cand q01` (unlinked quick move).
  3. `QM_LINK=1`: `node26 work/scripts/qm_v1.mjs cand q02` (linked, through All).
  4. `QM_EDGE=1`: `node26 work/scripts/qm_v1.mjs cand q03` (hold-boundary sequence).
  5. `node26 work/scripts/qm_row_v1.mjs r04` (the link row, no profile).
  6. `QM_SEED=1 QM_QMSAVE=1 QM_LINKOFF=1`: `node26 work/scripts/qm_row_v1.mjs r05` (seeded profile: the link row,
     then the link off and a quick-move save, each with a reload).
  7. `node26 work/scripts/t34.mjs cand q06 rest` (step, ring and portrait).
  8. One retry of any run that fails for an environment reason, with the reason recorded.
- **Labels.** `OBSERVED-EMU`, `STATIC`, `INFERRED` only.
- **Manifest.** Hash the copied files, the brief, the run-11 harness files the drivers import, the OM-Emu entry points,
  the `0101` resource block, the candidate overlay, and every output.

## 1. Questions

1. **Codec.** The test count and any failures.
2. **Quick move (runs 2–4).** Compare each `QM` step line with Opus's results:
   - run 2 with `ref\tasks\T30-v29-harness\dev\t34fix\out\q60-cand\qm-steps.json`;
   - run 3 with `q61-cand`;
   - run 4 with `q62-cand`.
   List every difference. For run 4, confirm the final free Right opens the direct screen and moves the live point.
3. **The link row (runs 5–6).** Report the `ROW`, `RELOAD` and `QMSAVE` lines:
   - the four rows and the cursor;
   - the chooser opening, and On committed;
   - the link value;
   - the stores, the v4 decode and the reloads.
   Compare with `ref\tasks\T30-v29-harness\dev\row\r2\out\` (`knoseed`, `kseed`, `s2`).
4. **Step, ring and portrait (run 7).** Compare the quick-move events with
   `ref\tasks\T30-v29-harness\dev\t34fix\out\q72-cand\qm-moves.txt`.
5. **Conclusion** (`INFERRED`). Whether the build reproduces, with every difference listed.

## 2. Records

`work\result.md`; `work\out\reproduce.md`, `work\out\cmd\`, the drivers' outputs under `work\out\`;
`work\evidence-manifest.json`.

## 3. Out of scope

Changing the bundle, OM-Emu or the harness; design; acceptance; hardware.
