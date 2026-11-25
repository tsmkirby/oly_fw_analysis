# T15a result

1. **Task identifier and brief version used:** T15a-afon-mirror-field-audit, brief version 2026-11-24, including the correction round for Sol's review `ref/tasks/T15a-afon-mirror-field-audit/run-20261124-211033-review/review.md`. Section 0 of `brief.md` was followed. No emulator process was run.

2. **Research baseline used:** Sol's review of this task, the five required corrections. `ref/tasks/T15-afon-persistence-stage/decision-design.md`; Sol's T15 review `ref/tasks/T15-afon-persistence-stage/run-20261124-202803-review/review.md`, claim 4 and required correction 2; design v4 `ref/tasks/T15-afon-persistence-stage/run-20261124-202617-opus-design2/design_v4.md` §1.1 and §5.1. Accepted run 4: `identity.json` and its seal, `session-candidate.jsonl`, `session-zcand.jsonl`, and `harness/afon_hooks_v9.mjs`. Codec `codec_v2.mjs` and `encoding-v2.md`. Factory slots `lib_map_c1.mjs`. Writer, converter, and gate listings under `t8d-afon-target-record/out/`. Display call sites `disasm-thunk-t9d.txt` and `disasm-getfn-t9d.txt`. Layout `profile-layout.md`.

   Sol's review matched the prior round's `brief.md` to SHA-256 `a4217bed0e3eeade62b14d327ac92e8e8df2780e6d657c024d467246f3ef50d0` (3858 bytes in that manifest). This round executed the current `brief.md`, including the correction round. The manifest recomputes it as `6654fcbaa985899f4d2e0f882ee0b2bb22b51974d9f9457a260c6abe8551cb30`. `manifest-in.json` records a third brief hash, `f048dad9ba9e9d5fa429c4bb7b6a7339930e0279e812060086aa50b6979c6166`. Input pins from `ref/PROJECT-STATE.md` §10: decoded main `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`, resource 0106 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`. Run-4 identity `3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748` matches `identity.seal.json`. The container freeze `28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb` was not re-hashed. OM-Emu was not modified and was not launched. The manifest process runs `git -C om-emu rev-parse HEAD` and `git -C om-emu diff --binary HEAD`. The prior pin is head `4e4ec4ef084542a7e30eecce56970c7e09c123c9` and diff `61cd13270e82f9bc5236c36c945783defda4c97a2e99f93b75f11da521877702`. Command 04 records both pin comparisons true.

3. **Work performed:**
   - Read the section 0 documents, the T15a review, `afon_hooks_v9.mjs` through the display hooks, `codec_v2.mjs`, `lib_map_c1.mjs`, the writer, converter, and gate listings, the two display call listings, and the run-4 identity and the two session logs.
   - `node26 work/scripts/audit-mirror.mjs` was executed once with its stdout returned to the console, and once through a shell redirect that transcoded the stream. Those copies are not the filed record. The filed record is `node26 work/scripts/capture.mjs 03 work/scripts/audit-mirror.mjs`. That spawns `node26 work/scripts/audit-mirror.mjs` and attaches the child stdout and stderr to `work/out/cmd/03.out` and `03.err`. `03.exit` is the child status. `03.cmd.txt` is the child command. `03.wrapper.txt` is the spawner's status line.
   - `work/out/cmd/01.*` and `02.*` are the prior round's files. Sol found that the prior `write-manifest.mjs` composed them. They are labeled reconstructed in `work/out/cmd/reconstructed.txt` and in the manifest. This round did not rewrite them. They are not captured stdout, stderr, or exit status. Historical execution of those two commands is unverified.
   - `node26 work/scripts/capture.mjs 04 work/scripts/write-manifest.mjs` spawns the manifest script the same way. `work/out/cmd/04.*` are that child's streams, status, command, and spawner line.
   - `node26 work/scripts/capture.mjs 05 work/scripts/write-manifest.mjs seal` adds command 04's captured files to the manifest. Command 05's capture files are not outputs entries. The manifest file is not an outputs entry.
   - No observation process and no emulator process.

4. **Files examined:** The paths in section 2. Hook addresses: getter `0x60063380`, writer `0x609b3c79` through `0x609b3d6d`, display calls `0x6041935b` and `0x6041a1fb`, reader returns `0x60a8f71c`, `0x60a8f757`, `0x60a8f76e`, `0x60a8f789`. Mirror base `0xa031eeb0`. No new disassembly.

5. **Files created:** `work/scripts/audit-mirror.mjs`, `work/scripts/capture.mjs`, `work/scripts/write-manifest.mjs`, `work/result.md`, `work/evidence-manifest.json`, `work/out/mirror-bytes.csv`, `work/out/gap.md`, `work/out/edit-projections.json`, `work/out/audit-summary.json`, `work/out/cmd/reconstructed.txt`, `work/out/cmd/01.cmd.txt`, `work/out/cmd/01.out`, `work/out/cmd/01.err`, `work/out/cmd/01.exit`, `work/out/cmd/02.cmd.txt`, `work/out/cmd/02.out`, `work/out/cmd/02.err`, `work/out/cmd/02.exit`, `work/out/cmd/03.cmd.txt`, `work/out/cmd/03.out`, `work/out/cmd/03.err`, `work/out/cmd/03.exit`, `work/out/cmd/03.wrapper.txt`, `work/out/cmd/04.cmd.txt`, `work/out/cmd/04.out`, `work/out/cmd/04.err`, `work/out/cmd/04.exit`, `work/out/cmd/04.wrapper.txt`, `work/out/cmd/05.cmd.txt`, `work/out/cmd/05.out`, `work/out/cmd/05.err`, `work/out/cmd/05.exit`, `work/out/cmd/05.wrapper.txt`. The manifest's `outputs` array lists the files it hashed. It does not list `work/evidence-manifest.json`. It does not list command 05's capture files. Command 04's capture files, including `04.wrapper.txt`, are hashed by the seal process and are listed.

6. **Findings:**

   1. `OBSERVED-EMU` The run-4 identity file hashes to `3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748`, the same value as its seal. The `candidate` session has 50 operations and the `zcand` session has 127. The first editor entry is `candidate-enter-land` and `zcand-enter-z0`. The 71-byte mirror after each of those entries equals the factory image on all 70 `LAYOUT` bytes. Offset `0x21` is in no `LAYOUT` row; it is `0xFF` and no later operation changes it.

   2. `OBSERVED-EMU` After that baseline, the operations that change a mirror byte are exactly the twelve offsets `0x00`, `0x0a`, `0x0b`, `0x12`, `0x13`, `0x16`, `0x17`, `0x20`, `0x22`, `0x23`, `0x24`, and `0x3f`. The op id and the value after each write are the `transitions` column of `work/out/mirror-bytes.csv`.

   3. `STATIC` Consumption is four columns, plus the reader column, in `work/out/mirror-bytes.csv`. `hook_can_answer` is the generic `slotAddr` branch, `afon_hooks_v9.mjs` lines 261–265, and it is yes for every valid `LAYOUT` cell. That is 68 offsets. The `0x88b2[0]` substitution at lines 254–259 returns first, so offsets `0x22` and `0x23` are `hook_can_answer` no and `substitution_exception` yes. `native_call_site` is the writer listing `disasm-writer-t8d2.txt` lines 2–34, the converter's `0x1dd1` indices 2..9 at `disasm-converter-t8d2.txt` lines 33–89, and the display calls at `disasm-thunk-t9d.txt` line 17 and `disasm-getfn-t9d.txt` line 3 as the hook filters them at lines 553–583. Those calls read 22 offsets. The writer `0x88b2[0]` call reads `EXT + 0x0a + 2·bank()`, and the listing does not call `0x90d1`. `editor_read` is the `MODE === 1` getter at lines 303–328 and `initMirror` at lines 155–163. It is yes for all 70 mapped bytes, including `0x22`–`0x23`. `reader_back` is lines 272–293 and is not part of `native_call_site`. `bank()` reads no mirror byte. Detail is `work/out/gap.md`.

   4. `OBSERVED-EMU` The retained candidate and zone-candidate session logs contain writer rows and no getter-read event. `observed_in_trace` is yes where that writer record stores the read: offsets `0x08`, `0x16`, `0x17`, `0x20`, `0x3f`, bank-0 position `0x0a`–`0x0b`, and bank-4 position `0x12`–`0x13`. Candidate rows are lines 13, 17, and 20 (banks 0, 4, 0). Zone-candidate rows are lines 13–19 (bank 0). Offset `0x24` and offsets `0x22`–`0x23` are `observed_in_trace` no. Bank 2 does not appear, so `0x0e`–`0x0f` are `observed_in_trace` no. The kind-2 record at zone-candidate line 17 stores position 526 after the force at `disasm-writer-t8d2.txt` lines 53–56; the getter call at lines 21–24 is before that force.

   5. `STATIC` Offsets `0x22` and `0x23` are `0x88b2[0]`. The writer special case, the display position hook, and the reader position case read `0x5962[bank()]` for that role. The editor paths in finding 3 are the hook reads of offset `0x22`.

   6. `OBSERVED-EMU` `0x88b2` changes with the position of the bank the editor is writing. In `candidate` it becomes 409 on `candidate-e-open-down`, 292 on `candidate-e-up-down`, and 409 on `candidate-p-up-down`. The last of those equals `position.exif6` (409) while `position.landscape` stays 292. The bank-0 writer record after that edit is `[36, 1, 3, 0, 3, 0, 3, 0, 0, 0]`, position 292 (`session-candidate.jsonl` line 20). In `zcand` the word follows landscape position through 409, 292, 175, and 58, and then stays 58. On eight of the nine exits the word equals `position.landscape`. On `candidate-p-menu-down` it equals `position.exif6`.

   7. `OBSERVED-EMU` Under hook can answer, the gap is `0x20` (`0x84d1[0]`, factory 3), `0x24` (`0x90d1[0]`, factory 2), and `0x3f` (`0x1df1[0]`, factory 1). Under native call site, the gap is `0x20` and `0x3f`. Under the editor paths, the gap is those three plus `0x22`–`0x23`. Raw sizes against the 40 spare bits: native-call 16 bits, 24 left; hook-can-answer 24 bits, 16 left; editor-visible 40 bits, 0 left. The candidate session changes `0x22`–`0x23` and leaves `0x20`, `0x24`, and `0x3f` at factory. The kind map, the priority clear, and the `0x24` exit values are in `work/out/gap.md`.

   8. `OBSERVED-EMU` At the `zcand` editor exits the kind byte is 3, 6, 3, 3, 2, 0, 7 for landscape zones 2, 3, 5, 10, 0, 1, 6. The seven writer records (`session-zcand.jsonl` lines 13–19) carry those kind bytes. The All record is `[14, 2, 2, 0, 27, 0, 39, 0, 0, 0]` while the mirror position is 58: kind 2 forces record position 526 (`disasm-writer-t8d2.txt` lines 53–56). The same kind bytes on the two candidate exits are 3, matching landscape zone 2.

   9. `OBSERVED-EMU` `0x1df1[0]` stays 1 until `custom-mirror-1df1` writes 0. The custom writer record is `[58, 0, 7, 0, 3, 0, 3, 0, 0, 0]` (line 19). Kind 7 is outside the writer's priority clear (`disasm-writer-t8d2.txt` lines 57–66), so that record priority is the mirror's 0. On the dial zones the mirror value 1, passed through the clear, matches the record priority byte.

   10. `OBSERVED-EMU` Codec v2 projections of the mirror after each editor exit, bank map 0 / 4 / 2. `encode` is the 26-byte codec v2 record, hex. Each one round-trips through `decode`. `candidate-p-menu-up` changes no mirror byte after `candidate-p-menu-down` (`edit-projections.json`, `nextMirrorDiff.offsets` empty), so the second projection is the state Sol described after `candidate-p-menu-up`. These are the nine demonstrated exits.

      | Exit | Zones L / 6 / 8 | Size | Positions L / 6 / 8 | dim[0..9] | step[0..7] | encode |
      | --- | --- | --- | --- | --- | --- | --- |
      | `candidate-e-ok-up` | 2 / 2 / 2 | 0 | 292 / 526 / 526 | ten 3s | eight 1s | `0fa7022202401207394844444444244922220057f40000000000` |
      | `candidate-p-menu-down` | 2 / 2 / 2 | 0 | 292 / 409 / 526 | ten 3s | eight 1s | `0fa70222024092cc38484444444424492222004a530000000000` |
      | `zcand-zone-z0-up` | 2 / 2 / 2 | 0 | 409 / 526 / 526 | ten 3s | eight 1s | `0fa702220290190739484444444424492222009c6f0000000000` |
      | `zcand-zone-z1-up` | 3 / 2 / 2 | 0 | 292 / 526 / 526 | 7, 9, then eight 3s | eight 1s | `0fa7022302401207398844444a4424492222007c980000000000` |
      | `zcand-zone-z2-up` | 5 / 2 / 2 | 0 | 175 / 526 / 526 | 7, 9, then eight 3s | eight 1s | `0fa7022402f00a07398844444a442449222200ae020000000000` |
      | `zcand-zone-z3-up` | 10 / 2 / 2 | 0 | 58 / 526 / 526 | 11, 15, then eight 3s | eight 1s | `0fa7022502a0030739c844444e442449222200651f0000000000` |
      | `zcand-zone-z4-up` | 0 / 2 / 2 | 0 | 58 / 526 / 526 | 27, 39, then eight 3s | eight 1s | `0fa7022002a003073948454458442449222200dbf50000000000` |
      | `zcand-zone-z5-up` | 1 / 2 / 2 | 0 | 58 / 526 / 526 | 1, 1, then eight 3s | eight 1s | `0fa7022102a003073928444442442449222200af8a0000000000` |
      | `custom-flag-clear` | 6 / 2 / 2 | 0 | 58 / 526 / 526 | ten 3s | eight 1s | `0fa7022602a00307394844444444244922220088060000000000` |

   11. `INFERRED` On these nine exits, `0x84d1[0] = K[zone.landscape]` with `K = {0:2, 1:0, 2:3, 3:6, 5:3, 6:7, 10:3}`, and `0x1df1[0] = 0` when that zone is 6 and `1` otherwise, reproduces the native-call gap. The script's `nine_exit_kind_and_priority_fit` is true. The rule uses 0 of the 40 spare bits. It is a fit of these nine exits: only the landscape zone was edited, and C2–C4 do not appear. It does not reproduce `0x24`. At `zcand-zone-z4-up` that byte is 10 while `zone.landscape` is 0. At `custom-flag-clear` it is 1 while `zone.landscape` is 6. It does not reproduce `0x88b2` at `candidate-p-menu-down` (409 against landscape position 292). Storing the native-call gap as two raw bytes takes 16 of the 40 spare bits, leaving 24. Storing the hook-can-answer gap as three raw bytes takes 24, leaving 16. Storing the editor-visible gap as five raw bytes takes 40, leaving 0. None of these is a general codec, and none is implemented.

   12. `STATIC` Offset `0x24` (`0x90d1[0]`) is `hook_can_answer` yes, because lines 261–265 read `slotAddr` for that cell. It is `native_call_site` no: the writer, converter, and display listings do not call `0x90d1`. It is `observed_in_trace` no. It is `editor_read` yes. Codec v2 does not store it. The four zone-candidate transitions and the exit values are in `work/out/gap.md`.

7. **Evidence for each claim:**

   1. `identity.seal.json` line 2; `work/out/audit-summary.json` `identity_sha256` and `match`. Factory bytes: `lib_map_c1.mjs` lines 17–28. In `work/out/mirror-bytes.csv`, `factory_byte`, `baseline_candidate`, and `baseline_zcand` are the same number on every row that has a key. Offset `0x21` has an empty key and baseline 255. `afon_hooks_v9.mjs` lines 50–61 place `0x84d1` at `0x20` and `0x88b2` at `0x22`, leaving `0x21` unmapped.
   2. `work/out/mirror-bytes.csv`, column `transitions`. Same transitions in `work/out/edit-projections.json` under `sessions.*.transitions`.
   3. Hook lines 150–154, 221–228, 252–265, 272–301, 303–328, and 553–583. Writer `disasm-writer-t8d2.txt` lines 2–34 and the `ret` at line 79. Converter `disasm-converter-t8d2.txt` lines 26–91. Display `disasm-thunk-t9d.txt` line 17 and `disasm-getfn-t9d.txt` line 3. Gate `disasm-gate-t8d1.txt` lines 1–2. Counts: `audit-summary.json` `counts`.
   4. `edit-projections.json` `writer_rows`. `session-candidate.jsonl` lines 13, 17, 20. `session-zcand.jsonl` lines 13–19. Record stores: `disasm-writer-t8d2.txt` lines 67–78. Kind-2 force: lines 53–56.
   5. Hook lines 254–259, 287–293, 303–328, 553–560. `LAYOUT` entry `0x88b2` at line 56.
   6. `edit-projections.json` `nine_exit_rules` `cell88b2`, and `sessions.*.exits`. `session-candidate.jsonl` line 20.
   7. `audit-summary.json` `gap_native_call`, `gap_hook_can_answer`, `gap_editor_visible`. `codec_v2.mjs` line 39, `SPARE_BITS = 40`. `encoding-v2.md` line 15.
   8. `nine_exit_rules` and `session-zcand.jsonl` lines 13–19. Kind-2 force: `disasm-writer-t8d2.txt` lines 53–56.
   9. CSV transition `zcand:custom-mirror-1df1=0(from 1)`. Writer line 19. Clear: `disasm-writer-t8d2.txt` lines 57–66.
   10. `edit-projections.json` `sessions.*.exits` and `nine_exit_rules`. `codec_v2.mjs` `encode` and `decode`. Bank map: hook lines 221–228 and design v4 §1.1. `nextMirrorDiff` for `candidate-p-menu-down` names `candidate-p-menu-up` with `offsets` empty.
   11. `audit-summary.json` `nine_exit_kind_and_priority_fit` true, and `nine_exit_b24_not_zone`. `SPARE_BITS` at `codec_v2.mjs` line 39. `work/out/gap.md` consequence section.
   12. CSV row `0x24`. Hook lines 261–265. Writer listing lines 2–34 have no `0x90d1` immediate.

8. **Tests and outcomes:**

   | Check | Result |
   | --- | --- |
   | Identity hash against the run-4 seal | PASS |
   | Factory image against both post-entry baselines, 70 mapped bytes | PASS (CSV columns; same extraction Sol confirmed) |
   | Hook-can-answer count 68, editor-read count 70, hook gap `0x20,0x24,0x3f`, native gap `0x20,0x3f`, editor gap `0x20,0x22,0x23,0x24,0x3f` | PASS (`audit-summary.json` `problems` empty, `match` true) |
   | Codec v2 round-trip of all nine editor-exit profiles | PASS (`roundTrip` true on each in `03.out`) |
   | Nine-exit kind and priority map | PASS on these nine exits (`nine_exit_kind_and_priority_fit` true). BOUNDARY as a general rule. |
   | `0x24` equal to `zone.landscape` on all nine exits | BOUNDARY. Seven exits match. `zcand-zone-z4-up` is 10 against zone 0. `custom-flag-clear` is 1 against zone 6. |
   | Decoded main and resource 0106 against the published pins | PASS (command 04, `problems` 0) |
   | OM-Emu HEAD and CR-LF-normalized diff against the prior pin | PASS (command 04) |
   | New emulator observation | BOUNDARY. The records and the listings answered. None was run. |
   | Prior command files 01 and 02 | BOUNDARY. Reconstructed. Historical execution unverified. |

9. **New versus previously established:**

   1. Confirms Sol's review of the identity seal and `decision-design.md` on the accepted run-4 hash.
   2. Confirms the twelve changed offsets Sol checked against the prior CSV.
   3. Corrects the prior result's finding 3, which Sol marked wrong as an exhaustive consumption claim. The generic branch covers every valid `LAYOUT` cell except the `0x88b2` substitution. This is Sol's required correction 1.
   4. New split. The writer rows Sol confirmed are the retained trace. They establish the nine observed offsets and leave `0x24` unobserved.
   5. Confirms the v9 header and T8d: the writer answers `0x88b2[0]` from `0x5962[bank()]`. The editor paths remain the hook reads of offset `0x22`, now in their own column.
   6. Confirms the prior measurement, including 409 at `0x88b2` against landscape position 292. Confirms design v4 §1.1's bank map on the positions that changed.
   7. Corrects the prior gap list. `0x20` and `0x3f` remain native-call gap bytes. `0x24` is added under hook can answer. This is Sol's required correction 2. Confirms `encoding-v2.md`: `0x84d1`, `0x88b2`, `0x90d1`, and `0x1df1` are outside codec v2.
   8. Confirms the T8d zone table's kind bytes on these exits, now checked by the script against `K`. The converter's kind for zone 3 remains 3; the accepted writer record carries 6.
   9. Confirms the priority clear on these exits.
   10. Confirms the nine encodings Sol recomputed. They are the profiles design v4's `PROFILE_A` (zones 2/6/1, positions 529/532/418) does not match.
   11. Corrects the prior finding 10. The reconstruction is limited to the nine exits and to the native-call pair. It is not a general codec. This is Sol's required correction 3. The three raw budgets are Sol's required correction 2.
   12. Corrects the prior finding 11. The generic writer branch reads `0x24`. The listings do not call it.

   Full-mirror equality in design v4 §5.1, and T15 review claim 4, still fail where an accepted edit differs from the factory byte. This result keeps that fact. It separates it from the native-call set.

10. **Remaining uncertainties.** The kind and priority fit is the nine landscape-only exits. C2, C3, and C4 were not in these sessions. A zone edit on EXIF 6 or EXIF 8, with another pose holding a different zone, was not in these sessions. The editor-path reads of offset `0x22` and of `0x24` were not exercised as a logged getter trace; the session files contain no getter-read event. Display and reader execution in these two sessions is not a per-call trace. The display size hook accepts `0x1dd1` indices 0..9; indices 2..9 stayed at factory 3, so this run does not show a changed custom-slot dimension. The prior command logs 01 and 02 do not establish that those processes ran.

11. **Recommended next actions.** A codec decision can pick one of the three sets in finding 11. The native-call set is two raw bytes, or the nine-exit map for those two bytes alone. The hook-can-answer set is three raw bytes, because the nine-exit map leaves `0x24` unrestored. The editor-visible set is five raw bytes and uses the whole spare. Design v4 §5.1 full-mirror equality follows the editor-visible difference, including `0x88b2` at 409 after the accepted EXIF 6 edit. This audit does not choose the set and does not implement a field. No acceptance decision is made here.

12. **Deviations from the brief.** Two early executions of the audit script were not kept as the filed record: one returned stdout to the console, and one was stored by a shell redirect that transcoded the bytes. `work/out/cmd/03.*` is the later spawn whose stdout and stderr are the child process bytes. One manifest execution exited 1 on that transcoded file and was replaced by command 04. A console length read of `brief.md` was not filed. `work/out/cmd/01.*` and `02.*` remain the reconstructed prior-round files. Command 05's capture is outside the manifest `outputs` array, and the manifest does not list itself. OM-Emu, the harness, and `ref/` were not modified. The codec and the hook were not changed. No emulator process was run.
