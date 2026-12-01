# T22: native packaging layout pass for the AF-ON feature (static)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-30 · Workspace: `ref\` (research tree), `inputs\`, `projects\` (Ghidra), `om-emu\` (read only)

## 0. Context and rules

**Why this task exists.** The AF-ON feature is accepted on the emulator (T15 close, T17–T21) as an EMULATOR-ONLY
prototype: overlays, the run-11 hook (`afon_hooks_v14`), the page-27 menu row and action record, the face table, the
display change, and codec v3 storage in the unnamed words of `0x5b82` (Q7 (a)). T4 (accepted, 19 Nov) and T4b found
that a native build needs a **layout pass**: the AF-ON payload and the archived installer cannot both use the
section-1 owned span and its holes as drawn; the installer, stubs, node publication and I-cache work are unsized; the
section-4 tail has 43 bytes left; and three questions are open (duplicate `0x216` record reuse, install order on
hardware, the section-7 compression contradiction with `HARDWARE-STAGE0-RECORD.md` Finding 2). Nothing has been
reconciled since. This task produces the inventory and the layout, with sizes and open risks. It builds nothing.

Read these first:
- `ref\tasks\T4-afon-packaging\decision.md`, `ref\tasks\T4b-afon-boot-order\decision.md`, and
  `ref\analysis\button-af\readiness\t4-afon-packaging\README.md`, `t4b-afon-boot-order\`;
- `ref\HARDWARE-STAGE0-RECORD.md` (Finding 2), `ref\HARDWARE-STAGE1-2-LOG.md`, and the archived installer records
  (`ref\analysis\button-af\readiness\consolidated-installer1`–`5`);
- `ref\tasks\T15-afon-persistence-stage\decision-close.md` and the run-11 harness
  `ref\tasks\T15-afon-persistence-stage\run-20261129-113702\work\harness\` (`afon_hooks_v14.mjs`, `codec_v3.mjs`,
  `session_v5.mjs`, `plan_v15.mjs`): what the prototype hooks, overlays and plants;
- the readiness folders for the accepted prototype parts: `t3-afon-zone-row`, `t5-afon-button-handoff`,
  `t6-afon-target-size-position`, `t7-orientation-producer`, `t8d-afon-target-record`, `t9d-afon-display-size`,
  `t10b-afon-profile-codec`, `t13b-afon-core-proof`, `t3m-afon-editor-state-leak`;
- `ref\tasks\T17-custom-zones-and-step\decision.md`, `T18-afon-outside-window-reads\decision.md`,
  `T19-settings-export-import\decision.md`, `T20-new-key-feasibility\decision.md` (behaviour the native form must keep).

**Rules.**
- **Static only.** No emulator starts. Ghidra is read-only (`-readOnly -noanalysis`, via the launcher). Write scripts
  under `work\scripts\`. Do not modify anything under `ref\`, OM-Emu or the harness.
- **Labels.** Use only `STATIC` (file and line, or address) and `INFERRED`. Where a size is estimated rather than
  counted from bytes, say so and say how.
- **Manifest.** Hash every compared source you used, and the brief you ran on.

## 1. Questions

1. **The inventory.** List every change the accepted prototype makes to stock behaviour, one row each: what it does,
   where the prototype does it (hook function and line, overlay file, planted bytes), the native site it needs (address,
   original bytes), and the native form (in-place patch, branch to added code, data record, runtime-installed node,
   table redirect). Include the hook's getter/setter routing, the editor entry/exit and cursor handling (T3m, T15c),
   the AF-ON handoff (T5), the target record and converter answers (T8d, T18), the display change (T9d), orientation
   (T7), codec v3 load/store and its save trigger, the menu row, action record and face table (T3, T4), and any
   emulator-only scaffolding that a native build must **not** carry (say why each is scaffolding).
2. **Sizes.** For each row, the code and data bytes: counted where the prototype's logic is already expressed in
   firmware terms (overlays, records), estimated otherwise (say the basis: for example, instruction count of the
   equivalent hook logic). Add the installer, stubs, node publication and I-cache synchronisation T4 left unsized.
3. **The layout.** Against the archived installer's placement (section-1 owned span, its holes, the 43-byte
   section-4 tail, the reset-head copy): where each row could go, which collide, and what space is left. If the total
   does not fit, say by how much and list the candidates for more space with their evidence and risks (do not choose).
4. **The open questions from T4/T4b**, restated with what this pass adds: duplicate `0x216` reuse (or the alternative
   binding mechanism), install order relative to the descriptor build, first lookup and the settings registry (T20
   correction 4), and section-7 compression. For each: what evidence would close it, and whether that evidence can come
   from static work, the emulator, or only hardware.
5. **Conclusion.** Is a native layout feasible within the known space? What must be decided or proven before a native
   image could be built? Take no decision.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\inventory.md` (questions 1–2, one table), `work\out\layout.md` (questions 3–5).
- `work\evidence-manifest.json`.

## 3. Out of scope

Building or assembling any native code or image; changing the hook, codec, plan, harness or OM-Emu; any acceptance
decision or design choice; hardware.

## 4. Correction round (Opus, after Sol's review `run-20261130-221205-review`: REJECT)

Read Sol's review `ref/tasks/T22-native-layout-pass/run-20261130-221205-review/review.md` first. Keep run 1's records;
write new records under `work/out/r2/` and do not overwrite earlier files. The §0 rules still hold (static only, no
emulator start, Ghidra read-only via the launcher, labels `STATIC` and `INFERRED`, hash every compared source).

Make Sol's required corrections (review §8, with §5's contradictions):
1. **Complete the inventory** (`work/out/r2/inventory.md`). Trace the harness's native responsibilities through entry,
   exit and deferred work. R14: who sets MODE, the direct and size-menu exits, copy-return restoration, the five stock
   snapshots and the two carried values. R13/R18: pose-gate termination on key or dial input, and refresh of both live
   link settings. R15/R19: the settle ordering, and the thirteen-word RAM store versus the stock settings save. For each
   native site give the address and displaced bytes where established, or mark it unresolved. Reconcile T4's
   default-writer site `0x604193ca` with the run-11 routing. Reclassify S3/S5 parts that carry behaviour.
2. **Correct the byte ledger.** `0x60a8f70b` is `99` in both overlays (immediate `0x9fa1` → `0x99a1` via the high byte);
   fix finding 10 and everything derived from it (write a corrected `work/out/r2/sites.txt`). Separate R2's profile byte
   and leading data from the provider lists. Count R10's runtime node apart from Z and identify its existing overlay
   rows (eight zero-valued central-edge rows at `0x6031e9b8`). Do not double count R16/R21 inside R20. Distinguish CSV
   rows, changed bytes (two overlay rows propose the stock byte), reserved spans and runtime writes.
3. **Reconcile the installer baselines.** Name separately: the 3,617-row `proposed-changed-bytes.csv`, the stage-0
   exact 3,612-row proposal, and the older 174-byte installer; use `HARDWARE-STAGE0-RECORD.md` Finding 5 and the
   task-context repair (66-byte ENSURE, 105-byte IRQ installer). Repeat the overlap counts against the 3,612-row CSV.
   Do not describe T4b's stock key-port hook-point executions as installer executions. Budget task-context work, IRQ
   publication, descriptor and bucket ordering, repeat-call safety and runtime data writes; include the editor-copy
   site among runtime instruction patches. Give a supported basis for cache synchronisation or leave its size open.
4. **Capacity per placement** (`work/out/r2/layout.md`). Separate figures for the overlay, the archive and their union
   (Sol: section-1 window 468 / 114 / 70; full section-4 tail 61 / 62 / 61, largest window 43), as exact half-open
   intervals, accounting for occupied spans, the mirror and MODE RAM, contiguity and branch reach. Correct the candidate
   arithmetic (no single listed tail holds the high estimate; the section-5 tail does not hold the low one).
5. **Bound the open questions and the conclusion.** Restore T4/T4b's binding coverage gaps (walks 2 and 3, scans past
   index 151, indexed readers, page 28, editor routes). Keep the stock staged order distinct from actual publication and
   state, per consumer, the evidence that would establish reset order. Keep the settings-registry caveat for a new key
   and the save requirement for the existing key. Keep section-7 transformation, integrity checks and physical order
   open. Conclude only that the two layouts conflict as drawn and a reconciled native layout is not yet established.

Update `work/result.md` and the manifest for the corrected claims, citing the r2 records.
