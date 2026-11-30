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

- Line 10: `0x609b3c99` is `movhu D0,(0xc,sp)` after the getter of `0x1dd1` index 0. The half is the vertical size.
- Line 15: `0x609b3caa` is `movhu D0,(0xe,sp)` after `0x1dd1` index 1. The half is the horizontal size.
- Line 35: `0x609b3cee` follows the getter of `0x1e01` index 0. Line 36 moves D0 to D3. That byte is record offset +9.

The writer's own caller is two levels up from the getter. The call frame is `alloc 32`, so the caller's return is at stack index `(12+32)/4` = 11.

- `0x60a8f3b0` is the return of the overlay call at `0x60a8f3a9` (`work/out/call-scan.md`). That call is not in the stock image.
- `0x609b3bc1` is the return of the stock call at `0x609b3bbc` (same scan; also `disasm-writer` callers in `ref/analysis/button-af/readiness/t14-stock-afon-vs-halfpress/out/call-graph.md`).
- `0xa2100007` is the harness sentinel. It is the hook's `l.call` of the writer from `applyWriter`. The hook answers `0x1dd1` from the mirror and forces `0x1e01` to 0 while that call is in progress (`afon_hooks_v14.mjs` lines 458-471).

`0x60a8f789` is the instruction after the overlay call at `0x60a8f782` (`ref/analysis/button-af/readiness/t5-afon-button-handoff/out/disasm-home-k1.txt` lines 49-50). The next instruction stores D0 at `(A3+9)`. The hook's `RET_PLUS9` arm forces D0 to 0 before that store (`afon_hooks_v14.mjs` line 501). The caller of that function is `0x60a8f4c8`, the instruction after the call at `0x60a8f4c1`, and every saved stack has that word at index 15.

`0x60a8f15f` is `mov d0,d3` after the getter of `0x1e71[0]` (`live-access-audit.txt` lines 65-67). The read happens only when `0xa031e921` is 0 (lines 46-51). `0xa031e920` selects D2 and does not skip the read (lines 52-64). The function begins at `0x60a8f088`. The patched image has one call of it, at `0x60a8f601`, returning to `0x60a8f608` (`call-scan.md`). The stock image has none. `0x1e71` is not a layout key, so the hook does not answer it. Every observed return was 0, passthrough.

`0x6041a202` is the `ret` of the shared wrapper `0x6041a1f9`. Its caller here is the call at `0x6041935b`, which returns to `0x60419360` (`call-scan.md`). The wrapper is stock code. Stock k1 reaches it. The value returned was 0 on every display read.

Stock k1 does not reach the other sites. `work/out/static-bytes.md` shows the stock image is `0xFF` at `0x60a8f088`, `0x60a8f158`, `0x60a8f782` and `0x60a8f789`. The call scan finds the writer call at `0x60a8f3a9` only after the T6 overlay is applied. The hook is not installed on k1, so `applyWriter` never runs. The stock calls at `0x609b3b98` and `0x609b3bbc` are in the stock image, and the candidate display sessions did enter `0x609b3bc1` four times per size index. The stock k1 session entered neither. The AF-ON branch that leads into the overlay reads is the `0xa031e920` / `0xa031e921` tests above, and that code is not present to execute on the stock image.

## 3. Live size against the profile

Start 02 saved a C3 profile (decoded zone 8, every dimension 3) and then faulted before the size edit. Start 03 loaded that NVRAM. `effect-b/saved-profile.json` still decodes to zone 8 and dimensions all 3. The native size edit then wrote live `0x1dd1[6]=27` and `0x1dd1[7]=19`. Indices 0 and 1 stayed 3. The stored record was unchanged (`effect-b/size.json`, `recordSame: true`). T17 r2's edit of the same menu wrote 19 and 27 into those two slots. This run's dials landed on the same two numbers in the other order. Both differ from 3.

At the AF-ON press the live zone was 2, the mirror zone was 8, and the mode byte was 255. Current live dimensions were `[3,3,3,3,3,3,27,19,3,3]`.

Outside-window reads on that press, release, and half-press (`effect-b/press.json`):

- Writer sites `0x609b3c99` and `0x609b3caa` returned 3. That equals the profile dimension and the live current dimension. It does not equal the live C3 slots 27 and 19. The writer reads indices 0 and 1, not 6 and 7.
- `0x609b3cee` and `0x60a8f789` returned 0. `0x1e01` has no live size cell in this map.
- Two further reads, `0x1dd1[6]` at `0x609b3f7e` and `0x1dd1[7]` at `0x609b3f8d`, returned 3. At that moment the live bytes were 27 and 19 and the mirror bytes were 3. The saved stack contains `0x60a8f726`, the converter return. The hook answers `0x1dd1` from the mirror while that converter is active (`afon_hooks_v14.mjs` lines 502-507). Those reads returned the profile's 3, not the live 27 and 19.
- `0x1e71` returns were 0, passthrough.

The consumer at `0xa33ca384` changed on the press. Before: `14,2,2,0,27,0,39,0,0,0`. After press, after release, and after half-press: `14,2,3,0,3,0,3,0,0,0` (position 526, kind 3, dimensions 3 and 3). T17's C3 AF-down bytes were `58,0,7,0,3,0,3,0,0,0`. The dimensions match the profile. The position and kind match the live shooting zone, which was still Small, not the stored C3 record. The live values 27 and 19 do not appear in the consumer. They do appear in the size editor's own outside-window reads on `sz-ok`, through the wrapper `0x6041a202`, while that editor is committing the cells. Those reads are the editor looking at the cells it writes. They are not copied into the AF consumer afterwards.

The stored profile still decodes to zone 8 after the press (`avail/avail.json` `decodedOff`).

## 5. Conclusion

The outside-window size reads on the AF-ON press did not replace the profile. The writer reads indices 0 and 1, which were still 3 on both the profile and the live current cells, so those reads cannot show a difference. The reads that did touch the diverged slots returned the mirror's 3, and the published consumer dimensions are 3 and 3. The live 27 and 19 never reached the consumer or the stored record.

What did differ from T17's C3 press is the rest of the published record: position 526 and kind 3, with the live zone still 2, against T17's position 58 and kind 7. The profile zone was in the mirror and in the stored record. It was not the live shooting zone at the moment of that press.

The availability trial is in `work/out/avail.md`. With C3 cleared, the AF-ON press published `58,0,3,0,3,0,3,0,0,0`. The stored record still decoded to zone 8.

Nothing here changes the hook, the codec, or the plan. Left open, and not chosen: whether a press taken while the live zone is already C3 would publish kind 7 after this size edit; whether the converter's mirror answer for indices 6 and 7 is the behaviour a later change should keep; and the stock path's reason for never entering `0x609b3bc1` during this particular display session, beyond the absence of the overlay and the hook.
