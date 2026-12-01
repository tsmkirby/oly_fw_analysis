# T23 result

1. **Task identifier and brief version used:** T23, native packaging follow-up (candidate code space, the `0x216` binding home, and the section-7 loader). Brief version 2026-12-01. Static only. No home is chosen and nothing is built.

2. **Research baseline used:** Section 0 of `brief.md`. T22 decision, both Sol reviews (`run-20261130-221205-review`, `run-20261201-023634-review`), and the correction run `run-20261201-005434` (`layout.md`, `measure.txt`, `inventory.md`). T4 decision, the t4-afon-packaging README and `packaging-c1.md`. T4b decision and its README. `HARDWARE-STAGE0-RECORD.md` Findings 2 and 5, the task-context repair, and Completed verification. The code estimate used below is the corrected face-helper subtotal from the second Sol review: 814 / 1,206 / 1,648 bytes, excluding the 48-byte helper and the cache allowance. That sketch does not include publication or lifecycle code.

   Input hashes, measured from the files in `inputs\`:
   - main `00_0100_50000020.decoded.bin`, 33,554,368 bytes, sha256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`
   - resource `02_0106_458c0020.decoded.bin`, 143,523,776 bytes, sha256 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`

   File offset = runtime address − `0x60021020`. The loader head at `0x60045ed5` is `f1 e3`.

3. **Work performed:**
   1. `python -I work\scripts\t23_scan.py` — section table, every `ff` run of at least 256 bytes, absolute words for dest/end/directory/array, PC-relative byte patterns, the `*24` census, and the call-pattern census.
   2. `python -I work\scripts\t23_classify.py` — split those run hits into instruction immediates and bare words; minimum hook distance.
   3. `tools\bin\run-ghidra.cmd -postScript T23Walk.java` with the output directory, `runs.txt`, `branch-candidates.txt` and `caller-candidates.txt`, log `work\out\ghidra-t23.log` — loader walk, hook listings, reference counts, caller windows. Program `00_0100_50000020.decoded.bin`, language `mn10300:LE:32:mn10300`. 143 functions, 0 truncated, 36 branch patterns of which 0 are instruction starts.
   4. `python -I work\scripts\t23_keys.py` — directory key and record key at each real call, looked up in the 416-record array.
   5. `tools\bin\run-ghidra.cmd -postScript T23List.java` for `0x602153f0`, `0x6031bdc8` and `0x61a567e0`, log `work\out\ghidra-list.log`.
   6. `python -I work\scripts\t23_cluster.py` — the 68 bare words in `[0x6023801e, 0x6023811e)`.
   7. `tools\bin\run-ghidra.cmd -postScript T23List.java` for `0x6124f4e5` (160 instructions) and `0x6124f63d` (80 instructions).
   8. `python -I work\scripts\t23_manifest.py` — hashes for `work\evidence-manifest.json`.

   No emulator was started. Nothing under `ref\`, OM-Emu, or the harness was modified.

4. **Files examined:** `brief.md`, `TASK.md`, `templates\result.md`. The T22, T4, T4b and hardware documents named in section 2. `tools\ghidra\Ghidra\Extensions\MN10300\data\languages\mn103.sinc` and `mn103_base.sinc` for the branch forms. Both decoded inputs. Ghidra listings at `0x60045ed5`, `0x60045e6c`, `0x60070fd4`, `0x600232d1`, `0x60023389`, `0x600226c0`, `0x60022c32`, `0x60035ece`, the nine hook sites, `0x602153f0`, `0x6031bddf`, `0x61a567f3`, and the three walkers from `0x6124f4e5` and `0x6124f63d`.

5. **Files created:** Everything under `work\scripts\` and `work\out\`, plus `work\result.md` and `work\evidence-manifest.json`. The manifest lists each path with its sha256.

6. **Findings:**

   1. `STATIC` Ninety-seven `ff` runs of at least 256 bytes sit inside loaded sections. Eight are the section tails T22 listed, plus the section-1 tail `[0x6031e910, 0x6031f000)` (1,776 bytes) and the section-4 tail `[0x60a8f088, 0x60a8f800)` (1,912 bytes). The other 89 are section-1 interior runs of exactly 256 bytes. Section 2's longest `ff` run is 140 bytes. Section 7's longest is 52 bytes. Evidence: `work/out/runs.txt`, `work/out/scan.txt` lines 132–148.

   2. `STATIC` Four instruction immediates land on a run start. `cmp 0x6031e910, A0` at `0x6031bddf` and `cmp 0x61aa42f0, A0` at `0x61a567f3` are exclusive ceilings of 8-byte scans. `mov 0x60a8f088, A2` at `0x60215405` and `mov 0x619a966c, A2` at `0x60215444` sit behind a `mov 0x0, D2` and a `beq` to `0x60215459`. The count word at `0x602153fd` is 0. The `mov 0xc4, D2` at `0x60215410` is a different slot, past an unconditional `jmp`. Evidence: `work/out/sites-list.txt`, `work/out/ghidra-refs.txt`.

   3. `STATIC` Section tails 3, 5, 6 and 8, and all 89 interior runs, have no instruction immediate and no Ghidra reference at the start. The 36 PC-relative byte patterns are not instruction starts. The 68 bare words in `[0x6023801e, 0x6023811e)` are the repeated instruction bytes `50 80 23 60`. Every one of these runs is inside its section's `[dest, end)` copy. Evidence: `work/out/classify.txt`, `work/out/cluster.txt`, `work/out/ghidra-t23.log`.

   4. `STATIC` From the nine section-2/4 hook sites, the shortest distance to any such run is 898,063 bytes. REL8 and REL16 do not reach any of them. A five-byte `jmp` REL32 does. It fits the display call, the pose call and the size call as those instructions stand, and it fits the established spans at the menu getter, the menu setter and the default writer. It does not fit the first instruction of the mapped getter, the index getter, or the section-4 writer. Evidence: `work/out/ghidra-hooks.txt`, `work/out/classify.txt` line 132.

   5. `INFERRED` No run that lacks an instruction reference is long enough for the 814-byte low end of the incomplete sketch. The three runs that are long enough (section 1 tail 1,776, section 4 tail 1,912, section 10 tail 1,296) each have an instruction immediate at the start. Section 10 is below the 1,648-byte high end. None is free. Q6 is not excluded. No home is chosen.

   6. `STATIC` The two `0x216` records are the only duplicated first word. Walk-1, walk-2 and walk-3 are first-match scans bounded by the slot count, and they are the only `*24` sites tied to directory `0x615cc934`. Evidence: `work/out/walkers-list.txt`, `work/out/walkers-3.txt`, `work/out/scan.txt` lines 1238–1244.

   7. `STATIC` Thirteen calls pass directory key 8. Nine of them read the first word of both duplicates while searching for another key or for an absent key, and return neither. Four stop before index 62. No immediate caller passes `0x216`. The only walk-3 call passes key `0x15` and takes the count-equals-1 path. Seven calls pass a non-immediate directory key. Evidence: `work/out/keys.txt`, `work/out/ghidra-callers.txt`.

   8. `INFERRED` Index 62 is the first match for key `0x216`. Returning it is open, because no immediate caller requests that key and seven callers pass a non-immediate key. Index 151 is reachable only after its twin, and a search for `0x216` does not read it. Neither record is statically unreachable. The 451 other `*24` sites are not shown to reach either index.

   9. `STATIC` The loader at `0x60045ed5` reads dest and source and does not read word2. Mode `0x10200` takes the `0x200` arm to `0x60023389`. `FUN_600226c0` copies bytes, halfwords or words. `FUN_60022c32` and the sibling routines write the `0x98d0xxxx` controller. The walked text has no inflate, no olycompress, and no CRC polynomial. The one `(0x8, A2)` load is in a different structure inside `FUN_60035feb`. Evidence: `work/out/ghidra-walk.txt`, `work/out/loader.md`.

   10. `INFERRED` Inside the stated walk bound, the mode-`0x10200` path does not consult word2 and does not inflate the copy in software. Finding 2 stays open past that bound, at the indirect call, and inside the controller. Q6 stays open.

7. **Evidence for each claim:** The file and line, or the address, is on the claim. The three question reports are `work/out/space.md`, `work/out/binding.md` and `work/out/loader.md`. Hashes are in `work/evidence-manifest.json`.

8. **Tests and outcomes:**
   - Input identity against the measured sha256 values: PASS.
   - Ghidra walk, constructor listing, and both walker listings: completed, exit 0. The walk listed 143 functions and truncated 0.
   - Question 1, question 2, and question 3 as answers about runtime use: BOUNDARY. The static search does not exclude secondary-CPU or DMA use, seven binding callers pass a non-immediate key, and the loader walk stopped at depth 6, at indirect calls, at out-of-image targets, and at the other mode arms.
   - No emulator run. That is the brief, not a failed test.

9. **New versus previously established:**
   - Claim 1 confirms the T22 r2 tail intervals and adds the section-1 and section-4 tails and the 89 interior runs. New.
   - Claim 2 confirms the hardware record's count of 0 at `0x602153fd` and the pointer `0x60a8f088`. The section-9 slot, the separate `0xc4` slot, and the two ceiling compares are new.
   - Claim 3 is new. It does not call the unreferenced tails free.
   - Claim 4 confirms the T22 hook sites and measures reach. New as a reach result.
   - Claim 5 uses the Sol review's 814 / 1,206 / 1,648 figures and applies them. New as a comparison. It chooses nothing.
   - Claims 6 and 7 confirm the three T4b walkers and tie the caller keys. The key census is new.
   - Claim 8 is new. Neither duplicate is unreachable.
   - Claim 9 confirms the T4 mode split (`0x10200` masked with `0x300` is `0x200`). The word2 result and the named copy and controller routines are new within this bound.
   - Claim 10 does not confirm and does not contradict Finding 2. The compression question stays open outside the walk.

10. **Remaining uncertainties.** Q6: a secondary CPU or a DMA descriptor that is not a literal in either image can still use a tail. Branches into `0x60215405` and `0x60215444`, other than the straight-line count-0 path, were not enumerated. Seven walker calls pass a non-immediate key, so a caller that returns index 62 is still possible. The 127 `*24` sites with no nearby address immediate could receive this base in a register. The loader walk did not enter depth 6, the indirect `calls (A1)` at `0x60035e8a`, targets outside `[0x60000000, 0x62000000)`, the log helper's callees, or the other mode arms. The `0x98d0xxxx` controller's effect on the bytes is not in the instruction stream. Publication and lifecycle sizes are still outside the 814 / 1,206 / 1,648 sketch.

11. **Recommended next actions.** Hardware evidence for Q6 before any tail is treated as usable. A trace of the seven non-immediate walker callers if the question is whether any caller returns the `0x216` record. A walk past the bound in `work/out/loader.md`, or the controller's behavior, before Finding 2 is closed. No home, no hook, and no codec change follows from this record.

12. **Deviations from the brief:** None. Section 0 limits evidence labels to `STATIC` and `INFERRED`, and those are the only tags used above.
