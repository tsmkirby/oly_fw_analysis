# Hook sites (r2)

Encodings, `STATIC` `om-emu/emu/src/fw/facts.mjs` lines 15–19, and the five-byte `jmp` T23 used:

| form | opcode | length | displacement |
| --- | --- | --- | --- |
| `call` REL32 | `0xdd` | 7 | s32 at +1 |
| `calls` REL32 | `0xfc 0xff` | 6 | s32 at +2 |
| `jmp` REL32 | `0xdc` | 5 | s32 at +1 |

The displacement is from the start of the instruction. The tail candidate is `0x61aa4800`. Every site below reaches it with a signed 32-bit displacement (`work/out/r2/static-bytes.txt` lines 421–491). The complete span is the shortest run of whole instructions that covers the transfer. A five-byte `jmp` that lands in the middle of a longer instruction takes the whole instruction.

The owner byte compared by a claim is `0xa031ed04`. In the candidate it is 2 while AF-ON is held (`held.md`). These sites see the held press before, or at, the wrapper return.

## Verified sites

Direction registers on a held down are the observed D0 values in `04-stock/hits.json` and `05-cand/hits.json`.

### Translate `0x60178ac3`

REL32 `0x0192bd3d`. Held down: entered once per direction.

| form | span | bytes |
| --- | --- | --- |
| `jmp` 5 | 5 | `f1d2 f1d7 15` |
| `calls` 6 | 7 | `f1d2 f1d7 15 a502` |
| `call` 7 | 7 | `f1d2 f1d7 15 a502` |

The direction continues from here as the full key at `0x600460ff` (up `0x02000005`, down `0x02000006`, left `0x02000007`, right `0x02000008`). A return from this entry, before the post function `0x60178b0c` runs, skips both forwarder calls. `calls.tsv` places the forwarder's callers inside `0x60178b0c`.

### Post `0x60178b0c`

REL32 `0x0192bcf4`.

| form | span | bytes |
| --- | --- | --- |
| `jmp` 5, `calls` 6, and `call` 7 | 8 | `83 ddc8d309000004` |

The first instruction is one byte (`83`) and the next is a seven-byte `call`. All three transfers cover both. A return here skips the forwarder calls at `0x60178bd5`, `0x60178c1a`, and `0x60178c3a`.

### Forwarder `0x601785a4`

REL32 `0x0192c25c`. The first instruction is the six-byte `movbu` `fca9a49c2da3`.

| form | span | bytes |
| --- | --- | --- |
| `jmp` 5 and `calls` 6 | 6 | `fca9a49c2da3` |
| `call` 7 | 7 | `fca9a49c2da3 82` |

D0 at the following full-code call is the full key. A return at this entry skips both the call to `0x600460ff` at `0x601785c9` and the call to `0x601777a4` at `0x601785d1`.

### Full code `0x600460ff`

This is the first of the two forwarder calls. The held press reaches it with the full key, the `0x77` test passes, and `0x60047195` is entered. The ring copy at `0x6004728c` does not run. A hook that returns here skips that handoff only. The forwarder still calls `0x601777a4` after `0x600460ff` returns. The displaced bytes of this entry were not re-measured as a tail site in `static-bytes.txt`; the observed claim point for the GUI index is the wrapper below.

### Table `0x601777a4`

REL32 `0x0192d05c`. This call is the second forwarder call, so `0x600460ff` has already run.

| form | span | bytes |
| --- | --- | --- |
| `jmp` 5, `calls` 6, and `call` 7 | 8 | `82 89 fce10000ff02` |

D0 is the full key. A return here skips the call to `0x6002551e` at `0x601777cf`. It does not undo the full-code call.

### Module `0x6002551e`

REL32 `0x01a7f2e2`. Also downstream of `0x600460ff`. Observed entry only: mode byte 0, status D0 2 at `0x601777d6`, success stores not executed.

| form | span | bytes |
| --- | --- | --- |
| `jmp` 5 and `calls` 6 | 6 | `fcaa0cbf40a3` |
| `call` 7 | 9 | `fcaa0cbf40a3 315080` |

D0 is slot+1: 8, 9, `0x0a`, `0x0b`. Returning here does not stop the full-code call that already happened. Stock already returns status 2 on this path, and the free Right, which does move, also returns status 2. A consume at this return is not the difference between a free press and a held press.

### Wrapper `0x610c7fa9`

REL32 to `0x61aa4800` is `0x009dc857`. This is the last stage that still has a direction-correlated D0 on a held press, and it is where stock skips `sendEvent`.

| form | span | bytes |
| --- | --- | --- |
| `jmp` 5 | 5 | `75 a501 c905` |
| `calls` 6 and `call` 7 | 8 | `75 a501 c905 dff03c` |

The five-byte `jmp` covers `mov (A1),D1`, `cmp 0x1,D1`, and `bne`. The six-byte and seven-byte forms also cover the three-byte `ret` at `0x610c7fae`.

Held D0: up `0x100000a`, down `0x100000e`, left `0x1000012`, right `0x1000016`. The word at A1 is 1, so stock takes the `ret`. `[A0+0x44]` is `0x624566b0` and is not the divert. Taking that `ret` means `sendEvent` `0x611998ec` is not called for this index. That is the stock continuation of a held press. The call sites that reach it on the arrow are `0x61081e41` and `0x61081e59`.

## Observed site: button lookup `0x610831e6`

REL32 `0x00a2161a`. Span for all three forms is 9 bytes: `83 00 08 fcdea8202f61`.

On a held down and on the free Right, D0 at entry is `0x55` and D1 is `0x32` (up), `0x33` (down), `0x34` (left), or `0x35` (right). The return at `0x6108306a` is D0 `0x3b` for every direction, free and held. The caller copies D0 through D2 and returns. It does not branch on the lookup result. The lookup runs on the free Right that moves and on the held press that does not. It stays an observed site.

## Gaps

- The store that writes 1 into the wrapper argument word, before `0x610b9ea1` / `0x610b9ea6` return that pointer, was not isolated.
- The halfword at `0x6038705c`, which gates the ring copy inside `0x60047195`, was not sampled. The copy does not run on a free Right either.
- A hook at the table or the module does not suppress the earlier full-code call.
- `0x6108166e` itself was not executed. The divert is the wrapper compare at `0x610c7faa`.
