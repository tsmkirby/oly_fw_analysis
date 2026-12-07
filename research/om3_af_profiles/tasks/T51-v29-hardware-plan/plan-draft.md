# v29 camera-stage plan (draft 1, Opus, 2026-12-06)

This plan was written because the owner approved writing it (2026-12-06: "I approve the camera stage plan"). That
approval covers writing and reviewing the plan only. **It authorises no camera operation.** Every camera step below is
done by the owner, and only after a separate go decision for its stage, as
[HARDWARE-PHASE-PLAN.md](../../HARDWARE-PHASE-PLAN.md) requires.

## 1. What this plan is for

T50 accepted the v29 features in the emulator: quick move while AF-ON is held, and the AF-ON Position Link. Three
cases could not be decided there:

| Id | Case | Why the emulator cannot decide it |
| --- | --- | --- |
| **H1 (R4 OPEN)** | **Portrait bypass.** The UI cell `0x2c` (with `0x3b69`) makes a portrait arrow move use the landscape bank. | `0x2c` takes no setter write in OM-Emu (T41), and its user-facing setting is not identified. |
| **H2 (R7 OPEN)** | **Menu-entry editor.** A linked quick move updates the shared point but not the editor's working copy (`0x8b54[1338]`) until the next free arrow. This case asks what the user sees if the AF target editor is opened from a menu before any free arrow. | OM-Emu's menu walk does not model that entry. |
| **H3 (BOUNDARY)** | **Subject Detect Human with C-AF.** This is the T33 skip while detection is active. | Both stock and candidate stop at the first AF-ON release with the OM-Emu S-CPU3 ring error (T5 CPU3 limit). |

## 2. Where it fits in the hardware phase

**Standing position.**
- One body only.
- The owner accepted the brick risk for **stages 1–3 only** (10 November 2026). Stages 4 onward need a separate
  decision.
- The owner states that the stage-1 stock re-flash rehearsal was run (2026-12-01). No log of it is archived.
- No installable image exists. Readiness is **NO-GO**.

**Split.**
- **Part A (stage 2, stock only, no modification).** Record the stock behaviour each case must match. This needs no
  image and no new risk acceptance, only the owner's stage-2 go.
- **Part B (offline gates).** These must close before any image that carries v29 code.
- **Part C (stage 7, full feature).** The candidate cases. They are run only after stages 3–6 pass on this body and the
  owner gives the stage-4-onward risk decision.

## 3. Part A: stock observations (stage 2 addendum)

A new section **G4** for [HARDWARE-STAGE1-2-LOG.md](../../HARDWARE-STAGE1-2-LOG.md).

**Equipment and recording.** Stock E147 1.1, on the same body. Video every step with the screen in view. Before
starting, photograph the AF menu pages and the button assignments.

### G4.1 Portrait bypass (H1)

1. Settings: S-AF, AF target Small; AF-ON assigned as stock. Record every orientation-related AF setting by its exact
   menu text, for example **Orientation Linked** AF target.
2. For each value of each such setting:
   1. In landscape, move the point to a remembered position.
   2. Rotate to grip-up portrait and press Right three times.
   3. Rotate back to landscape.
   4. Record whether the landscape point moved, and where the portrait point is.
   5. Repeat with grip-down portrait.
3. **Result.** The settings under which a portrait arrow moves the landscape point. This is the user-visible condition
   that the static selector `0x2c` / `0x3b69` expresses. If no setting produces it, record that.

### G4.2 Editor entry after a direct move (H2)

1. On the shooting screen, move the point with a free arrow press (direct).
2. Open the AF target editor by every route the camera offers other than the arrows, for example:
   - the Super Control Panel AF target item;
   - the AF target menu entry;
   - a button assigned to the AF target.
3. Record the position shown on entry, and whether it equals the moved position.
4. Repeat the entry right after a power cycle, before any arrow press.

### G4.3 Subject Detect Human with C-AF and AF-ON (H3)

1. Settings: C-AF; Subject Detect Human; the AF Button setting "Always tracks focus on the selected AF Target Point";
   AF-ON assigned as stock. Use a person (or a printed face) in frame.
2. Each step is a separate clip:
   1. Press and hold AF-ON, and press Right three times during the hold.
   2. Release Right, then release AF-ON.
   3. Repeat with the release order reversed.
   4. Half press after the AF-ON release.
3. Record:
   - the detection frame;
   - which point AF uses;
   - any freeze, lag or display artefact on release;
   - whether the point moved, and which point.

**Stage 2 pass:** every row is recorded. The rows become the stock reference for Part C. If a stock result contradicts an
emulator assumption, the emulator fixture is corrected first.

## 4. Part B: gates before any image with v29 code

1. **Owner risk decision for stages 4 onward.** This is not given.
2. **Stages 3–6 pass on this body**, in the order of the hardware plan.
3. **Native packaging of the full feature, including v29.**
   - T22 and T23 closed with findings but not a layout:
     - the code budget was incomplete;
     - no candidate run in the section-4 tail was shown to be unused;
     - the added code was estimated at 870–1,712 bytes, against 43 bytes left in the live tail layout.
   - v29 adds further code: the quick-move claim, the link publication and the row.
   - A placement with every changed byte enumerated and justified is required, plus the stage-0 exit criteria
     (owned RAM, alignment, runtime loading, narrow diff).
4. **The external-research gate** (owner §13). Re-check `external-research/` and the changes since `SOURCE-MANIFEST.md`
   for OM-3 recovery, packaging and boot-loop reports before any image is built.
5. **Image construction only on the owner's explicit instruction for a named stage.** Each image is archived with its
   SHA-256 before use.

## 5. Part C: candidate cases (stage 7 additions)

These run on the full-feature image with the profile transaction enabled, after the existing stage-7 matrix. The pass
rules are relative to the Part A record on the same body.

| Case | Steps | Pass |
| --- | --- | --- |
| **H1** | G4.1, but with AF-ON held during the portrait Right presses. Repeat with the link On and with it Off. | AF-ON's point (or, when linked, the shared point) moves under exactly the settings and bank that stock's free arrow uses in G4.1. Nothing else moves. |
| **H2** | Link On, standard Small. Hold AF-ON and press Right three times, release, then open the editor by each G4.2 route before any free arrow. Repeat after one free arrow. | The editor shows the shared moved point. If any route shows the old point, record it: the owner decides whether it is acceptable, because the next free arrow converges by design (T43, R7). |
| **H3** | G4.3 with the feature. Link On and Off. | No freeze or lag beyond the G4.3 stock record. AF-ON uses its own zone and point; detection behaves as the stock AF Button setting does in G4.3. On release, everything returns to the standard target. |

**Stop conditions** are those of the hardware plan:
- a black screen or boot loop;
- an unexpected update light;
- a stalled indicator;
- any behaviour that cannot be reproduced.

Recovery is by the rehearsed stock procedure only.

## 6. Decisions requested from the owner after review

1. Go for the stage-2 session that includes G4 (stock only).
2. The stage-4-onward risk decision, which can wait until Part B is closed.
