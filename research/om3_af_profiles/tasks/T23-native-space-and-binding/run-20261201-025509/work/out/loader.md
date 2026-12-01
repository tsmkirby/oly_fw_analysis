# Question 3 — the section-7 loader

Static only. The walk starts at `0x60045ed5` with mode `0x10200`. It does not decide whether section 7 is compressed. Finding 2 stays open outside the bound below.

## Bound

`STATIC` Direct calls only. Depth 6 from `0x60045ed5`. Cap 320 functions; 143 were listed and 0 were truncated. Ordinary functions were listed to 400 instructions, and a named deep set (the loader, the end selector, the flash entry, the flash-read, the copy and controller routines, and the functions an earlier pass had truncated) to 1,200. (`work/scripts/T23Walk.java`; `work/out/ghidra-t23.log`: “walk functions 143 truncated 0 not-followed 143”.)

Not followed, and why:

- The mode mask in `0x600232d1` is `0x300`. Mode `0x10200` yields `0x200`, so the call at `0x6002330e` to `0x60023389` is the path taken. The `0x100` call at `0x600232ec` to `0x60060c2d`, the `0x300` call at `0x600232fb` to `0x60060b2e`, and the mismatch call at `0x6002331c` to `0x60023d68` are recorded and not followed (`work/out/ghidra-walk.txt` lines 114–157).
- `0x60023f80` is listed once. Its callees are not followed (`SKIP-LOG`).
- Targets outside `[0x60000000, 0x62000000)` are not followed. That includes the calls to `0x50002a15`.
- Edges at depth 6 are named `NOT-FOLLOWED` and not entered.
- `calls (A1)` at `0x60035e8a` has no static target (`CALL-NOFLOW`).

## What the loader itself does

`STATIC` `0x60045ed5` (`work/out/ghidra-walk.txt` lines 1–43):

1. Calls the end selector `0x60045e6c`. The section index selects one `mov imm32, D0`. For section 7 that immediate is `0x6164b000` at `0x60045ea2`.
2. Multiplies the index by 12 (`udfu01 0xc`) and adds `0x60029b28`.
3. Reads `(A2)` (dest) and `(4, A2)` (source). It does not read `(8, A2)`.
4. Length is end − dest (`sub D1, D2`). Mode is the immediate `0x10200`.
5. Calls `0x600232d1`.
6. On a nonzero return, calls the log helper `0x60023f80`. Then ORs a bit into `0xa32de590` and returns.

The call at `0x60045eee` to `0x60070fd4` passes dest in D0. That function is 25 instructions, calls nothing, and does not read A2. It tests bit `0x40000000` and the ranges `0x48000000`, `0x60000000` and `0x80000000`, and may mask with `0x3fffffff` and OR `0x80000000`. It is an address-alias helper, not a reader of word2.

## Word2

`STATIC` The only immediate `0x60029b28` in the walked listing is the loader's own add. The flash entry's first two instructions are `mov A0, A3` and `mov A1, A2` (`0x600232d1`), so the caller's descriptor pointer in A2 is overwritten before any use of A2 in that function.

One walked instruction is `mov (0x8, A2), A0` at `0x60035ece`, inside `FUN_60035feb`. By then A2 has been replaced from a table based at `-0x680ffffc` indexed through `0x8050`, then adjusted by `add 0x44, A2` (`work/out/ghidra-walk.txt` lines 3493–3500 and 4598–4607). That is a different structure. It is not a read of the section descriptor's third word.

`INFERRED` Inside this bound, the mode-`0x10200` path does not read the descriptor's word2. A read past the bound, or through the indirect call, is not ruled out.

## Routines that write the destination or read bytes

`STATIC` The software copy is `FUN_600226c0` (`work/out/ghidra-walk.txt` lines 1612–1684). It copies the length in A3 from A2 to the saved destination, by byte, halfword, or word, according to the low bits of the two addresses. The loops are `movbu` / `movhu` / `mov` with increments. There is no add into an accumulator and no compare against a polynomial.

`FUN_60022c32` (`work/out/ghidra-walk.txt` lines 3373–3397) programs the controller. It writes `0x98d00200`, `0x98d00428`, `0x98d0048c`, `0x98d00310`, `0x98d00268` and `0x98d00270` from registers, after range-checking the address in A0. The same register block is programmed from `FUN_60021d89`, `FUN_60022087`, `FUN_60021fe0` and `FUN_60022432`. These are hardware-engine calls. The values written are computed from the arguments, not from a literal of a section-tail address. What the controller does with the bytes is not visible in the instruction stream.

`FUN_60023deb` reads bytes until a zero, and turns a `0x0a` into `0x0d`, then calls onward. It is a string walk on the log path, not a copy of the section payload. Its callees from `0x60023f80` were not followed.

The walked text contains no `inflate`, no `olycompress`, and none of the constants `edb88320`, `04c11db7` or `0x1021`.

## What this adds to the compression question

`INFERRED` Within the bound, the mode-`0x10200` path is a length of `end − dest`, a byte/half/word copy, and programming of the `0x98d0xxxx` controller. The loader does not branch on word2, and section 7's word2 of 1 is not read here. That narrows the static side of Finding 2. It does not close it. The unfollowed edges, the indirect call, and the controller's own behavior can still transform or check the bytes. Q6 stays open. No decision is taken.
