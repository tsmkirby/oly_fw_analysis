# e9 store trace

Session `disp-seed-a`, candidate image, combined hook, passthrough observation. Observation process 02 watched the consumer. Observation process 03 watched the profile records the patched accessor returns. Static bytes are the stock image plus the T6 overlay (3262 bytes, stock bytes checked before patching).

## What the consumer did

OBSERVED-EMU (`work/out/obs/summary.json`):

| edge | owner | consumer | half buffer | live `0x1dd1` | mirror `0x1dd1` |
|---|---|---|---|---|---|
| e9 before | 2 | 17,2,3,0,3,0,3,0,0,0 | 14,2,0,0,0,0,0,0,0,0 | 0,0 | 3,3 |
| e9 after | 2 | 17,2,3,0,1,0,1,0,0,0 | 14,2,0,0,0,0,0,0,0,0 | 0,0 | 3,3 |

Bytes 4 and 6 go from the profile value 3 to 1. The half buffer's size bytes stay 0. The live `0x1dd1` cells stay 0. The mirror stays 3,3.

OBSERVED-EMU (`work/out/session/session-disp-seed-a.jsonl`): the hook emits `step:writer` on the e2, e5 and e8 settles (bytes 17,2,3,0,3,0,3,0,0,0). No `writer` row falls between the e9 settle record and `step:done`. e9 does not run `applyWriter`.

## The instructions that store the consumer

OBSERVED-EMU (process 02, `work/out/obs/extract.txt`), phase `seed-a-e9`, lab time equal to the e9 before-capture, A2 = `0xa33ca384`, A0 = `0xa031edf0`, MDR = `0x60903e5d`:

| PC | address | size | value | consumer seen at the hit |
|---|---|---|---|---|
| `0x60903e70` | `0xa33ca388` (byte 4) | 2 | `0x1` | 17,2,3,0,3,0,3,0,0,0 |
| `0x60903e76` | `0xa33ca38a` (byte 6) | 2 | `0x1` | 17,2,3,0,1,0,3,0,0,0 |

STATIC (`work/out/obs/static-chain.txt`, patched image, and `ref/tasks/T14-stock-afon-vs-halfpress/run-20261120-193408/work/out/listings/record-copy.txt`): both PCs are in the record copy entered at `0x60903e55`. `0x60903e6d` is `movhu (4,A0),D0` and `0x60903e70` is `movhu D0,(4,A2)`. `0x60903e73` / `0x60903e76` are the same pair for offset 6. The stored 1 is the halfword at `(4,A0)` and `(6,A0)`, so at `0xa031edf4` and `0xa031edf6`. Nothing between the call and these stores writes A0.

## Return chain

STATIC, confirmed by a call opcode ending at the return address:

1. `0x60903e55` record copy. The call at `0x60903e56` is `call 0x609b3bb2`, return `0x60903e5d` (the MDR at the stores).
2. `0x60902a31` is `call 0x60903e55`, return `0x60902a36`. That call sits in the function entered at `0x609029f1` (`static-chain.txt`).
3. `0x60a8f21f` is `call 0x609029f1`, return `0x60a8f226`. This call is in the patched reconcile body.

OBSERVED-EMU stack at the e9 stores: `0x60903e5d`, `0xa33f2c9c`, `0x60902a36`, `0x603cee25`, `0x62458510`, `0xa031edf0`, `0x2`, `0x60a8f226`, `0x612f5dd9`, ...

STATIC: `0x603cee20` is `call 0x603cee28`, return `0x603cee25`, so that word is a real return address, but it sits between the copy's caller and `0x60a8f226` and is not itself a direct call of `0x60903e55`. `0x612f5dd9` is on the stack; the bytes 5 and 7 before it are not a `call` in the patched image, so it is not confirmed as a return address.

The stock writer `0x609b3c79` is not on this chain. The copy does call the accessor `0x609b3bb2`.

## Why A0 is a profile record, not the half buffer

STATIC: the T6 overlay replaces the first instruction of `0x609b3bb2`. Stock `fca8ea2c3fa3` (`movbu (0xa33f2cea),D0`) becomes `dc98ba0d00`, which is `jmp 0x60a8f64a` (`overlay-changed-bytes.csv` rows for `609b3bb2`–`609b3bb6`; `static-chain.txt`).

STATIC at `0x60a8f64a`: if `(0xa031ed06)==1` and the owner byte `(0xa031ed04)` is 1 or 2, load the pointer at `(0xa031ed08)`. If that pointer is exactly `0xa031edc0`, `0xa031edd0`, `0xa031ede0` or `0xa031edf0`, `mov D0,A0` and `ret`. Otherwise jump back to `0x609b3bb8`, the stock dirty check, which still returns `0xa33f2ce0`.

OBSERVED-EMU (process 03): during e9 the word at `0xa031ed08` is stored by `0x60a8f20c` with value `0xa031edf0` (MDR `0x603cee25`). The e9 consumer copy then runs with A0 = `0xa031edf0`. The half buffer is not the source.

## Where the 1 is produced

OBSERVED-EMU (process 03), same e9 delivery, before the consumer copy. A builder loop copies halfwords from `0xa031ee80` into `0xa031edf0`:

| PC | dest | value | source address in A0 |
|---|---|---|---|
| `0x60a8f50b` | `0xa031edf0` | `0x211` | `0xa031ee80` |
| `0x60a8f513` | `0xa031edf2` | `0x3` | `0xa031ee82` |
| `0x60a8f51b` | `0xa031edf4` | `0x1` | `0xa031ee84` |
| `0x60a8f523` | `0xa031edf6` | `0x1` | `0xa031ee86` |

STATIC (`static-chain.txt`): `0x60a8f4fd` loads A0 with `0xa031ee80`, and `0x60a8f51b` / `0x60a8f523` are `movhu (A0),D0` / `movhu D0,(A1)` after two `add 2` pairs. Stack word `0x60a8f4c8` is the return of `call 0x60a8f6bb` at `0x60a8f4c1`.

STATIC at `0x60a8f6bb`: D2 selects the buffer (`0` → A3 = `0xa031ee80`). It calls the getter, then the converter:

- `0x60a8f708` `mov 0x99a1,D0`, `0x60a8f715` `call 0x60063380`, return `0x60a8f71c` (`RET_ZONE`).
- `0x60a8f71c` `mov SP,A0`, `0x60a8f71d` `add 4,A0`, `0x60a8f71f` `call 0x609b3ecd`, return `0x60a8f726` (`BACK_CONV`).
- `0x60a8f726`–`0x60a8f735` load `(4,sp)`, `(5,sp)`, `(6,sp)` and store them at `(2,A3)`, `(4,A3)`, `(6,A3)`. The size halfwords are the bytes the converter left at `(5,sp)` and `(6,sp)`.

STATIC (`converter.txt`): the converter indexes the table at `0x60a7da08` by the low byte of D0 and jumps through it. D0 at this call is the zone getter's return. The table is unpatched. Index 2 is `0x609b3eef`.

STATIC at `0x609b3eef`: `mov 3,D0`; `movbu D0,(4,sp)`; `mov 1,D3`; `mov D3,D2`; `clr D0`; jump to the epilogue at `0x609b3fcc`. The epilogue writes D3 to `(1,A2)` and D2 to `(2,A2)`. A2 is the incoming A0, which is the caller's SP+4, so D3 and D2 land in `(5,sp)` and `(6,sp)`. Both are the immediate 1. This arm does not call `0x60063380`.

OBSERVED-EMU (process 02 refresh, e9): the getter call with return address `0x60a8f71c` is key `0x99a1`, index 0, answer 2. `0x99a1` is 39329. The hook arm for that return address is `RET_ZONE` (`afon_hooks_v7.mjs` lines 271–277): it always finishes with the mirror zone byte and does not pass through. The recorded answer 2 is that arm's answer. The refresh row's `substituted` field is absent because that arm does not set the flag; the source shows the call does not pass through.

Index 2 selects `0x609b3eef`. The e9 refresh histogram has two `0x1dd1` calls, both orphans at the writer returns `0x609b3c99` (index 0, answer 0) and `0x609b3caa` (index 1, answer 0). Neither is the converter, and neither returned 1.

INFERRED: the 1 stored to the consumer is the immediate in the converter arm `0x609b3eef`, chosen because the zone getter answered 2. No `0x1dd1` getter supplies it. The writer calls that do run on e9 answer 0, which matches the live cell and does not match the stored 1.

## Coverage of the hook windows

STATIC (`predicates_v3.mjs` lines 6–7): `shouldArmWriter` is true only when the builder ran and owner changes into 2. On e9 owner is already 2, so `inWriterForAfon` is not set. OBSERVED-EMU: no `writer` step on e9.

STATIC (`afon_hooks_v7.mjs` lines 572–582): the display-size hook is the call at `0x6041a1fb`. It changes the getter's return for key `0x1dd1` when owner is 2. That call is not on the store chain. Widening it would not stop `0x60903e70`.

STATIC (`afon_hooks_v7.mjs` lines 295–300): the converter window substitutes key `0x1dd1` only while `inConv` is set, between `0x60a8f71f` and `0x60a8f726`. The taken arm never calls the getter, so that predicate does not run. The zone call that selects the arm is inside the `RET_ZONE` window and answered 2.

The record copy `0x60903e55` and the immediate at `0x609b3ef4` are not hooked.
