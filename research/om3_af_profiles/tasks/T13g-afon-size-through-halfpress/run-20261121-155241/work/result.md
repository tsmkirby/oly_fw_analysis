# T13g result

1. **Task identifier and brief version used:** T13g, brief version 2026-11-21. Agent Grok 4.7 High. The owner requirement in section 0 is the one this trace is measured against: while owner is 2, consumer `0xa33ca384` bytes 4 and 6 stay at the AF-ON profile size through `s1 down`.

2. **Research baseline used:** `ref/tasks/T13f-seed-a-e9-target-diagnosis/decision.md` (accepted with corrections; profile size must hold; the T13d expectation on owner-2 edges is the WRITER_A record). T13f result and `work/out/e8-e9-trace.md` under `ref/tasks/T13f-seed-a-e9-target-diagnosis/run-20261121-111205/`. `ref/tasks/T13d-display-proof/decision-run2.md` (closed-partial at seed-a-e9; bytes 4 and 6 became 1, frame unchanged). Harness `afon_hooks_v7.mjs`, `predicates_v3.mjs`, `plan_v2.mjs` from the T13d run `run-20261121-104914`. Stock listings `converter.txt` and the record-copy body. T6 overlay `overlay-changed-bytes.csv`. Firmware `inputs/00_0100_50000020.decoded.bin`. Input hashes are in `work/evidence-manifest.json`.

3. **Work performed:**
   - Read the brief, the T13f decision and trace, the T13d run-2 decision, and the hook, predicates, writer, and converter listings.
   - Observation process 01: `node26 work/scripts/obs-e9.mjs`. Exit 1. The harness import resolved through the research-tree realpath and missed `ref/`. No emulator boot. Recorded in `work/out/cmd/01.*`.
   - Observation process 02: the same command after the import hook was pointed at the realpath. Exit 0. `disp-seed-a` through e10, consumer watch from e8 to e10, getter answers left unchanged. `work/out/cmd/02.*`, `work/out/obs/trace.json`, `work/out/session/`.
   - Static dumps of the patched image (`work/scripts/dump-patched.mjs`, `work/scripts/static-chain.mjs`). Not emulator processes.
   - Observation process 03: `node26 work/scripts/obs-source.mjs`. Exit 0. Same session through e9, write watch on `0xa031ed00` and `0xa031edc0`–`0xa031ee1f`, getter wrapper returns the hook's result unchanged. `work/out/cmd/03.*`, `work/out/obs/source.json`.
   - Local summary `work/scripts/summarize-source.mjs`. Not an emulator process.
   - Three observation processes of the five allowed. OM_EMU_NVRAM=off, model E147, checkout `om-emu`. No harness or OM-Emu file was modified.

4. **Files examined:** the brief and the three decision/trace documents above. Harness `afon_hooks_v7.mjs` (getter hook around lines 228–328, display-size hook lines 572–582), `predicates_v3.mjs` lines 6–7, `plan_v2.mjs` (disp-seed-a). `converter.txt` at `0x609b3ecd` through `0x609b3fda`. Overlay rows `609b3bb2`–`609b3bb6`. Patched-image ranges `0x60903e55`, `0x609029f1`, `0x609b3bb2`, `0x609dc2e0`, `0x60a8f480`, `0x60a8f64a`, `0x60a8f6bb`, `0x60063380`. Jump table `0x60a7da08`.

5. **Files created:** everything under `work/scripts/`, `work/out/`, and this `work/result.md`. Each path, size, and SHA-256 is in `work/evidence-manifest.json`.

6. **Findings:**
   1. OBSERVED-EMU. At e9, owner stays 2 and consumer bytes 4 and 6 change from 3 to 1. The half buffer stays `14,2,0,0,0,0,0,0,0,0` and live `0x1dd1` stays 0,0. The mirror stays 3,3.
   2. OBSERVED-EMU. The stores are `0x60903e70` (halfword `0x1` to `0xa33ca388`) and `0x60903e76` (halfword `0x1` to `0xa33ca38a`). A0 is `0xa031edf0`, A2 is the consumer.
   3. STATIC. Those PCs are in the record copy entered at `0x60903e55`. The return chain is `0x60903e5d` (call of accessor `0x609b3bb2`), `0x60902a36` (call from function `0x609029f1`), `0x60a8f226` (call from the patched reconcile body at `0x60a8f21f`).
   4. STATIC. The overlay replaces `0x609b3bb2` with `jmp 0x60a8f64a`. When owner is 2 and the pointer at `0xa031ed08` is one of the four profile records, that body returns the pointer. On e9 the pointer is `0xa031edf0`. The stock half-buffer return is the other arm.
   5. OBSERVED-EMU and STATIC. The 1 is not a getter return. The zone getter (key `0x99a1`, index 0, return `0x60a8f71c`, hook `RET_ZONE` answer 2) selects converter jump-table index 2, which is `0x609b3eef`. That arm executes `mov 1,D3` / `mov D3,D2` and does not call `0x60063380`. The epilogue writes those registers into the caller's `(5,sp)` and `(6,sp)`, the builder stores them at `0xa031ee84` and `0xa031ee86`, then copies them to `0xa031edf4` and `0xa031edf6`, and the record copy loads them into the consumer.
   6. OBSERVED-EMU. The only e9 `0x1dd1` getter calls return 0 at the stock writer sites `0x609b3c99` and `0x609b3caa`. They do not supply the stored 1. There is no `writer` step on e9.
   7. STATIC and OBSERVED-EMU. The copy is outside `inWriterForAfon` because `shouldArmWriter` requires owner to change into 2 and on e9 it stays 2. It is outside the display-size hook, which only replaces the return of `0x6041a1fb`. It is outside the converter's `0x1dd1` window because the taken arm never calls the getter. The zone call that selects the arm is inside `RET_ZONE`.
   8. OBSERVED-EMU. From e8 to e10 the consumer size halfwords are read by `0x609dc32a`, `0x609dc347`, `0x609dc357`, `0x609dc364` (function `0x609dc311`, with the settings getter's `0x6006339f` on the stack) and by `0x60a8f57b` and `0x60a8f58b` (the reconcile builder's compare, return `0x60a8f4c8`).
   9. INFERRED. The builder compare is AF target reconcile, not display: it compares the profile record with the consumer inside the patched builder, and neither display call site is on its stack. The `0x609dc311` reads are under the settings getter; the stack does not show the display call sites and does not name an AF area or zone setup caller.
   10. INFERRED, description only. The smallest window change is in `installCombined` in `afon_hooks_v7.mjs`: the existing converter window (`inConv` from `0x60a8f71f` to `0x60a8f726`, predicate `inConv && key === 0x1dd1`) does not see this arm. Extend that window so that, when owner is 2 and the converter takes `0x609b3eef`, the size bytes it writes (D2 and D3, which become consumer bytes 4 and 6) are the mirror `0x1dd1` bytes instead of the immediate 1. Do not implement it.

7. **Evidence for each claim:**
   1. `work/out/obs/summary.json` edges `seed-a-e9` before and after.
   2. `work/out/obs/extract.txt` e9 rows for `0x60903e70` and `0x60903e76`.
   3. `work/out/obs/static-chain.txt` at `0x60903e55`, `0x60902a31`, `0x609029f1`, `0x60a8f21f`, and the `before` lines for those return addresses.
   4. Overlay CSV rows `00992b92`–`00992b96`. `static-chain.txt` at `0x609b3bb2` and `0x60a8f64a`. Process 03 write of `0xa031ed08` by `0x60a8f20c`, value `0xa031edf0` (`work/out/obs/source-summary.txt`).
   5. Process 03 writes at `0x60a8f51b` and `0x60a8f523`. `static-chain.txt` at `0x60a8f6e7`–`0x60a8f735`. `converter.txt` lines for `0x609b3ecd`, `0x609b3eef`, `0x609b3fcc`. Jump table word at `0x60a7da10` is `0x609b3eef`. Refresh row `back 0x60a8f71c` ret 2 in the process 02 trace. `afon_hooks_v7.mjs` lines 271–277.
   6. Process 02 refresh: e9 `0x1dd1` rows, both ret 0. Session jsonl writer rows at lines 30, 32, 34 and none after the e9 settle.
   7. `predicates_v3.mjs` lines 6–7. `afon_hooks_v7.mjs` lines 251–265, 295–300, 572–582. e9 histogram key `0x1dd1` count 2.
   8. `work/out/obs/extract.txt` read rows. `static-chain.txt` at `0x609dc311`, `0x609dc32a`, `0x609dc347`, `0x6006339a`, `0x60a8f553`–`0x60a8f58b`, `0x60a8f4c1`.
   9. The same stacks and listings. Display call sites are absent from both stacks.
   10. The arm and the window cited in claims 5 and 7.

8. **Tests and outcomes:** BOUNDARY. The trace reproduces the e9 consumer defect (bytes 4 and 6 become 1, owner stays 2) and names the store. No fix was applied, so nothing here is a pass of the owner's requirement. Process 02 `runZone ok=true`. Process 03 `runZone ok=true`. Process 01 failed before boot and was replaced by process 02.

9. **New versus previously established:**
   1. Confirms T13d run 2 and T13f: e9 changes bytes 4 and 6 from 3 to 1 while owner stays 2, and `applyWriter` does not run.
   2. New. The storing instructions are the record copy, and the source pointer is `0xa031edf0`.
   3. New. The return chain stops at the patched reconcile caller, not at the stock writer.
   4. New. The accessor's first instruction is an overlay jump, which is why A0 is not `0xa33f2ce0`.
   5. New, and it contradicts the T13f wording that the e9 bytes equal the live or half-buffer value as their source. In this run the half-buffer size bytes are 0 and the live cells are 0. The 1 is the converter immediate selected by zone answer 2. The consumer result is still the same defect.
   6. Confirms T13f: the e9 writer-site `0x1dd1` calls are passthrough and are not what writes the consumer. The answer here is 0, not 1.
   7. New. The uncovered path is the converter arm that never calls `0x1dd1`, plus `shouldArmWriter` being false while owner stays 2.
   8. New. The reader PCs were not in the T13f trace.
   9. New. The builder compare is the AF-side reader. The other reader is under the settings getter.
   10. New. A predicate or window change, not implemented.

10. **Remaining uncertainties.** The e9 after-capture of `0xa031edf0` is still `2,2,255,255,...` even though the CPU stored `0x211` and then `1` there during the edge (`work/out/obs/source-summary.txt`). No later write to the `0xa0` alias was logged. A restore through the cached alias `0x6031edf0` would hit the same RAM and would not hit this watch. That does not change the consumer store: the copy loaded 1 from `(4,A0)` and `(6,A0)` while A0 was `0xa031edf0`. `0x612f5dd9` is unconfirmed as a return address. The first-hit read aggregation dropped later values, so the e10 read of byte 4 and any e8 read after `applyWriter` are not in the log. Process 02's own getter-entry log stopped at 20000 rows before e8; the e8–e10 getter answers used here are the harness refresh record from that same run.

11. **Recommended next actions.** Review the converter-window extension in claim 10 against e10, e11, K2, and the core sessions before anyone implements it. If the profile record's return to `0xff` by the after-capture matters, one more watch on the cached alias `0x6031edf0` would name that store. This trace does not make an acceptance decision.

12. **Deviations from the brief.** Process 02 ran through e10, not only through e9, so question 3's e10 reads were in the same process. Process 03 stopped at e9. The getter wrapper in both observation scripts calls the installed hook and returns its result unchanged. No hook answer was changed. The fix in claim 10 is description only.

## Fix option (question 4)

The size bytes are chosen in the converter, after the zone getter has already been answered. `installCombined` in `afon_hooks_v7.mjs` already brackets `call 0x609b3ecd` with `inConv`. The predicate `inConv && key === 0x1dd1` does not fire on e9, because arm `0x609b3eef` stores the immediate 1 and never calls the getter. The smallest change is to extend that same window: when owner is 2 and this arm runs, write the mirror `0x1dd1[0]` and `0x1dd1[1]` in place of the immediate 1 that becomes D3 and D2. Leave position and kind on the stock path. Do not implement it.

Risk. e10 keeps owner 2. If e10 takes the same arm, the copy would carry the mirror size instead of 1, which is what "size holds while owner is 2" asks for. e11 clears owner. If the converter runs before owner leaves 2, the release edge would still be forced to the mirror size; if it runs after owner is 0, the predicate stays false and the immediate 1 remains. K1 does not install this hook. K2 and the core sessions do. Any owner-2 edge whose zone answer is 2 currently gets this immediate 1; those edges would start getting the mirror size, including edges T13d counted as passing.

A wider alternative is `shouldArmWriter` in `predicates_v3.mjs`, so the settle path in `afon_hooks_v7.mjs` calls `applyWriter` on e9 as well as on the edges where owner enters 2. That would overwrite the whole consumer with the writer product after the copy, including position and kind, and it would do the same on every other owner-2 edge the new predicate matched. That is larger than replacing the two size immediates, and it is the one that can move e10, e11, K2, and the core sessions off the records they passed with.
