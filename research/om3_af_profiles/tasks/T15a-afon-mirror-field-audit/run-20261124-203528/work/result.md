# T15a result

1. **Task identifier and brief version used:** T15a-afon-mirror-field-audit, brief version 2026-11-24. Section 0 of `brief.md` was followed. No emulator process was run. The retained run-4 records and the hook source answer the four questions.

2. **Research baseline used:** The brief file used is `brief.md` in this workspace, SHA-256 `a4217bed0e3eeade62b14d327ac92e8e8df2780e6d657c024d467246f3ef50d0`. `manifest-in.json` records a different brief hash, `f048dad9ba9e9d5fa429c4bb7b6a7339930e0279e812060086aa50b6979c6166`. `ref/tasks/T15-afon-persistence-stage/decision-design.md`; Sol's review `ref/tasks/T15-afon-persistence-stage/run-20261124-202803-review/review.md`; design v4 `ref/tasks/T15-afon-persistence-stage/run-20261124-202617-opus-design2/design_v4.md` §1.1. Accepted run 4: `ref/tasks/T13d-display-proof/run-20261124-192825/work/out/t13d4-identity/identity.json` and its seal, `session-candidate.jsonl`, `session-zcand.jsonl`, and `work/harness/afon_hooks_v9.mjs`. Codec `ref/analysis/button-af/readiness/t10b-afon-profile-codec/scripts/codec_v2.mjs`. Factory slots `ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs`. Writer and converter listings `ref/analysis/button-af/readiness/t8d-afon-target-record/out/disasm-writer-t8d2.txt` and `disasm-converter-t8d2.txt`. Layout `ref/analysis/button-af/readiness/t3m-afon-editor-state-leak/out/profile-layout.md`.

   Input hashes recomputed by `work/scripts/write-manifest.mjs` and checked against `ref/PROJECT-STATE.md` §10 and the workspace pin file: decoded main `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`, resource 0106 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`. Run-4 identity recomputed `3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748`, matching `identity.seal.json`. OM-Emu was not modified and was not launched. `git -C om-emu rev-parse HEAD` is `4e4ec4ef084542a7e30eecce56970c7e09c123c9`, and the SHA-256 of `git diff --binary HEAD` with CR LF turned into LF is `61cd13270e82f9bc5236c36c945783defda4c97a2e99f93b75f11da521877702`. Both match the workspace pin in `ref/tasks/T15a-afon-mirror-field-audit/run-20261124-203528/manifest-in.json`. The container freeze `28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb` is the accepted run-4 freeze cited by Sol; it was not re-hashed here.

3. **Work performed:**
   - Read the section 0 documents, `afon_hooks_v9.mjs`, `codec_v2.mjs`, `lib_map_c1.mjs`, the writer and converter listings, and the run-4 identity and session logs.
   - `node26 work/scripts/audit-mirror.mjs` (exit 0). It reads `identity.json`, compares each of the 71 bytes with the mirror after the first editor entry of `candidate` and of `zcand`, and calls codec v2 `encode` on the mirror at each editor exit. Stdout, empty stderr, and the exit code are `work/out/cmd/01.*`.
   - `node26 work/scripts/write-manifest.mjs` (exit 0). It hashes the inputs and the files this result cites, and writes `work/evidence-manifest.json`. Log: `work/out/cmd/02.*`.
   - No observation process. The brief allows one only where the records and the source cannot answer. They answered.

4. **Files examined:** The paths in section 2. Hook addresses: getter `0x60063380`, writer `0x609b3c79` through `0x609b3d6d`, display calls `0x6041935b` and `0x6041a1fb`, reader returns `0x60a8f71c`, `0x60a8f757`, `0x60a8f76e`, `0x60a8f789`. Mirror base `0xa031eeb0`. No new disassembly.

5. **Files created:** `work/scripts/audit-mirror.mjs`, `work/scripts/write-manifest.mjs`, `work/result.md`, `work/evidence-manifest.json`, `work/out/mirror-bytes.csv`, `work/out/gap.md`, `work/out/edit-projections.json`, `work/out/audit-summary.json`, `work/out/cmd/01.cmd.txt`, `work/out/cmd/01.out`, `work/out/cmd/01.err`, `work/out/cmd/01.exit`, `work/out/cmd/02.cmd.txt`, `work/out/cmd/02.out`, `work/out/cmd/02.err`, `work/out/cmd/02.exit`. Every one is listed in `work/evidence-manifest.json`.

6. **Findings:**

   1. `OBSERVED-EMU` The run-4 identity file hashes to `3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748`, the same value as its seal. The `candidate` session has 50 operations and the `zcand` session has 127. The first editor entry is `candidate-enter-land` and `zcand-enter-z0`. The 71-byte mirror after each of those entries equals the factory image on all 70 `LAYOUT` bytes. Offset `0x21` is in no `LAYOUT` row; it is `0xFF` and no later operation changes it.

   2. `OBSERVED-EMU` After that baseline, the operations that change a mirror byte are exactly the twelve offsets `0x00`, `0x0a`, `0x0b`, `0x12`, `0x13`, `0x16`, `0x17`, `0x20`, `0x22`, `0x23`, `0x24`, and `0x3f`. The op id and the value after each write are the `transitions` column of `work/out/mirror-bytes.csv`.

   3. `STATIC` The named AF-ON paths read this set, and no other mirror offset. `bank()` reads no mirror byte (`afon_hooks_v9.mjs` 221–228). The reader back cases read offsets `0x00`, `0x02`, `0x04`, `0x08`, and the u16s at `0x0a`, `0x0e`, and `0x12` (lines 272–293). The converter arm reads `0x1dd1` indices 2..9, offsets `0x18`–`0x1f` (lines 296–301; `disasm-converter-t8d2.txt` 33–89). The writer window reads offsets `0x08`, `0x16`, `0x17`, `0x20`, and `0x3f`, and for a request of `0x88b2[0]` it reads the bank position u16 (hook lines 253–265; `disasm-writer-t8d2.txt` 2–34). The display hooks read the bank zone byte, the bank position u16, and `0x1dd1` indices 0..9 (hook lines 553–583).

   4. `STATIC` Offsets `0x22` and `0x23` are `0x88b2[0]`. The writer special case, the display position hook, and the reader position case read `0x5962[bank()]` for that role. The editor-open getter reads offset `0x22` when `MODE` is 1 and the key is `0x88b2` (hook lines 303–328). That getter is outside the four paths in finding 3.

   5. `OBSERVED-EMU` `0x88b2` changes with the position of the bank the editor is writing. In `candidate` it becomes 409 on `candidate-e-open-down`, 292 on `candidate-e-up-down`, and 409 on `candidate-p-up-down`. The last of those equals `position.exif6` (409) while `position.landscape` stays 292. The bank-0 writer record after that edit is `[36, 1, 3, 0, 3, 0, 3, 0, 0, 0]`, position 292 (`session-candidate.jsonl` line 20). In `zcand` the word follows landscape position through 409, 292, 175, and 58, and then stays 58.

   6. `OBSERVED-EMU` The gap is offset `0x20` (`0x84d1[0]`, factory 3) and offset `0x3f` (`0x1df1[0]`, factory 1). Both are changed by `zcand`, read by the writer window, and absent from codec v2. The candidate session changes neither. Detail, the kind map, and the priority clear are in `work/out/gap.md`.

   7. `OBSERVED-EMU` At the `zcand` editor exits the kind byte is 3, 6, 3, 3, 2, 0, 7 for landscape zones 2, 3, 5, 10, 0, 1, 6. The seven writer records (`session-zcand.jsonl` lines 13–19) carry those kind bytes. The All record is `[14, 2, 2, 0, 27, 0, 39, 0, 0, 0]` while the mirror position is 58: kind 2 forces record position 526 (`disasm-writer-t8d2.txt` lines 53–56).

   8. `OBSERVED-EMU` `0x1df1[0]` stays 1 until `custom-mirror-1df1` writes 0. The custom writer record is `[58, 0, 7, 0, 3, 0, 3, 0, 0, 0]` (line 19). Kind 7 is outside the writer's priority clear (`disasm-writer-t8d2.txt` lines 57–66), so that record priority is the mirror's 0. On the dial zones the mirror value 1, passed through the clear, matches the record priority byte.

   9. `OBSERVED-EMU` Codec v2 projections of the mirror after each editor exit, bank map 0 / 4 / 2. `encode` is the 26-byte codec v2 record, hex. Each one round-trips through `decode`. `candidate-p-menu-up` changes no mirror byte after `candidate-p-menu-down` (`edit-projections.json`, `nextMirrorDiff.offsets` empty), so the second projection is the state Sol described after `candidate-p-menu-up`.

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

   10. `INFERRED` A reconstruction that copies `K[zone.landscape]` into `0x84d1[0]` with `K = {0:2, 1:0, 2:3, 3:6, 5:3, 6:7, 10:3}`, and sets `0x1df1[0]` to 0 when that zone is 6 and to 1 otherwise, reproduces both gap bytes at every exit above. It uses 0 of the 40 spare bits. It is the fit of these sessions: only the landscape zone was edited, and C2–C4 do not appear. Storing the two raw bytes instead takes 16 of the 40 spare bits, or 4 if the domains are limited to the values these sessions wrote (`{0,2,3,6,7}` and `{0,1}`). Neither change is implemented. `work/out/gap.md` records the rule and the bit budget.

   11. `OBSERVED-EMU` Offset `0x24` (`0x90d1[0]`) changes on four `zcand` dials and is left at 10 when the landscape zone becomes 0, then at 1 when the zone becomes 6. No named path reads it.

7. **Evidence for each claim:**

   1. `identity.seal.json` line 2; `work/out/audit-summary.json` `identity_sha256` and `match`. Factory bytes: `lib_map_c1.mjs` lines 17–28. In `work/out/mirror-bytes.csv`, `factory_byte`, `baseline_candidate`, and `baseline_zcand` are the same number on every row that has a key. Offset `0x21` has an empty key and baseline 255. `afon_hooks_v9.mjs` lines 50–61 place `0x84d1` at `0x20` and `0x88b2` at `0x22`, leaving `0x21` unmapped.
   2. `work/out/mirror-bytes.csv`, column `transitions`. Same transitions in `work/out/edit-projections.json` under `sessions.*.transitions`.
   3. Hook and listing line ranges in finding 3. `bank()` body is lines 221–228. Writer `ret` is `disasm-writer-t8d2.txt` line 79.
   4. Hook lines 254–259, 287–293, 303–328, 553–560. `LAYOUT` entry `0x88b2` at lines 56.
   5. `edit-projections.json` `cell_88b2`. `session-candidate.jsonl` lines 13, 17, and 20.
   6. `mirror-bytes.csv` rows `0x20` and `0x3f`, column `gap`. `codec_v2.mjs` `pack` (lines 110–144) writes zones, size, positions, ten dims, and eight steps. `encoding-v2.md` line 15 leaves `0x84d1` and `0x1df1` outside the record.
   7. Exit `kind_0x84d1` in `edit-projections.json`. Writer rows `session-zcand.jsonl` lines 13–19. Kind-2 force: `disasm-writer-t8d2.txt` lines 53–56.
   8. CSV transition `zcand:custom-mirror-1df1=0(from 1)`. Writer line 19. Clear: `disasm-writer-t8d2.txt` lines 57–66.
   9. `edit-projections.json` `sessions.*.exits`. `codec_v2.mjs` `encode` and `decode`. Bank map: hook lines 221–228 and design v4 §1.1.
   10. The pairs in finding 7 and finding 8. `SPARE_BITS = 40` at `codec_v2.mjs` line 39. `work/out/gap.md` sections on the two gap bytes and the consequence.
   11. CSV row `0x24`.

8. **Tests and outcomes:**

   | Check | Result |
   | --- | --- |
   | Identity hash against the run-4 seal | PASS |
   | Decoded main and resource 0106 against the published pins | PASS (manifest script) |
   | Factory image against both post-entry baselines, 70 mapped bytes | PASS |
   | Codec v2 round-trip of all nine editor-exit profiles | PASS (`roundTrip: true` on each) |
   | New emulator observation | BOUNDARY. The records and the listings answered. None was run. |

9. **New versus previously established:**

   1. Confirms Sol's review of the identity seal and `decision-design.md` on the accepted run-4 hash.
   2. New measurement of the twelve changed offsets. Confirms Sol and `decision-design.md`: at `candidate-e-ok-up` the zones are 2/2/2, the landscape position is 292, the dimensions are all 3, and the steps are all 1; after the EXIF 6 edit the EXIF 6 position is 409 and `0x88b2[0]` is 409 against factory 526.
   3. New. The decision said which of these bytes the reader, the writer window, and the display consume was not established.
   4. Confirms the v9 header and T8d: the writer answers `0x88b2[0]` from `0x5962[bank()]`. New for this audit: the editor-open getter is the hook path that reads offset `0x22`.
   5. New evidence from run 4 that the bank-0 record after the EXIF 6 edit is 292 while `0x88b2` is 409. Confirms design v4 §1.1's bank map on the positions that actually changed.
   6. New. The gap is `0x84d1[0]` and `0x1df1[0]`. `0x88b2[0]` is outside it. Confirms `encoding-v2.md`: those keys are outside codec v2.
   7. Confirms the T8d zone table's kind bytes, now from the run-4 mirror and the run-4 writer rows. The converter's kind for zone 3 remains 3; the accepted writer record carries 6.
   8. New for the priority byte. The clear rule confirms T8d's writer listing.
   9. New. These are the editor-exit profiles of the accepted sessions, encoded with codec v2. They are the profiles design v4's `PROFILE_A` (zones 2/6/1, positions 529/532/418) does not match, which is Sol's correction 2.
   10. New description. Nothing was implemented.
   11. New. `0x90d1[0]` is a second unencoded change that the named paths do not read.

10. **Remaining uncertainties.** The kind and priority reconstruction is fitted to landscape-only zone edits. C2, C3, and C4 were not in these sessions. A zone edit on EXIF 6 or EXIF 8, with another pose holding a different zone, was not in these sessions, so a single `0x84d1[0]` cannot be checked against two disagreeing zones. The editor-open read of offset `0x22` was not exercised as a reload of the editor; the finding stops at the four named paths. The display size hook accepts `0x1dd1` indices 0..9; indices 2..9 stayed at factory 3, so this run does not show a changed custom-slot dimension.

11. **Recommended next actions.** Design v5 can treat codec v2 as complete for the bytes the named paths read, once `0x84d1[0]` and `0x1df1[0]` are either stored or reconstructed as in finding 10, and can keep `0x88b2` and `0x90d1[0]` at factory for those paths. Full 71-byte equality still fails on those two factory differences. Choosing the reconstruction or the spare-bit fields is a codec decision for the next design. No acceptance decision is made here.

12. **Deviations from the brief.** None. OM-Emu, the harness, and `ref/` were not modified. The codec and the hook were not changed.
