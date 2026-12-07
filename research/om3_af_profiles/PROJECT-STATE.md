# OM-3 project state

Opus (coordinator) maintains this file. It **points to** evidence; it does not restate it.
If this file and a linked document disagree, the linked evidence wins: correct this file
and add a decision-log entry.

Last updated: 2026-11-17 (Phase 1 preparation).

## 1. Continuation point

- **Now:** external prior-art audit concluded (2026-12-05; [external-research/](external-research/README.md)): no external project implements our AF-ON features; no open item closed or shortened; packaging probe-design questions added (unloaded-gap RAM not 0xff on OM-3; section-ready check; Caduceus .ext1 overlaps our section-1 tail); standing pre-research gate = consult external-research/ and diff from SOURCE-MANIFEST. Development resumes: T37 Sol review, then the T30 v29 harness (owner decisions 2026-12-03: row text by GetString substitution; link-On creates the profile). Hardware: NO-GO; any flash is the owner's decision.
- **Previous step:** escalation resolved by the owner: Opus writes the harness, Grok only runs it, Sol reviews both.
- **Previous step:** T8d and T9d round 1 (both REJECT).
  - **T8d.** After the same edit, the stock half-press writer records size bytes 3/3 for the zone T6 calls
    Small, while the AF-ON converter records 1/1. T8d lists both computations, sweeps every zone against the
    overlay S1 reference (K1e), makes the AF-ON record follow the stock writer, then completes the short proof
    (both poses, release, normal edit).
  - **T9d.** Finds where the AF frame takes its size and kind (the `0x6041935b` site supplies only position),
    extends the display change to those call sites, and validates a second, visibly different size.
  - **Closed this round:** T8c PARTIAL (bank fix and Reset-defined init accepted); T9c PARTIAL (getter causal,
    dispatch found, profile A frame validated against references); **T10b accepted with corrections** (codec
    v2, complete domain, pose-keyed; promoted to `readiness\t10b-afon-profile-codec`).
- **Earlier step (superseded):** the T8c correction, the T9c correction and T10b run concurrently.
  - **T8c correction.** The cause is established (the editor writes the saved index 0/4/2, the reader used
    the change index 1/5/3), and the reader now uses the saved index. Reset equals the fresh store. The proof
    failed on a stale release literal. The correction takes press expectations from K1e's S1 record after the
    same keys and release expectations from the candidate's own S1 record, then completes both poses.
  - **T9c correction.** The getter return is proven causal; the dispatch is `calls (A2)` at `0x610c8b66`. The
    change draws the AF-ON frame, but validation used wrong predicted rectangles and a reduced K2. The
    correction takes frame expectations from K1e and full-K2 reference runs, adds a second profile size, and
    adds a refresh criterion.
  - **T10 closed as PARTIAL.** The record fits (160 of 208 bits) and the store diff is confined to the unnamed
    cells and the checksum. **T10b** (static only) fixes the codec domain, which excluded zero custom values,
    and keys it by pose. Persistence acceptance moves into the full integrated acceptance after T8c.
- **Earlier step (superseded):** T8c, T9c and the T10 correction run concurrently.
  - **T8c.** Reconcile the editor's write bank (measured at index 0/4) with the AF-ON reader's bank (1/5,
    from T7). Define initialization as what the stock settings **Reset** writes; the ROM defaults are all
    zero and the fresh store differs. Then a short integrated proof: edit in landscape and EXIF 6, then the
    AF-ON press uses it.
  - **T9c.** A causal trial: does the getter return at `0x6041935b` move the frame? Find the refresh trigger
    of the frame writer `0x61184e51`, then make one change.
  - **T10 correction.** 28 bytes is the cell-width size, not the packed size. Establish the legal ranges and
    pack losslessly. Report a shortfall only if even the packed record does not fit.
  - **T8b closed as PARTIAL.** Accepted: the generated-table method; the K1/K2 reference; K2's amended save;
    the ROM defaults all zero.
  - **T9b accepted with corrections** (partial investigation). Accepted:
    - the getter path `0x6041935b` â†’ `0x603f15b1`;
    - the frame pixel writer `0x61184e51`, entered indirectly from `0x61184dd6`;
    - **an AF-ON press never enters it.**
- **Earlier step (superseded):** three concurrent runs.
  - **T8b correction.** One authorized change: the AF-ON mirror initializes to the stock **factory values**
    (ROM defaults, confirmed against K1's fresh store) instead of zero. A new stock role, K1e, presses the
    same editor keys in normal mode and supplies the candidate's independent expectations.
  - **T9b correction.** It traces the getter-thunk caller to the frame geometry and the refresh trigger, then
    makes one change.
  - **T10, persistence via `0x5b82`.** This follows the owner's Q7 decision. It covers:
    - a targeted audit of the leftover readers;
    - a codec with a marker and a checksum;
    - store and load through the stock API;
    - tests for save and reopen, reset, C1 recall, corruption and art-filter cursors.
  - **Owner decision (19 Nov): Q7 = (a)**; research (b) later.
- **Previous step:** T8b and T9b round 1 (both REJECT; candidate stalled on the zero init; display path not
  yet traced).
  - **T8b:** integrated acceptance with a step table generated from a declarative sequence and a complete
    checker. Every emulator process counts as a version, and the run stops at the first failure. The save
    criterion is amended from the evidence: a fresh posted M, no new E, E equal to K2.
  - **T9b:** traces the setter `0x60063431` â†’ coordinate object â†’ OSD invalidation, then one display change
    with full-frame assertions on all 12 edges.
  - **T8 closed as PARTIAL.**
    - Controls pass through save and reopen.
    - **E is written at session open; the commit posts only M.** This qualifies T6's E witness. Its store
      equality stands.
    - No candidate ran. [decision](tasks/T8-afon-integrated-acceptance/decision.md).
  - **T9 closed as PARTIAL.**
    - The frame does **not** follow AF-ON with T6.
    - The driving cell is `0x88b2`. The OSD paints the frame through `0x610eee11`, and an AF-ON press issues
      no repaint.
    - The coordinate path is not yet traced. [decision](tasks/T9-afon-target-display/decision.md).
- **Previous step:** the T8 and T9 correction rounds.
  - **T8 round 1:** REJECT. All six versions were spent on K1 literals. The coordinator changed the method:
    a static table check, then a K1/K2 reference run, then candidates against the same-step references.
  - **T9 round 1:** REJECT.
    - Confirmed: the stock frame (four corner marks) moves with the half-press position.
    - Confirmed: with T6, AF-ON changes the target but **not the frame**.
    - The positioning routine was misidentified, and the change aborted on the wrong emulator model.
    - The correction traces the real drawing path, then makes one change.
- **Previous step:** T8 and T9 launched.
  - **T8, integrated acceptance.** The AF-ON profile is made in the editor (T3m components), drives the AF-ON
    target (T6 component), and works per orientation. It carries a save caused by the final call with
    identity-guided navigation, the reopen, and stores equal to K2. Controls must pass first, and no new
    behaviour change is allowed.
  - **T9, display.** Does the shooting-screen AF frame follow the AF-ON target? It establishes what OM-Emu
    draws first.
  - **Condition A** then needs only persistence, which is **blocked on owner decision Q7**.
  - **T3m closed as PARTIAL (19 Nov).** Accepted:
    - the p3 restore of the three position copies;
    - the 72-byte custom-size record restore at `0x62954108`, since the stock size editor's OK commit writes
      that record directly. Sol found zero store differences against K2.

    Save and acceptance failed on harness defects. [decision](tasks/T3m-afon-editor-state-leak/decision.md).
  - **T6 closed as PARTIAL (19 Nov).** Sol confirmed:
    - the profile read;
    - Q1â€“Q4;
    - the size distinguished (AF-ON uses mirror `0x9a41[0]`; half-press uses live `0x9a41[0]`, not
      `0xdfa1`);
    - the T5 save, with M+E witnessed at status 0;
    - acceptance `ok:true`, with the reopen AF-ON press (All) and release (stock) asserted, and both
      candidates' stores **byte-identical to K2**.

    The correction REJECT was for evidence gaps only, which carry to T8. The profile does not survive a reopen
    (Q7). [decision](tasks/T6-afon-target-size-position/decision.md).
  - **T3m round 1 (REJECT).**
    - Leak found and fixed: three editor copies (`0x62953c10`, `0x60379d64`, object +`0x42`) are restored on
      exit.
    - Acceptance failed: c1's saved M carried the mirror's C1/C2 custom sizes into the half-press record
      (8 bytes, plus the checksum word).
  - **T3l closed as PARTIAL (19 Nov).** Accepted: the hook-side exits and the non-zero zone restore; entry
    that copies nothing and initializes only `FF` fields to factory defaults (zero); C1 kept through C2;
    survival across a normal edit and re-entry; `0x1e71[0]=0` read back (Subject Detect Off).
    - **Defect:** after an AF-ON session, the next normal edit wrote half-press position 994, where K1 and
      K2 wrote 526. It was masked earlier by the old recopy.
    - Acceptance never ended `ok:true`.
    - [decision](tasks/T3l-afon-editor-completion/decision.md).
  - **T6 run 1.** Q1â€“Q4 passed: the AF-ON target follows the mirror's type, size, position and custom
    dimensions, the per-pose bank with Orientation Linked on and off, and C-AF. Acceptance failed at save
    completion: the menu close produced no M/E write. Sol REJECT (round 1): acceptance incomplete; the size
    source is not distinguished (mirror and legacy sizes were both 0); assertions and manifest need work.
  - **T7 closed as PARTIAL (19 Nov).** The accelerometer â†’ pose producer and `pose.mjs` are accepted, as are
    the direct-editor banks (1/5/3 with Orientation Linked on). The stock ten-byte consumer's per-pose index is
    BLOCKED on stock in this emulator. T6 doesn't need it, because the overlay builds the AF-ON record.
    [T7 decision](tasks/T7-orientation-producer/decision.md); evidence in `analysis/button-af/readiness/t7-orientation-producer/`.
  - **Erratum (19 Nov).** `0x90a1` is the page-27 per-button priority (1 = detected-subject priority), not
    SCP Subject Detect. SCP Subject Detect is `MODE_SUBJECT_DETECT`, key `0x1e71[0]`. Claims in the T3b, T3l
    and T7 results that "`0x90a1` = [1,1] means Subject Detect Off" are withdrawn. T5's Subject Detect Off
    setup comes from the Â§8 harness matrix, not from `0x90a1`.
  - **T3b closed as PARTIAL (19 Nov).** Accepted from it:
    - the stock direct screen;
    - the stock custom-size editor, AF Target Mode Settings;
    - the owned mirror and flag at `0xa031eeb0`â€“`0xa031eef7`;
    - routing;
    - MENU parity.

    The acceptance failed twice (stale zone byte after exit), so the work continues as T3l with a different
    change.
  - **T7 round 1 (REJECT).** The accelerometer (I2C channel 6, device `0x6b`) â†’ pose `0xa32c5690` /
    `0xa32c568c` path is confirmed. With Orientation Linked on, the direct editor writes indices 1, 5 and 3
    for landscape, EXIF 6 and EXIF 8. Still missing: which index the ten-byte target's producer reads per
    pose.
  - **T3b round 1 (REJECT, 19 Nov).** The stock direct target screen (opened from shooting with the arrow
    keys) is routed to a 55-byte RAM mirror while an EMULATOR-ONLY flag is set. Confirm, the normal-edit
    control and identical stores passed.
    - Corrections: the flag must move into owned RAM and be scoped to the editor's lifetime; the custom-size
      editor must be found and routed; the measurement gaps must be filled; acceptance needs complete
      assertions.
    - **Coordinator amendment:** MENU follows stock behaviour (it keeps the edit), not a rollback.
  - **T4b accepted with corrections (19 Nov).** In the emulator's staged bring-up, the descriptor build runs
    before the key-port hook `0x6017a5fc`, and the hook runs before the first menu lookup. Nothing read the
    duplicate `0x216` record on the exercised paths; it remains a hypothesis. The flash callees show no
    listed sum or inflate, within capped coverage.
    [readiness/t4b-afon-boot-order](analysis/button-af/readiness/t4b-afon-boot-order/README.md).
  - **T5 accepted with corrections (19 Nov):** in OM-Emu, Subject Detect Off, pressing AF-ON applies the
    zone chosen in the page-27 row (S-AF and C-AF); release restores the half-press target; legacy AF Home
    no longer drives AF-ON; stores byte-identical after save. Navigation equivalence with the stock control
    is not claimed; the final reopen release assertion moves to T6.
    [readiness/t5-afon-button-handoff](analysis/button-af/readiness/t5-afon-button-handoff/README.md).
  - **T4 accepted (19 Nov):** section 7 is stored and copied as plain bytes by the upper loader
    (contradicts stage-0 Finding 2; lower callees open, T4b). No qualifying home for the binding array; the
    duplicate `0x216` record is a reuse hypothesis; face patch design preserved control flow; 376 data
    bytes plus a 48-byte helper; 349 of 368 addresses collide with the archived installer placement, so a
    native build needs a layout pass.
    [readiness/t4-afon-packaging](analysis/button-af/readiness/t4-afon-packaging/README.md).
  - **Milestone (T3j, 18 Nov):** the AF-ON zone row on page 27 meets its functional acceptance in full as
    an EMULATOR-ONLY prototype. Sol confirmed it. Evidence:
    [readiness/t3-afon-zone-row](analysis/button-af/readiness/t3-afon-zone-row/README.md).
  - Still open for condition A:
    - target size and position: editor (T3b) and button target (T6);
    - persistence (Q7, owner);
    - display;
    - Subject Detect On (CPU3 boundary);
    - native packaging: boot order (T4b), then a layout pass reconciling the AF-ON payload with the
      archived installer.
  - T3h (accepted with corrections): the ten zone faces render in the AF-ON chooser, commit to the RAM
    profile, and leave the stores byte-identical to the stock control's.
  - T3g (accepted with corrections): the AF-ON row opens a ten-slot chooser and commits zone values to
    the RAM profile. The partial acceptance passed, including stores byte-identical after a save. Only
    the faces are wrong.
  - T3f (accepted) achieved the first own-value commit from the AF-ON row (EMULATOR-ONLY). The row has its
    own action record, editor binding `0x1e6` and a registered descriptor. The chooser was the priority
    one, because the chooser's contents follow the descriptor.
  - T3e (accepted): the action record's second word selects the editor and its bound setting.
  - T3d showed that the page-27 action table, not a registered key, decides whether OK opens a chooser.
  - Storage (Q7) is not a prerequisite for the UI prototype.
  - T2b, T3a, T3c and T3d are closed (18 Nov); T3e is accepted.
  - **T2b:** UNRESOLVED. The `0x5b82` line was rejected four times. The storage question is with the
    owner (Q7).
  - **T3a:** BLOCKED. The row draws and native keys reach it (label `0x0DD2` "AF Target Mode", UI ID
    `0x3D6F`, 140 overlay bytes in the section-1 tail), but OK opens no editor. Page 28 never appears
    in the OM-3 menu.
- **T1 outcome:** on page 27, value 0 = "always the selected AF target" and value 1 =
  detected-subject priority. The top row is 2154 = `0x90a1[0]` and the bottom row is
  2155 = `0x90a1[1]`. Which row is the shutter (inference: top) and the AF-ON key binding are open.
- **Last research result:** live OM-Emu native AF initialization and central button
  dispatch, 16 Nov ([AFON-MENU-RESEARCH.md Â§8](analysis/button-af/AFON-MENU-RESEARCH.md#live-native-initialization-and-central-button-dispatch-2026-11-16)).
- **Last owner observation:** 17 Nov, stock AF Button setting
  ([AFON-MENU-RESEARCH.md Â§1](analysis/button-af/AFON-MENU-RESEARCH.md#stock-per-button-subject-detect-setting-likely-answer-to-the-owners-belief)).
- **Readiness: NO-GO.** No installable image exists; the camera has never been flashed.
  Offline prototypes are permitted; deploying anything to the camera is not.

## 2. Objective and completion conditions

Independent AF target profiles for shutter half press and AF-ON on OM-3 E147 1.1 (main build
1100). Authoritative spec: [FEATURE-SPEC.md](analysis/button-af/FEATURE-SPEC.md), starting
with its 10 November revision.

The autonomous programme ends at either of these:

- **A. Verified software proof.** The independent AF-ON profile is implemented and shown
  by reproducible software testing or emulation to have every required behaviour in Â§3,
  with Sol's independent review. Partial demonstrations, isolated fixtures and plausible
  static readings are reported as such, never as complete proof.
- **B. Genuine hardware dependency.** No further feasible software method (better emulation,
  instrumentation, static analysis, targeted experiments, alternative offline checks) can
  resolve what remains. The report states exactly what is unproven, why software cannot
  settle it, and the minimum hardware tests that would. An emulator limitation is not
  declared a hardware limitation without investigating the alternatives first.

## 3. Current design

| Aspect | Current design | Since | Source |
|---|---|---|---|
| Half press | Normal stock AF target; Subject Detect follows SCP | 31 Oct | FEATURE-SPEC |
| AF-ON profile | Own saved AF-ON zone (type, size, position per orientation) | 10 Nov | FEATURE-SPEC revision |
| AF-ON menu | New row on page 27 (AF Button), after the two priority rows; AEL/AFL page untouched | 13 Nov | AFON-MENU-RESEARCH Â§6 (owner) |
| AF-ON Subject Detect | Stock AF Button setting "Always tracks focus on the selected AF Target Point"; no firmware bypass | 17 Nov | owner, stock hardware |
| S-AF/C-AF | Shared | 31 Oct | FEATURE-SPEC |
| Precedence | AF-ON wins while both held; release restores (proposed, not hardware-tested) | 31 Oct | FEATURE-SPEC |
| Persistence | AF-ON profile survives power-off | 10 Nov | FEATURE-SPEC revision |
| Display | AF-ON target shown while AF-ON controls AF | 10 Nov | FEATURE-SPEC revision |

**Superseded:** AF Home as the AF-ON source (10 Nov) and the firmware Subject Detect bypass
(17 Nov). Their evidence remains valid as a record of the button path only.

## 4. Tasks

| ID | Task | Status | Record |
|---|---|---|---|
| T0 | Isolation and tool canary | **Accepted (qualified)**, attempt 7 | [decision](tasks/T0-canary/decision.md) |
| T1 | Page-27 row and value mapping | **Accepted** (value meaning and rowâ†”storage settled; Q1/Q3 open) | [decision](tasks/T1-page27-mapping/decision.md) |
| T2 | Ownership proof for unclaimed cells `0x5b82` / `0x5b52` | **Closed: UNRESOLVED** (two Sol rejections; escalated) | [decision](tasks/T2-cell-ownership/decision.md) |
| T2b | Close Sol's open items for `0x5b82` | **Closed: UNRESOLVED** (two Sol rejections; storage escalated, Q7) | [decision](tasks/T2b-cell-ownership-gaps/decision.md) |
| T3a | AF-ON zone row on page 27, RAM-only profile (OM-Emu) | **Closed: BLOCKED** (row drawn; no editor opens; two Sol rejections) | [decision](tasks/T3a-afon-zone-row/decision.md) |
| T3c | Route the zone row to a stock editor: measure the editor dispatch and pages 28/29, then prototype R1 | **Closed: BLOCKED** (two Sol rejections; substance confirmed). Dispatch branch `0x6124f7d4`: D0=4 for stock rows, 1 for `0x3D6F`. Provider ID decides (E4). Pages 28/29 dead on OM-3 | [decision](tasks/T3c-afon-editor-routing/decision.md) |
| T3d | Registered-key hypothesis: `0x3D6F` â†’ registered key cell (EMULATOR-ONLY, `0x5b82[0]`) â€” does the native chooser open and commit? | **Closed: hypothesis refuted; finding accepted (qualified).** The page-27 action table (`0x6150f5f0`, 24-byte records, UI ID at +4, compare `0x611a26e1`) decides | [decision](tasks/T3d-afon-registered-key/decision.md) |
| T3e | Own action record for `0x3D6F`; confirm/cancel into the RAM profile; then the zone list; acceptance | **Accepted with corrections.** Its own record opens a chooser, but with the second word `0x1e3`, confirm commits UI 2154 | [decision](tasks/T3e-afon-action-record/decision.md) |
| T3f | Editor binding of its own: trace `0x611a01e8` (second word â†’ editor â†’ committed UI ID); commit `0x3D6F`; zone list; acceptance | **Accepted with corrections.** First own-value commit, `(0x3D6F, 1)` into the RAM byte (EMULATOR-ONLY, priority chooser). The binding array is at `0x615c540c` (416 records, section 7). The zone chooser is not yet shown | [decision](tasks/T3f-afon-editor-binding/decision.md) |
| T3g | Ten-zone chooser: descriptor decoding; UI-238 descriptor clone; acceptance if zones commit | **Accepted with corrections.** The ten-slot chooser commits zone values to RAM. Partial acceptance passed, including byte-identical stores. The faces are wrong (two priority strings, otherwise blank) | [decision](tasks/T3g-afon-zone-chooser/decision.md) |
| T3h | Trace the chooser's face source; render the ten zone faces; complete acceptance (assertions at every step; `*_ORIGINALLY` getter values) | **Accepted with corrections.** Face table at `0x6037bedc`; the ten zone faces render and commit; stores byte-identical. Acceptance partial: assertions, row label, page 28, and the C4 crash (help-list overrun) | [decision](tasks/T3h-afon-zone-faces/decision.md) |
| T3i | Ten-record help list; isolate the C4 crash; restore the row label; page 28 by reference construction; complete acceptance with exact per-key assertions | **Accepted with corrections.** Functional acceptance confirmed: label, help, exact commits 2/9, cancel from C4, page 28, identical stores. The C4 crash did not reproduce. Per-key assertions still open | [decision](tasks/T3i-afon-zone-acceptance/decision.md) |
| T3j | Table-driven acceptance, exact assertion on every key; T3i configuration unchanged | **Accepted with corrections.** **The AF-ON zone row meets its functional acceptance in full, as an EMULATOR-ONLY prototype:** 281 steps, 0 failures. Evidence promoted to `analysis/button-af/readiness/t3-afon-zone-row/` | [decision](tasks/T3j-afon-acceptance-assertions/decision.md) |
| T4 | Packaging analysis (static): section-7 edit vs runtime installer; home for the binding array; face-table key; descriptor registration; native value routing; byte budget | **Accepted** (correction round; bounded: reuse is a hypothesis, ordering and flash callees unresolved) | [decision](tasks/T4-afon-packaging/decision.md) |
| T5 | AF-ON button applies the zone from the menu row: the RAM profile replaces the legacy AF Home provider in the central-edge handoff; 12 edges; S-AF and C-AF; Subject Detect Off | **Accepted with corrections**, claims narrowed (correction round REJECT on control navigation only; resolved by the coordinator; final reopen release â†’ T6) | [decision](tasks/T5-afon-button-handoff/decision.md) |
| T3b | AF-ON target size and position editor: measure the stock AF target selection screen, profile layout, route the screen to the profile (EMULATOR-ONLY entry; entry options â†’ Q5) | **Closed: PARTIAL** (two REJECTs; components accepted; continued as T3l) | [decision](tasks/T3b-afon-target-editor/decision.md) |
| T3l | AF-ON editor completion: hook-side exit handling and zone-byte restore, factory-default initialization, K1 and K2 controls, AF-ON custom sizes, full acceptance, poses via T7 | **Closed: PARTIAL** (two REJECTs; entry/init/restore accepted; position leak found; continued as T3m) | [decision](tasks/T3l-afon-editor-completion/decision.md) |
| T3m | Editor state isolation: locate and restore the state leaking the AF-ON position into the next normal edit; shared acceptance harness (`waitTitle`, `nativeSave` with M+E and status, `compareStores`, matched K2); full editor acceptance | **Closed: PARTIAL** (two REJECTs; position and custom-size restores accepted; save and acceptance â†’ T8) | [decision](tasks/T3m-afon-editor-state-leak/decision.md) |
| T4b | Stock watch run from reset: boot order (descriptor build, key-port hook, first lookup), duplicate `0x216` readers, flash-read callees | **Accepted with corrections** (bounded; reuse still a hypothesis) | [decision](tasks/T4b-afon-boot-order/decision.md) |
| T7 | Orientation: stock producer, EMULATOR-ONLY pose injection at the sensor read, per-pose AF target banks, reusable pose module | **Closed: PARTIAL** (producer and pose injection accepted; stock consumer per-pose index BLOCKED) | [decision](tasks/T7-orientation-producer/decision.md) |
| T6 | AF-ON button target from the mirror (type, size, position, custom dimensions) per pose; 12 edges; C-AF; full acceptance including the reopen release | **Closed PARTIAL** (Q1â€“Q4, size, save, reopen press and release, and stores equal to K2 confirmed; evidence-contract gaps â†’ T8) | [decision](tasks/T6-afon-target-size-position/decision.md) |
| T8 | Integrated acceptance: editor-made AF-ON profile drives the AF-ON target, per pose; controls first; final-call save; reopen; stores equal to K2; no new change | **Closed: PARTIAL** (two REJECTs; controls and save timing established; candidates â†’ T8b) | [decision](tasks/T8-afon-integrated-acceptance/decision.md) |
| T9 | Display: does the shooting-screen AF frame follow the AF-ON target? Emulator capability first; one change only if needed | **Closed: PARTIAL** (two REJECTs; mismatch confirmed; driving cell `0x88b2`; path â†’ T9b) | [decision](tasks/T9-afon-target-display/decision.md) |
| T8b | Integrated acceptance: generated per-key table and complete checker; reference run; candidates; amended save criterion (fresh posted M, no new E, E equal to K2) | **Closed: PARTIAL** (two REJECTs; method, reference and save accepted; bank 0/4 vs 1/5 and init â†’ T8c) | [decision](tasks/T8b-afon-integrated-acceptance-generated/decision.md) |
| T9b | Display: trace setter â†’ coordinate object â†’ OSD invalidation; one change; full-frame assertions on 12 edges | **Accepted with corrections** (partial investigation; frame writer found; AF-ON never enters it) | [decision](tasks/T9b-afon-display-coordinate-path/decision.md) |
| T10 | Persistence in the unnamed `0x5b82` cells (Q7 = a): leftover-reader audit; codec; stock-API store and load; save/reopen, reset, C1, corruption and art-filter tests | **Closed: PARTIAL** (two REJECTs; fits in 20 of 26 bytes; store diff confined; codec domain and bank defects; reset/corruption/art-filter not run â†’ T10b and the integrated acceptance) | [decision](tasks/T10-afon-profile-storage-5b82/decision.md) |
| T8c | Bank reconciliation (editor 0/4 against reader 1/5), Reset-defined initialization, short integrated proof | **Closed: PARTIAL** (two REJECTs; saved-index bank fix and Reset init accepted; size-byte mismatch with the stock writer â†’ T8d) | [decision](tasks/T8c-afon-bank-and-init-reconcile/decision.md) |
| T9c | Display: causal trial of the getter return, the refresh trigger of `0x61184dd6`, one change, 12-edge frame validation | **Closed: PARTIAL** (two REJECTs; getter causal, dispatch found, profile A validated; size/kind inputs â†’ T9d) | [decision](tasks/T9c-afon-display-causal-input/decision.md) |
| T10b | Codec: complete value domain (zero and partial custom values), pose-keyed layout, unit tests; static only | **Accepted with corrections** (custom-slot prose corrected in the decision) | [decision](tasks/T10b-afon-profile-codec-domain/decision.md) |
| T8d | AF-ON target record equal to the stock half-press writer (size bytes); zone sweep; short proof through both poses | **Closed: PARTIAL** (two REJECTs; record equals the stock writer, leak fixed, `proof-t8d10` `ok:true`; arming, edge, identity and inventory rigor â†’ T11) | [decision](tasks/T8d-afon-target-record-reconcile/decision.md) |
| T9d | Display: size and kind inputs of the AF frame; extend the change; validate a visible second size | **Closed: PARTIAL** (two REJECTs; A and B frames match references, K2 and K1 stock; mode trace non-blocking; every-refresh records â†’ T11) | [decision](tasks/T9d-afon-display-size-inputs/decision.md) |
| T11 | Shared acceptance harness (import inventory, gated input with full state after every edge, sealed identity table); combined hook set with self-arming writer; re-prove T8d and T9d | **Closed: PARTIAL** (two REJECTs; self-arming writer, native pose latch, zone press/release accepted; proofs stopped at identity capture; harness rigor â†’ T12) | [decision](tasks/T11-afon-acceptance-harness/decision.md) |
| T12 | Complete and freeze the acceptance harness in pure Node (closed checklist; no emulator) | **Closed: PARTIAL** (two REJECTs; pre-delivery identity refusal, split setup, recorder tests, mode binding accepted; scanner, inventory, freeze and coverage-generation classes â†’ T12b) | [decision](tasks/T12-afon-harness-completion/decision.md) |
| T12b | Close the harness defect classes by construction: capability passing, fs-level inventory, freeze from execution, one operation-definition module, sealed setup deltas (pure Node) | **Closed: PARTIAL** (two REJECTs; shared operation module and sealed setup deltas accepted; circular fake, unrestored runners â†’ escalation) | [decision](tasks/T12b-afon-harness-by-capability/decision.md) |
| T13 | Acceptance harness written by Opus (owner decision: escalation option 4); Grok runs only | **Closed PARTIAL**: code accepted (v3); real run: all T8d and zone sessions passed (324 ops, writer 3 and 7, zero failing relations); display session faulted (instrumentation advances the emulator inside observers); v4 correction rejected | [decision](tasks/T13-afon-harness-opus/decision.md) |
| T13b | Staged core AF-ON proof (T8d and zone sessions) on the accepted T13 v3 harness; display separately | **Accepted**: real emulator identity and proof both valid (324 ops reproduced, 1096 relations, 0 failed); `ACCEPT-RUN` | [decision](tasks/T13b-afon-core-proof/decision.md) · [evidence](analysis/button-af/readiness/t13b-afon-core-proof/README.md) |
| T13c | Static audit (OM-Emu source): passive display sample and harness-getter separation | **Accepted with corrections** | [decision](tasks/T13c-display-sample-audit/decision.md) |
| T13d | Display stage of the harness: passive device-direct display sample and entry-time getter separation (on T13c), six-process run | **Accepted with corrections (emulator)**: run 4 all six processes valid (436 ops, 1,862 relations, 48 display edges, clean refresh records) | [decision-run1](tasks/T13d-display-proof/decision-run1.md), [owner deadline](tasks/T13d-display-proof/decision-owner-deadline.md), [decision-run2](tasks/T13d-display-proof/decision-run2.md), [code v11](tasks/T13d-display-proof/decision-code-v11.md), [decision-run3](tasks/T13d-display-proof/decision-run3.md), [code v12](tasks/T13d-display-proof/decision-code-v12.md), [decision-run4](tasks/T13d-display-proof/decision-run4.md) |
| T13e | Static audit (OM-Emu source): upper bound on the screenshot return time of `frame('boundary')` | **Closed partial**: conclusion (c), undecidable statically | [decision](tasks/T13e-screenshot-time-audit/decision.md) |
| T13f | Read-only diagnosis: `seed-a-e9` target bytes 4 and 6 | **Accepted with corrections**: `WRITER_A` is the writer product, not the T9d record; owner decision "Behave like stock" (second correction) | [decision](tasks/T13f-seed-a-e9-target-diagnosis/decision.md), [size decisions](tasks/T13f-seed-a-e9-target-diagnosis/decision-size-2.md) |
| T13g | Emulator trace: the store resetting the AF-ON size bytes on a half-press, its readers, and fix options | **Accepted with corrections**: the e9 bytes are the stock converter's fixed 1×1 for the Small zone | [decision](tasks/T13g-afon-size-through-halfpress/decision.md) |
| T13h | Diagnosis of the display refresh record: orphan getter calls, null returns, recorder rule options | **Accepted with corrections**: every null comes from the hook wrapping the shared HLE `finish` (harness defect); 40,305 real firmware getter calls during the edges lie outside the refresh function (owner decision "Record, don't fail") | [decision](tasks/T13h-refresh-record-diagnosis/decision.md), [owner decision](tasks/T13h-refresh-record-diagnosis/decision-owner.md) |
| T15 | Persistence stage of the harness: codec v3 store and load in `0x5b82`, two-boot sessions, reopen per bank, reset, corruption, C1, art filters, store comparison | **Accepted (emulator)**: run 11 (v28), 1,132 ops / 3,223 relations, run4-regression and six reproductions passed; report corrected, Sol round 22 ACCEPT (owner: art non-vacuity rule recorded as a BOUNDARY, [decision](tasks/T15-afon-persistence-stage/decision-owner-art.md); run 10 closed partial at p-art-session-checks: the named cells never change in the stock art navigation; run 9 closed partial in p-art-k1: the child read its own screenshot → v27; run 8 closed partial at the B store comparison: live pair cells not restored → v26; run 7 closed partial at the profile B save (pbs-presave: the editor exit changed the landscape bank) → T15h (stale zone carry in the hook editor seed) → T15i (carry not the cause) → T15j (custom availability read from the mirror) → T15k (availability 0 live too; offer-custom only in zk1e) → T15l (available: custom kept, but moved like a single target) → T15m (fixture B reproduced with availability and 0x5871 = 1) → T15n (0x5871 = AF-area step; both gaps from copying cells, not selecting) → v25) (run 6 closed partial at the menu save; T15g: bounded title seek) (owner: reset keeps the profile, after T15e/T15f; run 5 closed partial at the reset cells) (run 3 closed partial → T15d C1 witness) (run 2 closed partial → T15c fix) (run 1 closed partial → T15b fix): design v5 accepted with amendments; implementation by Opus | [design decisions](tasks/T15-afon-persistence-stage/decision-design-v5.md), [code](tasks/T15-afon-persistence-stage/decision-code.md), [run 1](tasks/T15-afon-persistence-stage/decision-run1.md), [code v15](tasks/T15-afon-persistence-stage/decision-code-v15.md), [run 2](tasks/T15-afon-persistence-stage/decision-run2.md), [code v17](tasks/T15-afon-persistence-stage/decision-code-v17.md), [run 3](tasks/T15-afon-persistence-stage/decision-run3.md), [code v19](tasks/T15-afon-persistence-stage/decision-code-v19.md), [run 4](tasks/T15-afon-persistence-stage/decision-run4.md), [code v20](tasks/T15-afon-persistence-stage/decision-code-v20.md), [run 5](tasks/T15-afon-persistence-stage/decision-run5.md), [code v21](tasks/T15-afon-persistence-stage/decision-code-v21.md), [code v22](tasks/T15-afon-persistence-stage/decision-code-v22.md), [run 6](tasks/T15-afon-persistence-stage/decision-run6.md), [code v24](tasks/T15-afon-persistence-stage/decision-code-v24.md), [run 7](tasks/T15-afon-persistence-stage/decision-run7.md), [code v25](tasks/T15-afon-persistence-stage/decision-code-v25.md), [run 8](tasks/T15-afon-persistence-stage/decision-run8.md), [code v26](tasks/T15-afon-persistence-stage/decision-code-v26.md), [run 9](tasks/T15-afon-persistence-stage/decision-run9.md), [run 10](tasks/T15-afon-persistence-stage/decision-run10.md), [code v28](tasks/T15-afon-persistence-stage/decision-code-v28.md), [run 11](tasks/T15-afon-persistence-stage/decision-run11.md), [close](tasks/T15-afon-persistence-stage/decision-close.md), [code v27](tasks/T15-afon-persistence-stage/decision-code-v27.md) |
| T15b | Emulator trace: the stock settings the AF-ON editor leaks into the saved store; M offset 4; fix options | **Closed partial** (findings confirmed; 6 processes against a cap of 5) | [brief](tasks/T15b-afon-editor-store-leak/brief.md), [decision](tasks/T15b-afon-editor-store-leak/decision.md) |
| T15c | Emulator trace: how the AF-ON editor initializes its cursor from the working-copy cells; indexes 163 and 240; fix options | **Accepted with corrections** (Sol) | [brief](tasks/T15c-afon-editor-cursor-cells/brief.md), [decision](tasks/T15c-afon-editor-cursor-cells/decision.md) |
| T15d | Emulator trace: what C1 Assign and Recall save and restore; stock C1 control; a valid C1 witness | **Accepted** (round 2, Sol) | [brief](tasks/T15d-c1-witness-trace/brief.md), [decision](tasks/T15d-c1-witness-trace/decision.md) |
| T15e | Emulator trace: what Initialize All Settings → Yes does to the 0x5b82 cells (timing, screens, writers); stock control | **Accepted with corrections** (Sol): cells unchanged, `FUN_6006398b` not entered, nothing else changed either → T15f | [brief](tasks/T15e-reset-5b82-trace/brief.md), [decision](tasks/T15e-reset-5b82-trace/decision.md) |
| T15f | Emulator control: does Initialize All Settings take effect (plants, reboot from saved NVRAM, static Yes handler)? | **Accepted with corrections** (Sol): reset works and is saved; it leaves `0x5b82` → owner decision | [brief](tasks/T15f-reset-effect-control/brief.md), [decision](tasks/T15f-reset-effect-control/decision.md) |
| T15g | Emulator trace: the menu save path after the menu has been used (per-press screens; K2 and p-a-save controls; deterministic path) | **Accepted with corrections** (Sol): the menu reopens on the last closed page; bounded `2.AF` title seek reaches the K2 screens → T15 v23 | [brief](tasks/T15g-save-path-after-reset/brief.md), [decision](tasks/T15g-save-path-after-reset/decision.md) |
| T15h | Emulator trace: the profile B editor exit (mirror and cells per step; the writer; stock control; a path that keeps profile B) | **Accepted with corrections** (Sol): the Up edge in the AF-ON editor writes a single target into the mirror; trigger: seedWork carries stale zone cells [163]/[240] → T15i | [brief](tasks/T15h-profile-b-editor-exit/brief.md), [decision](tasks/T15h-profile-b-editor-exit/decision.md) |
| T15i | Emulator trace: the zone cells the AF-ON editor is seeded with (per-zone stock values, mapping, carry, a seed trial) | **Closed partial** (Sol REJECT: the no-hooks control had pose hooks); kept: 6/6 for the custom zone, the carry trace, and the trial showing the carry is not the cause → T15j | [brief](tasks/T15i-editor-zone-seed/brief.md), [decision](tasks/T15i-editor-zone-seed/decision.md) |
| T15j | Emulator trace: what the AF-ON direct editor reads on Up (getter/setter traffic, mirror vs control slots, 0x90d1 trial, no-hooks feasibility) | **Accepted with corrections** (Sol): 0x90d1 not the cause; the editor reads 0x5a11[5] (custom availability) = 0 from the mirror; strict no-hooks control infeasible → T15k | [brief](tasks/T15j-editor-area-type-read/brief.md), [decision](tasks/T15j-editor-area-type-read/decision.md) |
| T15k | Emulator trial: the custom-target availability 0x5a11 in the AF-ON editor (mirror bytes and sources; mirror-write trial; passthrough trial) | **Accepted with corrections** (Sol): live 0x5a11[5] is 0 in p-b-save too (offer-custom only in zk1e); both trials no-ops; record unchanged → T15l | [brief](tasks/T15k-custom-availability-trial/brief.md), [decision](tasks/T15k-custom-availability-trial/decision.md) |
| T15l | Emulator trial: the AF-ON editor exit with the custom target available (mirror at 1; passthrough) and the candidate control unavailable | **Accepted with corrections** (Sol): stock singles an unavailable custom target; available, the hooked editor keeps the custom zone but moves it like a single target (stored position 175, not 58) → T15m | [brief](tasks/T15l-custom-available-editor/brief.md), [decision](tasks/T15l-custom-available-editor/decision.md) |
| T15m | Emulator trace and trials: how the hooked AF-ON editor moves an available custom zone (Up-edge getter comparison with the control; zone pair 6/6; live-only availability) | **Accepted with corrections** (Sol): the only Up-edge difference is live 0x5871[0..1] (3 vs 1); with it at 1 the record is encode(fixture B); live-only availability is not enough → T15n | [brief](tasks/T15m-custom-editor-move/brief.md), [decision](tasks/T15m-custom-editor-move/decision.md) |
| T15n | Emulator trace, static and trial: the writers and meaning of 0x5871 in p-b-save and the control; trial with the hook's own zone pair | **Accepted with corrections** (Sol): 0x5871 is the AF-area step, written 1,1 by the stock custom selection; with availability and step as stock leaves them, encode(fixture B) byte for byte → v25 | [brief](tasks/T15n-editor-5871-source/brief.md), [decision](tasks/T15n-editor-5871-source/decision.md) |
| T16 | Static, emulator trace and trial: the stock type-3 cursor editors (UI 2017/2031/2034, `0x5b82` indices 5/12/13), reached by native inputs; every `0x5b82` write, alone and with profile A stored | **Accepted with corrections** (Sol): editors not reached in OM-Emu (E147 touch not modelled; Partial Color III surface uncomposed); hooked setters saw no 0x5b82 write; seeded profile A kept → T16b | [brief](tasks/T16-art-cursor-editor-writes/brief.md), [decision](tasks/T16-art-cursor-editor-writes/decision.md) |
| T16b | Static and emulator: the `0x8003` cursor widget handler's write paths, and a watch on all 32 storage bytes of `0x5b82` on every reachable art screen, alone and with profile A | **Accepted with corrections** (Sol): no 0x5b82 write on any reachable art screen under a 32-byte storage watch; sampled widget graph reaches no settings writer; editors and indirect calls open (pre-hardware gate; safe failure by CRC) | [brief](tasks/T16b-cursor-widget-write-set/brief.md), [decision](tasks/T16b-cursor-widget-write-set/decision.md) |
| T17 | Static, emulator and trial: custom AF zones C1–C4 and the AF-area step `0x5871` in the AF-ON profile, against stock | **Accepted with corrections** (Sol): C1–C4 store, reopen and press like stock; editor steps by live 0x5871; profile keeps captured size | [brief](tasks/T17-custom-zones-and-step/brief.md), [decision](tasks/T17-custom-zones-and-step/decision.md) |
| T18 | Static, emulator and trial: AF-ON-only reads of `0x1dd1`/`0x1e01` outside refresh windows; the press with an unavailable profile zone | **Closed: REJECT on record, findings established** (Sol confirmed): outside-window reads from the overlay-called stock writer; profile size answered from mirror; held press publishes saved profile; disabled zone still used | [brief](tasks/T18-afon-outside-window-reads/brief.md), [decision](tasks/T18-afon-outside-window-reads/decision.md) |
| T19 | Static (emulator where reachable): settings save/load and external backup paths, and whether they carry the `0x5b82` profile words | **Accepted with corrections** (Sol, static): backups (OI.Share myset, PTP 0x9700/0x9703) carry UI ids only; profile words neither exported nor written on restore; no card save/load identified | [brief](tasks/T19-settings-export-import/brief.md), [decision](tasks/T19-settings-export-import/decision.md) |
| T20 | Static (optional trial): Q7 option (b) feasibility, a dedicated key or owned area for the AF-ON profile, ranked against (a) | **Accepted with corrections** (Sol): option (b) feasible in principle via the bank-7 tail (saved and reloaded raw); less proven than (a); Q7 stays (a) | [brief](tasks/T20-new-key-feasibility/brief.md), [decision](tasks/T20-new-key-feasibility/decision.md) |
| T21 | Emulator: AF-ON press after a custom zone is re-enabled; Initialize All Settings on the bank-7 tail | **Closed: REJECT on record, findings established** (press keeps saved C3 through disable/re-enable; reset keeps the tail and `0x5b82`; reselected-zone edges not captured, low value) | [brief](tasks/T21-reenable-and-tail-reset/brief.md), [decision](tasks/T21-reenable-and-tail-reset/decision.md) |
| T22 | Static: native packaging layout pass (inventory, sizes, layout against the archived installer, T4/T4b open items) | **Closed: REJECT on record, findings established** (layouts conflict as drawn; three installer baselines distinguished; capacity per placement; inventory and code budget incomplete → packaging follow-up) | [brief](tasks/T22-native-layout-pass/brief.md), [decision](tasks/T22-native-layout-pass/decision.md) |
| T23 | Static: candidate code space (tail reference checks), `0x216` binding readers, section-7 loader callee walk | **Closed: REJECT on record, findings established** (no run shown unused; REL32 reach; index 151 unselectable by decoded walkers; loader copy unchanged within named loops; hardware evidence needed) | [brief](tasks/T23-native-space-and-binding/brief.md), [decision](tasks/T23-native-space-and-binding/decision.md) |
| T24 | Static (+ optional observation): scope an E147 touch-panel model for OM-Emu; entry routes to cursor editors 2017/2031/2034 | Closed: ACCEPT-WITH-CORRECTIONS, corrections adopted, no round ([decision](tasks/T24-e147-touch-scope/decision.md)) | [brief](tasks/T24-e147-touch-scope/brief.md) |
| T27 | Emulator: cursor-editor gate with E147 touch (om-emu-touch); regression vs pinned; editor writes; Sol code review of the touch change | Closed: ACCEPT-WITH-CORRECTIONS; part A fixed as r2, part B recorded; BOUNDARY open ([decision](tasks/T27-e147-touch-gate/decision.md)) | [brief](tasks/T27-e147-touch-gate/brief.md) |
| T27b | Emulator: cursor editors 2017/2031/2034 on the shooting screen after a filter is confirmed, and the Add Effects tiles; writes | Closed: ACCEPT-WITH-CORRECTIONS; no editor entered; BOUNDARY open ([decision](tasks/T27b-editors-on-shooting-screen/decision.md)) | [brief](tasks/T27b-editors-on-shooting-screen/brief.md) |
| T25 | Static + emulator (≤5 starts): stock arrow path, arrows while AF-ON held, position across zone types, the standard-position cell, codec room for a link flag | Closed: REJECT after correction round; findings established ([decision](tasks/T25-quick-move-and-link-mechanisms/decision.md)) | [brief](tasks/T25-quick-move-and-link-mechanisms/brief.md) |
| T26 | Static: can native code live in the image tail past section 10 (tail block, runtime use, loader end, flash execution, updater) | Closed: ACCEPT-WITH-CORRECTIONS (round 2) ([decision](tasks/T26-image-tail-past-section-10/decision.md)) | [brief](tasks/T26-image-tail-past-section-10/brief.md) |
| T28 | Static + emulator (≤6 starts): arrow key-to-message path; where a held arrow stops; quick-move hook sites; S1 publication from shooting | Closed: REJECT after correction round; findings established; interception point found ([decision](tasks/T28-arrow-event-hook-site/decision.md)) | [brief](tasks/T28-arrow-event-hook-site/brief.md) |
| T29 | Opus prototype of quick move and the position link; Grok reproduction; Sol code and run review | Closed: A ACCEPT-WITH-CORRECTIONS (r2 made), B REJECT on the record ([decision](tasks/T29-quick-move-link-prototype/decision.md)) | [design](tasks/T29-quick-move-link-prototype/design.md) |
| T30 | v29 acceptance harness for quick move and the link (Opus development; Sol code review; Grok runs) | Development: codec v4 (link bit, v3 records still decode) 28/28 ([README](tasks/T30-v29-harness/README.md)) | — |
| T31 | Static + emulator (≤3 starts): design inputs for an AF-ON Position Link menu row (the AF Target Mode row recipe mapped to an Off/On row) | Closed: ACCEPT-WITH-CORRECTIONS ([decision](tasks/T31-link-menu-row/decision.md)) | [brief](tasks/T31-link-menu-row/brief.md) |
| T32 | Static + emulator (≤4 starts): the editor-id dispatch, and a free chooser editor id for the Position Link row (0x3D70) | Closed: ACCEPT-WITH-CORRECTIONS; the open route built in T30 ([decision](tasks/T32-free-chooser-editor-id/decision.md)) | [brief](tasks/T32-free-chooser-editor-id/brief.md) |
| T33 | Static + emulator (≤5 starts): the producer of the arrow wrapper mode word (*A1 1 / 0x9f / 0x11) and how a claimed open-editor-mode press can stay in step | Closed: ACCEPT-WITH-CORRECTIONS; option 1 built in T30 ([decision](tasks/T33-arrow-mode-producer/decision.md)) | [brief](tasks/T33-arrow-mode-producer/brief.md) |
| T34 | Emulator (≤8 starts): stock per-zone edges, unequal steps and portrait banks, compared with quick move | Closed: ACCEPT-WITH-CORRECTIONS; three fixes built in T30 ([decision](tasks/T34-qm-edges-steps-portrait/decision.md)) | [brief](tasks/T34-qm-edges-steps-portrait/brief.md) |
| T35 | Run-only reproduction of the consolidated T30 dev build (quick move, link, row, codec v4, T32–T34 fixes) + Sol code review of the full dev diff | Closed: A and B ACCEPT-WITH-CORRECTIONS; development baseline ([decision](tasks/T35-v29-dev-consolidation/decision.md)) | [brief](tasks/T35-v29-dev-consolidation/brief.md) |
| T36 | Static + emulator (≤4 starts): how to show the owner's Position Link text — string lookup, resource string addition, runtime substitution | Closed: ACCEPT-WITH-CORRECTIONS; substitution built for label and help ([decision](tasks/T36-menu-strings/decision.md)) | [brief](tasks/T36-menu-strings/brief.md) |
| T37 | Static + emulator (≤4 starts): where the Position Link chooser title comes from; how to give it the owner's label | Closed: ACCEPT-WITH-CORRECTIONS; title-only override built ([decision](tasks/T37-chooser-title/decision.md)) | [brief](tasks/T37-chooser-title/brief.md) |
| T38 | Static: map the v29 acceptance plan (R1–R14) onto the sealed T15 v28 harness; Sol reviews the plan and the mapping | Closed: plan and mapping ACCEPT-WITH-CORRECTIONS; PLAN v2 written ([decision](tasks/T38-v29-plan-check/decision.md)) | [brief](tasks/T38-v29-plan-check/brief.md) |
| T39 | Find the S-AF/C-AF cell and a Subject Detect + C-AF setup and verification for v29 R12 (Ghidra, emulator) | Closed: ACCEPT-WITH-CORRECTIONS; R12 setup is the stock-menu C-AF + Human sequence ([decision](tasks/T39-sd-caf-setup/decision.md)) | [brief](tasks/T39-sd-caf-setup/brief.md) |
| T40 | Static check of the v29 session design (SESSIONS.md) against the build; Sol reviews the design and the check | Closed: design REJECT, check ACCEPT-WITH-CORRECTIONS; SESSIONS draft 2 written ([decision](tasks/T40-v29-session-design/decision.md)) | [brief](tasks/T40-v29-session-design/brief.md) |
| T41 | Emulator probe of the draft-2 observations (row ids, chooser fields, EVF value, producer witnesses) and stock setups; Sol re-reviews draft 2 with it | Closed: draft 2 REJECT, probe ACCEPT-WITH-CORRECTIONS ([decision](tasks/T41-v29-observation-probe/decision.md)) | [brief](tasks/T41-v29-observation-probe/brief.md) |
| T42 | Stock routes that publish a known zone/point, the consumer record layout, the R7 control commit, the active T33 skip, and a Position Link highlight read | Closed: REJECT on the record; native publication, active T33 route and highlight settled by Opus dev runs ([decision](tasks/T42-v29-stock-routes/decision.md)) | [brief](tasks/T42-v29-stock-routes/brief.md) |
| T43 | v29 harness code check: Grok assembles the harness and runs the non-emulator checks; Sol reviews the code against the T15 bar | Closed: code REJECT, check ACCEPT-WITH-CORRECTIONS; work items W1-W5 ([decision](tasks/T43-v29-code-check/decision.md)) | [brief](tasks/T43-v29-code-check/brief.md) |
| T44 | Re-check of the corrected v29 harness (replay, tests, freeze/fake launches, static W1/W3 checks); Sol second code review | Closed: code REJECT (v29-persist lacks its K2 control; witness gaps), re-check ACCEPT-WITH-CORRECTIONS; W6-W8 ([decision](tasks/T44-v29-code-recheck/decision.md)) | [brief](tasks/T44-v29-code-recheck/brief.md) |
| T45 | Re-check after W6-W8 (replay, tests, freeze/fake launches, static checks); Sol third code review | Closed: code REJECT (launcher literal, release/R7/R13 witnesses, documents), re-check ACCEPT-WITH-CORRECTIONS; W9 ([decision](tasks/T45-v29-code-third/decision.md)) | [brief](tasks/T45-v29-code-third/brief.md) |
| T46 | Re-check after W9; Sol fourth code review | Closed: code REJECT (Small edge start, R13 row-bound texts, EVF confirm closure, documents), re-check ACCEPT-WITH-CORRECTIONS; orphan BOUNDARY accepted; W10 ([decision](tasks/T46-v29-code-fourth/decision.md)) | [brief](tasks/T46-v29-code-fourth/brief.md) |
| T47 | Re-check after W10; Sol fifth code review | Closed: code REJECT (dialled control start readback, positive EVF closure, boundary order in PLAN), re-check ACCEPT-WITH-CORRECTIONS; W11 ([decision](tasks/T47-v29-code-fifth/decision.md)) | [brief](tasks/T47-v29-code-fifth/brief.md) |
| T48 | Re-check after W11; Sol sixth code review | Closed: code REJECT (EVF closure ambiguity, PLAN normative text), re-check ACCEPT-WITH-CORRECTIONS; W12 ([decision](tasks/T48-v29-code-sixth/decision.md)) | [brief](tasks/T48-v29-code-sixth/brief.md) |
| T49 | Re-check after W12; Sol seventh code review | Closed: code **ACCEPT**; harness accepted for the acceptance run ([decision](tasks/T49-v29-code-seventh/decision.md)) | [brief](tasks/T49-v29-code-seventh/brief.md) |
| T50 | v29 acceptance run (real mode): identity with run-4 regression, 15 reproductions, boundaries, test_v30, replay | Closed: **v29 emulator acceptance ACCEPTED** (with report corrections) ([decision](tasks/T50-v29-acceptance/decision.md)) | [brief](tasks/T50-v29-acceptance/brief.md) |
| T51 | v29 camera-stage plan (owner approved writing it, 2026-12-06): Opus draft; Grok static fact-check (0x2c setting, editor entry routes); Sol review. No camera operation authorised. | **Running** (Grok) | [brief](tasks/T51-v29-hardware-plan/brief.md), [draft](tasks/T51-v29-hardware-plan/plan-draft.md) |
| X0 | Owner-requested external prior-art audit and technology transfer (instructions verbatim; plan; knowledge base external-research/) | Concluded ([decision](tasks/X0-external-audit/decision.md); knowledge base [external-research/](external-research/README.md)) | — |
| X1 | Grok: OM-3 projects (Caduceus-OM3 + forks, om3-minigame), OM-Emu upstream since our pin + forks, the Atlas index | Closed: ACCEPT-WITH-CORRECTIONS ([decision](tasks/X1-external-same-camera/decision.md)) | [brief](tasks/X1-external-same-camera/brief.md) |
| X2 | Grok: OM-1/OM-5 family, oly_fw_analysis changes and forks | Closed: ACCEPT-WITH-CORRECTIONS ([decision](tasks/X2-external-om-family/decision.md)) | [brief](tasks/X2-external-om-family/brief.md) |
| X3 | Grok: mod frameworks and toolchains on other bodies | Closed: ACCEPT-WITH-CORRECTIONS ([decision](tasks/X3-external-other-bodies/decision.md)) | [brief](tasks/X3-external-other-bodies/brief.md) |
| X4 | Grok: second-pass sources (OMKit, ghidra-mn103, camera-stuff, OM-5 forks, OM-C releases) | Closed: ACCEPT-WITH-CORRECTIONS ([decision](tasks/X4-external-second-pass/decision.md)) | [brief](tasks/X4-external-second-pass/brief.md) |
| X5 | Grok: consolidate X1–X4 into the knowledge base (external-research/), applying every Sol correction | Closed: ACCEPT-WITH-CORRECTIONS after round 2; published to external-research/ ([decision](tasks/X5-external-knowledge-base/decision.md)) | [brief](tasks/X5-external-knowledge-base/brief.md) |
| T15a | Audit of the 71 AF-ON mirror bytes: changed by the editor, consumed by the AF-ON paths, stored by codec v2; actual edit projections | **Accepted with corrections**: the writer reads kind `0x84d1[0]` and priority `0x1df1[0]`, which codec v2 does not store; the hook can also answer `0x90d1[0]`; `0x88b2[0]` is read by the editor only | [decision](tasks/T15a-afon-mirror-field-audit/decision.md), [owner decision](tasks/T15a-afon-mirror-field-audit/decision-owner.md) |
| T14 | Owner request: does stock AF-ON ("Always tracks") write the same target record as stock half-press, byte for byte? Static trace (bare stock does not reach the writer in OM-Emu) | **Accepted with corrections: undecided (c)** (writer formula and 1×1 centre shadow replacement confirmed; reachability from each button, shadow selection and publication timing unresolved; deciding evidence = paired stock publication records) | [decision](tasks/T14-stock-afon-vs-halfpress/decision.md) |
| â€” | Q7 option (b): new registered settings key (owner wants it researched later) | **Planned**, not started | owner, 19 Nov |
| â€” | Beyond T3: persistence, display, hook point (Q4), acceptance matrix | Planned by Opus as results arrive | Â§2 |
| â€” | CPU3 request/loader port | Deferred; regression only | AFON-MENU-RESEARCH Â§9 item 5 |

## 5. Blockers

| Blocker | Blocks | Needs | Source |
|---|---|---|---|
| No proven storage for the AF-ON profile | Persistence (not the RAM-only UI work) | **Owner decision, Q7** | T2/T2b decisions; AFON-MENU-RESEARCH Â§8 |
| The AF-ON row opens no editor | T3 acceptance | T3c | T3a decision |
| No CPU3 service in OM-Emu; TAKE logger maps `0x50003090` read-only | Detection-on regression cases | Deferred work | AFON-MENU-RESEARCH Â§8 |
| Repeated AF-ON presses blocked by the display-completion fixture | Stress evidence | Stock display state; stage-2 G1 | Stage-0 record, "Next work" #1 |
| Gate 1 secondary-chip reply; gate 4 updater and recovery | GO | Hardware stages | AF-GAP-CLOSURE-ASSESSMENT gate table |

## 6. Open questions

- **Q1. Answered by the owner (2026-12-01):** the stock re-flash rehearsal (hardware stage 1) was run. No log is in the archive.
- **Q2. Answered by the owner (2026-12-01):** two copies of the stock firmware exist, in cloud drives.
  Neither Q1 nor Q2 blocks offline work.
- **Q3.** Value meaning settled by T1 (0 = always the selected target). Still open: which row is
  the shutter and which the AF-ON button (inference: 2154 = shutter), and whether 2155 follows
  the physical AF-ON key or function `0x0a`. *Owner glance at the menu icons; later hook task.*
- **Q4.** Final hook point. The archived installer redirects rows `0x6131bd50`/`0x6131bd60`;
  the 16 Nov live S1 selected `0x61339090`/`0x613390a0`; the working emulator path hooks
  `0x610bf5e2` (section 7, no placement proof). Phase-plan stage 6 still assumes the table redirect.
- **Q5.** Does the AF-ON position editor need a second row (page-29 pattern)? *T3.*
- **Q6.** Section-4 tail run-time use; secondary-CPU/DMA ownership of the reserved tails.
- **Q7. Storage for the AF-ON profile. DECIDED by the owner, 19 Nov: option (a)**, the unnamed cells of
  `0x5b82`, "for now". The owner wants option (b), a new registered key, researched later, so keep the
  codec independent of the location. Implemented as EMULATOR-ONLY in T10. History:
  - **What is established.** The unnamed cells of `0x5b82` (26 bytes) fit the 18-byte CRC layout. Custom
    Mode C1 does not store this key, so the profile would be global, not per custom mode. The default and
    reset paths write zeros, which decode as "no profile". The factory adjustment and debug paths can
    write any key and are classified as not normal operation.
  - **What is unresolved.** After four Sol reviews, the following are still open: a few data occurrences
    of `0x5b82` whose structure is unidentified, the key fields +0x50/+0x52 of one setter table, and
    three `mov 0x5b8` explanations.
  - **Options.**
    - (a) Accept `0x5b82` with that residual risk; the CRC protects against misreading.
    - (b) Commission a different storage approach, for example a new registered key or another owned area.
      This is larger work and needs its own research.
    - (c) Keep the profile RAM-only, resetting at power-on. This contradicts FEATURE-SPEC's persistence
      requirement.
  - **Update 18 Nov (T3c):** I suspected the menu row depends on this choice.
  - **Corrected by T3d (confirmed by Sol):** mapping the row to a registered key alone did **not** open the
    chooser. What decides is a page-27 action table: 24-byte records keyed by UI ID, at `0x6150f5f0`,
    count 2, compared at `0x611a26e1`. The menu row needs an action record, so the storage choice is
    again not a prerequisite for the UI prototype.

## 7. Operating rules (owner, 17 Nov)

- **Autonomy.** After T0 passes, Opus runs the loop: choose the next justified task â†’ Grok â†’
  Sol review â†’ accept, reject or correct â†’ preserve â†’ update this file â†’ next. No owner
  approval per cycle. Every substantive result gets a Sol review.
- **Owner approval still required for:** any physical-camera operation or flashing;
  irreversible hardware steps; new API charges or subscriptions; destructive repository or
  research-data operations; any push or GitHub change (including the archive branch and
  PR #19); material changes to the functional requirements. A storage design that changes
  user-visible behaviour (for example, giving up an existing setting) is treated as a requirement change.
- **Loop limits.**
  - A task gets at most one correction round; a second failure of the same approach means a
    different approach, or a written escalation to the owner.
  - Timeouts: Grok 180 min, Sol 60 min.
  - Never re-run an identical failed brief.
  - Record any usage figures the CLIs report in each run log. If an agent reports a
    subscription limit, stop and write the state down; do not switch to paid usage.
- **Isolation (every agent run).** See Â§9. If the lock or the audit reports a problem, the
  task is BLOCKED and autonomous work stops until it is understood.

## 8. Established findings (index)

- Stock inputs and hashes: [HARDWARE-STAGE0-RECORD.md Â§2](HARDWARE-STAGE0-RECORD.md#2-stock-inputs-verified-8-november-2026)
- Decompilation coverage and limits: [DECOMPILATION.md](DECOMPILATION.md)
- Queue 95, AF start path, gate table: [AF-GAP-CLOSURE-ASSESSMENT.md](AF-GAP-CLOSURE-ASSESSMENT.md)
- Task-context mutex repair; 28/28 profile edges (fixture); proposed 3,612-byte layout: [HARDWARE-STAGE0-RECORD.md](HARDWARE-STAGE0-RECORD.md#completed-verification)
- Menu tables, page 27, viewer/provider registration: [AFON-MENU-RESEARCH.md Â§6](analysis/button-af/AFON-MENU-RESEARCH.md#6-menu-structure-13-november) and "Live acceptance regression and third menu row"
- Settings registry, bank 7, storage options: [AFON-MENU-RESEARCH.md Â§8](analysis/button-af/AFON-MENU-RESEARCH.md#8-storage-for-the-af-on-profile-13-november)
- Live OM-Emu handoff (12 edges each in S-AF and C-AF, detection Off); 0/14 full acceptance: [report.json](analysis/button-af/readiness/om-emu-af-native1/matrix-cpu3-final/report.json)
- Hardware plan and stop rules: [HARDWARE-PHASE-PLAN.md](HARDWARE-PHASE-PLAN.md)

A fixture pass, a native result and a physical result are reported separately and never summed.

## 9. Workspaces, isolation and recovery

| Location | Role | Agent access |
|---|---|---|
| `C:\Dev\OM3-research` (not Git) | Research workspace | Read-only via the `ref\` junction; OS write-denied during runs |
| `â€¦\contribution` on `om3-concise` | PR #19 working copy | None. Local `pre-push` hook refuses the PR branch, non-fast-forward updates and deletions |
| `C:\Dev\OM3-worktrees\archive` on `archive/om3-af-research` | Versioned text mirror | None (write-denied during runs) |
| `C:\Dev\OM3-tasks\<ID>\ws` | Disposable execution workspace per task | Grok writes `work\` (and `om-emu\` if the brief allows); Sol read-only |
| `tasks\<ID>\` | Task record: brief, STATUS, harvested runs, decision | Opus only |

**Primary boundary: Windows integrity levels.** The Cursor CLI's own sandbox is macOS/Linux
only (T0 attempt 1). Grok therefore runs as a Low-integrity copy of the CLI
(`C:\Dev\OM3-tasks\_agent`, built by `orchestration\Initialize-AgentRuntime.ps1`), and every
process it starts inherits Low integrity. Windows refuses Low-integrity writes to anything
labelled Medium, which is the default for all user files. Only the agent's home and the task's
`work\`, `state\`, `projects\` and `om-emu\` are labelled Low. Your sign-in
(`%APPDATA%\Cursor\auth.json`) is read in place, never copied.
Verified without the agent on 17 Nov: research tree, task root, user profile and other
`C:\Dev` projects all refused; Ghidra headless works at Low.

Run sequence (`orchestration\Invoke-Grok.ps1`, `Invoke-Sol.ps1`):
1. Pre-checks: pins, archive sync, no open Ghidra project.
2. Build the task workspace with copies of the pinned inputs, a private Ghidra project copy
   and launcher, and a private OM-Emu copy.
3. **OS lock:** a deny-write rule for this user on the research tree, the archive worktree,
   `~\.om-emu` and the workspace's supplied inputs.
4. Run the agent at Low integrity, with Cursor's allow list and deny rules (Cursor's own
   sandbox is unavailable on Windows, so it is not used), `OM_EMU_NVRAM=off`, TEMP inside the
   workspace, and the pinned tools on PATH (`java`, `node26`).
5. Unlock, always (in a `finally` block).
6. Audit: rule still present before unlock, workspace snapshot unchanged, inputs re-hashed,
   OM-Emu diff.
7. Harvest `work\` into `tasks\<ID>\run-<stamp>\`.

**Recovery after a crash during a run:** if `C:\Dev\OM3-tasks\.research-lock.json` exists,
the workspace is still write-denied. Run
`powershell -NoProfile -ExecutionPolicy Bypass -File C:\Dev\OM3-research\orchestration\Lock-Research.ps1 -Mode Unlock`
(the machine's execution policy blocks plain `powershell -File`).
It removes the rules and verifies that writing works again.

**Coordinator rule (18 Nov).** Opus makes no edits under the research tree while a Grok or Sol run is
active. The snapshot audit counts any such edit as a violation, and one did: see the T3d review
`audit-note.md`.

**Residual risks (documented, not hidden):**
- **Read access.** A Low-integrity process can still *read* anything the user can, including
  tokens in the user profile. Network access is also unrestricted. This is inherent to running
  a cloud agent as this user; no secret material is placed in task workspaces.
- The ACL lock alone could be removed by a process at the owner's integrity level; the agent
  runs at Low, which cannot modify a DACL on Medium objects. The rule's presence is still
  checked before unlock, and the snapshot audit still runs.
- The snapshot audit cannot see in-place edits inside the heavy generated trees, but both
  the integrity boundary and the ACL lock cover them.

**Incident, 17 Nov 2026 (resolved).** While preparing labels, a recursive `icacls /grant /T`
on `C:\Dev\OM3-tasks` followed the task workspaces' `ref\` junctions into the research tree
and added an explicit Full Control entry for the owner's account to its 4,545 directories.
No file contents changed, and the account already had Modify there. All 4,545 entries were
removed (the five `tooling\python-deps` directories with their own pre-existing ACLs were
left untouched), and sampled ACLs match their original shape. Rule since then: no recursive
ACL or label operation on any tree containing a junction; the scripts check for this and refuse.

## 10. Reference pins

| Item | Value |
|---|---|
| Container | `8c133084414533159f587bf46bfb4152714c4074312a47c8d8503e33d605696d` |
| Decoded main `0100` (base `0x60021020`) | `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` |
| Resource `0106` | `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` |
| OM-Emu | `4e4ec4ef084542a7e30eecce56970c7e09c123c9` + local patch (CR-stripped diff `61cd1327â€¦7702`) |
| Archive branch | local `archive/om3-af-research`: see `git log`; fork copy at `a2b6d44` (push pending owner approval) |
| PR #19 head | `af68f58` (fork `research/om3-af-profiles` = local `om3-concise`) |

## 11. Decision log

| Date | Decision | By | Source |
|---|---|---|---|
| 2026-10-31 | Independent stock target profile per button; S-AF/C-AF shared | Owner | FEATURE-SPEC |
| 2026-11-01 | SD installation route in scope | Owner | FEATURE-SPEC |
| 2026-11-09 | Mutex created in task context; IRQ installer makes no OS calls | Research | Stage-0 record |
| 2026-11-10 | Risk accepted for stages 1â€“3 only; one body; stage-1 Go | Owner | Stage-0 Â§1 |
| 2026-11-10 | AF-ON gets its own menu zone; AF Home not used | Owner | FEATURE-SPEC revision |
| 2026-11-13 | AF-ON zone row on page 27; AEL/AFL page untouched | Owner | AFON-MENU-RESEARCH Â§6 |
| 2026-11-15 | PR #19 reduced to concise docs + probe; full history in `archive/om3-af-research` | Owner/research | git reflog |
| 2026-11-17 | Stock AF Button setting handles AF-ON Subject Detect; no firmware bypass | Owner (hardware) | AFON-MENU-RESEARCH Â§1 |
| 2026-11-17 | Phase 1 approved: archive commit (local), untracked folder kept with a local exclude, push guards, PR #19 drafts archived, documents reconciled, orchestration installed | Owner | session |
| 2026-11-17 | Autonomy after T0; completion conditions A/B; approval boundaries as in Â§7; stage 1 and container copies unconfirmed | Owner | session |
| 2026-11-17 | Isolation: disposable per-task workspaces + OS deny-write lock + Cursor sandbox + audit; no unrestricted flags | Opus (owner requirement) | Â§9 |
| 2026-11-17 | Cursor sandbox unavailable on Windows; Grok runs at Low integrity instead, with a Cursor allow list naming the needed programs | Opus | T0 attempts 1â€“2; Â§9 |
| 2026-11-18 | After T2's second rejection: run T2b (Sol's open items only) and, alongside it, T3a with a RAM-only AF-ON profile; persistence decided later | Owner | session |
| 2026-11-18 | Concurrent Grok runs: one lock window per batch, a separate Low-labelled agent home per task | Opus | `orchestration\Invoke-Grok.ps1` |
| 2026-11-18 | Sol rejected the first runs of T2b and T3a; one correction round each. T2b: trace the open setter sources. T3a: measure page 28's editor and route the new row to it (at most four experiments, then BLOCKED). | Opus | brief Â§7 of each |
| 2026-11-18 | Both correction rounds rejected. T2b is closed as UNRESOLVED, and storage is escalated to the owner in writing (Q7). T3a is closed as BLOCKED. T3c is a different approach: measure the stock editor dispatch and pages 28/29, then prototype the rowâ†’editor route (R1). | Opus | T2b/T3a decision.md |
| 2026-11-18 | Sol rejected the first T3c run. Correction round: isolated experiments. E1 is row 2154 copied with only the ID changed. E2 is a text zone list built from the stock zone-name strings, because the stock chooser rows use text options and the dead page-28 rows use images. | Opus | T3c brief Â§7 |
| 2026-11-18 | T3c correction rejected on wording only. Closed as BLOCKED, with Sol's qualifications applied in decision.md. T3d tests the registered-key hypothesis offline. | Opus | T3c decision.md |
| 2026-11-18 | T3d refuted the registered-key hypothesis: the page-27 action table decides. Accepted with Sol's qualifications, without a correction round. The evidence gaps (uncapped traces, compare operands, the `*_ORIGINALLY` cells) are mandatory in T3e. | Opus | T3d decision.md |
| 2026-11-18 | Audit flag in the T3d review: the coordinator edited PROJECT-STATE during the run. New rule: no coordinator edits under the research tree while an agent run is active. | Opus | T3d review `audit-note.md`; Â§9 |
| 2026-11-18 | T3e accepted with corrections; the corrections are applied in decision.md. The findings were added to AFON-MENU-RESEARCH ("How a page-27 row opens its editor"). T3f briefed. | Opus | T3e decision.md |
| 2026-11-18 | T3f accepted with corrections; it made the first own-value commit. T3g briefed. T4 (packaging) is planned. | Opus | T3f decision.md |
| 2026-11-18 | T3g accepted with corrections. The ten-slot zone commit works, but the acceptance is partial and the faces are wrong. T3h briefed. | Opus | T3g decision.md |
| 2026-11-18 | T3h accepted with corrections: the ten zone faces render. The acceptance is still partial (assertions, label, page 28, C4 crash). T3i briefed to close it. | Opus | T3h decision.md |
| 2026-11-18 | T3i accepted with corrections: the functional acceptance is confirmed. Per-key assertions were raised for the third time, so T3j is a narrow, table-driven acceptance task with no configuration change. | Opus | T3i decision.md |
| 2026-11-18 | T3j accepted: the zone row is a complete EMULATOR-ONLY prototype. Its two harness defects are recorded, with no further round. Evidence promoted. T4 and T5 launched concurrently; T3b follows T5. | Opus | T3j decision.md |
| 2026-11-18 | T5 and T4 round 1 rejected by Sol; one correction round each. Coordinator amendment: T5's three section-7 bytes `0x610bf5e3`â€“`0x610bf5e5` (call site of the accepted EMULATOR-ONLY central-edge hook) are permitted as a labelled emulator runtime patch; native placement is T4's question. T4 may use stock-image OM-Emu watchpoints (no overlay, NVRAM off) for reader completeness and init order. T4 also finds section 7 stored as plain bytes, challenging the stage-0 compression reading (pending review). | Opus | T5/T4 brief Â§5 |
| 2026-11-18 | Correction runs `run-20261118-151607` (T5, T4) failed in 22 s before Grok started: `getaddrinfo ENOTFOUND api2.cursor.sh` (network outage). Isolation clean. Infrastructure failure, not a brief failure; relaunched with the same Â§5 briefs once DNS resolved. | Opus | run-20261118-151607 err |
| 2026-11-18 | Relaunch `run-20261118-152508` (T5, T4) also failed: Grok lost its Cursor connection after 15 min (`RetriableError: Connection failed repeatedly`), with no file written under either `work\`. Isolation clean. Second infrastructure failure; relaunched again after the owner reported internet access restored (19 Nov). | Opus | run-20261118-152508 err |
| 2026-11-19 | Correction runs `run-20261119-044533` completed. During them the Cursor CLI tried to add its install folder to the user PATH (`reg add HKCU\Environment`); Low integrity denied it and the user PATH was verified unchanged. | Opus | run err.txt |
| 2026-11-19 | T4 accepted (Sol ACCEPT). T5 accepted with corrections: Sol's correction review rejected only the control navigation (a stock control has no AF-ON row by construction) and one unasserted reopen release; the coordinator narrowed the claim to store identity and moved the release assertion to T6. Evidence promoted for both. T3b and T4b launched concurrently; T6 planned after T3b. | Opus | T4/T5 decision.md |
| 2026-11-19 | T4b accepted with corrections; Sol's wording and bounding corrections were applied in the decision, with no further round. T3b round 1 rejected; one correction round. Coordinator amendment: MENU on the AF-ON-mode editor must match stock MENU (the stock screen commits each key and MENU does not restore), because the spec requires reusing the stock screen and mechanisms. My original cancel criterion assumed a rollback the stock screen does not have. T7 (orientation) launched alongside. The Cursor CLI's PATH write was denied again. | Opus | T4b decision.md; T3b brief Â§5 |
| 2026-11-19 | T3b closed as PARTIAL after its correction-round REJECT (acceptance failed at the normal edit after exit). Its components were accepted. T3l was opened with a different change: hook-side exit handling with a zone-byte restore, factory-default initialization of `FF` fields, and a Z5 flag-off control. Coordinator default: AF-ON fields start at the stock factory defaults. T7 round 1 was rejected; amendment: the four I2C stand-ins are permitted, as they supply no data, and only the register-read hook supplies the pose. | Opus | T3b decision.md; T3l brief; T7 brief Â§5 |
| 2026-11-19 | T7 closed as PARTIAL after its correction-round REJECT. The producer is accepted; the stock consumer is blocked. T3l round 1 rejected; one correction round with six versions, prioritized so that acceptance comes before the remaining exits. The entry-overwrite bug is to be fixed. Erratum: `0x90a1` is not Subject Detect; future tasks assert `0x1e71[0]`. T6 launched concurrently with seeded mirrors (it doesn't depend on the editor). Default for an uninitialized AF-ON profile: stock factory defaults (zero). This is a coordinator choice, to be reported to the owner. | Opus | T7 decision.md; T3l brief Â§5; T6 brief |
| 2026-11-19 | T3l closed as PARTIAL after its correction-round REJECT. Sol found a position leak (994 vs 526) in the normal edit after an AF-ON session, masked earlier by the old entry recopy. T3m opened with a different approach: locate the leaking editor state, then build a shared acceptance harness for T3m and T6. The T6 Sol review was cut off by the Codex usage limit ("You've hit your usage limit", reset 09:51). No credits were purchased (that needs owner approval); the review is re-run after the reset. | Opus | T3l decision.md; T6 review err |
| 2026-11-19 | T6 round 1 rejected after the re-run review (09:53). One correction round with six versions: reuse T5's proven save procedure (M+E with status 0), full acceptance including the reopen AF-ON press and release, and a size trial that distinguishes mirror from legacy. T3m launched alongside. | Opus | T6 brief Â§5 |
| 2026-11-19 | T6 closed as PARTIAL after its correction-round REJECT. Sol independently confirmed every functional result, including both candidates' stores byte-identical to K2 and the asserted reopen press and release. The rejection covered one leftover empty check, K1 status and reopened-focus comparisons, a size-source misattribution (corrected in the decision to live `0x9a41[0]`) and manifest coverage. Those are carried to a final combined acceptance (T8), not to another T6 round. T3m round 1 rejected: the leak was fixed, but the saved M carried the mirror's C1/C2 sizes. One correction round with six versions: trace the persistence route, fix it, and verify the save with T6's accepted witness. Sol explained M+2 as the bank checksum word. | Opus | T6 decision.md; T3m brief Â§5 |
| 2026-11-19 | T3m closed as PARTIAL after its correction-round REJECT. The custom-size persistence route was found (the stock size editor's OK commit writes the `0x62954108` record before the routed setter) and fixed by a record restore, with zero store differences confirmed. Save and acceptance failed on harness defects (the menu reopens on the last tab; a K1 self-reference). Different approach: T8 integrates only accepted components on one runner, controls first, with identity-guided save navigation. T9 (display) opened in parallel. Condition A cannot complete without Q7 (persistence), which is an owner decision. | Opus | T3m decision.md; T8 and T9 briefs |
| 2026-11-19 | T8 round 1 rejected: six versions stopped in K1, each fixing one guessed control literal. This was a coordinator brief flaw: controls cannot be asserted against values never measured. Correction method: a static table check (no version), then a K1/K2 reference run asserting only accepted invariants and recorded with its hash, then candidates asserted against same-step references. T9 round 1 rejected: the display does not follow the AF-ON target (confirmed); the routine was misattributed; the change aborted on model E143. The correction traces from framebuffer writes back to the coordinates, adds an unseeded T6 control, and sets `OM_EMU_MODEL=E147`. | Opus | T8/T9 brief Â§5 |
| 2026-11-19 | T8 and T9 closed as PARTIAL after their correction-round REJECTs. Both stopped honestly at real limits. Coordinator decision on the save criterion: E and an unposted M are written at session open, and the AF Target Mode commit posts only M. The "fresh E" requirement came from misreading T6's whole-log witness. It is replaced by: a fresh posted M with status 0, no new E, and E byte-identical to K2. This is a test correction, not a functional change. T8b takes a different approach (a declarative sequence, a generated per-key table, a complete static checker, every emulator process counted, stop at the first failure). T9b traces the coordinate object and the invalidation before any change. | Opus | T8/T9 decision.md; T8b/T9b briefs |
| 2026-11-19 | **Owner decision: Q7 = option (a)**, the unnamed `0x5b82` cells ("We will go with A for now, but I will want to research B later"). T10 opened. T8b round 1 rejected: the candidate stalled because `initMirror` writes 0 while the stock factory state is position 526 and 3Ã—3. Coordinator amendment for the T8b correction: initialize the mirror to the ROM factory defaults, which keeps the stated "stock factory defaults" rule with the true values, and add K1e as the independent reference. T9b round 1 rejected on two measurement corrections and the seal; the correction continues the trace. | owner; Opus | T8b/T9b brief Â§5; T10 brief |
| 2026-11-19 | T8b closed as PARTIAL. K1e committed a wrong page, and init used fresh-store values instead of the ROM tie-break. Sol confirmed the ROM defaults are all zero and the editor writes indices 0/4 while the reader reads 1/5. Different approach (T8c): first resolve the bank mismatch and define initialization by the stock Reset, with a short integrated proof, before any full acceptance. T9b accepted with corrections as a partial investigation; T9c runs a causal trial before any change. T10 round 1 rejected: the capacity stop was premature, because 28 bytes is the cell width, not the minimum encoding. Coordinator ruling: lossless bit-packing is permitted, and dropping a field still is not. | Opus | T8b/T9b decision.md; T8c/T9c briefs; T10 brief Â§5 |
| 2026-11-19 | T10 closed as PARTIAL after its correction round: the packed record fits (160 of 208 bits) and Sol independently decoded the stored record, but the codec domain excluded zero custom values, the bank was fixed at 1, and reset, corruption and art-filter were not run. Different approach: T10b (static codec domain, pose-keyed) now; persistence acceptance folds into the full integrated acceptance after T8c. T8c round 1 rejected: the editor writes the saved index and the reader used the change index (fixed); Reset equals the fresh store; the proof stopped on a stale release literal. Coordinator ruling: press expectations from K1e's S1 record after the same keys, release expectations from the candidate's own S1 record in the same state; no literals. T9c round 1 rejected: the getter return is causal and the dispatch is found, but validation used formula-predicted rectangles and a reduced K2. Coordinator ruling: frame expectations from K1e and full-K2 reference runs; minus-6 stays a hypothesis; refresh by a named producer or by a latency bound against stock. | Opus | T10 decision.md; T8c/T9c brief Â§5; T10b brief |
| 2026-11-19 | T10b accepted with corrections: codec v2 covers the complete domain and is keyed by pose; the slot prose is corrected in the decision. T8c closed PARTIAL: the saved-index bank fix and Reset-defined initialization are accepted, but the AF-ON Small record (size bytes 1/1) differs from the stock half-press writer (3/3) after the same edit. Coordinator ruling: the AF-ON record must equal what the stock writer emits for the AF-ON values; K1e is authorized as the overlay S1 reference (T5/T6 overlay, reader hook absent, mirror unset), because bare-stock S1 does not enter the writer in the emulator. T9c closed PARTIAL: profile A validated against references; the frame size/kind inputs are not at `0x6041935b`. Different approaches: T8d and T9d. | Opus | T8c/T9c/T10b decision.md; T8d/T9d briefs |
| 2026-11-19 | T8d round 1 rejected: AF-ON press records now equal the overlay S1 reference in landscape and EXIF 6, but the live half-press position took the AF-ON edit (292) during the EXIF 6 portion, and the writer feed read the position without the saved bank. Coordinator ruling: this is a state leak; expectations stay; trace and fix it. T9d round 1 rejected: both profiles and both controls pass, but the mark inventory was clipped, the mode-word producer is not located, and refresh traces were partial. Correction rounds for both. Sol's first T8d review attempt failed on the Codex usage limit; it was rerun after the reset, with no paid upgrade. | Opus | T8d/T9d brief Â§5 |
| 2026-11-19 | T8d and T9d closed PARTIAL after their correction rounds. Behaviour is accepted: the AF-ON record equals the stock writer in every pose and zone, the pose leak is fixed (`proof-t8d10` `ok:true`), and the AF-ON frame matches the stock references for Small and Single. Both failed on recurring rigor defects (runner-armed behaviour, edges and commits not all asserted, incomplete inventories). Different approach: T11 builds a shared harness that enforces these checks by construction and re-proves both on one combined hook set. Coordinator scope ruling: the display requirement is behavioural, so the mode-selecting getter input and the `0x610c8b66` scheduling producer are non-blocking unresolved items. | Opus | T8d/T9d decision.md; T11 brief |
| 2026-11-19 | T11 round 1 REJECT (`run-20261119-222335-review`). Confirmed: shared `bank()`/`initMirror()` equal T8c; writer self-arms on owner 0â†’2 without a runner flag; identity-mode press, release, normal-edit and 14 zone comparisons. Not done: sealed T8d proof (4 missing K1e rows), display A/B/K2/K1. Structural defects: comparisons not made inside the gate, ungated setup writes, identity completeness unchecked, pose predicate reads runner-set `watchArmed`, inventory registered late and fails open, refresh recorder drops returns and substituted calls. Correction round authorized with five new emulator versions (brief Â§6). | Opus | T11 brief Â§6; review.md |
| 2026-11-19 | T11 closed PARTIAL after its correction round (`run-20261119-233249-review`: REJECT). Accepted: native pose latch independent of instrumentation; self-arming writer; zone press/release (14 equalities); identity v10 `ok:true`. Proof stopped at the candidate AF-ON release title (identity captured before the key); display not run; full-state, identity-completeness, inventory and test-version gaps remain. Different approach: T12 completes and freezes the harness in pure Node against a closed checklist with zero emulator processes, reviewed by Sol before T13 runs the proofs on the frozen harness. | Opus | T11 decision.md; T12 brief |
| 2026-11-20 | T12 round 1 REJECT (`run-20261120-002500-review`). Confirmed: accepted hook byte-identical, 279 operation rows reproduce T11 sources, tests target the final modules. Not done: per-mutation setup comparisons and display frames, commit refusal before delivery, non-module inventory and early exit handling, recorder integration, complete freeze. Coordinator ruling: the unbound custom-zone `gate.mode()` is fixed in the correction. Correction round, still pure Node. | Opus | T12 brief Â§3; review.md |
| 2026-11-20 | T12 closed PARTIAL (`run-20261120-010959-review`: REJECT; items 2 and 4 DONE). Remaining defects recur as classes (deny-list scanner, inventory with exclusions, hand-picked freeze, separately enumerated coverage), plus an unproven live-setup preservation risk. Different approach: T12b replaces each with a class-closing design (capability passing, fs-level read inventory, freeze from end-to-end fake runs, one operation-definition module, sealed observed setup deltas), pure Node. | Opus | T12 decision.md; T12b brief |
| 2026-11-20 | T12b round 1 REJECT (`run-20261120-015622-review`): items 4 (shared operation module) and 5 (sealed setup deltas) DONE; capability leak, inventory exclusions and optional freeze enforcement remain, and the runners regressed to fake-only stubs. Correction round orders the real T12 implementation restored behind the private entry. Escalation memo written for the owner (`tasks/ESCALATION-2026-11-20-harness-rigor.md`): continue, accept with documented limits, or narrow the harness requirements. | Opus | T12b brief Â§3; escalation memo |
| 2026-11-20 | T12b closed PARTIAL (`run-20261120-025921-review`: REJECT; restored implementation WRONG: fake delivery copies expected values, frame sample is the reference). Loop rule: written escalation to the owner; recommendation option 3 (narrow the harness bar to defect-hiding checks, run T13 on the T12 correction run's real harness). No task launched pending the owner. | Opus | T12b decision.md; escalation memo |
| 2026-11-20 | Owner resolved the harness escalation: option 4, Opus writes the harness directly, Grok only runs checks, Sol reviews; the acceptance bar is not relaxed. T13 opened; design under Sol review first (Node permission model for reads and freeze, no runner code, one plan module, sealed full-state reproduction plus cross-role behavioural relations). | Owner / Opus | escalation memo; T13 design.md |
| 2026-11-20 | T13 design round 1 REJECT-DESIGN, round 2 ACCEPT-DESIGN-WITH-CHANGES (six corrections: pose-case mirror per role, complete early read recording, fake-only bootstrap and per-run input extension, tag containment and completion record, restore focus-arg, extra tests). Owner asked to confirm stock AF-ON equals stock half-press before more proof work; existing data cannot decide it (bare-stock K1 never changes the record; K2 AF-ON 1x1 is the T6 converter, not stock). T14 opened: static trace. | Owner / Opus | T13 reviews; T14 brief |
| 2026-11-20 | T14 accepted with corrections, conclusion (c): static evidence cannot decide whether stock AF-ON and stock half-press publish the same record (shared writer confirmed; a shadow replacement exists that yields a 1×1 centre record; button reachability, shadow selection and timing unresolved). The K1e S1 reference is not yet confirmed stock-equivalent; T13 will name its reference explicitly. Owner camera check suggested. | Opus | T14 decision.md |
| 2026-11-20 | T13 implemented by Opus and accepted by Sol after three code rounds (v1 REJECT-CODE: display pose path, inventory gaps, refresh evidence, deadline, frame holds, output root; v2 ACCEPT-WITH-CHANGES: glob, `_refusals`; v3 ACCEPT-CODE). 43/43 pure-Node tests; relations pass on the 80 retained T11 emulator records; T11 data showed the AF-ON release title differs from the K1e S1 release title (cross-role identity now screen and highlight). Grok run-only stage approved by the recorded plan. | Opus / Sol | T13 decision-code.md |
| 2026-11-20 | T13 run-only stage on accepted v3: every T8d and zone session passed on the real emulator (k1e 30, k2 36, candidate 50, zk1e 81, zcand 127 ops; writer 3 and 7; no failing relation), the first real pass of the full AF-ON relation set. The display session faulted at the HLE.call sentinel; Sol traced it to display instrumentation executing the emulator inside observers. The v4 correction was rejected (its "passive" frame read also advances the emulator: Opus error, unchecked API assumption). T13 closed PARTIAL; T13b stages the proof (T8d/zone first) and audits a passive display sample. | Opus / Sol | T13 decision.md |
| 2026-11-21 | Owner approved the staged approach. T13b: identity plan limited to the T8d and zone sessions (everything else byte-identical to the accepted T13 v3 harness); Sol ACCEPT-CODE. Two-process run-only stage authorized. | Owner / Opus / Sol | T13b decision-code.md |
| 2026-11-21 | T13b ACCEPTED (`run-20261121-061752-review`): Grok run-only `run-20261121-055653`, identity and proof both `valid:true` in real mode; all 324 T8d and zone operations reproduced field for field, 1096 relations with none failed (AF-ON press = K1e S1 reference, release = own S1, mirror per role, pose-after-edit, read bank, writer 3 and 7, zone and custom). First valid real-emulator proof. Criterion A still needs the display stage (T13c) and the remaining integrated items. | Opus / Sol | T13b decision.md |
| 2026-11-21 | PR #19 updated (owner-approved push): emulator acceptance section; owner added the stock AF Button observation (AF-ON with "Always tracks" ignores Subject Detect). Archive branch pushed after redacting account data from five canary logs. T13c opened: static OM-Emu audit for a passive display sample (Grok), per the agent process. | Owner / Opus | PR #19 695e9d6; T13c brief |
| 2026-11-21 | T13c accepted with corrections (passive display sample = direct VSC device compose; getter MDR = HLE sentinel marks harness reads; remaining conditions carried into the harness). T13d display harness: v6 ACCEPT-CODE-WITH-CHANGES (wrapper arguments, real-hook lab test), v7 ACCEPT-CODE. Six-process run-only stage authorized. | Opus / Sol | T13c decision.md; T13d decision-code.md |
| 2026-11-21 | T13d run 1 (v7) stopped at seed-a-e1 on the strict deadline (617.26 ms vs 599.61 ms); the core sessions repeated T13b. The v8 and v9 corrections were both ACCEPT-CODE-WITH-CHANGES (prediction not a proven bound). Correction round spent; T13e static audit opened. | Grok / Opus / Sol | T13d decision-run1.md; T13e brief.md |
| 2026-11-21 | T13e closed partial: conclusion (c), no static bound on the screenshot return time (two Sol reviews). Owner decision: the display deadline judges actual capture times; a late sample is kept and fails the edge. T13d v9 back to code review. | Owner / Grok / Sol / Opus | T13e decision.md; T13d decision-owner-deadline.md |
| 2026-11-21 | T13d v9 ACCEPT-CODE under the owner deadline reading. Run 2: core sessions and disp-seed-a e0 to e8 passed, with all samples within the deadline; it stopped at seed-a-e9 on the target (bytes 4 and 6 = 1, want 3). T13d closed partial; T13f diagnosis opened. | Grok / Sol / Opus | T13d decision-code-v9.md, decision-run2.md; T13f brief.md |
| 2026-11-21 | T13f accepted with corrections: the e9 target equals T9d SMALL; the relation literal WRITER_A is the writer product, mislabelled as the T9d record. Owner decision: the AF-ON profile size (bytes 4 and 6) must hold through a half-press while AF-ON owns the target. T13g trace opened. | Owner / Grok / Sol / Opus | T13f decision.md; T13g brief.md |
| 2026-11-21 | T13g accepted with corrections (faithful rerun): the e9 size bytes are the stock converter's fixed 1×1 for zone Small. The stock rule (fixed 1×1 for zones 0, 1, 2, 3, 5 and 10) was put to the owner as a corrected question; owner decision "Match stock sizes" supersedes "profile size must hold". T13d v10 (afon_hooks_v8, relations_v3) written and sent to code review. | Owner / Grok / Sol / Opus | T13g decision.md; T13f decision-size.md; T13d result.md |
| 2026-11-21 | T13d v10 ACCEPT-CODE-WITH-CHANGES: Sol showed the stock writer copies the size cells for every zone (T13b K1e records), so v10's fixed 1×1 at takeover was not stock. The owner was told the earlier description was wrong; decision "Behave like stock". v10 withdrawn; v11 keeps hook v7 and expects writer then reconcile records. | Owner / Sol / Opus | T13f decision-size-2.md; T13d result.md |
| 2026-11-21 | T13d v11 Sol review run 20261121-172318 incomplete (Codex usage limit, reset 2026-11-24 15:45). No Grok run without review. | Opus | T13d run-20261121-172318-review/NOTE-INCOMPLETE.txt |
| 2026-11-24 | T13d v11 ACCEPT-CODE (`run-20261124-160916-review`, no required corrections; all 1,018 manifest entries and the 508-file freeze verified). Run-only brief for run 3 (`t13d3-*`) authorized. | Sol / Opus | T13d decision-code-v11.md |
| 2026-11-24 | T13d run 3 (`run-20261124-161518`) CLOSED-PARTIAL: core sessions and seed-a e0 to e11 passed; `disp-seed-a-refresh` failed the refresh_v4 rules (63,967 orphans, about 20,900 null returns; first real completion of a display session). T13h diagnosis opened. | Grok / Opus | T13d decision-run3.md; T13h brief.md |
| 2026-11-24 | T13h accepted with corrections: orphans = 40,305 firmware getter calls + 34 substitutions + 23,628 stub finishes logged by the shared-finish wrapper (the source of all 20,937 nulls). Windows clean. Option A (category for edge-phase getters) sent to the owner. | Grok / Sol / Opus | T13h decision.md |
| 2026-11-24 | Owner decision "Record, don't fail": edge-phase getter calls outside a refresh window are recorded under `frame` and do not fail; nulls, orphans and window failures still fail. T13d v12 (afon_hooks_v9, refresh_v5, real_v9) written: 60/60 tests, freeze 28226bd5…d6cb; sent to code review. | Owner / Opus | T13h decision-owner.md; T13d result.md |
| 2026-11-24 | T13d v12 ACCEPT-CODE (`run-20261124-192246-review`, no required corrections; 1,400 manifest entries and the 517-file freeze verified). Run-only brief for run 4 (`t13d4-*`) authorized. | Sol / Opus | T13d decision-code-v12.md |
| 2026-11-24 | T13d run 4 (`run-20261124-192825`) ACCEPT-RUN-WITH-CORRECTIONS (`run-20261124-200357-review`): display stage accepted on the emulator under the three owner decisions. Two report corrections recorded (sourceMap.fields differs by design; Grok's temporary summary script breached brief §0 after the runs). AF-ON sessions read 0x1dd1/0x1e01 outside refresh windows; stock k1 does not. | Grok / Sol / Opus | T13d decision-run4.md |
| 2026-11-24 | T15 opened: persistence stage design v3 (Opus) sent to Sol design review. | Opus | T15 brief.md |
| 2026-11-24 | T15 design v3 ACCEPT-WITH-CHANGES, v4 REJECT-DESIGN: the T8d edits do not produce T10b PROFILE_A, and the editor changes mirror `0x88b2[0]`, which codec v2 does not store. Different approach: T15a mirror-field audit. | Sol / Opus | T15 decision-design.md |
| 2026-11-25 | T15a accepted with corrections (round 1 REJECT for missing generic writer coverage; correction round accepted). Codec v2 misses writer-read kind and priority. Owner decision "Store all four": codec v3 stores kind, priority, `0x90d1[0]` and `0x88b2[0]`. | Grok / Sol / Owner / Opus | T15a decision.md, decision-owner.md |
| 2026-11-25 | T15 design v5 ACCEPT-DESIGN-WITH-CHANGES: codec v3 and the persistence architecture accepted; three binding amendments (one expected A profile anchored to the K1e EXIF 8 edit; B gets an explicit editor exit and store; B runs the full zone-candidate sequence). | Sol / Opus | T15 decision-design-v5.md |
| 2026-11-25 | T15 v13 implemented (Opus): codec v3 (5,536 round trips), afon_hooks_v10, session_v3, real_v10, plan_v3 (identity 1,308 ops, persist 1,019), relations_t15_v1, exec_v7, fake_v6; 71/71 tests; freeze 2f265a1c…cf81; sent to Sol code review. | Opus | T15 result.md |
| 2026-11-25 | T15 v13 ACCEPT-CODE-WITH-CHANGES (5 corrections); v14 correction round written: edge health on every persistence AF-ON edge, run-4 late-return comparison, final save screen, C1 checks after Assign and Recall, NVRAM host and negative tests; 78/78; freeze 785cabb9…3ef0. | Sol / Opus | T15 result.md |
| 2026-11-25 | T15 v14 ACCEPT-CODE (`run-20261125-142212-review`, all five corrections DONE). Run-only brief for seven processes (`t15r1-*`) authorized. | Sol / Opus | T15 decision-code.md |
| 2026-11-25 | T15 run 1 (`run-20261125-142809`) CLOSED-PARTIAL at the p-a-save store comparison: M offsets 210188 and 211428 hold the AF-ON edit positions 292 and 409 (K2: 526), and offset 4 is 3 against 2. All p-a-save operation relations had passed. T15b opened. | Grok / Opus | T15 decision-run1.md |
| 2026-11-25 | T15b CLOSED-PARTIAL (Sol REJECT on the process cap; findings confirmed): leaked keys `0x8b54[1338]`, `[1648]` written by the native setter at MODE 1; offset 4 is the bank generation. Fix: hook v11 restore at leave; offset 4 to the owner. | Grok / Sol / Opus | T15b decision.md |
| 2026-11-25 | T15b owner decision: M offset 4 (bank generation) allowed in the store comparison. T15 v15 implemented (Opus): afon_hooks_v11 working-copy restore at leave, relations_t15_v3; 82/82 tests; freeze f5952a72…0725; sent to Sol code review. | Owner / Opus | T15b decision-owner.md, T15 result.md |
| 2026-11-25 | T15 v15 ACCEPT-CODE (`run-20261125-171446-review`, no required corrections). Run-only brief for seven processes (`t15r2-*`) authorized. | Sol / Opus | T15 decision-code-v15.md |
| 2026-11-25 | T15 run 2 (`run-20261125-172132`) CLOSED-PARTIAL at zcand-z5-af-down (got position 14, want 58): the v15 exit restore reset `0x8b54[1338]`, which the AF-ON editor uses as cursor memory. T15c opened. | Grok / Opus | T15 decision-run2.md |
| 2026-11-25 | T15c ACCEPTED-WITH-CORRECTIONS (Sol run-20261125-184448-review): v14 entry cells equal the mirror banks; 163/240 are MODE_AF_AREA_TYPE(_SAVE). T15 v16 implemented (Opus): hook v12 seed at entry and stock restore at exit, p-b-save store compare; 86/86 tests; freeze 68fb5654…ff25; sent to Sol code review. | Grok / Sol / Opus | T15c decision.md, T15 result.md |
| 2026-11-25 | T15 v16 ACCEPT-CODE-WITH-CHANGES (run-20261125-185744-review: raw MODE clear bypasses the restore; a B-sequence test). v17 correction round (hook v13 flushWork); 90/90 tests; freeze 91e252b2…616e; sent to Sol re-review. | Sol / Opus | T15 result.md |
| 2026-11-27 | T15 v17 ACCEPT-CODE-WITH-CHANGES (run-20261125-190839-review: hook correction DONE; the B-sequence test lacks the armed store). Owner allowed one test-only round: test_v18 (91/91), freeze 54266d1a…76e3, sent to Sol. | Sol / Owner / Opus | T15 decision-owner-testround.md |
| 2026-11-27 | T15 v17 + test_v18 ACCEPT-CODE (`run-20261127-100654-review`, correction DONE, no production change). Run-only brief for seven processes (`t15r3-*`, `launch_v17`) authorized. | Sol / Opus | T15 decision-code-v17.md |
| 2026-11-27 | T15 run 3 (`run-20261127-101437`) CLOSED-PARTIAL at pao-c1-recall-ok (0x99a1[0] recalled 2, want 5). Core and display sessions and p-a-save (with its K2 store comparison) passed. T15d opened. | Grok / Opus | T15 decision-run3.md |
| 2026-11-27 | T15d ACCEPTED (round 1 REJECT; round 2 ACCEPT run-20261127-122847-review): stock C1 saves and restores `0x8b54[163]` (5 restored after 10), not the live `0x99a1[0]`; profile cells and mirror unchanged across Assign/Recall with profile A loaded. | Grok / Sol / Opus | T15d decision.md |
| 2026-11-28 | Owner switched the independent reviewer to gpt-6.2-sol (was gpt-6.1-sol): `orchestration/Invoke-Sol.ps1` model pinned to gpt-6.2-sol, with a check of the model in the Codex session rollout (`model_verified`). Delegation test: read-only exec answered by gpt-6.2-sol under ChatGPT auth (plan plus, no API key). Earlier reviews stay as recorded. | Owner / Opus | orchestration/Invoke-Sol.ps1 |
| 2026-11-28 | T15 v18 implemented (Opus): C1 witness `0x8b54[163]` (plan_v8, real_v15 capture, relations_t15_v6, fake_v11); hook unchanged; 95/95 tests; freeze 9422171b…f0af; sent to Sol (gpt-6.2-sol) code review. | Opus | T15 result.md |
| 2026-11-28 | T15 v18 ACCEPT-CODE-WITH-CHANGES (run-20261128-091539-review, gpt-6.2-sol, model_verified): 16-bit mask on the 32-bit witness; work missing from sealed reproduction. v19 correction round: real_v16 captureWork, expect_v3; 98/98 tests; freeze 9d7de0f6…09b6; sent to Sol re-review. | Sol / Opus | T15 result.md |
| 2026-11-28 | T15 v19 ACCEPT-CODE (`run-20261128-092520-review`, gpt-6.2-sol, model verified; both corrections DONE). Run-only brief for seven processes (`t15r4-*`, `launch_v19`) authorized. | Sol / Opus | T15 decision-code-v19.md |
| 2026-11-28 | T15 run 4 (`run-20261128-093349`) CLOSED-PARTIAL at pao-rs-row (walk: no row Initialize All Settings): the plan never entered the Reset/Initialize Settings page (T8c path). All C1 checks passed with the T15d witness. | Grok / Opus | T15 decision-run4.md |
| 2026-11-28 | T15 v20 implemented (Opus): plan_v9 reset entry, fake_v12 nested toy menu; 101/101 tests; freeze e969f4f1…226a; sent to Sol (gpt-6.2-sol) code review. An earlier Sol launch on the stale v19 workspace (`run-20261128-102317-review`) was stopped before writing anything (NOTE.txt). | Opus | T15 result.md |
| 2026-11-28 | T15 v20 ACCEPT-CODE (`run-20261128-102712-review`, gpt-6.2-sol, model verified; no corrections). Run-only brief for seven processes (`t15r5-*`, `launch_v20`) authorized. | Sol / Opus | T15 decision-code-v20.md |
| 2026-11-28 | T15 run 5 (`run-20261128-103646`) CLOSED-PARTIAL at pao-rs-yes: cells unchanged (profile A) after Initialize All Settings → Yes; the all-zero expectation is a T10 static inference never observed. Reset entry and C1 passed. T15e opened. | Grok / Opus | T15 decision-run5.md |
| 2026-11-28 | T15e ACCEPTED-WITH-CORRECTIONS (`run-20261128-123531-review`, gpt-6.2-sol, model verified; three record corrections recorded in the decision): reset leaves `0x5b82` on stock and candidate, `FUN_6006398b` not entered, hook not involved; no setting changed at all, so T15f tests whether the emulator reset takes effect. | Grok / Sol / Opus | T15e decision.md |
| 2026-11-28 | T15f ACCEPTED-WITH-CORRECTIONS (`run-20261128-140807-review`, gpt-6.2-sol, model verified; four record corrections in the decision): stock reset restores `0x8b54[163]` 5→2 and AF Mode 2→0, saved across reboot; `0x5b82` untouched. Factory-reset requirement for the AF-ON profile goes to the owner. | Grok / Sol / Opus | T15f decision.md |
| 2026-11-28 | Owner decision (T15f decision-owner.md): Initialize All Settings keeps the AF-ON profile, as stock keeps `0x5b82`. | Owner | T15f decision-owner.md |
| 2026-11-28 | T15 v21 implemented (Opus): plan_v10 resetKept (1,500 ms), p-a-reopen expects profile A, fake_v13 stock-like reset with resetZero/resetNoop faults; 105/105 tests; freeze 8703dc13…bafd; sent to Sol (gpt-6.2-sol) code review. | Opus | T15 result.md |
| 2026-11-28 | T15 v21 ACCEPT-CODE-WITH-CHANGES (`run-20261128-161100-review`, gpt-6.2-sol, model verified): reset witness before Yes; run-6 brief. v22 implemented (plan_v11, relations_t15_v8, fake_v14 resetEarly); 109/109 tests; freeze 3956eec4…9659; sent to Sol re-review. | Sol / Opus | T15 decision-code-v21.md |
| 2026-11-28 | T15 v22 ACCEPT-CODE (`run-20261128-162229-review`, gpt-6.2-sol, model verified; no corrections). Run-only brief for seven processes (`t15r6-*`, `launch_v22`) authorized. | Sol / Opus | T15 decision-code-v22.md |
| 2026-11-28 | T15 run 6 (`run-20261128-163354`) CLOSED-PARTIAL at pao-sv-cp1 (title 7.MF, want 2.AF): the blind 20-Left save path depends on the menu position left by C1 and the reset. The reset checks (resetKept, back, AF-ON press with profile A) passed. T15g opened. | Grok / Opus | T15 decision-run6.md |
| 2026-11-28 | T15g ACCEPTED-WITH-CORRECTIONS (`run-20261128-184244-review`, gpt-6.2-sol, model verified; four corrections in the decision, launching-shell transcripts unmet): menu reopens on the last closed page (p-a-open five pages off); a bounded pageTitle 2.AF Left seek (25 pairs) reached the K2 cp1–cp4 screens. T15 v23 adopts it. | Grok / Sol / Opus | T15g decision.md |
| 2026-11-28 | T15 v23 implemented (navtitle_v1 seekTitle, plan_v12 saveOps: one bounded 2.AF title seek replaces 20 blind Left pairs; fake_v15 seekMiss); 115/115 tests; freeze 8b5b3e8b…d6e0; run-7 brief; sent to Sol code review. | Opus | T15 result-impl-v23.md |
| 2026-11-28 | T15 v23 ACCEPT-CODE-WITH-CHANGES (`run-20261128-190605-review`, gpt-6.2-sol, model verified): seekTitle must be Left-only with checked bounds, refused before delivery. v24 implemented (plan_v13 seekTitleProblems, gate_v14); 119/119 tests; freeze 4171fbc5…545c; sent to Sol re-review. | Sol / Opus | T15 decision-code-v23.md |
| 2026-11-28 | T15 v24 ACCEPT-CODE (`run-20261128-191957-review`, gpt-6.2-sol, model verified; no corrections). Run 7 approved: seven launch_v24 processes, tags t15r7-*, freeze 4171fbc5…545c. | Sol / Opus | T15 decision-code-v24.md |
| 2026-11-28 | T15 run 7 (`run-20261128-193013`) CLOSED-PARTIAL at pbs-presave (894/895 rows passed): the 2.AF seek and all of profile A passed; after the profile B editor exit the stored landscape bank is a single target (zone 1, pos 175, 1×1, kind 0), not fixture B's custom zone. T15h opened. | Grok / Opus | T15 decision-run7.md |
| 2026-11-28 | T15h ACCEPTED-WITH-CORRECTIONS (`run-20261128-215754-review`, gpt-6.2-sol, model verified; four corrections in the decision, launching-shell transcripts unmet): in the AF-ON editor the Up edge writes zone 1 / kind 0 / 1×1 into the mirror; the trigger is the stale zone carry 0x8b54[163]/[240] from seedWork; the entry-snapshot proposal is rejected. T15i opened. | Grok / Sol / Opus | T15h decision.md |
| 2026-11-28 | T15i first launch (`run-20261128-221110`) INTERRUPTED: Claude Code stopped it for low system memory before Grok wrote anything (no emulator start); stale lock released by Lock-Research Unlock; relaunched on owner instruction. | Opus | T15i run-20261128-221110/INTERRUPTED.txt |
| 2026-11-29 | T15i CLOSED-PARTIAL (Sol REJECT `run-20261129-001827-review`, gpt-6.2-sol, model verified: start 02 had the pose hooks, so the strict no-hooks control is outstanding). Kept: custom pair 6/6, the carry trace, and the trial (6/6 after seedWork still gives the single target), so the T15h trigger hypothesis is withdrawn. Lead: profile B's mirror lacks 0x90d1. T15j opened. | Grok / Sol / Opus | T15i decision.md |
| 2026-11-29 | T15j ACCEPTED-WITH-CORRECTIONS (`run-20261129-013642-review`, gpt-6.2-sol, model verified): the 0x90d1-only trial still gives the run-7 record; Sol found the AF-ON editor reads 0x5a11[5] (custom availability) = 0 from the mirror (live 1) before the zone write; strict no-hooks control infeasible with this harness. T15k opened. | Grok / Sol / Opus | T15j decision.md |
| 2026-11-29 | T15k ACCEPTED-WITH-CORRECTIONS (`run-20261129-024458-review`, gpt-6.2-sol, model verified): 0x5a11[5] is 0 live and in the mirror in p-b-save (offer-custom only in zk1e; profile B's custom zone is copied, not made available); both trials no-ops, record = run 7's. Review audit flagged the coordinator's own scheduler lock (git-excluded), not a Sol write. T15l opened. | Grok / Sol / Opus | T15k decision.md |
| 2026-11-29 | T15l ACCEPTED-WITH-CORRECTIONS (`run-20261129-035545-review`, gpt-6.2-sol, model verified): stock turns an unavailable custom target into a single target; with availability 1 (mirror or passthrough) the hooked editor keeps zone 6 / kind 7 / 3×3 but moves like a single target, storing position 175 instead of fixture B's 58 (stock nets 58 → 19 → 58). T15m opened. | Grok / Sol / Opus | T15l decision.md |
| 2026-11-29 | T15m ACCEPTED-WITH-CORRECTIONS (`run-20261129-050440-review`, gpt-6.2-sol, model verified): the only Up-edge getter difference from the available control is live 0x5871[0..1] (3 vs 1); trial F (availability 1, pair 6/6, 0x5871 = 1) stores encode(fixture B) byte for byte with 58 → 19 → 58; live-only availability still singles the target. T15n opened. | Grok / Sol / Opus | T15m decision.md |
| 2026-11-29 | T15n ACCEPTED-WITH-CORRECTIONS (`run-20261129-062522-review`, gpt-6.2-sol, model verified): 0x5871 = AF-area step (UI 1987/1988), written 1,1 only by the stock custom-zone selection; p-b-save copies cells instead, leaving 3,3 and availability 0. Trials G/G0 (availability 1, step 1, hook's own pair) store encode(fixture B) byte for byte. v25 decided: 0x5a11 passthrough in MODE 1, 0x5871 captured, p-b-save made like stock selection. | Grok / Sol / Opus | T15n decision.md |
| 2026-11-29 | T15 v25 implemented (afon_hooks_v14: 0x5a11 passthrough; plan_v14: p-b-save custom selection around the editor exit, restored before the save; cascade gate_v15, relations_t15_v9, real_v22, fake_v17, exec_v19, run_v25, exitcheck_v25, launch_v25, make_freeze_v25, test_v26); 124/124 tests; freeze de178aa2…95b3; run-8 brief rebound; sent to Sol code review (round 17). | Opus | T15 run-20261129-064722-opus-impl14 |
| 2026-11-29 | T15 v25 ACCEPT-CODE-WITH-CHANGES (`run-20261129-064941-review`, gpt-6.2-sol, model verified): hook, plan, cascade, tests, brief and expectation confirmed; correction 1 (step literals vs the T15n decision's capture) resolved by coordinator amendment, no code change. Run 8 approved: seven launch_v25 processes, tags t15r8-*, freeze de178aa2…95b3. | Sol / Opus | T15 decision-code-v25.md |
| 2026-11-29 | T15 run 8 CLOSED-PARTIAL (`run-20261129-065946`, Grok, v25): 937/938 rows passed; pbs-presave stored fixture B (v25 fix confirmed); stopped at p-b-save-session-checks, B store comparison: M offsets 660, 1264–1265, 2213, 204736–204737, 232812 = bank-0 live pair cells left at the custom zone by the plan's pbs-custom-live-* ops. | Grok / Opus | T15 decision-run8.md |
| 2026-11-29 | T15 v26 implemented (plan_v15: p-b-save restores the live pair cells from pk2-presave, pbs-live, pbs-restored; exec_v20: session value source; cascade gate_v16, real_v23, fake_v18, run_v26, exitcheck_v26, launch_v26, make_freeze_v26, test_v27); 129/129 tests; freeze 662990bf…1757; run-9 brief rebound; sent to Sol code review (round 18). | Opus | T15 run-20261129-080715-opus-impl15 |
| 2026-11-29 | T15 v26 ACCEPT-CODE (`run-20261129-081004-review`, gpt-6.2-sol, model verified): run-8 diagnosis independently confirmed from the NVRAM documents; plan, guards, executor, validator, cascade, tests and brief confirmed; no corrections. Run 9 approved: seven launch_v26 processes, tags t15r9-*, freeze 662990bf…1757. | Sol / Opus | T15 decision-code-v26.md |
| 2026-11-29 | T15 run 9 CLOSED-PARTIAL (`run-20261129-081907`, Grok, v26): all 1,047 judged rows passed; p-b-save (incl. B store comparison), p-b-open, p-corrupt, p-corrupt-open passed for the first time; stopped in p-art-k1 on fs.existsSync refused by the permission model (the child read its own screenshot; compareRun4 also reads its own outputs). | Grok / Opus | T15 decision-run9.md |
| 2026-11-29 | T15 v27 implemented (exec_v21: art frame hash, session rows and refresh bytes from memory; session_v5; real_v24; cascade run_v27, exitcheck_v27, launch_v27, make_freeze_v27, test_v28); 134/134 tests incl. sandboxed compareRun4; freeze 2ff87e87…1b3c; run-10 brief rebound; sent to Sol code review (round 19). | Opus | T15 run-20261129-093445-opus-impl16 |
| 2026-11-29 | T15 v27 ACCEPT-CODE (`run-20261129-093803-review`, gpt-6.2-sol, model verified): run-9 diagnosis confirmed; session_v5, real_v24, exec_v21, cascade, tests (incl. sandboxed comparator) and brief confirmed; one wording clarification recorded in the decision. Run 10 approved: seven launch_v27 processes, tags t15r10-*, freeze 2ff87e87…1b3c. | Sol / Opus | T15 decision-code-v27.md |
| 2026-11-29 | T15 run 10 CLOSED-PARTIAL (`run-20261129-094811`, Grok, v27): all 1,132 ops passed; the art comparison equalled K1 at all 34 steps; stopped on the art non-vacuity rule (the stock navigation never changes the named cells). Owner decision requested. | Grok / Opus | T15 decision-run10.md |
| 2026-11-29 | Owner decision (T15 art): option 1, record the art non-vacuity rule as a BOUNDARY ("Lets go with the recommendation if you really think its safe"), after the safety assessment in decision-owner-art.md. | Owner / Opus | T15 decision-owner-art.md |
| 2026-11-29 | T15 v28 implemented (relations_t15_v10: art-boundary result and named-array requirement; exec_v22; cascade run_v28, exitcheck_v28, launch_v28, make_freeze_v28, test_v29); 137/137 tests; freeze 35040149…e93c; run-11 brief rebound; sent to Sol code review (round 20). | Opus | T15 run-20261129-112053-opus-impl17 |
| 2026-11-29 | T15 v28 ACCEPT-CODE (`run-20261129-112457-review`, gpt-6.2-sol, model verified): run-10 diagnosis, relations_t15_v10, exec_v22, cascade, tests, safety statement and brief confirmed; two screen-label corrections to decision-run10 recorded in the decision. Run 11 approved: seven launch_v28 processes, tags t15r11-*, freeze 35040149…e93c. | Sol / Opus | T15 decision-code-v28.md |
| 2026-11-29 | T15 run 11 COMPLETE (`run-20261129-113702`, Grok, v28): seven processes ok and valid; identity 1,132 ops / 3,223 relations, 0 failed; run4-regression passed (436 rows); art BOUNDARY recorded (namedChanged false); six reproductions passed. Sent to Sol run review (round 21). | Grok / Opus | T15 decision-run11.md |
| 2026-11-29 | T15 run 11 run review (`run-20261129-132122-review`, gpt-6.2-sol, model verified): ACCEPT-WITH-CORRECTIONS. Every hash, count, seal and parent check confirmed; run 11 valid, no rerun. Correction 1: the report must give the observed persistence values (brief §3) from the existing evidence. Report-only Grok correction round started. | Sol / Opus | T15 brief §4 |
| 2026-11-29 | T15 report correction (`run-20261129-133813`, Grok, report only): findings 28–35 add the observed persistence values; only result.md and the manifest changed. | Grok / Opus | T15 brief §4 |
| 2026-11-29 | T15 round 22 (`run-20261129-162800-review`, gpt-6.2-sol, model verified; first attempt `run-20261129-151943-review` stopped on the Codex usage limit): ACCEPT, no corrections. T15 ACCEPTED (emulator). | Sol / Opus | T15 decision-close.md |
| 2026-11-29 | Owner: do the cursor-editor check first, then the other open items; involve the owner only when critical. | Owner | — |
| 2026-11-29 | T16 started (Grok, -Ghidra -OmEmu, at most eight emulator starts): the stock type-3 cursor editors and their 0x5b82 writes, alone and with profile A stored. | Opus | T16 brief.md |
| 2026-11-29 | T16 run (run-20261129-202545): editors not reached in OM-Emu (touch off for E147; Partial Color III surface PLANC_UNOBSERVED); no observed 0x5b82 write; seeded profile A kept. Sol REJECT (report overstates coverage: 0x600634ee unhooked, no storage-range trace; safety wording; records). Report-only correction round started. | Grok / Sol / Opus | T16 brief §4 |
| 2026-11-30 | T16 round 2 (`run-20261130-002624-review`, gpt-6.2-sol, model verified): ACCEPT-WITH-CORRECTIONS; three record corrections recorded in decision.md. The cursor-editor question stays a BOUNDARY. | Sol / Opus | T16 decision.md |
| 2026-11-30 | T16b started (Grok, -Ghidra -OmEmu, at most eight starts): static 0x8003 widget handler write paths; storage-range watch on 0x5b82 from an absent NVRAM file; seeded trial with the Partial Color route. | Opus | T16b brief.md |
| 2026-11-30 | T16b ACCEPTED-WITH-CORRECTIONS (`run-20261130-024634-review`, gpt-6.2-sol, model verified): storage at 0x62920CA6 (M +0x5a6); no write to it on the full art route, alone or with profile A seeded; sampled 0x8003 widget graph reaches no settings writer; corrections recorded in decision.md. Cursor-editor item kept as a pre-hardware gate with the safe-failure note. | Grok / Sol / Opus | T16b decision.md |
| 2026-11-30 | T17 started (Grok, -Ghidra -OmEmu, at most eight starts): custom zones C1–C4 and the step 0x5871, stock vs AF-ON profile. | Opus | T17 brief.md |
| 2026-11-30 | T17 run (run-20261130-030244): C1–C4 map confirmed (zones 6–9, sizes 0x1dd1[2–9], availability 0x5a11[5–8], one shared step 0x5871); four in-session stores and AF-ON presses confirmed. Sol REJECT (run-20261130-050549-review): stock control not native/passthrough; per-record reopens and the C3 size edit missing; position claim overstated. New: AF-ON editing of C1 writes the live shooting step. Correction round with up to six starts. | Grok / Sol / Opus | T17 brief §4 |
| 2026-11-30 | T17 correction run (`run-20261130-052016`, six starts) ACCEPT-WITH-CORRECTIONS (`run-20261130-072122-review`, gpt-6.2-sol, model verified): four reopens like stock; C3 step trial at 3,3 on both axes; stock C3 size edit leaves the profile at 3×3; C1 selection in the AF-ON editor writes the live step 1,1 (as stock). Three report corrections and three design points recorded in decision.md. | Grok / Sol / Opus | T17 decision.md |
| 2026-11-30 | T18 started (Grok, -Ghidra -OmEmu, at most eight starts): outside-window 0x1dd1/0x1e01 reads in AF-ON sessions; unavailable profile zone. | Opus | T18 brief.md |
| 2026-11-30 | T18 run (`run-20261130-073639`, three starts) REJECT (`run-20261130-093403-review`, gpt-6.2-sol, model verified): outside-window counts reproduce T13d (writer called from the overlay); converter returns the profile size after a live C3 size edit; but post-release snapshots were compared with T17's down edge, the K1e stock availability control is missing, setter capture was replaced by the hook. Logged AF-ON writer events show the saved profile (19,0,7,0,3,0,3). Correction round (up to five starts). | Grok / Sol / Opus | T18 brief.md §4 |
| 2026-11-30 | T18 correction run (`run-20261130-094730`, two starts) REJECT (`run-20261130-113701-review`, gpt-6.2-sol, model verified): claims 1, 2, 5–17 confirmed; rejection on the re-enable comparison, the inherited save witness and record errors. Closed after the one correction round; findings established, corrections and leftovers recorded in decision.md. | Grok / Sol / Opus | T18 decision.md |
| 2026-11-30 | T19 started (Grok, -Ghidra -OmEmu, at most six starts): settings save/load and backups vs 0x5b82. | Opus | T19 brief.md |
| 2026-11-30 | T19 ACCEPT-WITH-CORRECTIONS (`run-20261130-134730-review`, gpt-6.2-sol, model verified; static, zero emulator starts): myset backup/restore via OI.Share CGI and PTP 0x9700/0x9703 is a text list of UI ids (types 1–5); 0x5b82 ids absent; restore uses the per-index mapped setter only (inspected writers). Five corrections and design point 5 recorded in decision.md. | Grok / Sol / Opus | T19 decision.md |
| 2026-11-30 | T20 started (Grok, -Ghidra -OmEmu, static first, at most four starts): Q7 option (b) feasibility. | Opus | T20 brief.md |
| 2026-11-30 | T20 ACCEPT-WITH-CORRECTIONS (`run-20261130-155500-review`, gpt-6.2-sol, model verified): registry walk and raw checksummed M/E load confirmed; profile A in the bank-7 tail survived a save and a second session; five corrections recorded in decision.md. Q7 stays (a); (b) evidence for the owner summary. | Grok / Sol / Opus | T20 decision.md |
| 2026-11-30 | T21 started (Grok, -OmEmu, at most five starts): re-enable press at held edges; Initialize All Settings on the bank-7 tail. | Opus | T21 brief.md |
| 2026-11-30 | T21 run (`run-20261130-161124`, five starts): bank-7 tail and 0x5b82 unchanged across Initialize All Settings (witness 0x8b54[163] reset); stock S1 restores C3 after re-enable; candidate re-enabled-on-C3 edges not obtained. Sol review `run-20261130-183044-review` incomplete (Codex usage limit, reset 21:57); rerun queued, no credits bought. | Grok / Opus | T21 run, NOTE-INCOMPLETE.txt |
| 2026-11-30 | T22 started (Grok, -Ghidra, static only): native packaging layout pass. | Opus | T22 brief.md |
| 2026-11-30 | T22 run (`run-20261130-184036`, static): 3,262-row overlay and the 3,617-row archive conflict at 925 shared addresses; added code estimated 870–1,712 bytes against scattered free space. T21 Sol rerun `run-20261130-220459-review` (model verified): REJECT on missing reselected-zone edges and record gaps; findings confirmed. T21 CLOSED without a correction round (decision explains). | Grok / Sol / Opus | T22 run; T21 decision.md |
| 2026-11-30 | T22 Sol `run-20261130-221205-review` (model verified): REJECT (inventory incomplete; `0x60a8f70b` misread; installer baselines conflated; capacity per placement missing). The run's isolation flag was the coordinator's T21 decision write during the review (NOTE-ISOLATION.txt). T22 correction round started. | Sol / Opus | T22 review; brief §4 |
| 2026-12-01 | T22 correction run `run-20261201-005434` (static) and Sol round 2 `run-20261201-023634-review` (model verified): REJECT; claims 1–8 confirmed, lifecycle inventory and code subtotal still incomplete. T22 CLOSED, findings established. Pre-hardware owner summary published as a private Artifact; owner reply pending. | Grok / Sol / Opus | T22 decision.md |
| 2026-12-01 | T23 started (Grok, -Ghidra, static only): candidate code space, `0x216` binding readers, section-7 loader. | Opus | T23 brief.md |
| 2026-12-01 | T23 run `run-20261201-025509` (static) and Sol `run-20261201-044906-review` (model verified): REJECT (run count, caller census, loader attribution); claims 2 and 4 confirmed. T23 CLOSED without a correction round: corrections narrow but do not reverse the result, and closure needs hardware-side evidence. | Grok / Sol / Opus | T23 decision.md |
| 2026-12-01 | Owner reply to the pre-hardware summary: behaviour choices 1–4 accepted on condition the AF-ON editor offers the stock targets (verified: T15 run 11 z0–z5 pass); Q7 stays (a), (b) future if evidence supports it; touch input to be added to OM-Emu to close the cursor-editor gate; Q1 rehearsal run; Q2 two cloud copies. | Owner / Opus | OWNER-2026-12-01/decision-owner.md |
| 2026-12-01 | T24 started (Grok, -Ghidra -OmEmu, at most four starts, OM-Emu unchanged): E147 touch model scope and cursor-editor entry. | Opus | T24 brief.md |
| 2026-12-01 | T24 closed: Sol ACCEPT-WITH-CORRECTIONS (semaphore signalled by the task; three serial flags; orientation at 0x501f26d7; app_touch forwarding); corrections adopted in the decision, no Grok round. | Opus | T24 decision.md |
| 2026-12-01 | Owner addendum applied: items 6 (position link; own point when standard is All) and 7 (quick move: arrows while AF-ON held) to the owner decision and FEATURE-SPEC. | Opus | OWNER-2026-12-01 |
| 2026-12-01 | E147 touch implemented in a separate OM-Emu copy `tooling/om-emu-touch` (models touch on; run.mjs Windows path fix; test_touch E147 case). Orchestration: -OmEmuTouch switch (New-TaskWorkspace, Invoke-Grok, Invoke-Sol audit copies), Snapshot skips its .git, Test-Pins checks its pin. Patch archived in tasks/T27. | Opus | T27 om-emu-touch.patch |
| 2026-12-01 | T27 started (Grok, -OmEmu -OmEmuTouch, at most ten starts): touch check, key regression, editor location and writes. | Opus | T27 brief.md |
| 2026-12-01 | T27 run complete (8 starts): touchSession 7/7 on E147; tree diff exactly the three-file change; key route identical touch on/off; profile A seed survives (CRC 0xa237); editors 2017/2031/2034 still not entered (no candidate tap opens them). To Sol review. | Grok | T27 run-20261201-200054 |
| 2026-12-01 | Test-ArchiveSync: one batched `git hash-object --stdin-paths` (list file via cmd redirection; a PowerShell 5.1 pipe prepends a BOM) instead of one process per file; 58 s instead of over an hour, same report. | Opus | orchestration/Test-ArchiveSync.ps1 |
| 2026-12-01 | T27 closed: Sol ACCEPT-WITH-CORRECTIONS (A: comment and icon-specific assertion; B: records). Opus made A as r2 (test_touch ICON_RECT, 8/8), re-pinned om-emu-touch (`1b2a2dea…65e1`) in New-TaskWorkspace and Test-Pins, patch r2 archived. | Opus | T27 decision.md |
| 2026-12-01 | T27b started (Grok, -OmEmu -OmEmuTouch, at most eight starts). | Opus | T27b brief.md |
| 2026-12-01 | T27b closed: Sol ACCEPT-WITH-CORRECTIONS (Add Effects coverage, five Fn controls rejected as unwired, write window to last sample); BOUNDARY open; new emulator gaps: `[66]` blank frame on a live-view tap, drag fault at 0x60213c95. | Opus | T27b decision.md |
| 2026-12-01 | T25 and T26 started together (Grok, -Ghidra -OmEmu). | Opus | T25, T26 brief.md |
| 2026-12-02 | T25 and T26 round 1: Sol REJECT for both (corrections that affect the design and packaging conclusions); one correction round each, run concurrently (T25 up to four further starts). | Opus | T25, T26 brief §4 |
| 2026-12-02 | T25 round 2: Sol REJECT; closed with findings established (arrow path, held-arrow non-delivery, one live index through All, codec room); open: held-arrow dispatch, S1 publication from the shooting screen, selector bypass via UI 0x2c/0x3b69. | Opus | T25 decision.md |
| 2026-12-02 | T26 round 2: Sol ACCEPT-WITH-CORRECTIONS; closed. Section-10 extension is the leading packaging route; fill-before-copy order and the 0x60045f44 region dependency recorded; Caduceus §5 historical E147 updater acceptance noted. | Opus | T26 decision.md |
| 2026-12-02 | T28 started (Grok, -Ghidra -OmEmu): the upstream arrow path and hook sites for quick move (T25 open items). | Opus | T28 brief.md |
| 2026-12-02 | T28 round 1: Sol REJECT (held-arrow gate unlocated; 0x6108166e attribution unsupported; hook-site spans and encodings); confirmed: event-map arrow mappings, sendEvent wrapper callers, S1 publication from shooting in K1e. Correction round started. | Opus | T28 brief §4 |
| 2026-12-02 | T28 round 2: Sol REJECT on completeness (application handoff, write inventory); CONFIRMED the held-arrow stop at the sendEvent wrapper (*A1 == 1, all eight trials) and the hook-site spans; closed with findings established. | Opus | T28 decision.md |
| 2026-12-02 | T29 prototype recorded: quick move (claim at 0x61081e41/0x61081e59 while owner 2; step 0x5871; 39x27 grid edge stop; republish via applyWriter) and the position link (standard 0x88b2[0] with own zone unless standard kind is All). Unlinked and linked scratch sessions behave as owner items 6–7. Three recommended behaviour defaults recorded. | Opus | T29 design.md |
| 2026-12-02 | T29 reproduction started (Grok, -OmEmu, run-only): unlinked, linked, stock control. | Opus | T29 brief.md |
| 2026-12-02 | T29 closed. Reproduction byte-identical; stock control matches T28. Sol A: ACCEPT-WITH-CORRECTIONS (0x5871 axes swapped, writer unset check, stale cache/hold, logging) — fixed in prototype r2, re-run identical with 44/8 claim rows logged. Sol B: REJECT (claim triples not saved in the reproduction; manifest gaps), recorded. | Opus | T29 decision.md |
| 2026-12-02 | T30 started (Opus development): codec v4 adds the position-link bit in the first CRC-covered pad bit; v3 records decode with link false; 28/28 pure tests. | Opus | T30 README |
| 2026-12-02 | T31 started (Grok, -Ghidra -OmEmu): the menu-row recipe for the position-link setting. | Opus | T31 brief.md |
| 2026-12-02 | T31 run 20261202-060356 interrupted (session ended mid-run; no exit status). Recovered: unlock clean (0 missing rules), recovery isolation audit 0 violations; work kept as work-unaudited (not evidence); workspace set aside; T31 rerun from a fresh workspace. | Opus | T31 run NOTE-INTERRUPTED.txt |
| 2026-12-02 | T31 closed (rerun reviewed): Position Link row recipe — UI 0x3D70 (unused in inspected maps), donor UI 0x50 Off/On faces, 328-byte layout at 0x60322730, link = codec v4 bit 180; corrections (368-byte full recipe incl. profile head; mapped-zero chooser risk; v4 link through every load/store) carried into T30. | Opus | T31 decision.md |
| 2026-12-02 | T30 dev: Position Link row 0x3D70 built in the emulator (session_v6dev): four rows draw, Off via the getter branch; OK opens the editor id's screen (0x20A/0x1E5/0x1E7/0x1E8 are stock screens; 0x1E6 is the zone chooser). T32 started to find a free chooser editor id. | Opus | T30 README, T32 brief.md |
| 2026-12-02 | T32 closed: the screen is chosen by binding word +12 (0x42 = generic chooser), not the editor id. T30 dev: the Position Link row works in the emulator (editor 0x20A, binding +12 0x42): Off/On chooser opens, On commits, row shows On, seeded store decodes codec v4 link true. Label/help remain owner text (placeholders). | Opus | T32 decision.md, T30 README |
| 2026-12-02 | T30 dev: link round trip — stored v4 record restores link true on load (seeded profile); without a profile the link is RAM-only (design point noted). | Opus | T30 README |
| 2026-12-02 | T30 dev edge cases: claiming a held press that arrives in open-editor mode (*A1 0x9f/0xaf: standard All, or after AF-ON over the open direct screen) desyncs the arrow-mode producer — the next free arrow sends 0x900a to the shooting screen and is ignored. Ordinary held presses (*A1 1) unaffected; regressions identical. T33 to find the producer. | Opus | T30 dev/edge/README.md |
| 2026-12-02 | T33 closed: FUN_610b43f9 commits the open-editor arrow mode before the wrapper claim. T30 dev fix (option 1): skip its arrow call site 0x610a2553 while AF-ON is held — edge sequence fixed (free Right works after a claimed press), regressions identical. | Opus | T33 decision.md |
| 2026-12-02 | T30 dev: a quick-moved AF-ON own point is stored (v4 record landscape 403) and reloads; with the link On the held arrow moves the shared standard point instead. | Opus | T30 README |
| 2026-12-03 | T34 started (Grok, -Ghidra -OmEmu): quick move vs stock at zone edges, unequal steps, portrait banks. | Opus | T34 brief.md |
| 2026-12-03 | T34 closed. T30 dev fixes: quick move now refreshes the portrait bank, uses the moved zone's own step (C1–C4 profile steps), and applies stock's preset outer-ring bound; checked with T34's driver and the regressions. | Opus | T34 decision.md |
| 2026-12-03 | T35 started: the consolidated dev bundle (hook vs v14 225-line diff, session vs v5, codec v4 vs v3) reproduced by Grok and code-reviewed by Sol before the sealed v29 harness. | Opus | T35 brief.md |
| 2026-12-03 | T35 closed: consolidated quick-move/link/row build reproduced and accepted as the development baseline. A1 (reload-settle conflict, hold epoch) fixed in dev; A2/A3 (open acceptance cases; replace dev-only wiring; owner label/help) carried to the sealed v29 harness. | Opus | T35 decision.md |
| 2026-12-03 | T30: v29 modules with explicit wiring (afon_hooks_v15, session_v6, codec_v4) replace the dev env switches and globals (T35 A3); checked equal to the dev runs. Awaiting the owner's row label/help and the link-before-profile choice. | Opus | T30 README |
| 2026-12-03 | T30: v29 acceptance plan drafted (R1–R14 → sessions), to go to Sol before the harness code is built. | Opus | T30 v29/PLAN.md |
| 2026-12-03 | Owner decisions ([OWNER-2026-12-03](tasks/OWNER-2026-12-03/decision-owner.md)): row label "AF-ON Position Link" and help text accepted; link On with no profile creates the profile — built in afon_hooks_v15 (no-profile run stores v4 link true, reload true). The strings need resource work (T36). | Owner / Opus | OWNER-2026-12-03 |
| 2026-12-03 | T30: the owner's row label and help show in the emulator by GetString substitution (strings in the section-10 gap); chooser title still the donor's (needs a face-table entry). T36 review run interrupted (empty record, noted) and rerun. | Opus | T30 README |
| 2026-12-03 | T36 closed (review rerun after an interruption): GetString lookup and both string routes established as candidates; substitution built for the row label and help. T37 started for the chooser title. | Opus | T36 decision.md |
| 2026-12-05 | T37 run 20261203-055855 interrupted by a session end before any output. Recovered: unlock clean, recovery isolation audit 0 violations; workspace set aside; T37 rerun. | Opus | T37 run NOTE-INTERRUPTED.txt |
| 2026-12-05 | Owner paused development for an external prior-art audit (tasks/X0-external-audit/owner-instructions.md). Opus fetched 36 repositories (+54 fork remotes) read-only into C:/Dev/OM3-external with a manifest and precomputed git data; added -External (read-only junction) to the orchestration; X1–X3 launched concurrently. T37 run complete, review deferred. | Owner / Opus | X0 PLAN.md |
| 2026-12-05 | X1–X3 closed (Sol ACCEPT-WITH-CORRECTIONS each): no external project implements our AF-ON features; all open items continue, with probe-design constraints (Caduceus OM-3 section-6 raise, 4 KB margin, section-ready check, .ext1 at 0x6031e920 overlaps our section-1 tail) and leads (E147 install record in fork Ax72864; E-P7 half-press loader; EPM2Mod settings-bank save). X4 started; X5 consolidation queued. | Opus | X1–X3 decisions |
| 2026-12-05 | X4 closed (Sol ACCEPT-WITH-CORRECTIONS): OMKit is E148-only; firsthand OM-3 camera notes (camera-stuff) show unloaded-gap RAM is not 0xff and a raised section-6 end loads; section 10 unmeasured. X5 consolidation started. | Opus | X4 decision |
| 2026-12-05 | External audit concluded: X5 knowledge base published to external-research/ (ERRATA lists Sol round-2 record items); standing pre-research gate adopted. Development resumes. | Opus | X0 decision |
| 2026-12-05 | T37 closed (Sol ACCEPT-WITH-CORRECTIONS): the chooser title is the face record +4 stored to the chooser at 0x611f7f6a. T30 dev: a title-only override (rewrite after the store, parent UI 0x3D70 only) shows "AF-ON Position Link"; the row now shows the owner's label, title and help. EVF Auto Switch regression added to v29 R8. | Opus | T37 decision, T30 README |
| 2026-12-05 | T38 started: v29 plan-to-harness mapping (Grok, static) for Sol's plan review before the harness code is built. | Opus | T38 brief.md |
| 2026-12-05 | T38 closed: v29 plan rewritten as v2 (exact deltas, matched stock controls, no-vacuous-pass witnesses, v29-only qmrec records keeping run-4 rows identical, v4 relation cascade, new ops plantRecord/settle/menuWalkTo/setupSDCAF, R14 policy). Policies: linked move uses the standard zone step; link cache refreshes per publication; 0x3D70 mapped key stock 0. Next: build v29. | Opus | T38 decision, PLAN v2 |
| 2026-12-05 | v29 build: relations_t29_v1, exec_v23 (qmrec), real_v25 archived. T39 started: the C-AF cell and a Subject Detect + C-AF setup for R12 (no recorded AF-mode cell). | Opus | T39 brief.md |
| 2026-12-05 | T39 closed: Subject Detect is 0x1e71[0] (Human 6); AF mode 0xc021 (stills indicator follows index 2). Direct writes are not menu-equivalent (Human commit resets setter-only C-AF), so R12 uses the stock menu sequence with six pre-action assertions in both arms. | Opus | T39 decision |
| 2026-12-05 | v29 session design drafted (v29/SESSIONS.md: v29Check kinds, ~25 sessions, stock controls first). Decided: link only via the row; the one-settle epoch case is unreachable through key delivery (every key edge settles), so unit test + BOUNDARY. T40 started (Grok static check, then Sol design review). | Opus | SESSIONS.md, T40 brief |
| 2026-12-05 | T40 closed: Sol rejected session draft 1 (witnesses too weak, impossible drop sequences, unmatched controls). Draft 2: moves judged on arrow-down; exact mirror/live/consumer expectations from stock references; row-id, chooser and producer witnesses; drop paths via test_v30 + BOUNDARY (PLAN R5 amended); R10 store without legacy change. | Opus | T40 decision, SESSIONS draft 2 |
| 2026-12-05 | T41 closed: draft 2 rejected (stock setKey seeds do not publish; editor overrides them; C2-C4 unreachable with 0x5a11[5]; 0x2c not settable; T33 skip not active in probe). Adopted reads: row ids, chooser identity, EVF drawn help + 0x4671[0]. T42 started to find publishing stock routes and the consumer layout. | Opus | T41 decision, T42 brief |
| 2026-12-05 | T42 closed. Consumer layout and stock editor route established; Opus dev runs show AF-ON publishes on the harness bring-up (q93), the T33 skip is active on the T30 edge route (b)+(c) (one mode-skip, 403->406), and the Position Link chooser reopens on the committed value (On, then Off; no defect). Design moves to code for Sol review. | Opus | T42 decision, dev/t42-followup |
| 2026-12-06 | v29 build: v29Check wired (plan_v16 validation incl. earlier-ref rule; exec_v23 judgeV29), relations_v29_v1 kinds move/noMove/skip/free/cells with T42-layout consumer checks, grid_v29. First session v-q-holds (R1 Right, R5 a/b/orphan, active T33 skip) passes in a DEV run through exec_v23+real_v25: 93 relations, 0 failed (dev/v29-d2). | Opus | v29/build, dev/v29-d2 |
| 2026-12-06 | v29 dev runs: v-q-steps (R1/R3: C1-C4 distinct unequal pairs and preset Mid, four directions) 516 relations, 0 failed; v-q-pose (R4: first move after EXIF 6 moves bank 4, EXIF 8 bank 2) 72 relations, 0 failed. | Opus | dev/v29-d3, dev/v29-d4 |
| 2026-12-06 | v29: v-p-link (R6/R7; link On via the row by keys, since OM-Emu menu walk does not model the added row; linkPub/linkAll; linked-All own-point moves; retained and changed standard point; linked move of the shared point). Test mirrors now built on FACTORY_HALF (an all-0xff base is not storable: codec v4 RangeError). Dev run d6, four v29 sessions together: 872 relations, 0 failed. | Opus | dev/v29-d6 |
| 2026-12-06 | v29: persistence sessions (R9 save/open, R10 planted v3 record -> link Off, v4 stores keep every legacy field, reopen v4; R11 link On creates the profile equal to the T8b FACTORY_HALF literal, reopen). Row walk now restores the menu cursors (the T15 save path assumes them). Dev run d7: 443 relations, 0 failed. | Opus | dev/v29-d7 |
| 2026-12-06 | v29: row sessions v-p-row (policy, stock mapped getter) and v-p-row-map (R14 control): row ids 0x086A/0x086B/0x3D6F/0x3D70 from the firmware table; chooser parent/title/help; On/Off commits stored; reopened highlight by the rendered box colour; EVF Auto Switch keeps title 0x0CAC, help 0x063D/0x0CB0 and value 0x4671[0] 1->0->1. Dev run d8: 236 relations, 0 failed; the R14 policy passes. Fixed along the way: a probe on the T37 hook address displaced the title hook (probe moved to 0x611f7f70). | Opus | dev/v29-d8 |
| 2026-12-06 | v29: all twelve sessions together pass (dev d9, 1563 relations). R12: Subject Detect Human hits the OM-Emu CPU3 boundary at the first AF-ON release in both the candidate and the K2 control (d11/d12, as T5), so R12 runs with C-AF and SD Off (v-p-caf/v-k-caf, 189 relations, d13); the harness bring-up uses 0xc021[0]/public 25, not T39's index 2/public 536. PLAN R12 amended. | Opus | dev/v29-d9..d13, PLAN |
| 2026-12-06 | v29 R12 producer comparison (dev d14, 219 relations): FUN_61086a44 entries equal to the K2 control at every op except the T33 skip op (candidate 0, control 1); _DAT_62b7f9b8 0 throughout in both arms. The v29 sessions joined the identity order after the T15 list (controls first); plan validation clean. | Opus | dev/v29-d14 |
| 2026-12-06 | v29 R2 edges (v-q-edges, dev d15): 704 relations, 0 failed. Each preset (step 3,3) moves onto and stops at columns 1/37 and rows 1/25, the observed Small and Large ring rewrites land on the ring, C1 (step 1,1) reaches columns 0/38 and rows 0/26; all equal the T34/T42 stock stops. | Opus | dev/v29-d15 |
| 2026-12-06 | v29 R13 regression (dev d16, 163 relations): with link Off and AF-ON never pressed, free arrows, the direct screen and the 1-4.AF pages equal genuine stock; S1 (and the consumer it leaves) equals the K2 control, since the accepted T8 overlay publishes the live zone on S1 where genuine stock does not; the AF Button page adds exactly the two rows and the Off value. | Opus | dev/v29-d16 |
| 2026-12-06 | v29 R4 bypass (dev d17, 76 relations): with 0x3b69 at 0 and 1 under EXIF 6, the K2 control and the candidate move the same bank (4). 0x2c cases and change-bank selection recorded OPEN (0x2c takes no write, T41). Sessions written for every R item; next: the authenticated chain (run/launch/freeze/exitcheck) and test_v30, then Sol code review. | Opus | dev/v29-d17, PLAN R4 |
| 2026-12-06 | v29 chain generated: fake_v19 (toy store codec v4), run_v29, launch_v29 (v29 plan names), exitcheck_v29 (v29 load set; v28 chain forbidden), make_freeze_v29; exec_v23 runs v29 sessions real-only and lists them in fake/capture completions. Fake identity smoke (dev): 3214 relations, 0 failed, 20 v29 sessions listed real-only. Next: test_v30, then the Sol code review. | Opus | v29/build |
| 2026-12-06 | test_v30 written: drop paths (hold-ended, earlier-hold, record-reloaded) through the production settle wrapper in a controlled lab, grid, fixtures, positive and negative cases for the check kinds, plan validation: 11/11 pass. T43 started (Grok assembly and non-emulator checks, then the Sol code review). | Opus | test_v30, T43 brief |
| 2026-12-06 | T43 closed: Sol rejected the v29 code (launcher would refuse capture; witness gaps; untyped checks; build not replayable). Boundaries/OPEN cases and the R13 split accepted. Work items W1 entry points, W2 witnesses, W3 typing/negatives, W4 reproducible replay, W5 records. | Opus | T43 decision |
| 2026-12-06 | v29 W1 done: plan_v16 sessionsFor/expectedOpsFor/realOnlyPlan are the single mode-aware source for exec, launcher and exit check; launcher refuses real-only plans in fake/capture (exit 2); make_freeze captures only T15 plans. Exercised: freeze built (733 files), pinned fake launches of identity/persist/proof pass, refusals confirmed. test_v30 12/12; replay 17/17. | Opus | dev/w1-launch |
| 2026-12-06 | v29 W3 done: typed schema per check kind (empty/unknown/mistyped/misreferenced refused), exact event identity and counts, release and fresh-chooser witnesses, store record = cells, independent profile reader, T15 stores link false, confirm budget restored on failure (withConfirmBudget). test_v30 15/15; all 20 v29 sessions pass under W3 in dev runs d18-d20; replay 17/17. | Opus | dev/v29-d18..d20 |
| 2026-12-06 | v29 W2 R7: matched K2 arm (v-k-r7/v-q-r7, dev d23, 115 relations). The linked move does not write the working copy 0x8b54[1338]; the next free Right converges (532) and S1 equals the control. Accepted under the PLAN R7 rule; a menu-entry editor path is left for the hardware stage. | Opus | dev/v29-d22..d23, PLAN R7 |
| 2026-12-06 | v29 W2: start readbacks and the full consumer from the T42 layout (moves and the AF-ON-up standard publication; dev d24, 804 relations); matched edge pair v-k-edges/v-q-edgem (dev d25, 243 relations: the candidate stops equal the K2 control along all four edges). | Opus | dev/v29-d24..d25 |
| 2026-12-06 | v29 W2 done and W5: R7 K2 arm, matched edges, full consumer, Small->Mid, full texts, stock EVF route, K2 page, linkSet/factory/planted, store compare (save session restructured after the compare caught the direct standard setup), R12 s1Std, boundaries in completions. All v29 sessions pass in dev (d26-d29); test_v30 16/16; replay 17/17; freeze and fake launches pass. T44 started. | Opus | dev/v29-d26..d29, w2-launch |
| 2026-12-06 | T44 closed: second code review REJECT. Blocking: v29-persist omits p-k2-save (its storeCompare control). Accepted: replay, R7/R9/R12 amendments, boundaries. Work items W6 structure (plan dependency closure, mode-aware commits, real-only from the plan), W7 witnesses, W8 evidence rules. | Opus | T44 decision |
| 2026-12-06 | v29 W6 (plan dependency closure in validatePlans; v29-persist gains p-k2-save; mode-aware commit coverage; real-only from plan_v16, plans with only control dependencies count as real-only) and W8 (cells shapes, exact link-cache sequence, bankMatch publication, the hook store record for stored, chooser on screen, gate commit refusal test). test_v30 18/18; replay 17/17. | Opus | v29/build |
| 2026-12-06 | v29 W7 done: byte +9 from 0x1e01, pre-move mirror, edge start readbacks, matched edge arms for every zone (dial-selected on K2), standardZone, R5 K2 holds arm and orphan pair, R7 liveMatch, EVF texts, sealed page title band (pk2-sv-nav2-up), R10 literal v3 load, R12 decisive producer pair. PLAN route/fixture amendments recorded. All v29 sessions: 6224 relations, 0 failed (dev d32); test_v30 19/19; replay 17/17. T45 started. | Opus | dev/v29-d30..d32, PLAN |
| 2026-12-06 | v29 W9: launcher refusal from plan_v16 (literal removed; tested on v29-persist), native release witness (wrapper probe), freeDelta, R7 write orders (setter probe at 0x60063432), rowLabel, EVF string success, zero-delta and conflict refusals, PLAN R12/R13 and acceptance conditions. New R5 orphan BOUNDARY: OM-Emu posts nothing for an up edge of an unpressed key. All v29: 6283 relations (dev d34); test_v30 20/20. T46 started. | Opus | dev/v29-d33..d34, PLAN |
| 2026-12-06 | v29 W10: edge starts on both arms incl. Small (mirror zone + edgeMatch at AF-ON down), R13 extras bound to row records (rowLabels, bindRows), EVF uiMatch open/closed and closed kind, integer producer counts, isolated cache negatives; SESSIONS.md draft 3 generated from plan_v16. All v29: 6304 relations (dev d36); test_v30 20/20. T47 started. | Opus | dev/v29-d35..d36, SESSIONS |
| 2026-12-06 | v29 W11: dialled K2 starts read back (529), positive EVF closure (frame, no chooser, menu, row visible), bindRows record order, missing-count negative; PLAN boundary order; SESSIONS as-built requirements. All v29: 6323 relations (dev d37); test_v30 21/21. T48 started. | Opus | dev/v29-d37 |
| 2026-12-06 | v29 W12: positive EVF closure (list highlight on the row, sibling row drawn, frame, no chooser, menu); PLAN R5 and R9-R13 rewritten normative as built; SESSIONS release rule. All v29: 6329 relations (dev d39); test_v30 21/21. T49 started. | Opus | dev/v29-d38..d39, PLAN |
| 2026-12-06 | T49 closed: Sol ACCEPTED the v29 harness code (seventh review). Next: T50, the v29 acceptance run (Grok, real mode): real identity with the authenticated run-4 regression, the 15 real reproductions, boundaries in each completion, test_v30 and the replay. | Opus | T49 decision |
| 2026-12-06 | T50 closed: v29 emulator acceptance ACCEPTED by Sol (all five conditions; report/manifest corrections only). Identity t50-identity 3825/3825, 9482 relations 0 failed, run-4 436 rows equal, 15 reproductions valid. Remaining: OPEN R4, OPEN R7, Subject Detect Human: owner hardware stage, awaiting owner approval. | Opus | T50 decision |
| 2026-12-06 | Owner: "I approve the camera stage plan" (approval to write and review the plan; no camera operation). T51 started: plan draft (Part A stock stage-2 G4 observations; Part B gates; Part C stage-7 cases). | Owner / Opus | T51 plan-draft.md |

## 12. Session resumption checklist (Opus)

1. If `C:\Dev\OM3-tasks\.research-lock.json` exists, a run was interrupted: unlock (Â§9), then
   inspect that task's record.
2. Read this file, then the `STATUS` and latest `decision.md` of every task that is not CLOSED.
3. `orchestration\Test-Pins.ps1` and `orchestration\Test-ArchiveSync.ps1`; fix before delegating.
4. `git -C contribution status`; `git -C C:\Dev\OM3-worktrees\archive status`.
5. Continue from Â§1. Reassess the whole project only if a check fails or the owner asks.
