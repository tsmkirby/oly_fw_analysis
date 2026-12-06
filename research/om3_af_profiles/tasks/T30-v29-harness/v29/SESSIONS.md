# v29 sessions — draft 3, as built (Opus, 2026-12-06; T46–T48 decisions W10–W12)

Drafts 1 and 2 are in git history. This draft describes the build in `v29/build/` and is consistent with `PLAN.md`
(its amendments, the R12/R13 additions and the acceptance conditions). Where this file and the code differ, the code
(`plan_v16.mjs`, `relations_v29_v1.mjs`) is the record. The session table below is generated from `plan_v16`.

## Rules

1. **Expected values.** Every expected value is one of:
   - a plan literal;
   - `grid_v29` arithmetic on literals;
   - the T42 consumer layout applied to the source cells (`consumerOf`), with byte +9 from `0x1e01[0]`;
   - a frozen fixture;
   - a sealed T15 value (the AF Button page title band);
   - a named earlier recorded state or v29 record.

   Nothing is taken from the hook as an expectation; the hook's `qm.log` and store log are evidence only.
2. **Validation.**
   - Every `v29Check` is validated against `V29_SCHEMA`: required and optional fields, types and unknown fields,
     including nested `cells.want`.
   - Every reference names an earlier op of the same session, or of a session earlier in the plan that runs it.
   - Every plan contains, earlier, each session it reads from.
3. **Exact evidence.**
   - Event identities and counts are exact.
   - A missing record fails.
   - A store needs the hook's `afon-store` record.
   - A chooser check needs a two-box chooser drawn.
   - A real release (its key was pressed) needs the release code at the sendEvent wrapper.
   - An orphan release (its key was not pressed) needs the absence of that code, and is a BOUNDARY: OM-Emu posts nothing
     for it.
4. **Arms.**
   - Candidates run the hook and the row.
   - K2 controls run the T8 overlay without the hook, wherever AF-ON or S1 behaviour is compared.
   - Genuine stock is the control for free arrows, the direct screen, the menus and EVF Auto Switch.
5. **Real-only.** The v29 plans run only in real mode. The launcher refuses fake and capture from
   `plan_v16.realOnlyPlan`.

## Check kinds (relations_v29_v1)

`move`, `moveLinked`, `noMove`, `skip`, `cells`, `free`, `linkPub`, `linkAll`, `stored`, `rowIds`, `chooser`, `pick`, `producer`, `edge`, `pair`, `bankMatch`, `edgeMatch`, `strings`, `uiMatch`, `linkSet`, `mirror`, `planted`, `s1Std`, `liveMatch`, `titleBand`, `live`, `writeOrder`, `freeDelta`, `rowLabel`, `mirrorByte`, `closed`.

## Sessions (identity order, controls first)

| Session | Arm | Plan | Ops | What it shows |
|---|---|---|---|---|
| `v-k-edge-cross` | K2 control | v29-edges | 86 | v29 R2 control (K2): the cross zone by the main dial on the direct screen, then free arrows to each edge and one press past it. |
| `v-k-edge-mid` | K2 control | v29-edges | 87 | v29 R2 control (K2): the mid zone by the main dial on the direct screen, then free arrows to each edge and one press past it. |
| `v-k-edge-large` | K2 control | v29-edges | 88 | v29 R2 control (K2): the large zone by the main dial on the direct screen, then free arrows to each edge and one press past it. |
| `v-k-edge-single` | K2 control | v29-edges | 90 | v29 R2 control (K2): the single zone by the main dial on the direct screen, then free arrows to each edge and one press past it. |
| `v-k-edge-c1` | K2 control | v29-edges | 223 | v29 R2 control (K2): the c1 zone by the main dial on the direct screen, then free arrows to each edge and one press past it. |
| `v-k-caf` | K2 control | v29-caf | 37 | v29 R12 control arm (K2: overlay, no hooks): C-AF through the stock menu, then the same keys. |
| `v-k-reg` | genuine stock | v29-reg | 33 | v29 R13 genuine stock: free arrows, the direct screen, S1 and the AF menu pages. |
| `v-k2-reg` | K2 control | v29-reg | 33 | v29 R13 K2 control (overlay, no hooks): the same operations; the S1 reference. |
| `v-k-bypass` | K2 control | v29-pose | 26 | v29 R4 control (K2: overlay, no hooks): 0x3b69 at 0 and 1, EXIF 6, a free Right; the changed 0x5962 index is the reference bank. |
| `v-k-r7` | K2 control | v29-link | 22 | v29 R7 control (K2: overlay, no hooks): two free Rights from the bring-up standard point (Small, 526), then S1. |
| `v-k-edges` | K2 control | v29-edges | 83 | v29 R2 control (K2): free arrows from the bring-up standard point (Small, 526) to each edge and one press past it. |
| `v-k-evf` | genuine stock | v29-row | 28 | v29 R8 genuine stock: the EVF Auto Switch route and toggles. |
| `v-k-holds` | K2 control | v29-holds | 27 | v29 R5 control (K2: overlay, no hooks): the same keys as v-q-holds. |
| `v-k-orphan` | K2 control | v29-holds | 17 | v29 R5 control (K2): a Right release with no press, then a free Right. |
| `v-q-holds` | candidate | v29-holds | 28 | v29 R1/R5: held Right moves, AF-ON up before the release, AF-ON over the open direct screen, an orphan release, the active T33 skip, and the following free Right. |
| `v-q-edges` | candidate | v29-edges | 282 | v29 R2: quick-move edges for each preset (step 3,3), the observed ring rewrites, and C1 on the full grid (step 1,1). |
| `v-q-edgem` | candidate | v29-edges | 83 | v29 R2: held arrows on AF-ON Small from 526, the same key sequence as the K2 control; every stop equals the control. |
| `v-q-steps` | candidate | v29-steps | 113 | v29 R1/R3: a held arrow in each direction for AF-ON zones C1-C4 (distinct unequal profile pairs) and the preset Mid (live pair). |
| `v-q-pose` | candidate | v29-pose | 26 | v29 R4: the first held move after a portrait pose moves that pose bank (EXIF 6 bank 4, EXIF 8 bank 2). |
| `v-q-bypass` | candidate | v29-pose | 28 | v29 R4: with 0x3b69 at 0 and at 1 under EXIF 6, the held move uses the bank the control moves. |
| `v-p-link` | candidate | v29-link | 92 | v29 R6/R7: link On through the row; standard All and point zones; linked-All own-point moves; the retained and changed standard point; a linked held move of the shared point. |
| `v-q-r7` | candidate | v29-link | 55 | v29 R7: a linked held Right moves the shared standard point; the next free Right and S1 equal the K2 control after two free Rights. |
| `v-p-save` | candidate | v29-persist | 84 | v29 R9: a held move of the own point and its owed v4 store, link On through the row, then the stock menu save; the final document is compared with the K2 store control. |
| `v-p-open` | candidate | v29-persist | 19 | v29 R9: a fresh session on the saved document decodes link On and the moved point, and publishes it. |
| `v-p-v3` | candidate | v29-persist | 116 | v29 R10: a planted codec v3 record loads with link Off; the first v4 stores (link On, then Off) keep every legacy field. |
| `v-p-v3-open` | candidate | v29-persist | 13 | v29 R10: the saved record reopens as version 4, link Off. |
| `v-p-new` | candidate | v29-persist | 79 | v29 R11: link On with no profile creates the profile from the factory slots and stores it. |
| `v-p-new-open` | candidate | v29-persist | 13 | v29 R11: the created profile reopens with link On. |
| `v-p-row` | candidate | v29-row | 69 | v29 R8/R14: the AF Button page row ids; the Position Link chooser title and help; On and Off commits with their reopened highlights; EVF Auto Switch keeps its own title, help and value. |
| `v-p-row-map` | candidate | v29-row | 69 | v29 R8/R14: the AF Button page row ids; the Position Link chooser title and help; On and Off commits with their reopened highlights; EVF Auto Switch keeps its own title, help and value. |
| `v-p-caf` | candidate | v29-caf | 39 | v29 R12: C-AF through the stock menu, then the T30 edge route with the active T33 skip and S1; C-AF stays set. |
| `v-q-reg` | candidate | v29-reg | 33 | v29 R13 candidate, link Off and AF-ON never pressed: the same operations as v-k-reg, each op equal to stock except the added AF Button rows. |
| `v-q-orphan` | candidate | v29-holds | 18 | v29 R5: a Right release with no press, then an immediate free Right, matched with the K2 control. |
| `v-q-edge-cross` | candidate | v29-edges | 84 | v29 R2: held arrows on AF-ON cross from the control start, the same key sequence; every stop equals the control. |
| `v-q-edge-mid` | candidate | v29-edges | 84 | v29 R2: held arrows on AF-ON mid from the control start, the same key sequence; every stop equals the control. |
| `v-q-edge-large` | candidate | v29-edges | 84 | v29 R2: held arrows on AF-ON large from the control start, the same key sequence; every stop equals the control. |
| `v-q-edge-single` | candidate | v29-edges | 84 | v29 R2: held arrows on AF-ON single from the control start, the same key sequence; every stop equals the control. |
| `v-q-edge-c1` | candidate | v29-edges | 218 | v29 R2: held arrows on AF-ON c1 from the control start, the same key sequence; every stop equals the control. |
## Boundaries and OPEN cases, listed in every completion that runs a v29 session

- BOUNDARY R5: the hold-ended, earlier-hold and record-reloaded drops are not produced by key delivery (every key edge settles); tested in test_v30 through the production settle wrapper
- BOUNDARY R12: Subject Detect Human stops both arms at the first AF-ON release (OM-Emu S-CPU3, dev d11/d12); R12 runs with C-AF and Subject Detect Off
- BOUNDARY R5: an orphan release (an arrow up with the arrow not pressed) is not producible: OM-Emu posts nothing for an edge already in that state (play.mjs PlaySession.key); the check records that nothing reached the sendEvent wrapper
- OPEN R4: 0x2c takes no setter write; its cases and the change-bank selection are not measured
- OPEN R7: a direct-editor entry that reads the working copy before any free arrow is left for the owner hardware stage

- **The orphan release** (R5) is witnessed as the absence of the corresponding release code at the wrapper.
- **The drops** (R5) are exercised in `test_v30` through the production settle wrapper.

## Requirements as implemented (the points PLAN amends)

**R5.**
- Held moves, AF-ON up before the release, and AF-ON over the open direct screen.
- The active T33 skip: exactly one `mode-skip` and two press claims.
- Real releases: the release code at the sendEvent wrapper.
- The orphan release, as the absence of that code (BOUNDARY).
- The first free Right matched with `v-k-holds`, and the post-skip free Right by `freeDelta`.
- The orphan pair `v-k-orphan` / `v-q-orphan`.
- The three drops in `test_v30` (BOUNDARY).

**R9.** `v-p-save`:
- no direct standard setup;
- an unlinked own-point move (400 -> 404) with its store, judged on the arrow-down op;
- link On through the row, with the store keeping every legacy field and position 404;
- the menu save;
- the final document compared with `p-k2-save`, which is in `v29-persist`.

`v-p-open` decodes link true and version 4, and publishes 404 with standard All.

**R10.**
- The seed is `V29_V3SEED`, the frozen codec v3 encoding of the C2 seed mirror (distinct unequal step pairs), not T15
  fixture A.
- The planted words are read back.
- The load gives literal version 3, link false, and the seed mirror.
- The On and Off v4 stores keep every legacy field.

**R12.** `v-p-caf` against `v-k-caf`, with C-AF and Subject Detect Off:
- `_DAT_62b7f9b8` before and after every paired op is equal;
- the `FUN_61086a44` entry counts are equal (integers) except at `c-right-down`, where the pair is `[0, 1]`;
- S1 by `s1Std` with delta 3, each arm's consumer being its own standard publication.

**R13.**
- Genuine stock (`v-k-reg`): free arrows, the direct screen and the 1–4.AF pages. On the AF Button page the extras are
  bound to the added rows' label texts (`0x3D6F`, `0x3D70`) and then `Off`, with record ids equal to the displayed rows.
- K2 (`v-k2-reg`): S1 and the carried publication, and the AF Button page with `0x3D70` added.
- The sealed T15 title band is the page baseline.

## Acceptance conditions

These are as in `PLAN.md`:
1. real identity;
2. the authenticated 436-row run-4 regression;
3. the reproduction of all 15 real plans: the six original T15 plans and the nine v29 plans;
4. the boundaries in each completion;
5. `test_v30` and the replay.
