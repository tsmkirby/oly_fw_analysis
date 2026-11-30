# T18 result

1. **Task identifier and brief version used:** T18, brief version 2026-11-30, agent Grok 4.7 High. Section 0 of `brief.md` governed. Emulator only. Nothing under `ref\`, `om-emu\`, or the harness was modified. Scripts and records are under `work\`.

2. **Research baseline used:** `brief.md`, `TASK.md`, `templates/result.md`, `review-brief.md` (checklist only). Compared sources: T13d `decision-run4.md` and run `20261124-192825` result counts; T13h refresh-record decision (record the return, do not wrap the shared `h.finish`); T8d writer decision and `disasm-writer-t8d2.txt`; T14 `call-graph.md`; T17 decision and r2 script; T9d `ref-k1e-a.json` settle bound and `lib_valid_t9d.mjs` edges; harness `plan_v15.mjs`, `afon_hooks_v14.mjs`, `refresh_v5.mjs`, `real_v24.mjs`, `session_v5.mjs`, `predicates_v3.mjs`, `codec_v3.mjs`, `state_v1.mjs`; overlay listings `live-access-audit.txt` and `disasm-home-k1.txt`. Input images `inputs/00_0100_50000020.decoded.bin` and `inputs/02_0106_458c0020.decoded.bin`. Hashes are in `work/evidence-manifest.json`. Ghidra was not run. `mn10300-objdump` is not in this workspace.

3. **Work performed:**
   - `node26 work/scripts/t18.mjs --dry 00` via `work/out/cmd/run-00.cmd`. Dry import. The batch did not use `call`, so `00-exit.txt` was never written. Not a process start.
   - `node26 work/scripts/t18.mjs --dry 00b` via `work/out/cmd/run-00b.cmd`. `00b-exit.txt` is `LASTEXITCODE=0`. Not a process start. Static bytes matched.
   - `node26 work/scripts/t18.mjs disp 01` via `work/out/cmd/run-01.cmd`. Process start 1. Four session opens. `01-exit.txt` is `LASTEXITCODE=0`. `01-stderr.txt` is empty.
   - `node26 work/scripts/t18.mjs trial 02` via `work/out/cmd/run-02.cmd`. Process start 2. `02-exit.txt` is `LASTEXITCODE=1`. The effect session faulted after the profile save.
   - `node26 work/scripts/t18.mjs trial 03 resume` via `work/out/cmd/run-03.cmd`. Process start 3. `03-exit.txt` is `LASTEXITCODE=0`. `03-stderr.txt` is empty. Sessions `effect-b` and `avail`.
   - `node26 work/scripts/callscan.mjs` and `node26 work/scripts/caller2.mjs` read images and saved stacks. They do not start the emulator.

4. **Files examined:** the harness files named in section 2; writer `0x609b3c79` through `0x609b3d6d`; wrapper `0x6041a1f9` through `0x6041a202`; overlay function `0x60a8f088` and the getter call at `0x60a8f158` / return `0x60a8f15f`; overlay call at `0x60a8f782` / return `0x60a8f789`; overlay call of the writer at `0x60a8f3a9` / return `0x60a8f3b0`; stock writer calls at `0x609b3b98` and `0x609b3bbc`; trial return sites `0x609b3f7e` and `0x609b3f8d`. Stock image bytes at the overlay sites are `0xFF`, recorded in `work/out/static-bytes.md`.

5. **Files created:** everything under `work/`, listed with hashes in `work/evidence-manifest.json`. The records the brief names are `work/result.md`, `work/evidence-manifest.json`, `work/out/reads.md`, `work/out/avail.md`, `work/out/setup-writes.md`, `work/out/screens/`, and `work/out/cmd/`.

6. **Findings:**
   1. OBSERVED-EMU: Frame-category outside-window counts on `afon_hooks_v14` are seed-a 38/31/45, seed-b 38/31/45, k2 32/28/45, stock k1 0/0/38 for `0x1dd1` / `0x1e01` / `0x1e71`.
   2. OBSERVED-EMU: Those counts match T13d run 4, which used `afon_hooks_v9`.
   3. OBSERVED-EMU: On seed-a the three hook writer-window reads of `0x1dd1[0]` and `[1]` returned 3, the mirror, while the passthrough reads of the same sites returned 1, the live planted value. `0x1e01` returned 0 on every path. `0x1e71` returned 0 on every path.
   4. OBSERVED-EMU: Stock k1's only outside reads of these keys are `0x1e71` at `0x6041a202`, value 0, caller two up `0x60419360`.
   5. STATIC: `0x609b3c99`, `0x609b3caa` and `0x609b3cee` are the stock writer's stores of `0x1dd1[0]`, `0x1dd1[1]` and `0x1e01[0]`.
   6. STATIC: The overlay adds a writer call at `0x60a8f3a9` returning to `0x60a8f3b0`, and that call is absent from the stock image. The stock image is `0xFF` at `0x60a8f088`, `0x60a8f158`, `0x60a8f782` and `0x60a8f789`.
   7. OBSERVED-EMU: Candidate display sessions enter the writer from `0x60a8f3b0`, from `0x609b3bc1`, and, on seed-a and seed-b only, from the hook sentinel `0xa2100007`. Stock k1 enters none of them.
   8. STATIC: `0x60a8f15f` moves the `0x1e71` result to D3, and the read is skipped when `0xa031e921` is not 0. `0x60a8f789` stores the `0x1e01` result at `(A3+9)`, and the hook forces that result to 0.
   9. OBSERVED-EMU: The native C3 size edit wrote live `0x1dd1[6]=27` and `[7]=19`. Indices 0 and 1 stayed 3. The stored record was unchanged and still decodes to zone 8 with every dimension 3.
   10. OBSERVED-EMU: On the following AF-ON press the writer sites returned 3, and the reads of indices 6 and 7 at `0x609b3f7e` and `0x609b3f8d` returned 3 while the live bytes were 27 and 19 and the mirror bytes were 3.
   11. OBSERVED-EMU: That press changed the consumer from `14,2,2,0,27,0,39,0,0,0` to `14,2,3,0,3,0,3,0,0,0`. The live 27 and 19 are not in the consumer. T17's C3 press bytes were `58,0,7,0,3,0,3,0,0,0`.
   12. OBSERVED-EMU: Clearing `0x5a11[7]` with OK moved the live zone from 8 to 2. AF-ON then published `58,0,3,0,3,0,3,0,0,0`. The stored record still decoded to zone 8.
   13. OBSERVED-EMU: OK set the bit back to 1. The live zone stayed 2, and the next AF-ON press published the same bytes.
   14. INFERRED: The outside-window reads do not publish the live C3 size over the profile. The slots that differ are answered from the mirror when the converter is active, and the writer never reads those slots. The published dimensions stay 3.
   15. INFERRED: Stock k1 misses the overlay return sites because those instructions are `0xFF` and are not executed, and it misses the hook writer-window because the hook is not installed.

7. **Evidence for each claim:**
   1. `work/out/disp-compare.json` and each `work/out/disp-*/counts.json`.
   2. `ref/tasks/T13d-display-proof/run-20261124-192825/work/result.md` frame table, beside `disp-compare.json`.
   3. `work/out/caller2.md` and `work/out/disp-seed-a/counts.json`. A writer-window row with `live` 1 and `mirror` 3 is `disp-seed-a/reads.json` around the `seed-a-e2` row.
   4. `work/out/disp-k1/counts.json` and `work/out/caller2.md`.
   5. `disasm-writer-t8d2.txt` lines 10, 15 and 35.
   6. `work/out/call-scan.md` and `work/out/static-bytes.md`.
   7. `work/out/caller2.md`.
   8. `live-access-audit.txt` lines 46-67; `disasm-home-k1.txt` lines 49-50; `afon_hooks_v14.mjs` line 501.
   9. `work/out/effect-b/size.json` and `work/out/effect-b/saved-profile.json`.
   10. `work/out/effect-b/press.json` and the `af-down` row in `work/out/effect-b/reads.json` (`live` 27, `mirror` 3, `ret` 3, stack word `0x60a8f726`). Hook source `afon_hooks_v14.mjs` lines 502-507.
   11. `work/out/effect-b/press.json` fields `beforePress.target` and `consumerAf`.
   12. `work/out/avail/avail.json` attempts, `shooting`, and `pressOff`.
   13. `work/out/avail/avail.json` `reAttempts` and `pressOn`.
   14. Claims 9-12. The writer listing shows indices 0 and 1 only.
   15. Claims 4 and 6.

8. **Tests and outcomes:**
   - PASS: display frame counts equal T13d on all four sessions.
   - PASS: stock k1 has no outside-window `0x1dd1` or `0x1e01` reads.
   - PASS: the size edit changed live C3 slots and left the stored record unchanged.
   - PASS: native OK cleared `0x5a11[7]` and native OK set it back to 1.
   - FAIL: start 02 stopped the CPU on the OK that opens the mode-settings page, after the profile had been saved. Exit `LASTEXITCODE=1`. Start 03 continued from that NVRAM and is the trial the later claims use.
   - BOUNDARY: the size edit produced 27 then 19. T17 r2 produced 19 then 27 on the same two slots. The pair differs from 3 either way. The AF-ON press in `effect-b` was taken while the live zone was 2, so its consumer is not the C3 record T17 published. The press in `avail`, taken after the live zone had been 8 and then moved to 2, published position 58 and kind 3.

9. **New versus previously established:**
   1. Confirms T13d run 4, on `afon_hooks_v14` rather than `afon_hooks_v9`.
   2. Confirms T13d run 4.
   3. New detail on which of those reads the hook answers. Confirms the T13d suggestion that the writer runs outside the refresh window.
   4. Confirms T13d stock k1.
   5. Confirms T8d.
   6. New call-scan result for this image. Confirms the overlay bytes used by T6.
   7. New.
   8. Confirms the T6 overlay listing and the hook's `RET_PLUS9` arm.
   9. Confirms T17: the profile keeps the size captured at save, and the editor writes the C3 slots. The slot order is the boundary in section 8.
   10. New.
   11. New. The dimensions confirm T17's "still 3×3". The position and kind do not match T17's C3 press, because the live zone was 2.
   12. New. T17 left the unavailable-zone press untested.
   13. New.
   14. New, from 9-12.
   15. New, from 4 and 6.

10. **Remaining uncertainties:** The stock session's failure to enter `0x609b3bc1` is observed, and the overlay call is absent on that image. Which stock branch would have called `0x609b3bbc` on a different shooting state was not traced instruction by instruction. The 16-word stack captured at `0x60a8f15f` does not include `0x60a8f608`; that caller is the only call the scan found, not a stack slot. Start 02's CPU fault was not reproduced on start 03, which used an observe for the return value instead of `hook_rt`. The display comparison used the earlier recorder and already matched T13d, so that path was not re-run.

11. **Recommended next actions:** None chosen. A later run could press AF-ON while the live zone is still 8 after this size edit, if the kind-7 question needs an answer. This task does not make that change.

12. **Deviations from the brief:** The size edit and the availability trial did not finish inside start 02. The CPU faulted on the OK that opens the mode-settings page after the profile save. Start 03 loaded that saved NVRAM, confirmed the stored zone was still 8 with dimensions all 3, and then did the size edit, the press, and the availability trial. The return recorder on start 03 observes the return instruction and does not install `hook_rt`, because start 02's `hook_rt` deleted the hooked site. Display start 01 was left as it completed. No hook, codec, plan, or harness file was changed.
