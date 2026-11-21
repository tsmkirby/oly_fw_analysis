# Readers of consumer bytes 4 and 6, e8 through e10

Watch: process 02, read/write watch on `0xa33ca384`–`0xa33ca38d` and the P1 alias `0x633ca384`, armed at the start of e8 and cleared after e10. CPU data accesses only. Reads that overlap byte 4 or 6 are one row per PC; the value and registers are the first hit, and later hits only increment the count. No hit used the P1 alias. Fourteen other reads of the ten-byte record did not overlap bytes 4 or 6.

## Record reader `0x609dc311`

OBSERVED-EMU (`work/out/obs/extract.txt`). First phase e8, last phase e9, four hits each, first value `0x1`:

| PC | offset | size | A0 at first hit | A2 at first hit |
|---|---|---|---|---|
| `0x609dc32a` | 6 | 2 | `0xa33ca384` | `0xa33ca38a` |
| `0x609dc347` | 4 | 2 | `0xa33ca388` | `0xa33ca38a` |
| `0x609dc357` | 6 | 2 | `0xa33ca388` | `0xa33ca38a` |
| `0x609dc364` | 4 | 2 | `0xa33ca388` | `0xa33ca38a` |

First-hit stack: `0x609dc324`, three data words, `0x85b1` or `0x8515`, then `0x6006339f` or `0x211`, then `0x609dc1c7` further up.

STATIC (`work/out/obs/static-chain.txt`):

- `0x609dc32a` is `movhu (A2),D2`. `0x609dc347` is `movhu (A0),D2`. Both are in the body entered at `0x609dc311` (the call at `0x609dc1c2` is `call 0x609dc311`, return `0x609dc1c7`).
- `0x609dc31d` is `call 0x60902c64`, return `0x609dc324`, which is the MDR of the first read and stack word 0.
- INFERRED from address order and the shared stack: `0x609dc357` and `0x609dc364` are in the same function. Their mnemonics were not listed.

STATIC: `0x6006339a` is `call 0x60063a20`, return `0x6006339f`, and `0x6006339f` is `ret` of the getter `0x60063380`. The getter's return address is on this stack, so the read runs while the getter's call to `0x60063a20` is live.

INFERRED: this is the settings getter reading the consumer record, not the display size call. The display call sites `0x6041935b` and `0x6041a1fb` are not on the stack. The stack does not identify the getter's caller, so it does not by itself show AF area or zone setup. The word `0x85b1` matches a settings key seen elsewhere in the e9 getter histogram and is not confirmed as a return address.

The first sampled value is 1. On e8 the copy writes 1 and `applyWriter` later writes 3; the aggregation kept only the first value, so a later e8 or e9 read of 3 was not stored.

## Builder compare `0x60a8f57b` and `0x60a8f58b`

OBSERVED-EMU:

| PC | offset | count | phases | first value | MDR | stack[0] |
|---|---|---|---|---|---|---|
| `0x60a8f57b` | 4 | 2 | e9 then e10 | `0x3` | `0x60a8f789` | `0x60a8f4c8` |
| `0x60a8f58b` | 6 | 1 | e10 | `0x1` | `0x60a8f789` | `0x60a8f4c8` |

The e10 value of the byte-4 read was not kept. A0 on the byte-4 sample is `0xa031edf4` (the e9 profile record's vertical size). A0 on the byte-6 sample is `0xa031ede6`.

STATIC (`static-chain.txt`): `0x60a8f553` loads A1 with `0xa33ca384`. The loop `movhu (A0),D0` / `movhu (A1),D1` / `cmp D1,D0` / `add 2` to both pointers compares the selected profile record with the consumer, halfword by halfword. `0x60a8f57b` is the third compare, consumer+4. `0x60a8f58b` is the fourth, consumer+6. `0x60a8f4c1` is `call 0x60a8f6bb`, return `0x60a8f4c8`. MDR `0x60a8f789` is the return of the builder's `call 0x60063380` at `0x60a8f782` (key `0x1e01`, the plus-9 slot), which has already returned by the time of the compare.

INFERRED: this compare is AF target reconcile, not display. It lives in the patched reconcile builder that `0x60a8f4c1` calls, and it compares the profile record the accessor just published with the consumer. The display hooks are not on the stack. The first e9 sample still reads 3, so this compare runs before the record copy writes 1. The e10 sample of byte 6 reads 1, which is the value the e9 copy left behind.
