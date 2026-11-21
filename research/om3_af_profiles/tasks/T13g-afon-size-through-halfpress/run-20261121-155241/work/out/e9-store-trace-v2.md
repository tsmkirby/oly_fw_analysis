# e9 store trace, v2

Faithful `disp-seed-a` through e10. `gate.perform(op, op.value)`, the convention in `exec_v3.mjs` lines 104–113. Getter answers were not changed. v1 is unchanged and is not this session.

## Fidelity at the e8 after-state

OBSERVED-EMU (`work/out/v2/fidelity.json`, repeated by `work/out/v2/trace.json` and `work/out/v2/getters.json`).

| name | address | e8 after |
|---|---|---|
| live `0x1dd1` | `0x62920982` | 1, 1 |
| half buffer | `0xa33f2ce0` | 14, 2, 2, 0, 1, 0, 1, 0, 0, 0 |
| consumer | `0xa33ca384` | 17, 2, 3, 0, 3, 0, 3, 0, 0, 0 |
| mirror sizes | `0xa031eec6` (`0xa031eeb0+0x16`) | 3, 3 |
| owner | `0xa031ed04` | 2 |

The plants passed their declared values: `0x84d1[0]=2`, `0x1dd1[0]=1`, `0x1dd1[1]=1`, `0x99a1[0]=0`, `0x1db1[0]=1`, `0x1dc1[0]=1`.

## What e9 did

OBSERVED-EMU (`work/out/v2/digest.txt` edges). Phase is the operation id plus before/during/after. Lab time is recorded so a shared boundary time is not used as the edge id.

| edge | phase | owner `0xa031ed04` | consumer `0xa33ca384` | half `0xa33f2ce0` | live `0x62920982` | mirror `0xa031eec6` |
|---|---|---|---|---|---|---|
| e9 before | `seed-a-e9` before | 2 | 17,2,3,0,3,0,3,0,0,0 | 14,2,2,0,1,0,1,0,0,0 | 1,1 | 3,3 |
| e9 after | `seed-a-e9` after | 2 | 17,2,3,0,1,0,1,0,0,0 | 14,2,2,0,1,0,1,0,0,0 | 1,1 | 3,3 |

Bytes 4 and 6 go from 3 to 1. Owner stays 2. The half buffer and the live cells stay at the e8 values. The mirror stays 3,3. The e9 after consumer is not a copy of the whole half buffer: byte 0 stays 17 and byte 2 stays 3.

OBSERVED-EMU (`work/out/v2/session-trace/session-disp-seed-a.jsonl` lines 30, 32 and 34). Three `step:writer` rows, bytes `[17,2,3,0,3,0,3,0,0,0]`. Line 30 is immediately before the e2 late-return lines, line 32 is before the e7 late-return, and line 34 is before the e9 late-return. INFERRED those rows are e2, e5 and e8, the edges where owner enters 2. No writer row falls between the e9 late-return (line 35) and `step:done` (line 36). The e9 after-state is not the writer product, so e9 does not run `applyWriter`.

## The instructions that store the consumer

OBSERVED-EMU (process 05, `work/out/v2/digest.txt`), phase `seed-a-e9` during. A0 is `0xa031edf0`, A2 is `0xa33ca384`, MDR is `0x60903e5d`.

| PC | address | size | value | insns |
|---|---|---|---|---|
| `0x60903e70` | `0xa33ca388` (consumer+4) | 2 | `0x1` | 49872 |
| `0x60903e76` | `0xa33ca38a` (consumer+6) | 2 | `0x1` | 49874 |

STATIC (`work/out/obs/static-chain.txt`, patched image). Both PCs are in the record copy entered at `0x60903e55`. The call at `0x60902a31` is `call 0x60903e55`, return `0x60902a36`, inside the function entered at `0x609029f1`. The call at `0x60a8f21f` is `call 0x609029f1`, return `0x60a8f226`, in the patched reconcile body. The observed stack at the stores begins `0x60903e5d`, `0xa33f2c9c`, `0x60902a36`, `0x603cee25`, `0x62458510`, `0xa031edf0`, `0x2`, `0x60a8f226`. `0x603cee20` is `call 0x603cee28`, return `0x603cee25`, so that word is a return address and is not a direct call of the copy. `0x612f5dd9` is on the stack and is not confirmed as a return address.

The stock writer `0x609b3c79` is not on this chain.

## Where A0 comes from

STATIC at `0x60a8f64a` (`static-chain.txt`). The overlay replaces `0x609b3bb2` with a jump here. The body requires `(0xa031ed06)==1`, owner `(0xa031ed04)` equal to 1 or 2, and the pointer at `(0xa031ed08)` equal to `0xa031edc0`, `0xa031edd0`, `0xa031ede0` or `0xa031edf0`. It then does `mov D0,A0` and returns. Any other pointer jumps to `0x609b3bb8`, the stock path, which still returns the half buffer `0xa33f2ce0`.

OBSERVED-EMU. During e9, `0x60a8f20c` stores `0xa031edf0` to `0xa031ed08` (insns 49811), and `0x60a8f213` stores owner 2 to `0xa031ed04` (insns 49813). The copy then runs with A0 `0xa031edf0`. INFERRED: the enabled-byte test passed, because the profile arm returned that pointer.

## Where the 1 is produced

OBSERVED-EMU, same e9 during, before the consumer copy. Instruction counts are the CPU counter `getRegs()[15]`, which matched the watch `insns` field on the consumer store (49872). Counts are comparable inside one edge. The harness restores registers around its capture reads, so the after-snapshot counter is not a session total.

Getter returns are from process 06 (`work/out/v2/getter-rows.txt`), phase `seed-a-e9` during. The converter and the stores are from process 05. The plus-9 return lines up across the two runs (finish at insns 49638, store at `0x60a8f789` insns 49639).

| insns | what | value |
|---|---|---|
| 49034 | getter key `0x1dd1` index 0, return `0x609b3c99`, `hook_rt` | 1 |
| 49092 | getter key `0x1dd1` index 1, return `0x609b3caa`, `hook_rt` | 1 |
| 49588 | getter key `0x99a1` index 0, return `0x60a8f71c`, `finish` | 2 |
| 49591 | `CALL_CONV` `0x60a8f71f`, D0 | 2 |
| 49614 | `BACK_CONV` `0x60a8f726`, D2 and D3 | 0, 0 |
| 49614 | bytes at SP+4, SP+5, SP+6 | 3, 1, 1 |
| 49617, 49619 | `0x60a8f72f` / `0x60a8f735` store halfword 1 at `0xa031ee84` / `0xa031ee86`, A1 `0x609b3eef` | 1 |
| 49675, 49679 | `0x60a8f51b` / `0x60a8f523` copy those halfwords to `0xa031edf4` / `0xa031edf6` | 1 |
| 49872, 49874 | record copy into the consumer | 1 |

The zone call is the hook arm `RET_ZONE` (`afon_hooks_v7.mjs` lines 271–277). `via=finish` means the hook supplied the answer. The answer is 2. There is no e9 `0x1dd1` return whose return address is inside the converter, and there is no e9 `0x1dd1` `finish`. The two `0x1dd1` returns are passthrough (`hook_rt`) at the stock writer sites, and both are before the converter.

STATIC (`work/out/v2/jumptable.txt`, patched image, 3262 overlay bytes checked against stock). The converter indexes `0x60a7da08` by the low byte of D0. Index 2 is `0x609b3eef`. The bytes there are `80 03 f8 92 04 8f 01 8e 00`: `mov 3,D0`, `movbu D0,(4,sp)`, `mov 1,D3`, `mov D3,D2`, `clr D0`. That arm does not call `0x60063380`. Index 3, `0x609b3efb`, is a different arm and does call the getter.

STATIC (`converter.txt` at `0x609b3fcc`). The epilogue writes D3 to `(1,A2)` and D2 to `(2,A2)`, then `ret` restores D2, D3 and A2. A2 is the A0 the caller passed, which is the caller SP+4 (`0x60a8f71c` `mov SP,A0`, `add 4,A0`). The size bytes therefore land at caller SP+5 and SP+6. At `BACK_CONV` those registers have already been restored, which is why the observed D2 and D3 are 0 while SP+5 and SP+6 are 1.

INFERRED from that static arm plus the observed D0=2, A1=`0x609b3eef`, and SP+5/SP+6=1: the stored 1 is the immediate in arm `0x609b3eef`. It is numerically equal to the live cells and to half-buffer bytes 4 and 6. Those cells are not what the arm loads. The passthrough `0x1dd1` returns are also 1, and they are not the source of `(4,A0)`.

Profile record `0xa031edf0` at the e9 after-state is `17,2,3,0,1,0,1,0,0,0` (`digest.txt`). That is the record the builder wrote at insns 49667–49683. It is not a restored `0xff` profile, and it is not the mirror at `0xa031eec6`.

## Coverage

STATIC (`predicates_v3.mjs` lines 6–7). `shouldArmWriter` is true only when the builder ran and owner changes into 2. On e9 owner is already 2. OBSERVED-EMU: no `writer` step on e9, and the e9 `0x1dd1` calls are `hook_rt` rather than the writer's `finish`.

STATIC (`afon_hooks_v7.mjs` lines 572–582). The display-size hook is the call at `0x6041a1fb`. The consumer stores are `0x60903e70` and `0x60903e76`. Widening that hook would not stop them.

STATIC (`afon_hooks_v7.mjs` lines 295–300). `inConv && key === 0x1dd1` substitutes only a getter call between `0x60a8f71f` and `0x60a8f726`. Arm `0x609b3eef` does not make that call. The zone call that selects the arm is the existing `RET_ZONE` path, and it answered 2.

The record copy and the immediate at `0x609b3ef4` are not hooked.
