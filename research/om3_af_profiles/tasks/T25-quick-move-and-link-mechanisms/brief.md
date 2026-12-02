# T25: stock mechanisms for AF-ON quick move and the position link (static, emulator)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-12-01 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** On 2026-12-01 the owner added two functions to the AF-ON feature
(`ref\tasks\OWNER-2026-12-01\decision-owner.md`, items 6 and 7):
- **Quick move.** While AF-ON is held, the arrow pad moves the AF-ON point. When AF-ON is released, the arrows move the
  standard target as stock does.
- **Position link.** A setting links the AF-ON position to the standard target's position. When linked, AF-ON uses its
  own zone type at the standard position. When the standard zone is All, AF-ON uses its own saved point, and quick
  move moves that point.

Before Opus designs either, the stock mechanisms they depend on must be known. This task finds them. It builds and
chooses nothing.

Read these first:
- `ref\analysis\button-af\FEATURE-SPEC.md`; `ref\tasks\OWNER-2026-12-01\decision-owner.md`;
- the position work:
  - `ref\analysis\button-af\readiness\t6-afon-target-size-position\README.md`, with its banks, pose and
    Orientation Linked;
  - `t3m-afon-editor-state-leak\README.md`, with the position copies `0x60379d64`, `0x62953c10`, `0x62954108` and
    object `+0x42`;
  - `t7-orientation-producer\README.md`;
- `ref\tasks\T17-custom-zones-and-step\decision.md` (step `0x5871`, moves of 39/1 and 117/3 units);
- the run-11 harness `ref\tasks\T15-afon-persistence-stage\run-20261129-113702\work\harness\`: `afon_hooks_v14.mjs`
  (mirror, getter routing, owner 2, AF-ON down/up publication), `codec_v3.mjs` (record layout, `USED_BITS`),
  `session_v5.mjs`, `plan_v15.mjs` (`zoneK1eSession`). Import these read-only.

**Rules.**
- **Emulator: at most five emulator process starts in total**, counted as in earlier tasks:
  - count every start, including failed imports; count session opens separately and list dry imports separately;
  - keep `work\out\cmd\ledger.md`;
  - save four raw files per start (command, stdout, stderr, same-shell exit status), and check the exit file is well
    formed;
  - invoke `node26` by name, and keep every script revision.
  Stock controls are run-11's `zoneK1eSession` without the candidate hook, or the stock image. Candidate sessions use
  `afon_hooks_v14` unchanged. Disable the inherited save witness. Instrumentation is passthrough only. Label every
  trial write with its address, bytes and reason.
- **Shooting-screen frames on E147** compose only after setting the still/movie switch to stills and the mode dial
  to P after the open (T27 decision; `test_touch.mjs` `START_SWITCHES`); the ISO Auto readout redraws without input.
  Use the pinned `om-emu` (touch off); touch is not needed for this task.
- **Static.** Ghidra is read-only (`-readOnly -noanalysis`, via the launcher). Write scripts under `work\scripts\`. Do
  not modify OM-Emu, any harness file, or anything under `ref\`.
- **Labels.** Use only `OBSERVED-EMU`, `STATIC` (file and line, or address), and `INFERRED`.
- **Manifest.** Hash every compared source (including the OM-Emu entry points and the launcher) and the brief.

## 1. Questions

1. **Stock arrow move on the shooting screen** (`STATIC` and `OBSERVED-EMU`). On E147 with the stock settings, do the
   arrow keys on the shooting screen move the AF target directly, or only after a selection step? Does a button-function
   setting govern this?
   - Trace the key path from the arrow-key event to the position write: handler, setter, cells and banks written,
     step, and the refresh or publication that updates the displayed target and the consumer record (`0xa33ca384`).
   - Observe one move per direction in a stock K1e session, with Single and with a custom zone: live cells before and
     after, consumer bytes at the next S1 down, and a screenshot.
2. **Arrows while AF-ON is held** (`OBSERVED-EMU`).
   - In a stock session (AF-ON assigned as stock, AF-ON held): what does an arrow press do? Does it move the standard
     target, nothing, or something else? Which handler runs?
   - In a candidate session (`afon_hooks_v14`, AF-ON held, owner 2): the same arrow press. What does it write, and does
     the AF-ON publication change?
   - Report whether the key path can tell that AF-ON is held at the moment of the arrow press (which flag or owner
     byte), with its address.
3. **Position across zone types** (`STATIC` and `OBSERVED-EMU`).
   - Is the position cell one coordinate space for every zone type (All, Single, Small, Cross, Mid, Large, C1–C4)? Or
     is it per zone, or rescaled when the zone changes?
   - In stock, set Single at a non-centre position, then switch the zone to Large, then to All, then back to Single.
     Report the position cells and S1-down consumer bytes at each step.
   - Is the Single position kept while the zone is All? Is it clamped for a larger zone near an edge, and by what code?
4. **Which cell is "the standard position"** (`STATIC`). Name the cell (key, index, bank) the link would read for the
   standard target's position in each pose bank, and how Orientation Linked selects the bank. Does the half-press record
   builder read it directly or through a copy? Note which of the T3m copies are stock state that a linked read would
   have to agree with.
5. **Room for a link flag in the profile** (`STATIC`). From `codec_v3.mjs`: the spare bits in the 26-byte record
   (`USED_BITS` against 208) and the version field. Could a one-bit link flag fit without changing the record size or
   breaking the CRC and the "no profile" fallback? Answer from the file only; do not change the codec.
6. **Conclusion** (`INFERRED`). Map each owner requirement (items 6 and 7) to the stock mechanisms found: what the
   AF-ON side would read, write or intercept; where stock already does the work; and the open questions. Take no design
   decision.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\arrow-path.md` (questions 1–2), `work\out\position.md` (questions 3–4), `work\out\codec-room.md`
  (question 5), `work\out\setup-writes.md`, `work\out\screens\`, `work\out\cmd\`.
- `work\evidence-manifest.json`.

## 3. Out of scope

Designing or implementing quick move or the link; changing the hook, codec, plan, harness or OM-Emu; any acceptance
decision; hardware.

## 4. Correction round (Opus, after Sol's review `run-20261201-235800-review`: REJECT)

Read Sol's review `ref/tasks/T25-quick-move-and-link-mechanisms/run-20261201-235800-review/review.md` first. Keep run
1's records; write new records under `work/out/r2/` and do not overwrite earlier files. The §0 rules hold, with **at
most four further emulator process starts** in this round (ledger continued, four raw files each; keep every script
revision, and preserve the failed run-1 revision if recoverable).

Make Sol's required corrections (review §8, with §5's contradictions):
1. **Arrow path (Q1–Q2).** Trace the event-to-handler path above the two setter wrappers (`0x6041987e`, `0x604193c7`)
   to the arrow dispatcher, and the display and consumer paths, including any button-function gate (`STATIC`, with an
   observation where a start allows). Record each held direction (up, down, left, right) in stock and in the candidate,
   with handler or dispatch evidence for where the press goes. Keep the observed owner value 2 separate from proof that
   the arrow path reads it.
2. **Position and S1-down (Q3).** Capture the consumer at actual S1-down (trace writer entry and consumer stores, not
   samples after both key edges) for Single and C1, and at every stage of a non-centre Single → Large → All → Single
   sequence. Correct the inactive-bank seek, retract the "14 All-seek detents" claim, and rename the mislabelled
   `walk-all` evidence in an index (raw captures unchanged). Establish the edge clamp from code and observation, or
   report where its boundary stays open (size-dependent limits).
3. **Standard-position cell (Q4) and mapping (Q6).** Give the saved/change bank map and the Orientation Linked
   behaviour using T7 (change indices 1/5/3 linked, 1 unlinked) and T8c (saved 0/4/2 linked, 0 unlinked), and the
   `0x1dc1[0]` portrait gate; state which condition selects the path, or leave it open. Preserve the T3m copy roles (the
   three copies affect a later stock edit). Map owner items 6 and 7 explicitly, including the All fallback to the AF-ON
   saved point, quick move of that point, and link resumption. Leave interception and storage decisions open.
4. **Records.** Complete the source manifest; identify `0101` as the emulator's resource block (T27 decision,
   correction B1); complete the setup-write inventory (address, bytes, reason), including inherited setup; account
   separately for both dry attempts.

Update `work/result.md` and the manifest for the corrected claims, citing the r2 records.
