# T18 result

1. **Task identifier and brief version used:** T18, brief version 2026-11-30. Section 4 is the correction round after `ref/tasks/T18-afon-outside-window-reads/run-20261130-093403-review/review.md`. Run 1 records under `work/out/` are kept. New records are under `work/out/r2/`.

2. **Research baseline used:** `TASK.md`, `brief.md`, the review above, T13d run-4 `result.md` and its eight raw refresh traces, both T13h decisions, T17 `decision.md` and r2 script, T17 `03-size/size.json` and `04-reopen-c3/extra.json`, T8d decision, harness `plan_v15.mjs`, `afon_hooks_v14.mjs`, `session_v5.mjs`, `real_v24.mjs`, `refresh_v5.mjs`, `codec_v3.mjs`, `state_v1.mjs`, writer and converter listings, `call-graph.md`, `live-access-audit.txt`, `disasm-home-k1.txt`. Hashes are in `work/evidence-manifest.json`. Ghidra was not used.

3. **Work performed:** Run 1 stays as recorded in `work/out/cmd/ledger.md` (starts 01, 02, 03). Correction starts, each one `node26` process:
   - `node26 work/scripts/r2-04.mjs all 04` — exit `LASTEXITCODE=1`. `observe` was given runtime return addresses. Sessions died. Files kept. Not used for a key claim.
   - `node26 work/scripts/r2-05.mjs all 05` — exit `LASTEXITCODE=0`. Sessions `05-size`, `05-avail`, `05-stock`. `r2-04.mjs` was copied before the fix and was not edited after. `r2.mjs` matches the start-05 revision.
   Display K1 was not started again. The unpatched run-1 K1 session remains the T13d comparator. The hook-free control is the run-11 `zoneK1eSession`.

4. **Files examined:** the baseline above; `work/out/disp-k1/reads.jsonl` and the other three display read logs; `work/out/effect-b/session.jsonl` and `press.json`; `work/out/avail/avail.json`; `work/out/r2/05-size/edges.json`, `writers.json`, `setters.json`; `work/out/r2/05-avail/avail.json`, `writers.json`; `work/out/r2/05-stock/avail.json`. Addresses are in claim 5 and `work/out/r2/static-flow.md`.

5. **Files created:** everything under `work/` listed in `work/evidence-manifest.json`. Correction outputs are under `work/out/r2/` and `work/scripts/r2.mjs`, `r2-04.mjs`, `r2-05.mjs`.

6. **Findings:**

   1. `OBSERVED-EMU` Display frame counts, run 1 start 01, kept: seed-a and seed-b `38/31/45`, k2 `32/28/45`, unpatched k1 `0/0/38` for `0x1dd1` / `0x1e01` / `0x1e71`.

   2. `OBSERVED-EMU` Those counts match T13d run 4.

   3. `OBSERVED-EMU` On seed-a the four writer-window reads of `0x1dd1` per size index returned the mirror byte 3 while the live byte was 1. Answer label `writer-window`.

   4. `OBSERVED-EMU` Unpatched k1's only outside-window rows are 38 reads of `0x1e71` at `0x6041a202`, caller `0x60419360`, value 0, answer `no-hook`.

   5. `STATIC` The stock writer `0x609b3c79` stores `0x1dd1[0]` and `[1]` at stack halves `+0xc` (`0x609b3c99`) and `+0xe` (`0x609b3caa`). `0x609b3cee` is the `0x1e01[0]` return site and the instruction is `extbu D2`. `0x609b3cef` moves D0 to D3. `0x609b3d46` stores D3 at record `+9` (`0xa33f2ce9`). Vertical goes to `0xa33f2ce4` at `0x609b3d5e`. Horizontal goes to `0xa33f2ce6` at `0x609b3d67`.

   6. `STATIC` Wrapper `0x6041a1f9` zero-extends D0 and D1, calls the getter, and returns the getter's D0 at `0x6041a202`. The stock k1 caller `0x60419360` is the static site `0x6041935b`.

   7. `STATIC` Overlay reader `0x60a8f088` calls `0x1e71` only when `0xa031e921` is 0. `0xa031e920` selects D2. `0x60a8f15f` moves D0 to D3, which is compared with `0xa031e923`. The only overlay call is `0x60a8f601`, returning at `0x60a8f608`. That caller is the static call site. Run 1's 16-word stack at `0x60a8f15f` does not contain `0x60a8f608`.

   8. `STATIC` The converter's custom arm reads `0x1dd1[6]` and `[7]`, returning at `0x609b3f7e` and `0x609b3f8d`, and the epilogue stores those results for the builder. The builder copies them to A3+4 and A3+6. `0x60a8f789` stores the `0x1e01` result at A3+9. The hook's `RET_PLUS9` arm forces that result to 0. Detail is `work/out/r2/static-flow.md`.

   9. `STATIC` `0x609b3bbc` calls the writer only when `0xa33f2cea == 1` (`call-graph.md` lines 23-24). Why a session arrives with that byte set is open.

   10. `OBSERVED-EMU` The size edit is native use of the stock size menu. r2 `05-size` wrote live `0x1dd1[6]=27` and `[7]=19`, left indices 0 and 1 at 3, and left the stored record at zone 8 with every dimension 3 (`05-size/edges.json` `size`).

   11. `OBSERVED-EMU` On the held AF-ON down of that trial, the read of index 6 returned 3 while live was 27 and the mirror was 3 (`which` `mirror`, answer `hook-converter`). Index 7 returned 3 while live was 19 and the mirror was 3. Indices 0 and 1 returned 3 while live and mirror were both 3 (`which` `both`). Those two are not a profile-only answer.

   12. `OBSERVED-EMU` That same held down published consumer `19,0,7,0,3,0,3,0,0,0` at `0xa33ca384`. `05-size/writers.json` is that one event. AF-ON up published `14,2,3,0,3,0,3,0,0,0`. S1 down published the same up bytes. Screenshots `work/out/r2/screens/05-size-t18-r2-05-size-084-af-down.png`, `085-af-up.png`, `086-s1-down.png`. Run 1's `effect-b/press.json` `consumerAf` is the up snapshot. Run 1's writer events are the down bytes.

   13. `OBSERVED-EMU` T17's C3 AF-down consumer is `58,0,7,0,3,0,3,0,0,0`. Kind 7 and dimensions 3 and 3 match claim 12. The position is 58 there and 19 here. T17's stored position is 58. This profile decodes to position 19. T17's C3 AF-up consumer is `58,0,3,0,3,0,3,0,0,0` (position stays 58, kind becomes 3). This size trial's AF-ON up is `14,2,3,0,3,0,3,0,0,0`. The pre-press consumer was `14,2,2,0,27,0,39,0,0,0`, so the up kept position 526 and changed the kind and the dimensions. The availability trial's AF-ON up is the `58,0,3,...` bytes, which match T17's C3 up sample and the hook-free S1-down after the zone moved.

   14. `OBSERVED-EMU` On both the candidate and the hook-free K1e control, OK cleared `0x5a11[7]` from 1 to 0 and the live zone moved from 8 to 2. The return visit's OK left the bit at 0 on both. The second press is another sample with the bit clear. Run 1's OK did set the bit back; that session is not this one.

   15. `OBSERVED-EMU` While C3 was still the live zone, candidate S1-down and hook-free S1-down both published `19,0,7,0,3,0,3,0,0,0`. After the bit was clear, hook-free S1-down published `58,0,3,0,3,0,3,0,0,0`. Candidate AF-ON down still published `19,0,7,0,3,0,3,0,0,0` (both writer events in `05-avail/writers.json`). Candidate AF-ON up and candidate S1-down then published `58,0,3,0,3,0,3,0,0,0`. The stored record stayed zone 8, position 19, dimensions 3, kind 7.

   16. `OBSERVED-EMU` The setter log survived hook installation. `05-size/setters.json` has 79 rows; 77 carry `retVia` `hook-rt-passthrough`. The return hook does not delete itself and does not change D0. The other two rows are the harness `0x1db1` and `0x1dc1` link sets.

   17. `INFERRED` The demonstrated AF-ON down consumer write is the saved profile's dimensions, 3 and 3, at the saved position 19 and kind 7. The live size 27 and 19 is not in that consumer. The reads of those two slots returned the mirror byte at the time of the read. The up and S1 consumers are the bytes in claims 12 and 15. The screenshots are the screen at those edges. They were not measured as a frame size.

7. **Evidence for each claim:**
   1. `work/out/disp-seed-a/summary.json`, `disp-seed-b`, `disp-k2`, `disp-k1`.
   2. `ref/tasks/T13d-display-proof/run-20261124-192825/work/result.md` and the eight `refresh-disp-*.jsonl` files hashed in the manifest.
   3. `work/out/disp-seed-a/reads.jsonl`, answer field `writer-window`.
   4. `work/out/disp-k1/reads.jsonl`.
   5-9. `work/out/r2/static-flow.md`, citing `disasm-writer-t8d2.txt`, `disasm-converter-t8d2.txt`, `live-access-audit.txt` lines 46-93, `call-graph.md` lines 16-17 and 23-24, `work/out/call-scan.md` lines 27 and 36, `afon_hooks_v14.mjs` line 501.
   10-13. `work/out/r2/05-size/edges.json`, `writers.json`; T17 `04-reopen-c3/extra.json` `afterAfDown`; run 1 `work/out/effect-b/press.json` and `session.jsonl`.
   14-15. `work/out/r2/05-avail/avail.json`, `writers.json`; `work/out/r2/05-stock/avail.json`.
   16. `work/out/r2/05-size/setters.json`; setup list `work/out/r2/setup-writes.md`.
   17. Claims 11, 12, and 15. No further measurement.

8. **Tests and outcomes:**
   - Display counts against T13d: PASS. Not re-run.
   - Start 04 capture: FAIL. Runtime-address hook. Exit file `work/out/r2/cmd/04-exit.txt` is `LASTEXITCODE=1`. Stderr empty. Kept.
   - Start 05 size held edges: PASS. Exit `work/out/r2/cmd/05-exit.txt` is `LASTEXITCODE=0`. Stderr empty.
   - Start 05 availability, including the hook-free control: BOUNDARY. The clear and the held edges completed. The return OK did not set the bit back, so a re-enabled press was not obtained.
   - Attempt 00: BOUNDARY. `00-exit.txt` was never written. Not fabricated.

9. **New versus previously established:**
   - Claims 1-4 confirm T13d run 4 and the review's acceptance of those counts.
   - Claim 5 corrects this task's first result, which called `0x609b3cee` a store of `0x1e01`. It confirms `call-graph.md` lines 16-17.
   - Claim 7 confirms the call scan and states that `0x60a8f608` is that site, not a stack slot.
   - Claim 9 confirms T14's guard and leaves the session cause open. It does not treat the overlay reader's `0xa031e920` test as that guard.
   - Claims 12-13 confirm T17's rule of comparing a down sample with a down sample. The position difference confirms the two saved positions, not a size-edit effect.
   - Claim 14 does not generalize run 1's restored bit. That OK happened on start 03. This round's return OK left the bit at 0.
   - Claim 17 limits the conclusion to the consumer writes and the snapshots.

10. **Remaining uncertainties.** Why a session does or does not arrive at `0x609b3bbc` with `0xa33f2cea == 1`. What a press publishes after `0x5a11[7]` has been turned back on; this round did not turn it back on. Whether the drawn pixels match the consumer dimensions; the screenshots were not measured that way. `0x1e01` and `0x1e71` have no mirror slot in `LAYOUT`, so those reads are `not-size`.

11. **Recommended next actions.** None chosen. Open, and not chosen: whether the converter should keep answering indices 6 and 7 from the mirror; whether an AF-ON down after the live zone has moved should keep publishing the saved profile; what the press should do once the bit is on again.

12. **Deviations from the brief.** Attempt `00` has no exit file. The batch did not resume, so the line is an unrecoverable capture gap. Start 04 is a failed correction start and is kept; start 05 is the capture the claims use. Two of the five correction starts were used. The display sessions were not started again. The return OK did not re-enable C3, so that edge is reported as not obtained. Ghidra was not used. OM-Emu, the harness, and `ref/` were not modified. The setter and getter return hooks passthrough and were not deleted. `h.finish` was not wrapped.
