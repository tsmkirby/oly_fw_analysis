# T33 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §§0–3, `work/result.md`, the manifest, the output records, the scripts, and all six audit files. I checked T25’s established arrow findings, T28’s free and held press findings and round-2 corrections, T29’s stock control and claim rule, and the T30 dev edge README, driver, hook, and saved edge records. I compared the relevant E147 image bytes with the cited decompilations and checked the run-11 harness against its freeze. The review was read-only. No emulator, Ghidra, or supplied script was run.

3. **Hash verification:** All 126 file and prefix entries matched, including every recorded byte count. The top-level `brief_sha256` also matched. The groups below enumerate the matching entries.

   - **MATCH** — `inputs/00_0100_50000020.decoded.bin`, `inputs/02_0106_458c0020.decoded.bin`, and the full `om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin` and its first 10,197,472 bytes.
   - **MATCH** — `brief.md`, `TASK.md`, `templates/result.md`, the T25, T28, and T29 `decision.md` files, T30 `dev/edge/{README.md,qm_v1.mjs,afon_hooks_qm.mjs}`, and T30 `dev/codec_v4.mjs`.
   - **MATCH** — `ref/analysis/decompiled-main/functions/{6108166e,61082377,610b43f9,610b4c00,610b9eb7,610b9fdb,610ba097,61085086,61091e4b,6109fec4,610c7fa9}.c` and `om-emu/emu/src/{core/cpu.mjs,fw/models.mjs}`.
   - **MATCH** — `work/result.md`, `work/out/{producer.md,desync.md,options.md,scan-imm.txt,sites.txt}`, and `work/scripts/{afon_hooks_qm.mjs,codec_v4.mjs,dump-sites.mjs,manifest.mjs,qm_v1.mjs,scan-imm.mjs}`.
   - **MATCH** — `work/out/cmd/01` through `04`, each with `-command.txt`, `-stdout.txt`, `-stderr.txt`, `-exit.txt`, and `-shell.txt`. Also `run-01.cmd` through `run-04.cmd`, `copies.md`, `ledger.md`, and `work/out/qm/cmd/starts.log`.
   - **MATCH** — In each of `work/out/qm/{q01-stock,q02-cand,q03-stock,q04-cand}`, `counts.json`, `hits.json`, `mode-changes.json`, `mode-writes.json`, `qm-steps.json`, `samples.json`, `session.jsonl`, `shots.json`, `summary.json`, `trial-writes.json`, and `watches.json`. Also `source-changes.json` and `source-pubs.json` in q03 and q04, the `t28r2-<run-directory>-{a,b}-end.png` files in q01, q02, and q04, and the six `screens/t28r2-{q01,q02,q04}-{a,b}-end.png` files.
   - Every file under `work/` is accounted for. The manifest itself matched the separate harvest hash in `audit/run-log.json`. Manifest integrity and source coverage are separate checks. The compared T30 edge output files are missing from the manifest.

4. **Claim-by-claim:**

   1. **CONFIRMED** — All four untruncated `mode-writes.json` records show only `0x610ba1b2` for `0x6246593c` and `0x610ba1f4` for `0x62465954`. Neither alias logged a store during the watch windows.
   2. **CONFIRMED** — The image bytes and `FUN_610ba097` agree on the copies from source `+0x20` to destination `+0xc` and source `+0x38` to destination `+0x24`.
   3. **CONFIRMED** — All 42 q03 and 49 q04 publisher samples give destination `0x62465930` and source `0x62458510`.
   4. **CONFIRMED** — I decoded all six relative call targets from the image. The four publisher calls and the two quick-move wrapper calls match. `FUN_6108166e` also has a wrapper call at `0x61081e78`, outside the two quick-move claim sites.
   5. **CONFIRMED** — q01’s free Right published `0x9f` and `0xaf`. Its raw hits show both sends, the `0x9713`/`0x9749` GUI sequence, and arrival at `0x0405`. Live moved from 526 to 529.
   6. **CONFIRMED** — The immediate stores and function attribution match. `610b43f9.c` also shows an `0xaf` route for mode `0x3b` with nonzero scratch field `+0xe4`. The report’s condition is sufficient on one route.
   7. **CONFIRMED** — The initial held Right published `1` and then `0xb0` in q01 and q04. q01 stayed in shooting. q04 has no `0x9f` scratch change for that key.
   8. **CONFIRMED** — The image and decompilations corroborate the two default-`1` stores and both named `0xb0` stores. q04 also records `0xb0` changes from `0x610a3fac` and `0x6109f3f0`.
   9. **SUPPORTED-NOT-INDEPENDENT** — q03 records the `0x11` scratch store and publication, the `0x900a` actuator hit, and live 529 → 532 in direct. Its added test body is outside the observer-only allowance.
   10. **CONFIRMED** — The image contains both key/index pairs at the cited addresses. `FUN_610b9fdb` matches the first dword of each 16-byte entry and stores the second at scratch `+0x20`. The live table pointer remains unresolved.
   11. **CONFIRMED** — q01 and q04 show the AF-ON close sequence, including `0xa0` and `0xb0`. q01’s phase-(c) held Right reopens direct after that close. q01 then closes via the stock-only `pre-free-ok` path, sends `0x14` and `0x16` across OK down and up, and publishes `0x9f`/`0xaf` on the next free Right. q03’s final free Right also follows OK.
   12. **CONFIRMED** — The image contains the `0xa0` store at `0x610b4dd5` in the `FUN_610b4c00` dispatch region. The decompilation omits the block as unreachable, and the q04 phase-(b) scratch log shows the store executing.
   13. **CONFIRMED** — q04’s session confirms the two claims at `0x9f` and `0xaf`. The AF-ON point moved 403 → 406, live stayed 529, and the screen stayed in shooting. The release published `0x13`, then AF-ON up published `1`.
   14. **CONFIRMED** — On the next free Right down, `0x610ba00b` wrote `0x11` to scratch and `0x610ba1b2` published it. q04’s raw hits show send index `0x11` and message `0x900a` with GUI `0x0108` before and after. Live stayed 529, and Right up published `0x13`. q02 corroborates the publication.
   15. **OVERSTATED** — q04 shows no phase-(c) `0xa0` value change at the watched scratch fields and no observed return to open-editor dispatch. That supports an absent observed close sequence. The trace does not establish absence of entry into `FUN_610b4c00`.
   16. **OVERSTATED** — The inferred state mismatch is supported. The exact write or callback that selects the next table, the effect of skipping the producer, and the sufficiency of a replayed close are unresolved. `FUN_610ba097` also copies state fields beyond the two argument words. The three options name real stock functions, and the conclusion takes no design decision.

5. **Contradictions with established findings** — None. The observations agree with T25 §“Established,” T28 §“Established” and its first round-2 correction, T29 §“Established,” and T30 dev edge §“Results.”

6. **Alternative explanations** — The dispatch change could involve another global, a callback invoked by `FUN_610b43f9`, or state copied by `FUN_610ba097`. `_DAT_62b7f9b8` is one candidate among several state changes. For the close, q01 logs `0x972b` on the AF-ON transition out of direct and `0x900d` on OK release, followed in each case by a return to shooting. Those GUI records do not isolate which stock operation re-arms open-editor dispatch.

7. **Scope and safety:** Four starts are recorded, each with the four required raw files, a well-formed zero exit status, and a matching shell status. The audit reports zero isolation violations and no changes to protected inputs. The current OM-Emu HEAD and normalized local diff match the pin, and all 289 sealed run-11 harness files match. The hook and codec copies are byte-identical to their sources. The driver diff preserves T30 edge key actions but adds a separate `QM_INEDIT` body that seeds 71 bytes of emulator RAM and drives a new sequence in q03. That is a recorded behavior change beyond passthrough observation. The candidate used the inherited T8 in-memory overlay. I found no new image construction, Ghidra launch, writes outside `work/`, or hardware recommendation.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   1. Mark q03 as supplemental evidence from a non-passthrough test body and exclude it from the compliant evidence set. Ground the stock open and reset findings in q01, the observed AF-ON close stores in q04 phase (b), and the `0x11` desync in q02 and q04. Qualify the q03 stock in-editor scratch trace accordingly.
   2. Bound writer and close-path absence claims to the recorded watch windows. Add the alternate `0xaf` condition, qualify the `0xb0` writer list as non-exhaustive, and distinguish the first Right after AF-ON close from the final free Right after OK.
   3. In Q3, identify the proposed earlier interception at entry to `FUN_610b43f9` as exploratory and account for its other calls and state writes. Give the observed `0xb0`/`1` pair as the pre-press argument values, with restoration safety and dispatcher effects unresolved. Replace “There is no single close index” with the recorded close sends and GUI transitions, and leave the sufficiency of any single replay unresolved.
   4. Add the compared T30 edge outputs and the inherited candidate overlay to the manifest. Preserve or identify the exact driver revision used by q01 and q02, and record the instruction walk that supplied the final two call sites in `sites.txt`.

   **Optional improvements** — In a separately authorized follow-up, capture the live lookup-table pointer and the state writes across the producer, publisher, and close paths.