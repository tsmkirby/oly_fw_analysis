# T16b result

1. **Task identifier and brief version used:** T16b, the type-3 cursor widget's write set. Brief version 2026-11-30 (`brief.md`).

2. **Research baseline used:** T16 decision and both reviews, the corrected run `ref/tasks/T16-art-cursor-editor-writes/run-20261129-224822` (`work/result.md`, `work/out/editors.md`), T2 and T2b decisions, `codec_v3.mjs`, and identity row `pas-presave`. Input image `inputs/00_0100_50000020.decoded.bin` (registration, class table, call scan). Hashes are in `work/evidence-manifest.json`.

3. **Work performed:** `python -I work/scripts/static_widget_v1.py`. Five read-only disassemblies, `tools\bin\run-ghidra.cmd -postScript OM3Disasm.java <addr> <count> work\out\dis-<addr>.txt -log work\out\ghidra-dis-*.log`, for `610da490`/`40`, `610ccd1e`/`50`, `6116e789`/`90`, `6111cc78`/`25`, and `610da7c0`/`80`. `python -I work/scripts/vtable_bfs.py`. Emulator launches, each with `OM_EMU_NVRAM=off` and `OM_EMU_MODEL=E147`: filed dry import `node26 work/scripts/watch_v1.mjs dry om-emu`; `node26 work/scripts/watch_v1.mjs q3 om-emu`; `node26 work/scripts/watch_v1.mjs q3 om-emu q3b`; `node26 work/scripts/watch_v1.mjs q4 om-emu q4`. Ledger `work/out/cmd/ledger.md`. `q3` left ART after Add Effects. `q3b` reached the three type-III titles, Add Effects, Partial Color Up, and the Super Control Panel route. `q4` seeded the 13 unnamed `pas-presave` words, saved, reopened, repeated that route, and opened a further session.

4. **Files examined:** `brief.md`; decompiled `6116e789.c`, `6111caee.c`, `610c8943.c`, `610c91f6.c`, `610c947b.c`, `610da7c0.c`, `610da72d.c`, `600624d3.c`, `600634ee.c`, `60063431.c`, `60063567.c`, `60061183.c`, `6041937f.c`; `functions.tsv` and `calls.tsv`; `menudata.mjs` widget layout; `player.mjs`, `live.mjs`, `menu.mjs` `_s_nand_write`; identity `pas-presave`; `codec_v3.mjs`. Disassembly addresses: `0x610da490`, `0x610ccd1e`, `0x6116e789`, `0x6111cc78`, `0x610da7c0`.

5. **Files created:** Everything under `work/` listed in `work/evidence-manifest.json`, including `work/result.md`, `work/out/widget.md`, `work/out/watch.md`, `work/out/screens/`, and `work/out/cmd/`.

6. **Findings:**

1. STATIC. Class `0x8003` is created by `FUN_6111caee` from the halfword at the start of a binding, via thunk `0x6111cc78` and constructor `0x610da490`, which stores vtable `0x6135993c`.
2. STATIC. The two fields equal to 15 are style s4 and s8 at binding+0x1c and +0x20. `FUN_610da7c0` copies them inside the 24-byte style block at `0x610da853`.
3. STATIC. The direct-call closure of that vtable (353 functions) reaches none of the mapped setter, indexed setter, commit, replay, fillers, whole-key default, or span copies.
4. STATIC. The trace is not complete. `FUN_610c947b` calls parent methods at vtable `+0x114` and `+0x128` when object+0x14 is non-zero, and calls through `DAT_60371440`. Construction stores 0 at object+0x14. Those indirect targets are unbounded.
5. STATIC. A mapped-setter call for UI 2017, 2031, or 2034 writes `0x5b82` index 5, 12, or 13. The whole-key default writes all 16 words from the ROM zeros. The indexed setter writes whatever index its caller passes. None of these callers is in the `0x8003` closure.
6. OBSERVED-EMU. In a booted session the 32-byte storage is at `0x62920CA6`, alias `0xA2920CA6`. A fresh arm reads `[0,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0]`.
7. OBSERVED-EMU. `q3b` reached Pin Hole III, Vintage III, Partial Color III, both Add Effects pages, the Partial Color Up surface, and the Super Control Panel route. The 16 words stayed the fresh pattern. The range watch and the commit hook recorded no `0x5b82` write on that route.
8. OBSERVED-EMU. On the first process, after the route had left ART, a settings-menu OK called the indexed setter for indices 5, 12, and 13 with value 3200. The commit returned before the store. Unnamed indices were not included.
9. OBSERVED-EMU. The labelled seed wrote the 13 unnamed `pas-presave` words at `0x60063534` and the alias. `codec_v3` decoded them to zone 2/2/2, positions 292/409/526, dim all 3, step all 1, kind 3, priority 1, aux90d1 2, current 526. The full route and a further session left those words unchanged, with no further `0x5b82` store.
10. INFERRED. No path that this handler reaches by a direct call can write an unnamed `0x5b82` word, and none of the reached screens did. A whole-key default, a span, or a replay entry still could, if some caller outside this handler runs them. The parent and singleton virtual calls are the open edges on the handler itself.

7. **Evidence for each claim:** Claims 1–5: `work/out/widget.md`, `work/out/vtable-bfs.txt`, `work/out/static-widget-v1.txt`, `work/out/dis-610da490.txt`, `work/out/dis-610da7c0.txt`, `work/out/dis-6116e789.txt`, `work/out/dis-6111cc78.txt`. Claims 6–9: `work/out/watch.md`, `work/out/q3.jsonl`, `work/out/q3b.jsonl`, `work/out/q4.jsonl`, screens under `work/out/screens/`. Claim 10: those files together.

8. **Tests and outcomes:** BOUNDARY. The direct-call closure contains no settings writer. Two families of indirect calls stay unbounded, and the Partial Color Up surface still does not compose, so editor entry stays unresolved. The watched routes, with and without profile A, stored no unnamed word.

9. **New versus previously established:** Claims 6 and the fresh 3200 pattern confirm T16 `editors.md` and T2. Claim 7 confirms T16's detents and the Partial Color Up / Super Control Panel route, including `PLANC_UNOBSERVED`. Claim 9 confirms the `pas-presave` decode. Claims 1–5 and 10 are new: T16 had not followed class `0x8003` to a vtable, and had not watched the 32-byte range or hooked `0x600634ee`.

10. **Remaining uncertainties:** The boot writes that place 3200 in indices 5, 12, and 13 happen inside `open_session`, before the watch. The instruction that copies the live 32 bytes into the M/E image was not identified; the NAND write's caller is `FUN_60061183`, and its memcpy's source was not tied to `0x62920CA6`. The parent virtual calls and the `DAT_60371440` virtual calls are unbounded. Whether the uncomposed Partial Color surface is the cursor editor remains unresolved.

11. **Recommended next actions:** Bound the vtable of `DAT_60371440` and any later store to widget+0x14. Arm the same range for reads across one posted save and name the copy into the M image. A boot-time watch would require a hook OM-Emu can install before `enter()` returns; this tree does not expose one without an edit.

12. **Deviations from the brief:** The first emulator process left ART when OK on Add Effects returned to shooting, and its later dials walked the settings menu. The route was repeated as `q3b` and again inside `q4`. One earlier dry import printed to the tool transcript and was not given its own raw files; the filed dry import is `work/out/cmd/dry.*`. Boot writes stay unwatched because the probe cannot be armed until `open_session` returns.
