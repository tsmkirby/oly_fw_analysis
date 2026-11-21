# T13g result, v2

1. **Task identifier and brief version used:** T13g, brief version 2026-11-21, correction round after Sol's review `run-20261121-154625-review`. Agent Grok 4.7 High. v1 remains `work/result.md`. This file replaces its dynamic conclusions with a faithful rerun.

2. **Research baseline used:** `ref/tasks/T13f-seed-a-e9-target-diagnosis/decision.md` (corrections 1–3 and the owner decision that profile size must hold). T13f result and `work/out/e8-e9-trace.md` under `run-20261121-111205`. `ref/tasks/T13d-display-proof/decision-run2.md`. Accepted harness `afon_hooks_v7.mjs`, `predicates_v3.mjs`, `plan_v2.mjs`, `exec_v3.mjs`, `gate_v3.mjs`. Sol's review `audit/previous-review.md`. Stock converter listing and the v1 static chain of the patched image. Input hashes are in `work/evidence-manifest.json`.

3. **Work performed:**
   - Read the brief, Sol's review, the T13f decision and trace, the T13d run-2 decision, and the v1 result. v1 called `gate.perform(op)`, so every plant ran with value 0.
   - Observation process 04: `node26 work/scripts/obs-fidelity-v2.mjs`. Exit 0. `disp-seed-a` with `gate.perform(op, op.value)`, stopped at the e8 after-state. Live `0x62920982` was 1,1 and the half buffer `0xa33f2ce0` was `[14,2,2,0,1,0,1,0,0,0]`. Logs: `work/out/v2/cmd/04.*`.
   - Observation process 05: `node26 work/scripts/obs-trace-v2.mjs`. Exit 0. Same convention through e10. Consumer watches, plus an observation-only expansion onto the profile records, staging and the selector. Converter and display-size hooks were chained for a read, with their pass flags left as installed. Logs: `work/out/v2/cmd/05.*`, `work/out/v2/trace.json`, `work/out/v2/digest.txt`.
   - Observation process 06: `node26 work/scripts/obs-getters-v2.mjs`. Exit 0. Same convention through e10. Getter entry and return for the size, zone, kind and builder keys, tagged with operation id, before/during/after, and `getRegs()[15]`. Logs: `work/out/v2/cmd/06.*`, `work/out/v2/getters.json`, `work/out/v2/getter-rows.txt`.
   - Static, not observation processes: `summarize-v2.mjs`, `print-getters-v2.mjs`, `static-table-v2.mjs`. Three new observation processes of the four allowed. No harness file and no OM-Emu file was modified.

4. **Files examined:** the brief, Sol's review, the T13f and T13d decisions, `exec_v3.mjs` lines 104–113, `gate_v3.mjs` lines 41–94, `plan_v2.mjs` display plants and session hook flags, `afon_hooks_v7.mjs` lines 228–328 and 544–583, `predicates_v3.mjs` lines 6–7, `converter.txt` at `0x609b3eef` and `0x609b3fcc`, `work/out/obs/static-chain.txt` at the copy, the accessor and the settings getter.

5. **Files created:** `work/result-v2.md`, `work/out/e9-store-trace-v2.md`, `work/out/readers-v2.md`, the v2 scripts, and `work/out/v2/`. v1 files were not rewritten. Each path, size and SHA-256 is in `work/evidence-manifest.json`.

6. **Findings:**
   1. OBSERVED-EMU. The v1 session was not faithful. `obs-e9.mjs` and `obs-source.mjs` called `gate.perform(op)`. The accepted executor passes `gate.perform(op, value)`. With the value omitted, the size plants (1, 1), the kind plant (2) and the link plants (1, 1) all ran as 0. v1's dynamic numbers, including live 0,0 and half buffer `[14,2,0,0,0,0,0,0,0,0]`, belong to that setup only.
   2. OBSERVED-EMU. The faithful e8 after-state matches T13d run 2: live `0x62920982` is 1,1 and the half buffer `0xa33f2ce0` is `[14,2,2,0,1,0,1,0,0,0]`. Owner is 2 and the consumer is `[17,2,3,0,3,0,3,0,0,0]`.
   3. OBSERVED-EMU. At faithful e9, owner stays 2 and consumer bytes 4 and 6 change from 3 to 1. The half buffer and the live cells stay as they were at e8. The mirror sizes at `0xa031eec6` stay 3,3. There is no `writer` step on e9.
   4. OBSERVED-EMU. The stores are `0x60903e70` (halfword 1 to `0xa33ca388`, insns 49872) and `0x60903e76` (halfword 1 to `0xa33ca38a`, insns 49874). A0 is `0xa031edf0`. A2 is the consumer.
   5. STATIC. Those PCs are in the record copy at `0x60903e55`. The return chain through confirmed calls is `0x60903e5d`, `0x60902a36` (function `0x609029f1`), `0x60a8f226` (patched reconcile). The stock writer is not on the chain.
   6. STATIC and OBSERVED-EMU. The accessor at `0x60a8f64a` returns one of the four profile pointers when `(0xa031ed06)==1`, owner is 1 or 2, and `(0xa031ed08)` is that pointer. On e9 the stored pointer is `0xa031edf0`. INFERRED the enabled test passed because A0 was that pointer.
   7. OBSERVED-EMU. During `seed-a-e9` during, the zone getter is key `0x99a1`, index 0, return address `0x60a8f71c`, `finish`, answer 2, insns 49588. `CALL_CONV` then sees D0=2. `BACK_CONV` sees D2=0 and D3=0, and SP+4/SP+5/SP+6 are 3, 1, 1. The next stores write halfword 1 to `0xa031ee84` and `0xa031ee86` with A1 `0x609b3eef`, copy them to `0xa031edf4` and `0xa031edf6`, and the record copy loads them into the consumer.
   8. OBSERVED-EMU. The only e9 `0x1dd1` returns are passthrough (`hook_rt`) at `0x609b3c99` index 0 and `0x609b3caa` index 1, both answer 1, at insns 49034 and 49092. Both are before the converter. There is no e9 `0x1dd1` `finish`, and no e9 `0x1dd1` return inside the converter.
   9. STATIC. Jump-table index 2 at `0x60a7da10` is `0x609b3eef`. That arm is `mov 1,D3` / `mov D3,D2` and does not call `0x60063380`. The epilogue stores D3 and D2 through A2 and the return restores D2 and D3. INFERRED: the stored 1 is that immediate. It equals the live and half-buffer size bytes. Those cells are not the source.
   10. STATIC and OBSERVED-EMU. The copy is outside `inWriterForAfon` because owner stays 2. It is outside the display-size hook at `0x6041a1fb`. It is outside `inConv && key === 0x1dd1` because the taken arm never calls the getter. The zone call is inside `RET_ZONE`.
   11. OBSERVED-EMU. From e8 to e10 the consumer size halfwords are read by `0x609dc32a`, `0x609dc347`, `0x609dc357`, `0x609dc364`, and by `0x60a8f57b` and `0x60a8f58b`. Per-edge values are in `work/out/readers-v2.md`. The e9 compare reads 3 before the copy; the later e9 reads and the e10 compare read 1.
   12. INFERRED. The `0x609dc311` reads are under the settings getter. The builder reads compare the profile record with the consumer. Neither stack shows display call sites, and neither shows AF area, AF zone, or focus-hardware setup. `0x609dc357` and `0x609dc364` are in that body only by address order; the listing stops at `0x609dc355`.
   13. INFERRED, description only. The change that keeps bytes 4 and 6 is in `installCombined` in `afon_hooks_v7.mjs`: at the existing `BACK_CONV` observer (`0x60a8f726`), before passthrough, write the mirror size bytes over caller stack bytes +5 and +6. D2 and D3 have already been restored and are the wrong place to write. The guard is owner 2, mirror sizes set, and the zone answer that selected arm `0x609b3eef` (table index 2). If either mirror byte at `0xa031eeb0+0x16` is `0xff`, leave the stack bytes unchanged. Broadening `inConv && key === 0x1dd1` cannot see this arm. Not implemented.

7. **Evidence for each claim:**
   1. v1 `work/scripts/obs-e9.mjs` line 417 and `obs-source.mjs` line 254. `exec_v3.mjs` lines 104–113. `gate_v3.mjs` line 85.
   2. `work/out/v2/fidelity.json` field `e8After`. `work/out/v2/progress-fid.txt` lines `FIDELITY MATCH`.
   3. `work/out/v2/digest.txt` edges e9. Session jsonl writer rows at lines 30, 32 and 34; the e9 late-return is line 35 and `step:done` is line 36.
   4. `work/out/v2/digest.txt` e9 consumer writes. `insns32` on that hit equals 49872.
   5. `work/out/obs/static-chain.txt` at `0x60903e55`, `0x60902a31`, `0x60a8f21f`, and the observed stack in the digest.
   6. `static-chain.txt` at `0x60a8f64a` through `0x60a8f6b8`. Digest store of `0xa031ed08`.
   7. `work/out/v2/getter-rows.txt` e9 zone row. Digest `conv` and staging rows. `afon_hooks_v7.mjs` lines 271–277.
   8. `getter-rows.txt` e9 `0x1dd1` rows, and the absence of any other e9 `0x1dd1` return in that file. Process 05 histogram in `digest.txt` agrees on the answers.
   9. `work/out/v2/jumptable.txt`. `converter.txt` lines for `0x609b3eef` and `0x609b3fcc`.
   10. `predicates_v3.mjs` lines 6–7. `afon_hooks_v7.mjs` lines 295–300 and 572–582. Finding 3's writer log.
   11. `work/out/v2/digest.txt` read rows. `work/out/readers-v2.md`.
   12. The same stacks and `static-chain.txt` at `0x609dc311`, `0x6006339a`, `0x60a8f57b` is not listed as a mnemonic; the compare loop is the bytes at `0x60a8f553` onward in that file.
   13. Findings 7–10. `plan_v2.mjs` session `hooks` flags, cited in section 9.

8. **Tests and outcomes:** BOUNDARY. The faithful session reproduces the e9 defect (bytes 4 and 6 become 1 while owner stays 2) and names the store. No fix was applied, so the owner's requirement is not passed. Process 04, 05 and 06 exited 0. stderr for all three is empty.

9. **New versus previously established:**
   1. Corrects v1 result finding 1 and Sol's finding 1. v1 dynamic claims are limited to the zero-plant setup.
   2. Confirms T13f result §6 and `plan_v2.mjs` line 208. It changes v1, whose half buffer and live cells were the zero plants.
   3. Confirms T13d run 2 and T13f: e9 changes bytes 4 and 6 from 3 to 1, owner stays 2, and `applyWriter` does not run. The half-buffer size bytes are now 1, so the consumer's new bytes equal them. T13f correction 1 said the source was untraced; finding 9 traces it.
   4. Confirms v1 finding 2 on the faithful session.
   5. Confirms v1 finding 3.
   6. Confirms v1 finding 4, including the enabled-byte test Sol required.
   7. Confirms the v1 static reconstruction of the converter arm, now with phase-tagged returns. The zone answer 2 is OBSERVED on this run.
   8. Changes v1 finding 6. On the faithful run those writer-site calls return 1, not 0. They still do not supply the consumer store. The v1 count of e9 answers is withdrawn; the count here is the phase-tagged list, two passthrough returns.
   9. The immediate-arm provenance is STATIC plus the observed D0, A1 and stack bytes. It is not labelled as a getter observation.
   10. Confirms v1 finding 7.
   11. Confirms the v1 reader PCs and replaces the first-hit values with per-edge samples.
   12. Restricts v1 finding 9. The reads are observed consumers with inferred settings and reconcile roles. They are not a demonstrated focusing setup.
   13. Replaces v1 finding 10. The v1 window extension cannot see this arm. The profile-restoration note in v1 section 10 is removed: that snapshot added `0xf0` to `0xa031edc0` and read `0xa031eeb0`, the mirror. The record at `0xa031edf0` holds the builder output. There is no cached-alias follow-up.

10. **Remaining uncertainties.** The two observation runs are separate processes. The plus-9 return and the `0x60a8f789` store agree within one instruction count, which is why the e9 order is used as one timeline; a one-instruction difference is still two processes. `0x612f5dd9` is still unconfirmed as a return address. `0x609dc357` and `0x609dc364` still have no mnemonic in the retained listing. The e8 CPU reads do not include the post-`applyWriter` value 3, because that write is a harness `sim.write`. Process 05's own getter `insns` field is unused: it read a different `cpu.mjs` instance and the full getter-row buffer filled during e8. Process 06 is the getter record.

11. **Recommended next actions.** Review the `BACK_CONV` stack override in finding 13, then implement it in a later task. Do not treat this trace as an acceptance run. The sessions that would execute the new writes are the hooked ones named below.

12. **Deviations from the brief.** The v1 session was not faithful; this round says so and does not reuse its dynamic numbers. Three new observation processes were run, of the four allowed, each through e10 so the e8 check and the e10 reads share a convention. Process 05 also watched `0xa031edc0`–`0xa031edff`, `0xa031ee80`–`0xa031ee8f` and `0xa031ed00`–`0xa031ed0f`. Those watches are observation-only and do not change answers. Process 05 chained the installed converter observers and the display-size hook, preserved each pass flag, and returned the original stub's result. Its getter-row cap and its unused instruction-count field are why process 06 exists. v1's static commands had no stdout logs; this round's processes 04, 05 and 06 each have command, stdout, stderr and exit under `work/out/v2/cmd/`. The fix is description only.

## Fix option (question 4)

Description only. Not implemented.

The size bytes are chosen by arm `0x609b3eef` after `RET_ZONE` has already answered. `inConv && key === 0x1dd1` does not run on that arm. In `installCombined` (`afon_hooks_v7.mjs`), the existing observer at `BACK_CONV` (`0x60a8f726`) runs before the builder loads caller stack bytes +5 and +6 (`0x60a8f72f` and `0x60a8f735`). At that observer, D2 and D3 are the restored caller registers. The override writes the two mirror bytes, `0xa031eeb0+0x16` and `0xa031eeb0+0x17`, into caller SP+5 and SP+6, and then passthrough lets the builder consume them.

Guard, all three:

- owner at `0xa031ed04` is 2
- both mirror size bytes are not `0xff`
- the zone answer that selected the arm was 2, the index whose table entry is `0x609b3eef`

Unset-mirror fallback: if either mirror byte is `0xff`, leave SP+5 and SP+6 as the converter wrote them.

Release order. e11 clears owner. If this converter return happens while owner is still 2, the release edge gets the mirror sizes. If it happens after owner leaves 2, the guard is false and the immediate stays.

Other zones. Index 3 is a different arm (`0x609b3efb`) and does call a getter. An override that ignores the zone answer would change that arm too. The index-2 guard leaves it alone. A zone whose answer is still 2 takes this arm and would get the mirror sizes.

Sessions. `plan_v2.mjs` installs the combined hook for `disp-seed-a`, `disp-seed-b`, `disp-k2`, `candidate` and `zcand`. It does not install it for `k2`, `k1e`, `zk1e` or `disp-k1`. `disp-k2` is hooked and has no mirror seed, so the unset fallback is what keeps its stock sizes. The unhooked sessions do not run this observer.
