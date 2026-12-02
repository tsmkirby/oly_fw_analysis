# T29 decision (Opus)

**Verdict: CLOSED.**
- **Part A (prototype code): ACCEPT-WITH-CORRECTIONS.** Corrections 1–3 are made in prototype r2, verified below.
- **Part B (reproduction record): REJECT on the record.** Its gap, missing per-call claim evidence, was a logging
  omission in the prototype. r2 now saves that evidence.
- The prototype stays EMULATOR-ONLY development; acceptance is the v29 harness stage.

Date: 2026-12-02.

Run `run-20261202-040603` (three starts: unlinked `q11`, linked `q12`, stock `q13`) was reviewed in
`run-20261202-043527-review` (gpt-6.2-sol, model verified; isolation clean; OM-Emu matches its pin).

## Established (Sol: CONFIRMED)

- **Reproduction.** Grok's `q11` and `q12` step files are byte-identical to Opus's `q06` and `q05`:
  - unlinked: 400 → 403 → 406 → 523 → 406 → 403 → 400 → 397 → 394 → 391, then two Lefts held at 391;
  - linked: 526 → 529 (shared point), then with standard All the own point 400 → 397, live 532, screen shooting.
- **Screens.** The four screenshots are byte-identical to Opus's. The AF-ON frame centres match the published
  indices (column mapping as T9d/T25).
- **Stock control (`q13`, point zone).** Held arrows leave live 529, the screen on shooting and GUI `0x0108`. Every
  held edge enters the wrapper twice with `*A1 = 1`. A free Right carries `0x9f`/`0xaf` and opens `direct`. This
  matches T28 session 04.
- **The claim rule (`STATIC`).** The rule (owner 2, MODE not 1, the four press codes and their releases, at
  `0x61081e41`/`0x61081e59`) and the three recorded defaults follow from the code on the demonstrated path.

## Sol's corrections and what was done

**Part A — made in `prototype-r2/` (`r1-to-r2.diff`; full diff against v14 in `afon_hooks_qm.diff`):**
1. **Step axes.** `0x5871[0]` is the vertical step and `[1]` the horizontal (T15n). r1 had them swapped; equal
   `[3,3]` hid it. Fixed.
2. **Writer unset check and stale state.**
   - `applyWriter` now tests the effective AF-ON position (`afonPos`), not the mirror cell, so a valid linked
     position publishes even with an unset mirror point.
   - At each settle, queued moves and the link cache are dropped when the hold has ended (owner not 2, or MODE 1).
   - The link is refreshed before queued moves apply.
   - Each queued move carries its bank, and a move for another bank is dropped.
3. **Records.**
   - Each claim (site, D0, `*A1`, owner, MODE, bank, queued) is emitted to the session record.
   - Linked and unlinked moves both record bank, endpoints and `stepXY`, and the event name is kept.
   - The driver's metadata names the prototype.
   - Unused `QM_SITE` was removed.

**r2 verification (`OBSERVED-EMU`, Opus scratch runs `q21` unlinked and `q22` linked; `prototype-r2/out/`):**
- `q21`'s step file is identical to `q06`, and `q22`'s to `q05`.
- The session records now carry the claims:
  - `q21` has 44 claim rows: 11 presses × 2 sites × press and release, at both sites, owner 2, MODE 0, bank 0;
    press codes are queued at the first site only.
  - `q22` has 8 claim rows. Its linked move records bank and `stepXY`.

**Carried into acceptance (Sol A1, A2, §5):**
- the portrait selector, including the `0x2c`/`0x3b69` bypass and the saved-versus-change bank;
- the stock working-copy write `0x8b54[1338]` and the live/saved write order on a linked move;
- unequal C1–C4 steps, and which step applies when the standard and AF-ON zones differ;
- zone-specific edge limits (stock per-zone bound and snap, `0x603f42e5`), beyond the 39 × 27 grid stop;
- orphan releases and releases across a hold boundary;
- the armed save of a quick-moved point through a reopen.

**Part B — recorded, not re-run:**
- The candidate per-call claim triples were not saved in `q11`/`q12`, so §1.3's per-call evidence is missing for that
  run. The release-claim conclusion there is `INFERRED` from the stock wrapper records and the hook source.
- The manifest omits the imported run-11 modules, the OM-Emu entry points and the candidate overlay.
- `q11`'s consumer-byte comparison is unavailable; `q12`'s `std-all` screenshot shows the standard zone All.

## Next (Opus)

Integrate quick move and the link into the acceptance harness (v29, on the T15 v28 harness). This means:
- link-flag storage (codec decoder acceptance of spare byte 25, or v4) and a menu row;
- the carried items above as acceptance sessions;
- then Sol code review and Grok runs under the T15 bar.
