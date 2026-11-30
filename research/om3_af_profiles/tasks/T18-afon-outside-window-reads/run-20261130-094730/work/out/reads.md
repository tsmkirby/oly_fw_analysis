# Outside-window reads of 0x1dd1, 0x1e01 and 0x1e71

Instrumentation recorded each getter and did not change the value it returned. Display sessions use the same settle bound as T13d: `idlePeriodMs` 316 and `boundMs` 599.60794 from `ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/out/ref-k1e-a.json`. No extra `frame()` shot was added during the display reproduction. Counts below are `category === "frame"` and outside a refresh window, which is the T13d comparison. Substitutions are listed apart from getter calls.

The raw `caller2` field in `reads.json` is a loose stack scan and often lands on a saved register. The caller two levels up reported here is the return address fixed by that function's call frame, checked against the saved stack.

## 1. Display sessions, one process, four opens

Start 01. Wall times: seed-a 33625 ms, seed-b 33957 ms, k2 33987 ms, k1 25886 ms. T13d's display processes were about 33 s, 33 s, 34 s and 26 s. The hook is `afon_hooks_v14`. T13d used `afon_hooks_v9`. The frame counts still match.

| session | 0x1dd1 frame | 0x1e01 frame | 0x1e71 frame | T13d |
| --- | --- | --- | --- | --- |
| disp-seed-a | 38 | 31 | 45 | 38 / 31 / 45 |
| disp-seed-b | 38 | 31 | 45 | 38 / 31 / 45 |
| disp-k2 | 32 | 28 | 45 | 32 / 28 / 45 |
| disp-k1 stock | 0 | 0 | 38 | 0 / 0 / 38 |

`work/out/disp-compare.json` is that table. One extra `0x1e71` read sits outside the frame category: seed-a and seed-b have one in `seed`, k2 and k1 have one in `link` and one in `assert`. Those are the same wrapper return, value 0.

### seed-a frame reads

Same shape on seed-b, except the three hook writer-window reads of `0x1dd1` return 1 there because the mirror byte is 1. On seed-a the mirror byte is 3 and the live planted byte is 1.

| n | key | index | return address | caller two up | answer | value |
| --- | --- | --- | --- | --- | --- | --- |
| 12 | 0x1dd1 | 0 | 0x609b3c99 | 0x60a8f3b0 | passthrough | 1 (live) |
| 12 | 0x1dd1 | 1 | 0x609b3caa | 0x60a8f3b0 | passthrough | 1 |
| 12 | 0x1e01 | 0 | 0x609b3cee | 0x60a8f3b0 | passthrough | 0 |
| 4 | 0x1dd1 | 0 | 0x609b3c99 | 0x609b3bc1 | passthrough | 1 |
| 4 | 0x1dd1 | 1 | 0x609b3caa | 0x609b3bc1 | passthrough | 1 |
| 4 | 0x1e01 | 0 | 0x609b3cee | 0x609b3bc1 | passthrough | 0 |
| 3 | 0x1dd1 | 0 | 0x609b3c99 | 0xa2100007 | writer-window | 3 (mirror) |
| 3 | 0x1dd1 | 1 | 0x609b3caa | 0xa2100007 | writer-window | 3 |
| 3 | 0x1e01 | 0 | 0x609b3cee | 0xa2100007 | writer-window | 0 |
| 12 | 0x1e01 | 0 | 0x60a8f789 | 0x60a8f4c8 | hook-return-site | 0 |
| 7 | 0x1e71 | 0 | 0x60a8f15f | 0x60a8f608 | passthrough | 0 |
| 38 | 0x1e71 | 0 | 0x6041a202 | 0x60419360 | passthrough | 0 |

k2 has the same rows except the three `0xa2100007` writer-window groups. That is the whole 38−32 and 31−28 gap. k2 never armed the hook's writer.

k1 has only the wrapper row: 38 frame reads of `0x1e71` at `0x6041a202`, caller `0x60419360`, answer `no-hook`, value 0. It has no `0x1dd1` and no `0x1e01` outside a refresh window.

Substitutions, not counted above: seed-a and seed-b each have 6 substituted `0x1dd1` reads whose recorded back is `0x60419360`. k2 and k1 have none.

## 2. What each return address is

`0x609b3c99`, `0x609b3caa` and `0x609b3cee` are inside the stock writer `0x609b3c79`. The listing is `ref/analysis/button-af/readiness/t8d-afon-target-record/out/disasm-writer-t8d2.txt`.

- Line 10: `0x609b3c99` is `movhu D0,(0xc,sp)`. It stores the `0x1dd1[0]` result on the stack. It does not write the record.
- Line 15: `0x609b3caa` is `movhu D0,(0xe,sp)`. It stores the `0x1dd1[1]` result on the stack.
- Line 35: `0x609b3cee` is the return site of the `0x1e01[0]` call. The instruction is `extbu D2`. Line 36, `0x609b3cef`, moves that result from D0 to D3. `0x609b3d46` stores D3 at record offset +9 (`0xa33f2ce9`).
- The dimension stores are `0x609b3d5e` (stack half +0xc into `0xa33f2ce4`, vertical) and `0x609b3d67` (stack half +0xe into `0xa33f2ce6`, horizontal). The full path, including the wrapper, the overlay reader, and the converter's stores at `0x609b3fcf` through `0x609b3fd7`, is `work/out/r2/static-flow.md`.

The writer's own caller is two levels up from the getter. The call frame is `alloc 32`, so the caller's return is at stack index `(12+32)/4` = 11.

- `0x60a8f3b0` is the return of the overlay call at `0x60a8f3a9` (`work/out/call-scan.md`). That call is not in the stock image.
- `0x609b3bc1` is the return of the stock call at `0x609b3bbc` (same scan; also `disasm-writer` callers in `ref/analysis/button-af/readiness/t14-stock-afon-vs-halfpress/out/call-graph.md`).
- `0xa2100007` is the harness sentinel. It is the hook's `l.call` of the writer from `applyWriter`. The hook answers `0x1dd1` from the mirror and forces `0x1e01` to 0 while that call is in progress (`afon_hooks_v14.mjs` lines 458-471).

`0x60a8f789` is the instruction after the overlay call at `0x60a8f782` (`ref/analysis/button-af/readiness/t5-afon-button-handoff/out/disasm-home-k1.txt` lines 49-50). The next instruction stores D0 at `(A3+9)`. The hook's `RET_PLUS9` arm forces D0 to 0 before that store (`afon_hooks_v14.mjs` line 501). The caller of that function is `0x60a8f4c8`, the instruction after the call at `0x60a8f4c1`, and every saved stack has that word at index 15.

`0x60a8f15f` is `mov d0,d3` after the getter of `0x1e71[0]` (`live-access-audit.txt` lines 65-67). The read happens only when `0xa031e921` is 0 (lines 46-51). `0xa031e920` selects D2 and does not skip the read (lines 52-64). D3 is then compared with the cached byte `0xa031e923`. The function begins at `0x60a8f088`. The patched image has one call of it, at `0x60a8f601`, returning to `0x60a8f608` (`call-scan.md` line 27). That caller is the static call site. Run 1's 16-word stack at `0x60a8f15f` does not contain `0x60a8f608`. The stock image has no call. `0x1e71` is not a layout key, so the hook does not answer it. Every observed return was 0, passthrough.

`0x6041a202` is the `ret` of the shared wrapper `0x6041a1f9`. Its caller here is the call at `0x6041935b`, which returns to `0x60419360` (`call-scan.md`). The wrapper is stock code. Stock k1 reaches it. The value returned was 0 on every display read.

Stock k1 does not reach the other sites. `work/out/static-bytes.md` shows the stock image is `0xFF` at `0x60a8f088`, `0x60a8f158`, `0x60a8f782` and `0x60a8f789`. The call scan finds the writer call at `0x60a8f3a9` only after the T6 overlay is applied. The hook is not installed on k1, so `applyWriter` never runs. The stock calls at `0x609b3b98` and `0x609b3bbc` are in the stock image. `call-graph.md` lines 23-24: `0x609b3bbc` calls the writer when `0xa33f2cea == 1`. The candidate display sessions entered `0x609b3bc1`. The stock k1 session entered neither. Why those sessions differ at that guard is open. The `0xa031e920` / `0xa031e921` tests are the overlay reader's local condition. They are not present on the stock image, and they are not the guard on `0x609b3bbc`.

## 3. Live size against the profile

The size edit is native use of the stock size menu in the overlay session. It is not a `setKey` write. Run 1 and r2 start 05 both wrote live `0x1dd1[6]=27` and `[7]=19`, left indices 0 and 1 at 3, and left the stored record unchanged (zone 8, every dimension 3). T17 r2 wrote 19 then 27 into the same two slots. Either order differs from 3.

### Run 1 timing

`effect-b/press.json` field `consumerAf` is the snapshot `kit.press` returned, which is the key-up. Its bytes are `14,2,3,0,3,0,3,0,0,0`. The same file's later settle updates that snapshot's target. The session's writer events, `effect-b/session.jsonl`, are a direct consumer write of `19,0,7,0,3,0,3,0,0,0`. Those two records are not the same edge.

### r2 held edges

`work/out/r2/05-size/edges.json`. The consumer is `0xa33ca384`, read when the key operation returned and before the screenshot. The down samples are held. Screenshots: `work/out/r2/screens/05-size-t18-r2-05-size-084-af-down.png`, `085-af-up.png`, `086-s1-down.png`.

| edge | held | live zone | consumer bytes |
| --- | --- | --- | --- |
| AF-ON down | yes | 2 | `19,0,7,0,3,0,3,0,0,0` |
| AF-ON up | no | 2 | `14,2,3,0,3,0,3,0,0,0` |
| S1 down | yes | 2 | `14,2,3,0,3,0,3,0,0,0` |

The one writer event in `05-size/writers.json` is `19,0,7,0,3,0,3,0,0,0`. That is the held AF-ON down sample, and it is run 1's writer event. Position 19, kind 7, dimensions 3 and 3. The live 27 and 19 are not in it.

T17's C3 AF-down sample is `58,0,7,0,3,0,3,0,0,0` (`04-reopen-c3/extra.json` `afterAfDown` consumer). Kind 7 and dimensions 3 and 3 match. The position is 58 there and 19 here. T17's stored record was saved at position 58. This profile decodes to position 19 (`05-size/edges.json` `beforeStored`). T17's C3 AF-up consumer is `58,0,3,0,3,0,3,0,0,0` (`afterAfUp`): the position stays 58 and the kind becomes 3. This trial's AF-ON up is `14,2,3,0,3,0,3,0,0,0`, position 526 and kind 3. The consumer before the press was `14,2,2,0,27,0,39,0,0,0`, so the up kept position 526 and changed the kind and the dimensions. It is not T17's C3 up sample, and it is not a copy of the pre-press bytes.

Outside-window reads on `af-down`, classified from the live and mirror bytes stored on that row:

| key | index | return | value | live at the read | mirror at the read | class | answer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0x1dd1 | 0 | 0x609b3c99 | 3 | 3 | 3 | both | passthrough, and again writer-window |
| 0x1dd1 | 1 | 0x609b3caa | 3 | 3 | 3 | both | passthrough, and again writer-window |
| 0x1dd1 | 6 | 0x609b3f7e | 3 | 27 | 3 | mirror | hook-converter |
| 0x1dd1 | 7 | 0x609b3f8d | 3 | 19 | 3 | mirror | hook-converter |
| 0x1e01 | 0 | 0x609b3cee and 0x60a8f789 | 0 |  |  | not-size | writer-window, and hook-return-site |
| 0x1e71 | 0 | 0x6041a202 | 0 |  |  | not-size | passthrough |

`both` means the returned byte equalled the live byte and the mirror byte at that read. Indices 0 and 1 were 3 in both cells, so they are not a profile-only answer. Indices 6 and 7 are inside the converter (`0x609b3ecd` through `0x609b3fda`). The hook source answers `0x1dd1` from the mirror while its own converter span is active. The returned 3 matched the mirror and not the live 27 and 19. `0x1e01` and `0x1e71` have no mirror slot in `LAYOUT`.

Setters were recorded by wrapping the setter hook the candidate installs and by a passthrough `hook_rt` on the runtime return address. The return hook does not delete itself and does not change D0. `05-size/setters.json` has 79 rows. 77 have `retVia` `hook-rt-passthrough`. The other two are the harness link sets, whose return is the HLE sentinel.

## 5. Conclusion

Limited to the consumer writes and the snapshots that were taken.

On the size trial the held AF-ON down consumer, and the writer event, are `19,0,7,0,3,0,3,0,0,0`. The live C3 size 27 and 19 is not in those bytes. The reads of the diverged slots returned the mirror's 3 at the moment of the read. The AF-ON up consumer and the following S1-down consumer are `14,2,3,0,3,0,3,0,0,0`. The stored record stayed zone 8 with every dimension 3.

The availability comparison is in `work/out/avail.md`. With C3 cleared, the held AF-ON down consumer is again `19,0,7,0,3,0,3,0,0,0`, and the AF-ON up consumer is `58,0,3,0,3,0,3,0,0,0`. The hook-free K1e S1-down after the same clear is `58,0,3,0,3,0,3,0,0,0`. While C3 was still the live zone, that control's S1-down was `19,0,7,0,3,0,3,0,0,0`.

The screenshots show the screen at those edges. They were not measured as a frame size.

Nothing here changes the hook, the codec, or the plan. Left open, and not chosen: whether the converter should keep answering indices 6 and 7 from the mirror; what a press does after C3 has been turned back on, which this round did not reach; and why a session does or does not arrive at `0x609b3bbc` with `0xa33f2cea == 1`.
