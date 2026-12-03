# Runtime substitution

Labels: `STATIC`, `OBSERVED-EMU`, `INFERRED`. No substituting hook was run.

Section 0 limits observers to passthrough. The question's passthrough-free trial is overridden by that rule, so this answer is static.

## Where a hook would sit

The painter that resolved `0x0dd2`, `0x01a8`, and the page title `0x1279` on run 02 is one call: `FUN_610e1bc4` calls `FUN_610f56a6` at `0x610e1cad` when `widget + 0x9c` is 0 (`work/out/lookup.md`). A hook at the entry of `FUN_610f56a6` covers the row label, the page title, and the help sentence. For two private ids it would return a pointer to a UTF-16LE buffer; for every other id it would fall through the 23-byte function.

`widget + 0x9c` is the pointer the same painter uses instead of `GetString`. `FUN_610e1694` clears that word whenever it applies an id (`ref/analysis/decompiled-main/functions/610e1694.c` lines 11–18). A hook that only fills `+0x9c` has to run after every apply. The `GetString` entry is the single place the observation already went through.

`GetString` has no bounds compare. An id past 4847 indexes past the pointer array into the font-name bytes unless the hook returns first, or the pointer array is extended. `FUN_610cb9e2` refuses an id greater than the word at `0x6037949c` (`0x12ef` in the image) and has no direct caller. The observed paint path does not call it. A private id is refused on that setter and is indexed off the end of the table on the painter, until one of those two is changed.

## Encoding

The renderer reads UTF-16LE ended by a 16-bit NUL. `STATIC` of the record, and `OBSERVED-EMU` of the result: the pointer table returned `@A040@AF Target Mode` and `Choose the AF target area.`, and those are the strings the screen log stored (`work/out/cmd/02-stdout.txt` lines 38 and 41). The `@A040@` run is part of the UTF-16, not a separate id. Two owner strings are 40 and 142 bytes, 182 bytes together (`work/out/static-tail.txt` lines 1–2).

## The image tail

`STATIC` of this image, confirming the gap T26 recorded. `0x61aa4800`–`0x61aad000` is 34,816 bytes and every byte is `0xff` (`work/out/tail-gap.txt` line 1). One hundred and eighty-two bytes fit. T26's decision (lines 18–20 and 22–28) is the coverage limit on that gap: no confirmed instruction start in the recorded patterns, the boot record at `0x61aae600` is filled before the section-10 copy, and a raised section-10 end changes earlier region writes. Those limits are T26's, not re-derived here.

`INFERRED`. The hook instructions and the two strings can share that gap. Placing the instructions is the T26 extend-section-10 candidate: one changed end immediate, the main block's container fixing word, and T26's open questions (who else reads the gap, the region writes, the record at `0x61aae600`). The row and the help records would name the two private ids in the same halfwords that now name `0x0dd2` and `0x01a8`. This task did not write those bytes and did not install a hook.
