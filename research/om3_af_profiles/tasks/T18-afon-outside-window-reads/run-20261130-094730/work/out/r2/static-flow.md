# Static data flow (correction round)

Stock image `inputs/00_0100_50000020.decoded.bin`, base `0x60021020`. Overlay bytes are the T6 CSV applied in `work/scripts/callscan.mjs`. Listings cited below are the existing disassemblies. No instruction was executed.

## Writer stores (corrects run 1 claim 5)

`ref/analysis/button-af/readiness/t8d-afon-target-record/out/disasm-writer-t8d2.txt` and `ref/analysis/button-af/readiness/t14-stock-afon-vs-halfpress/out/call-graph.md`.

`0x609b3c99` `movhu D0,(0xc,sp)` stores the `0x1dd1[0]` getter result on the stack. `0x609b3caa` `movhu D0,(0xe,sp)` stores the `0x1dd1[1]` result on the stack. Neither instruction writes the record.

`0x609b3cee` is the return site of the `0x1e01[0]` call (`disasm-writer-t8d2.txt` line 35). The instruction there is `extbu D2`. It does not store `0x1e01`. `0x609b3cef` `mov D0,D3` moves that getter result into D3. `0x609b3d46` `movbu D3,(0xa33f2ce9)` stores it at record offset +9 (`call-graph.md` lines 16-17).

The dimension stores are later. `0x609b3d5b` reloads the stack half at +0xc and `0x609b3d5e` `movhu D0,(0xa33f2ce4)` writes vertical (record +4). `0x609b3d64` reloads the stack half at +0xe and `0x609b3d67` `movhu D0,(0xa33f2ce6)` writes horizontal (record +6).

## Wrapper `0x6041a1f9`

`ref/analysis/button-af/readiness/t9d-afon-display-size/out/disasm-getfn-t9d.txt` lines 1-4.

`0x6041a1f9` `exthu D0`, `0x6041a1fa` `exthu D1`, `0x6041a1fb` calls getter `0x60063380`, `0x6041a202` `ret [],0x4`. The key arrives in D0 and the index in D1. Both are zero-extended. The getter's D0 is still D0 at the return: this `ret` restores no data registers. The caller of the wrapper therefore receives the getter result unchanged.

`work/out/call-scan.md` lists 52 stock calls. The stock k1 outside-window `0x1e71` rows return at `0x6041a202` with caller-two `0x60419360`. That caller is the static site `0x6041935b`, whose return is `0x60419360` (`call-scan.md` line 36). Run 1's stack slot matches that site.

## Overlay reader `0x60a8f088`

`ref/analysis/button-af/readiness/live-access-audit1/live-access-audit.txt` lines 46-93. The stock image is `0xFF` at `0x60a8f088` and at the getter call `0x60a8f158` (`work/out/static-bytes.md`).

`0x60a8f117` reads `0xa031e921`. `0x60a8f11f` branches past the getter when that byte is not 0, and `0x60a8f16b` then sets D2 to 2 and D3 to 0. When the byte is 0, `0x60a8f126` reads `0xa031e920`: non-zero selects D2 = 1 (`0x60a8f135`), zero selects D2 = 0 (`0x60a8f140`). `0x60a8f158` calls the getter with key `0x1e71` and index 0. `0x60a8f15f` `mov D0,D3` keeps the result in D3.

D3 is the value compared with the cached byte `0xa031e923` at `0x60a8f1a0`. D2 is compared with `0xa031e924` at `0x60a8f192`. If both match, `0x60a8f1a3` jumps to `0x60a8f2a9` and the rest of the function is skipped. Otherwise D3 has already been captured and the function continues into the frame path that uses the cached pair.

The caller `0x60a8f608` is the static call site. `work/out/call-scan.md` line 27: the only call of `0x60a8f088` in the overlay image is `0x60a8f601`, returning at `0x60a8f608`. Run 1's 16-word stack at `0x60a8f15f` did not contain `0x60a8f608`. The caller reported for those rows is this call site, not a captured stack slot.

## Converter through its dimension stores

`ref/analysis/button-af/readiness/t8d-afon-target-record/out/disasm-converter-t8d2.txt`. The overlay home builder calls it at `0x60a8f71f` and returns at `0x60a8f726` (`ref/analysis/button-af/readiness/t5-afon-button-handoff/out/disasm-home-k1.txt` lines 26-35). The hook observes `0x60a8f71f` and `0x60a8f726` and, while that span is active, answers `0x1dd1` from the mirror (`afon_hooks_v14.mjs` lines 436-437 and 502-507). A trial observe on those two addresses would replace the hook's observe, so the r2 classifier uses the return address instead of a second flag.

For the custom-size arm, `0x609b3f6b` puts 7 at `(0x4,sp)` before the reads. `0x609b3f77` calls `0x1dd1` index 6; `0x609b3f7e` `mov D0,D3`. `0x609b3f86` calls `0x1dd1` index 7; `0x609b3f8d` `mov D0,D2`. `0x609b3f95` joins the `0x1df1` call and then the common epilogue.

The epilogue (`disasm-converter-t8d2.txt` lines 99-104) writes the four result bytes through A2, which the caller set to `sp+4`:

| address | store | source |
| --- | --- | --- |
| `0x609b3fcf` | `(A2+0)` | stack byte +4, the constant placed before the reads (7 on this arm) |
| `0x609b3fd1` | `(A2+1)` | D3, the `0x1dd1[6]` result |
| `0x609b3fd4` | `(A2+2)` | D2, the `0x1dd1[7]` result |
| `0x609b3fd7` | `(A2+3)` | D0, the `0x1df1` result |

`0x60a8f726` through `0x60a8f735` then move those bytes into the builder record A3. The immediate at `0x60a8f6e7` is bytes `a0 ea 31 a0`, address `0xa031eaa0` (D2 = 0). The D2 = 1 and D2 = 2 arms use `0xa031eab0` and `0xa031eac0`. `(sp+4)` goes to `(A3+2)`, `(sp+5)` is widened and stored at `(A3+4)`, `(sp+6)` is widened and stored at `(A3+6)`. Those are the builder record's kind byte and the two dimension halves. `0x60a8f789` stores the `0x1e01` result at `(A3+9)`; the hook's `RET_PLUS9` arm forces that result to 0 (`afon_hooks_v14.mjs` line 501).

This builder record is not the consumer `0xa33ca384`. The consumer write is the writer's `applyWriter` path, which copies the ten bytes the stock writer produced.

## Stock writer call and the dirty byte

`call-graph.md` lines 23-24. `0x609b3b98` calls the writer and then clears `0xa33f2cea`. `0x609b3bbc` calls the writer only when `0xa33f2cea == 1`, inside accessor `0x609b3bb2`, and that accessor returns `0xa33f2ce0`. The callers of those two sites are the pose-group refresh and the init path listed in `call-graph.md` lines 28-30.

Why a recorded session does or does not arrive with `0xa33f2cea == 1` is not settled here. The guard is the one T14 names. The session-specific cause stays open.
