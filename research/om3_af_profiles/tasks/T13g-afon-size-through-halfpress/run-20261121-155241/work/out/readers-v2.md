# Readers of consumer bytes 4 and 6, e8 through e10 (v2)

Watch: process 05, armed at the start of e8 and cleared after e10. CPU accesses of `0xa33ca384`–`0xa33ca38d` and the P1 alias `0x633ca384`. Reads that overlap byte 4 or byte 6 are kept per hit, with the operation id, the during/before/after phase, and the CPU instruction count. Every retained size-byte read is phase `during`. None used the P1 alias. Fourteen other reads of the ten-byte record did not overlap bytes 4 or 6 (`readOther` in `work/out/v2/digest.txt`).

The values below are the observed samples, not a first-hit summary.

## e8, after the copy and before the after-state

The e8 record copy writes halfword 1 to `0xa33ca388` and `0xa33ca38a` at insns 68391 and 68393, from A0 `0xa031ede0`. The e8 after-state of the consumer is `[17,2,3,0,3,0,3,0,0,0]`. That later 3 is the `applyWriter` product. `applyWriter` writes the consumer from the harness with `sim.write`, and no CPU watch hit records that write. The CPU reads below therefore see 1.

| insns | PC | address | value | A0 | MDR |
|---|---|---|---|---|---|
| 68619 | `0x609dc32a` | `0xa33ca38a` | 1 | `0xa33ca384` | `0x609dc324` |
| 68635 | `0x609dc347` | `0xa33ca388` | 1 | `0xa33ca388` | `0x1` |
| 68644 | `0x609dc357` | `0xa33ca38a` | 1 | `0xa33ca388` | `0x1` |
| 68651 | `0x609dc364` | `0xa33ca388` | 1 | `0xa33ca388` | `0x1` |
| 68779 | `0x609dc32a` | `0xa33ca38a` | 1 | `0xa33ca384` | `0x609dc324` |
| 68795 | `0x609dc347` | `0xa33ca388` | 1 | `0xa33ca388` | `0x1` |
| 68804 | `0x609dc357` | `0xa33ca38a` | 1 | `0xa33ca388` | `0x1` |
| 68811 | `0x609dc364` | `0xa33ca388` | 1 | `0xa33ca388` | `0x1` |

First-sample stack for `0x609dc32a`: `0x609dc324`, three data words, `0x85b1`, `0x6006339f`. The later samples in this edge keep the same PCs and the value 1. `0x6006339f` is the `ret` of getter `0x60063380` after `call 0x60063a20` (`static-chain.txt`).

## e9, the compare sees 3 and the later reads see 1

| insns | PC | address | value | A0 | note |
|---|---|---|---|---|---|
| 49706 | `0x60a8f57b` | `0xa33ca388` | 3 | `0xa031edf4` | before the copy at 49872 |
| 50100 | `0x609dc32a` | `0xa33ca38a` | 1 | `0xa33ca384` | after the copy |
| 50116 | `0x609dc347` | `0xa33ca388` | 1 | `0xa33ca388` | |
| 50125 | `0x609dc357` | `0xa33ca38a` | 1 | `0xa33ca388` | |
| 50132 | `0x609dc364` | `0xa33ca388` | 1 | `0xa33ca388` | |
| 50260 | `0x609dc32a` | `0xa33ca38a` | 1 | `0xa33ca384` | second pass, still 1 |
| 50276 | `0x609dc347` | `0xa33ca388` | 1 | `0xa33ca388` | |
| 50285 | `0x609dc357` | `0xa33ca38a` | 1 | `0xa33ca388` | |
| 50292 | `0x609dc364` | `0xa33ca388` | 1 | `0xa33ca388` | |

The `0x60a8f57b` stack begins `0x60a8f4c8`. MDR is `0x60a8f789`. A0 `0xa031edf4` is byte 4 of profile record `0xa031edf0`, the record the e9 accessor published.

## e10, the compare sees the 1 that e9 left

| insns | PC | address | value | A0 |
|---|---|---|---|---|
| 40443 | `0x60a8f57b` | `0xa33ca388` | 1 | `0xa031ede4` |
| 40449 | `0x60a8f58b` | `0xa33ca38a` | 1 | `0xa031ede6` |

No `0x609dc3xx` read of bytes 4 or 6 was observed on e10. A0 on these two hits is the `e0` profile record (`0xa031ede0`), which is the record e10's builder filled, not the `f0` record used at e9.

## What the PCs are

STATIC (`static-chain.txt`):

- `0x609dc32a` is `movhu (A2),D2`. `0x609dc347` is `movhu (A0),D2`. Both are in the body entered at `0x609dc311`. `0x609dc1c2` is `call 0x609dc311`, return `0x609dc1c7`. `0x609dc31d` is `call 0x60902c64`, return `0x609dc324`.
- The listing stops at `0x609dc355`. `0x609dc357` and `0x609dc364` are not in it. INFERRED from address order and the shared stack: they belong to that same body. Their mnemonics are not established here.
- `0x60a8f553` loads A1 with `0xa33ca384`. The loop compares the selected profile record with the consumer. `0x60a8f57b` is the consumer+4 compare and `0x60a8f58b` is the consumer+6 compare. `0x60a8f4c1` is `call 0x60a8f6bb`, return `0x60a8f4c8`.

INFERRED. The `0x609dc311` reads run under the settings getter: `0x6006339f` is on the first stack, and `0x85b1` matches a settings key seen in the getter histogram. The stack does not name an AF area, an AF zone, or a focus-hardware setup, and it does not include the display call sites `0x6041935b` and `0x6041a1fb`.

INFERRED. The `0x60a8f57b` / `0x60a8f58b` reads are the reconcile builder comparing the profile record with the consumer. That is an AF-target-state compare inside the patched builder. It does not show that these bytes configure focusing hardware, an AF area, or an AF zone. The display call sites are absent from the captured stack, which is not itself a proof of that distinction.
