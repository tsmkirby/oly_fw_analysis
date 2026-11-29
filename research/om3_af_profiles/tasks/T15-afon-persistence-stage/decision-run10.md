# T15 run 10 decision (Opus)

**CLOSED-PARTIAL; owner decision needed.** Run 10 (`run-20261129-094811`, Grok, v27, freeze `2ff87e87…1b3c`, tags
`t15r10-*`) stopped in the identity process at `p-art-session-checks`:
- **How far it got.** All 1,132 operation rows passed, the four refresh rows passed, and 11 of the 12 persistence
  session checks passed. The other six processes were not started. The run was clean (`workspace_unchanged=True`,
  `inputs_unchanged=True`).
- **The one failed relation.** `art [named cells change at least once in the control trace] null`.

**What passed** (`OBSERVED-EMU`, Grok's report).
- **v27 worked.** The art traces were captured in memory with no permission refusal (`p-art-k1` and `p-art` ran to
  `done ok:true`).
- **The art comparison.** Every other relation in `judgeArt` passed: equal trace length, and at each of the 34
  steps the named cells and the frame hash equal K1's. With profile A stored, the art-filter selector, the shooting
  screen and the Picture Mode pages are identical to stock.
- `pat-end` passed: the profile still decodes to A after the art navigation.

**The cause** (`STATIC` from the plan and the run-10 screenshots; a plan defect, not candidate behaviour).
- **What the predicate needs.** The named cells are `0x5b82` indices 5, 12 and 13. They hold the type-3 cursors of
  Toy Photo, Vintage and Partial Color (UI ids 2017, 2031, 2034; T2 verdict). The predicate needs the stock K1
  navigation to change one of them.
- **What `artOps` does.** The main dial steps the selector from ART 1 II to ART 8 II (Cross Process II). OK leaves the
  selector, the arrow keys and sub dial act on the shooting screen, and the menu steps walk the Picture Mode page to
  OM-Log400. No step reaches Toy Photo III (ART 6 III), Vintage III or Partial Color III, or a cursor editor.
- **Why nothing caught it.** Fake mode does not model the named cells, and no earlier run reached the art comparison.
  The emulator has never been shown to change these cells through the UI. T10 run 2 left the cursor unmoved, T2
  ("The cursor editor for UI ids 2017, 2031, and 2034 was not opened") and T2b ended at BOUNDARY there.
- **Still unverified:** `run4-regression` and the six later processes.

**Decision (pending the owner).** The predicate is a T10 acceptance rule (design v5 §5.5: "the named cells change at
least once in the control trace"). Dropping or weakening it is a relaxation, so it goes to the owner. The options:
1. **Record it as a BOUNDARY (recommended).** v28 keeps the art comparison as it ran in run 10. The non-vacuity
   result is recorded, not failed, and the report states that the named cells were not exercised. Run 11 can then reach
   `run4-regression` and the six processes. Reaching the type-3 cursor editors becomes a separate exploratory task.
2. **Extend the navigation first.** A Grok probe looks for a native-key path to a type-3 cursor editor in OM-Emu.
   v28 then adds it to `artOps`, and the rule stays as written. Two tasks have already failed at this step, so this may
   not converge.
3. **Keep the rule and stop the art part.** T15 then waits on option 2's research.
