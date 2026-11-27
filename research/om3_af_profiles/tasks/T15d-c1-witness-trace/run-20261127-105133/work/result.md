# T15d result

1. **Task identifier and brief version used:** T15d-c1-witness-trace, brief version 2026-11-27. `brief.md` sha256 `4a8c32b0aafad02acf9eb31c0b9918cfe15ab51463f125f9bf9e9bc93b9009dc`, matching `ref/tasks/T15d-c1-witness-trace/run-20261127-105133/manifest-in.json`.

2. **Research baseline used:** `decision-run3.md` (the witness paragraph and the T15d decision); run `20261127-101437` harness `plan_v7.mjs`, `afon_hooks_v13.mjs`, `real_v14.mjs`, `exec_v11.mjs`, and `design_v5.md` §4 `c1`; `decision-design-v5.md`; T15b `leak-trace.md` and `layout-ui.json`; T15c `result.md` claim 11 and `readers.md`; setter listing `disasm-setter-b1.txt`. Input hashes match the pins: `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`, `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`. OM-Emu HEAD `4e4ec4ef084542a7e30eecce56970c7e09c123c9`, local diff `61cd13270e82f9bc5236c36c945783defda4c97a2e99f93b75f11da521877702`. The running session's unpacked blocks matched those two input hashes. No Ghidra launch.

3. **Work performed:**
   - Dry imports of the harness, no emulator session: `node26 work/scripts/trace.mjs --dry` as ledger `00a` (exit 1, id filter), `00b` (exit 1, model env), `00` (exit 0, `c1Ops` matches).
   - Counted session `01`: `node26 work/scripts/trace.mjs hooked` exit 0. The set value was not passed. Kept as `work/out/hooked-unset`. Not used for the claims.
   - Counted session `03`: `node26 work/scripts/trace.mjs hooked` exit 0. Questions 1–3.
   - Counted session `04`: `node26 work/scripts/trace.mjs stock` exit 0. Question 4.
   - Counted session `05`: `node26 work/scripts/trace.mjs locate` exit 0. Plants `0x8b54[163]=7` after v1 so the slot store is visible. Slot addresses only.
   - Ledger: `work/out/cmd/ledger.md`. Each start has `command`, `stdout`, `stderr`, and `exit` files under `work/out/cmd/`.

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`; `decision-run3.md`; harness `plan_v7.mjs`, `afon_hooks_v13.mjs` (setter `0x60063431`, getter `0x60063380`, pose return `0x604193c7`, live `0x6295946c`), `real_v14.mjs`, `exec_v11.mjs`; `design_v5.md` lines 99–106; `disasm-setter-b1.txt` lines 103–140; T15c `result.md` and `readers.md`; T15b `layout-ui.json` lines 130–144 and `leak-trace.md`; T3b `stock-target-screen.md`.

5. **Files created:** `work/scripts/trace.mjs`; `work/scripts/manifest.mjs`; `work/out/cmd/` ledger and per-start captures; `work/out/hooked-unset/` (session 01); `work/out/hooked/` (session 03); `work/out/stock/` (session 04); `work/out/locate/` (session 05); `work/out/c1-trace.md`; `work/out/stock-control.md`; `work/result.md`; `work/evidence-manifest.json`. The manifest lists every other file under `work/`.

6. **Findings:**
   1. `OBSERVED-EMU` `pao-c1-v1` stores 5, and `pao-c1-v2` stores 10, into the live byte `0x6295946c` and its alias `0xa295946c`.
   2. `OBSERVED-EMU` Those two calls leave `0x8b54[163]` at 2 and leave indexes 240, 1338, 1646, and 1648 unchanged.
   3. `STATIC` The `0x99a1` setter takes the width-1 path `0x60063546`–`0x60063550` and does not store a working-copy dword.
   4. `OBSERVED-EMU` Assign reads `0x8b54` through getter load `0x60063a58`. Index 163 is 2 while the live byte is 5.
   5. `OBSERVED-EMU` Assign writes that working-copy value into `0x8b64[163]` at `0x62954dc0` and into `0x85d4[4675]` at `0x629258dc`. Session 05 shows the store of 7. Session 03 holds 2 there, so the equal-value store is skipped.
   6. `DATA` `0x8b64` at `0x62954b14` and `0x85d4` at `0x62920fd0` are the sibling keys recorded in T15b `layout-ui.json`.
   7. `INFERRED` `0x85d4` index 4675 is bank 2, cell 163: `2 * 2256 + 163`.
   8. `OBSERVED-EMU` Recall calls setter `0x8b54[163]` with the saved working-copy value (2 in session 03, 7 in session 05), return `0x6041987e`. When the cell already holds that value the store is skipped.
   9. `OBSERVED-EMU` Recall writes live `0x99a1[0]` to 2 from the pose copier, return `0x604193c7`, including when the C1 slot holds 7.
   10. `OBSERVED-EMU` The stock session recalls live 2 as well, with the same setter arguments and return addresses, and with no AF-ON hook.
   11. `OBSERVED-EMU` The `0x5b82` profile cells and the 71-byte mirror stay unchanged across Assign and Recall in both the hooked and the stock session.
   12. `INFERRED` A valid C1 witness is a working-copy cell written by setter key `0x8b54` before Assign, checked on Recall by the same cell. A direct poke of live `0x99a1[0]` is not saved. The profile and mirror checks are unaffected.

7. **Evidence for each claim:**
   1. `work/out/hooked/calls.jsonl` lines 1 and 11; `hits.jsonl` lines 1–3 and 11–13; `ops.jsonl` lines 14 and 24.
   2. `work/out/hooked/ops.jsonl` lines 14 and 24. No `t15d-w163` write on those ops.
   3. `disasm-setter-b1.txt` lines 128–133; `afon_hooks_v13.mjs` line 79.
   4. `work/out/hooked/calls.jsonl` lines 4–8; `hits.jsonl` lines 6–9.
   5. `work/out/locate/hits.jsonl` lines 10 and 13; `disasm-setter-b1.txt` lines 104–106; `work/out/hooked/calls.jsonl` line 13 (the value fed back is 2).
   6. T15b `layout-ui.json` lines 130–144.
   7. `locate/hits.jsonl` line 13 chain index 4675 and base `0x62920fd0`; `layout-ui.json` `live` 2256.
   8. `work/out/hooked/calls.jsonl` line 13 and `hits.jsonl` lines 15–17; `work/out/locate/calls.jsonl` line 14.
   9. `work/out/hooked/calls.jsonl` line 20 and `hits.jsonl` lines 20–22; `work/out/locate/calls.jsonl` line 21 and `ops.jsonl` line 26. Return named in `afon_hooks_v13.mjs` lines 28 and 217.
   10. `work/out/stock/ops.jsonl` line 26; `calls.jsonl` lines 13 and 20; `hits.jsonl` line 6.
   11. `work/out/hooked/ops.jsonl` lines 22 and 26; `work/out/stock/ops.jsonl` lines 22 and 26.
   12. Claims 1–11. Detail in `work/out/c1-trace.md` and `work/out/stock-control.md`.

8. **Tests and outcomes:**
   - PASS. Questions 1–4 are answered from sessions 03 and 04. Question 5 is description only.
   - PASS. Stock Recall reads back 2, so the live-key relation is not a valid witness on the stock firmware, and the hook is not the cause.
   - BOUNDARY. Session 03 does not by itself show a store into the slot, because the destination already held 2 and the setter skips an equal store. Session 05 supplies the addresses.
   - BOUNDARY. The traced sessions are fresh boot plus `c1Ops`, not the full `p-a-open` prefix.
   - The mode byte is 255, not 0. The hook still passthroughs, because it diverts only when the byte is 1.

9. **New versus previously established:**
   - Claims 1–2 confirm `decision-run3.md` lines 21–25: the direct live setter does not update `0x8b54`, and Recall brings back 2.
   - Claim 3 confirms T15c `readers.md` and the setter listing.
   - Claims 4–8 confirm the likely reading in `decision-run3.md` lines 24–25, and name the sibling memories.
   - Claim 9 is new. The live 2 is a pose-copier write, and it stays 2 when the slot holds 7.
   - Claim 10 answers the open question in `decision-run3.md` lines 28–29. New stock control.
   - Claim 11 confirms `design_v5.md` lines 99–106 for the cells and the mirror.
   - The mode byte 255 contradicts the wording "MODE is 0" in `decision-run3.md` line 21. The byte observed at these ops is 255. Behaviour matches "not editor mode".

10. **Remaining uncertainties.** Which of the two written siblings is the durable C1 record, and which is a second copy, is not separated: both receive the working-copy value during the C1 Assign confirm. Bank number 2 follows from the index arithmetic; the menu does not label the bank. The pose copier's source of the constant 2 was not a watched load, only the setter argument and the return address. NVRAM image M is posted at shutdown, not by the Assign confirm, so this trace does not say which sibling a later boot reloads.

11. **Recommended next actions.** Point the C1 witness at a working-copy cell written with key `0x8b54` before Assign, and read that cell back after Recall. `0x8b54[163]` (`MODE_AF_AREA_TYPE`) is the cell this trace followed. Leave the live `0x99a1[0]` poke out of the relation. Keep the profile `0x5b82` and mirror unchanged checks; they already hold. Any change that weakens the relation goes to the owner. No harness change is included here.

12. **Deviations from the brief.**
    - Two dry imports failed before any session (`00a` id filter, `00b` model env) and were re-run. They start no emulator session.
    - Counted session `01` called the setter without the value, so the live byte became 0. Corrected in session `03`. The bad capture is `work/out/hooked-unset` and `work/out/cmd/01-*`.
    - Sessions boot fresh and then run `c1Ops`. They do not replay the `p-a-open` load and AF-ON presses. `p-a-open` does not enter the AF-ON editor before C1, and the witness sets are direct setter calls.
    - The stock control uses the stock image and no T8 overlay. Harness `p-k2-save` is hooks-off on the candidate image. This control is the stock firmware.
    - Session `05` plants `0x8b54[163]=7` after v1. That plant is not `c1Ops`. It is how the slot addresses were observed. Questions 1–4 are sessions 03 and 04.
    - Four counted emulator sessions. The budget is five. The three dry imports are not counted.
