# T35 decision (Opus)

**Verdict: CLOSED.**
- Part A (code): ACCEPT-WITH-CORRECTIONS. A1 is made in dev; A2 and A3 are carried to the seal.
- Part B (run): ACCEPT-WITH-CORRECTIONS; recorded here.

The consolidated build is the development baseline for the sealed v29 harness. Date: 2026-12-03.

Run `run-20261203-021003` (six emulator starts plus the pure codec test) was reviewed in `run-20261203-023342-review`
(gpt-6.2-sol, model verified; isolation clean). Sol reconstructed all three modules from the sealed run-11 baselines and
the supplied diffs.

## Established (Sol: confirmed)

- Codec v4 passes 28/28.
- The three quick-move runs (unlinked, linked through All, and the hold-boundary sequence) equal Opus's T34-fix
  references field for field. After the edge sequence, the final free Right opens the direct screen and moves 529 →
  532.
- **The Position Link row.**
  - Four rows; the cursor reaches the new row; the chooser opens; On commits.
  - No profile: no store, and the link stays false after `load()`.
  - Seeded profile: one store, decoding as v4 with link true; a same-session `load()` returns true.
  - Link off then quick move: the stored v4 record has landscape 403 and link false, and the reload reads 403.
- The step, ring and portrait moves equal the q72 reference in order.
- The only record difference is two extra log keys (`zone`, `preset`) from the T34 fix.

## Corrections

**A1 — made** (Opus dev, `tasks/T30-v29-harness/dev/a1/`).
- **Record-reload conflict.** A settle whose stored record changed (`reloadIfChanged`) drops queued moves before any
  quick-move side effect. The move step is also skipped when that settle owes the writer.
- **Hold epoch.** Queued moves carry a hold epoch. The reconcile observer advances the epoch when the owner byte leaves
  2. Only moves of the current hold apply.
- **Regressions.** Unlinked, linked and edge are identical to the T34-fix references (q80 = q60, q81 = q61,
  q82 = q62).
- **For the seal.** Exercise a release and re-press within one settle, and verify the epoch advance.

**A2 — carried to the seal (open in the acceptance criteria).**
- The linked working-copy write `0x8b54[1338]` and the stock write order.
- The portrait bypass (`0x2c`/`0x3b69` = 1) and the change bank.
- The linked unequal-zone step policy, and the timing of the first display read against the link-cache refresh.
- Unobserved preset snap cases.
- The effect of the T33 skip on the producer's other state writes, with Subject Detect and C-AF.
- New-session persistence, and the v3 upgrade on first store.
- Stale comment and log text (release, codec v3, mirror-only) corrected at the seal.

**A3 — required before sealing.**
- Replace the `QM_*` environment switches, the machine-specific import redirection and the process-global row state
  (`globalThis.__afonApi`, `__linkRowLog`) with explicit session wiring.
- Keep `forgetLinkForTest` in test code only.
- Resolve and verify the mapped-getter policy for `0x3D70` (stock 0 works in the emulator, but T3a's zero-key risk is
  open).
- Use the owner-approved label and help (placeholders now).
- Correct the row driver's metadata, which says v14 ran unchanged.

**B1–B2 — records**, not re-run:
- the manifest omits the OM-Emu `0100` path (sha256 `5e8d376e…5b7d59`) and the T3a CSV (`ff14ccaf…536d2`);
- the pure codec result needs a correct label (no emulator start);
- the reloads were same-session `load()` calls;
- the pass establishes reproduction of the scoped development runs.

## Next

Build the sealed v29 harness from this baseline under the T15 bar:
- the A3 wiring;
- a freeze and seal;
- acceptance sessions covering A1 and A2;
- the owner's row label and help.

Then Sol's code review and Grok's runs.
