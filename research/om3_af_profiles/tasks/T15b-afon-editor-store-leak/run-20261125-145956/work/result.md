# T15b result

1. **Task identifier and brief version used:** T15b, brief version 2026-11-25. EMULATOR-ONLY. No hardware. The hook and the harness were not modified.

2. **Research baseline used:** `ref/tasks/T15-afon-persistence-stage/decision-run1.md` (CLOSED-PARTIAL; the five extra M offsets). The retained run `ref/tasks/T15-afon-persistence-stage/run-20261125-142809/`, in particular `work/out/t15r1-identity/nvram-p-a-save.json`, `nvram-p-k2-save.json`, `session-p-a-save.jsonl`, and `session-p-k2-save.jsonl`. Harness v14 in that run's `work/harness/`: `afon_hooks_v10.mjs`, `plan_v4.mjs`, `real_v11.mjs`, `session_v4.mjs`, `state_v1.mjs`. `AFON-MENU-RESEARCH.md` (bank header, generation, UI pairs). T3b `stock-target-screen.md` and T3d `exp-k4-d1-summary.txt` (the two callers of setter `0x60063431`). Setter disassembly `disasm-setter-b1.txt`. Input hashes, read from the image files this run: main `inputs/00_0100_50000020.decoded.bin` SHA-256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`, 33554368 bytes, image base `0x60021020`; resource `inputs/02_0106_458c0020.decoded.bin` SHA-256 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`. The session log printed the same two hashes before the emulator started.

3. **Work performed:** Static registration walk, then instrumented sessions. Commands, in order, from the workspace root, with `OM_EMU_MODEL=E147` and `OM_EMU_NVRAM=off` set by the observation script:
   - `node26 work/scripts/layout_retained.mjs` (static; exit 0). Writes `work/out/layout-retained.json` and `work/out/layout-ui.json`.
   - `node26 work/scripts/observe.mjs p-a-save` — import failed, exit 1. The harness lives under the `ref` junction; Node realpaths it, so `../../ref/...` missed. No session ran.
   - `node26 work/scripts/observe.mjs p-a-save` — exit 0, not the retained session. The runner called `gate.perform(op)` without `op.value`, so the link setters stored 0 and `bank()` stayed 0.
   - `node26 work/scripts/observe.mjs p-a-save` — exit 0, same fault. Pose index did change (1, 2, 4). Link getters returned 0, 0.
   - `node26 work/scripts/observe.mjs p-a-save` — exit 0, same fault, now visible as setter calls `0x1db1=0` and `0x1dc1=0`.
   - `node26 work/scripts/observe.mjs p-a-save` — exit 0. This is the trace. `gate.perform(op, op.value)`. Profile images match the retained identity log. Logs in `work/out/obs-p-a-save/`.
   - `node26 work/scripts/observe.mjs p-k2-save` — exit 0. Logs in `work/out/obs-p-k2-save/`.
   Command text, exit codes, and the joined console output are under `work/out/cmd/`.

4. **Files examined:** The brief, `TASK.md`, `templates/result.md`, the decision and the retained NVRAM and session logs. Harness files named above (read, not written). `om-emu/emu/src/lab/hle.mjs` (hook address rules), `menu.mjs` (`observe`), `sim.mjs` (`reset` restores registers only), `mem` watch records via the running emulator. `AFON-MENU-RESEARCH.md` lines 453–489 and the UI-id pairings. `state_v1.mjs` lines 6–17. `afon_hooks_v10.mjs` lines 31–40, 235–258, 330–338, 439–482, 615–650. `disasm-setter-b1.txt` lines 107–139. Image bytes at `0x6006144c` (`50 70 40 60 de 00 00 96`) and the setter calls at `0x604193c0` (`dd 71 a0 c4 ff f0 28`) and `0x60419877` (`dd ba 9b c4 ff f0 28`).

5. **Files created:** Everything under `work/` listed in `work/evidence-manifest.json`. The trace used below is `work/out/obs-p-a-save/` and `work/out/obs-p-k2-save/`. `work/out/obs-p-a-save-divergent/`, `obs-p-a-save-r2/`, and `obs-p-a-save-r3/` are the three non-matching attempts.

6. **Findings:**
   1. OBSERVED-EMU, STATIC. M offsets 210188 and 211428 are `0x8b54[1338]` at `0x62953c0c` and `0x8b54[1648]` at `0x629540e4`. The candidate dwords are 292 and 409. K2 holds 526 in both. The UI names are MODE_AF_FRAME_POS and MODE_AF_FRAME_POS_CW.
   2. STATIC. `0x8b54` is the settings working copy, 2300 dwords, indexed by UI id. It is not one of the 63 `LIVE` slots. The packed `0x5962` cells those slots do capture stay at 526, which is why `pas-live` passed in the retained run.
   3. OBSERVED-EMU. During `pas-e-up-down`, while MODE is 1, the setter `0x60063431` stores 292 into `0x8b54[1338]`. The store instructions are `0x60063519` and the alias `0x6006351b`. The call returns to `0x6041987e`. The cell is still 292 at the final menu save.
   4. OBSERVED-EMU. During `pas-p-up-down`, while MODE is 1, the same instructions store 409 into `0x8b54[1648]`, same return address. The cell is still 409 at the final menu save. An earlier store of 409 into index 1338, on `pas-e-open-down`, is overwritten by finding 3.
   5. OBSERVED-EMU. The same keypresses also call the setter for `0x5962[0]=292` and `0x5962[4]=409` with MDR `0x604193c7`. MODE is 1, so the hook writes the mirror and does not run the native store. The live property cells stay 526.
   6. OBSERVED-EMU. `0x8b54[1646]` (EXIF 8 saved index) is written 409 and then 526 during the EXIF 8 editor, so the saved images agree and that cell is not in the diff.
   7. STATIC. `restoreLeaks` rewrites the global position, the 4 bytes at `0x62953c10` (`0x8b54[1339]`, the change-index word), the 72-byte size record at `0x62954108`, and the editor object halfword at `+0x42`. The leaked dwords sit outside those windows. `0x8b54` is not a LAYOUT key, so the setter hook does not redirect it.
   8. OBSERVED-EMU, STATIC. M offset 4 is the bank generation word at `0x62920704`. Each new value is stored by the instruction at `0x6006144f`, called from `0x600611e5`, with the bank length 262144 on the stack. The candidate steps 1 (boot), 2 (`pas-back-shoot-down`, MODE 0), 3 (menu save). K2 steps 1 (boot) and 2 (menu save) at the same instruction. Three stores, not thirteen.
   9. INFERRED. The extra step is one save of a dirty settings bank on the return to the shooting screen after the editor exits. It is the same function as the boot save and the menu save. The profile setter calls and the working-copy stores do not themselves write this word.
   10. INFERRED. Offset 4 should be treated as allowed, with the checksum at offsets 2–3. It counts saves. It is not a position. Removing the position leak would leave the extra save in place, because the accepted stores into the 13 unnamed `0x5b82` cells still dirty the bank.

7. **Evidence for each claim:**
   1. `work/out/layout-ui.json` `workDiffs`. Hits n=12 and n=14 in `work/out/obs-p-a-save/hits.jsonl`. Final sample after `pas-sv-menu2-down`: generation 3, cell 1338 = 292, cell 1648 = 409.
   2. `state_v1.mjs` lines 6–17. `0x5962` live base `0x62920bf0`. K2 hits n=5 and n=7 store 526 and nothing later changes those cells (`obs-p-k2-save/hits.jsonl`).
   3. `hits.jsonl` n=12 and n=13. `calls.jsonl` setter key 35668 (`0x8b54`), index 1338, value 292, mode 1, mdr `0x6041987e` (`1614911614`), pc `0x60063431`. Store bytes `f0 1e` and `f3 f8` at `0x60063519` and `0x6006351b` (`disasm-setter-b1.txt` lines 107–108). Call site `0x60419877` bytes `dd ba 9b c4 ff f0 28`, matching the known setter call at `0x604193c0` shifted by the site distance `0x4b7`.
   4. `hits.jsonl` n=14 and n=15. `calls.jsonl` index 1648, value 409, mode 1, same mdr and pc. Sample after `pas-p-up-down` and the final sample.
   5. `calls.jsonl` entries with key 22882 (`0x5962`), mdr `0x604193c7` (`1614910407`). Hook test at `afon_hooks_v10.mjs` lines 449–476: the pose-copier refusal requires MODE not 1; while MODE is 1 the LAYOUT path writes the mirror and finishes.
   6. `calls.jsonl` index 1646, values 409 then 526, both MODE 1, mdr `0x6041987e`. No hit on a watched cell for 1646, because that address was not watched; the final M images agree at the corresponding offset (it is absent from `workDiffs`).
   7. `afon_hooks_v10.mjs` lines 35–40 and 235–258. `SHADOW_POS` `0x62953c10` is one dword after `0x62953c0c`. `0x629540e4` is `0x24` bytes before `SIZE_REC` `0x62954108`.
   8. `hits.jsonl` n=9, n=16, n=17 in the candidate, and n=9, n=10 in K2. PC `1611011151` = `0x6006144f`. MDR `1611010533` = `0x600611e5`. Image bytes at `0x6006144c`. `AFON-MENU-RESEARCH.md` lines 470–474.
   9. Candidate hit n=16 is op `pas-back-shoot-down`, and the session log's middle M save sits between the second `afon-store` and the bank-4 writer, matching the retained identity log. Setter dirty byte `disasm-setter-b1.txt` lines 138–139. No generation hit shares an op with an `0x8b54` store.
   10. Findings 8 and 9. K2's second increment is the menu save only. The checksum allowance is the retained T10 classify, cited by the T15 decision as offsets 2–3.

8. **Tests and outcomes:**
   - Faithful `p-a-save`: PASS. Exit 0. `summary.json` `ok: true`. The three `afon-store` images equal the retained identity log, including the EXIF 6 image `[42767,8707,16386,52370,18488,3200,...]` and the EXIF 8 image ending `7172,3200,3200,14084,162`. Final working-copy cells are the leaked 292 and 409.
   - `p-k2-save`: PASS. Exit 0. Generation ends at 2. No post-boot store of 292 or 409 into the two cells.
   - Three earlier `p-a-save` runs: BOUNDARY. Exit 0, but `bank()` stayed 0 because the link setters were called with value 0. They did not reproduce the retained profile. They are kept under `work/out/obs-p-a-save-divergent/`, `obs-p-a-save-r2/`, and `obs-p-a-save-r3/`.
   - Import attempt: FAIL to start, exit 1, before any emulator session.

9. **New versus previously established:**
   - Finding 1 confirms the retained diff (`decision-run1.md`) and names the keys. New as an address assignment.
   - Finding 2 confirms `pas-live`: the 63 slots are a different object from these cells.
   - Findings 3–6 are new. The retained run had the values and not the instruction, the op, or MODE.
   - Finding 5 confirms the hook's MODE==1 mirror path (`afon_hooks_v10.mjs` header, lines 19–23) and shows the working-copy caller beside it.
   - Finding 7 confirms the T3m restore set and shows why those windows miss the saved-index UI ids.
   - Findings 8–10 are new as an instruction trace. They agree with the retained save counts (3 and 2) and identify the extra save as `pas-back-shoot-down`.

10. **Remaining uncertainties.** The generation store's mnemonic at `0x6006144f` is not disassembled here beyond the bytes and the research note that `0x6006144c` increments the word; the watch PC was `0x6006144f` on every increment. The dirty byte is one flag, so this trace does not separate which of the changing setter calls, the working-copy stores or the `0x5b82` stores, was the last one to set it before the flush. Both can. Getters of `0x8b54[1338]` do run during the editor (10 calls kept); this trace does not show whether the on-screen frame is drawn from that read or from `0x5962`.

11. **Recommended next actions.** Description only. Do not treat this as a change to the hook.
    - Smallest change that keeps the leaked keys at K2's 526: at editor entry, snapshot `0x8b54[1338]`, `0x8b54[1646]`, and `0x8b54[1648]`, and write those dwords back inside `restoreLeaks` on leave. The editor's own getters then still see the edit while MODE is 1, and the cells are stock again before the menu save. Do not widen the existing 4-byte shadow at `0x62953c10`; that window is UI 1339, which the accepted half-press path already restores. Risk to the accepted sessions is low: their profile image and their half-press record come from the mirror and from the `0x5b82` store, which this trace shows already matching the retained run. A reader of `0x8b54` in the gap between leave and the restore would see the edited value; leave already runs before the profile store.
    - Routing those three indexes to the mirror while MODE is 1, on both the getter and the setter, matches the LAYOUT treatment and also leaves the live cells at 526. Risk: any firmware read of `0x8b54` during the editor, which this trace did observe, must be answered from the mirror or the redraw desyncs from the dial. Blocking the native store and not answering the getter is the one to avoid.
    - Offset 4: classify it as an allowed header field, with offsets 2–3. Do not try to pin the generation by suppressing the extra save unless a later task wants the save count itself to match K2. That save is a consequence of the accepted profile store dirtying the bank.

12. **Deviations from the brief.** Section 0 caps observation processes at five. The import failure plus three non-matching `p-a-save` runs plus the faithful `p-a-save` plus `p-k2-save` is more than five starts. The first three matching-exit runs are not the trace: `gate.perform` was called without the operation's value, so the link cells were set to 0. Findings 1–10 use the faithful `p-a-save` and `p-k2-save` only. The observation script registers a module resolver so the harness's `../../ref` imports resolve from this workspace, and it layers a note over the setter and getter with `wrap()` so the installed hook still answers. Watches log and do not stop the CPU. No fix was implemented.
