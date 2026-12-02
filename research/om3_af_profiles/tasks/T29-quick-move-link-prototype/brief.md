# T29: reproduce the quick-move and position-link prototype (run-only, emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-02 · Workspace: `om-emu\` (pinned OM-Emu), `ref\`, `inputs\`

## 0. Context and rules

Opus built a prototype of owner items 6 (position link) and 7 (quick move): `ref\tasks\T29-quick-move-link-prototype\`
(`design.md`, `prototype\afon_hooks_qm.mjs` and its diff against `afon_hooks_v14.mjs`, the driver
`prototype\qm_v1.mjs`, and Opus's outputs `prototype\out\`). This task reproduces the runs independently and adds a
stock control. It does not change the prototype.

**Rules.**
- Copy `prototype\afon_hooks_qm.mjs` and `prototype\qm_v1.mjs` unchanged into `work\scripts\`, and verify their
  sha256 against the files under `ref\` before any start. Do not edit them. Do not modify OM-Emu, the run-11 harness
  or anything under `ref\`.
- **Exactly these emulator starts, at most four in total** (four raw files each: command, stdout, stderr, same-shell
  exit status; ledger `work\out\cmd\ledger.md`; `node26` by name; working directory the workspace root):
  1. `node26 work/scripts/qm_v1.mjs cand q11` — unlinked.
  2. with `QM_LINK=1` in the environment: `node26 work/scripts/qm_v1.mjs cand q12` — linked.
  3. `node26 work/scripts/qm_v1.mjs stock q13` — stock control (no hook).
  4. One retry of any start that fails for an environment reason, recorded with the reason.
- **Labels.** `OBSERVED-EMU`, `STATIC` (file and line, or address), `INFERRED` only.
- **Manifest.** Hash the copied files, the brief, the run-11 harness files the driver imports, the OM-Emu entry points,
  the `0101` resource block, and every output.

## 1. Questions

1. **Reproduction.** For `q11` and `q12`, compare each `QM` step line (consumer position and bytes, mirror position,
   live position, owner, screen) with Opus's `prototype\out\q06-cand\qm-steps.json` and `q05-cand\qm-steps.json`.
   List every difference.
2. **Stock control.** In `q13`, record what four held arrows do in stock (`held-*` rows): live position, screen,
   GUI. Compare with T28's stock held result, and with the prototype's claim.
3. **Claim log.** From the session records, list each claimed call (site, D0, `*A1`) and each quick move (bank, from,
   to, step). Confirm the release codes were claimed and that no claim happened while the owner byte was not 2.
4. **Screens.** Report the AF frame position in the `after-moves`, `afon-held2`, `a1-held` and `a2-held` screenshots,
   against the published index.
5. **Conclusion** (`INFERRED`). Whether the runs reproduce, and anything the prototype does that differs from
   `design.md`.

## 2. Records

`work\result.md` (structure of `templates\result.md`); `work\out\reproduce.md`, `work\out\stock.md`,
`work\out\claims.md`, `work\out\qm\` (driver outputs), `work\out\cmd\`; `work\evidence-manifest.json`.

## 3. Out of scope

Changing the prototype; design; acceptance; hardware.
