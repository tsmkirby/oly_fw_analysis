# 1. Who writes the wrapper's two argument words

The two words are the Right-key object's fields at `0x6246593c` (object `0x62465930` + `0xc`) and `0x62465954` (object + `0x24`). T28 saw them as A1 at the wrapper calls `0x61081e41` and `0x61081e59`.

## The only writer of the two words

OBSERVED-EMU. In all four starts the only store PCs for either word are `0x610ba1b2` (the first word) and `0x610ba1f4` (the second). Printed as `T33 mode-pcs` in `work/out/cmd/01-stdout.txt` line 52, `03-stdout.txt` line 118, and `04-stdout.txt` line 134. The uncached aliases `0xa246593c` and `0xa2465954` never appear in those logs. Stores use the `0x62` addresses.

STATIC. Both instructions are in `FUN_610ba097` (`ref/analysis/decompiled-main/functions/610ba097.c`). The bytes, from `work/out/sites.txt` lines 53–60:

```
0x610ba1ad  21 20        A1 = A1 + 0x20
0x610ba1af  71           D0 = (A1)
0x610ba1b0  20 0c        A0 = A0 + 0x0c
0x610ba1b2  60           (A0) = D0
```

`0x610ba1f4` is the same shape for source+`0x38` into dest+`0x24`. The decompile (`610ba097.c` lines 102 and 115) is `*(iVar5 + 0xc) = *(iVar7 + 0x20)` and `*(iVar5 + 0x24) = *(iVar7 + 0x38)`.

OBSERVED-EMU. At `0x610ba1b2`, A0 is already dest+`0xc` and A1 is already source+`0x20`. For the Right-key object the destination base is `0x62465930` and the source base is `0x62458510`. That source base was stable for the whole of q03 and of q04 (`03-stdout.txt` line 11, `04-stdout.txt` line 14).

STATIC. `FUN_6108166e` calls `FUN_610ba097` at `0x61081af1` and `0x61081c73` (`sites.txt` lines 814 and 825). `FUN_61082377` calls it at `0x610826a8` and `0x61082795` (`sites.txt` lines 865–866). The wrapper `FUN_610c7fa9` is later, at `0x61081e41` and `0x61081e59` (`sites.txt` lines 843 and 845). The publish runs, then the wrapper reads the word the publish just copied.

## The scratch the publisher copies

The source object `0x62458510` is a scratch. Specialists write an index at +`0x20` and +`0x38`. `FUN_610ba097` copies those two fields onto the key object. `FUN_610b9eb7` then writes both scratch fields back to 1 (`610b9eb7.c` lines 22 and 30; store PCs `0x610b9ee7` and `0x610b9f03`).

INFERRED. The copy reads the scratch while it still holds the specialist's value. On a free Right the scratch goes `1 → 0x9f → 1` (`04-stdout.txt` lines 105–108) and the argument word goes `0xb0 → 0x9f` (line 152). The load and the store inside `FUN_610ba097` are adjacent, so the reset to 1 that the same key logs at `0x610b9ee7` is after the copy. If it were before the copy, the argument word would have become 1.

## What each value is, and which event writes it

| Value | Scratch store | Function | Event |
|---|---|---|---|
| `0x9f` | `0x610b45d1` writes `0x62458530` | `FUN_610b43f9` | Free Right from the shooting screen. Opens the direct screen. |
| `0xaf` | `0x610b4657` writes `0x62458548` | `FUN_610b43f9` | Same event, the second word. |
| `0x11` | `0x610ba00b` writes `0x62458530` | `FUN_610b9fdb` | Right while the dispatcher is already in the direct editor. |
| `0x13` | `0x610ba00b`, or `0x610850ca` before any editor | `FUN_610b9fdb` or `FUN_61085086` | Right up. The in-editor release is `0x13` from the table. |
| `1` | `0x610b9ee7` / `0x610b9f03` | `FUN_610b9eb7` | Scratch default. A held Right publishes this and the wrapper drops it. |
| `0xb0` | `0x6109fedb`, `0x61091ef4` | `FUN_6109fec4`, `FUN_61091e4b` | Shooting-screen idle, including boot. |
| `0xa0` | `0x610b4dd5` | `FUN_610b4c00` | AF-ON down while the direct screen is open. |

STATIC. `FUN_610b43f9` (`610b43f9.c` lines 214–247) does `in_A1[8] = 0x9f` and, when `FUN_6108437d()` returns nonzero, `in_A1[0xe] = 0xaf`. The bytes at the two stores are `2c 9f 00` / `62` (D0 = `0x9f`, then `(A2) = D0`) and `2c af 00` / `f8 10 38` (D0 = `0xaf`, then `(A0 + 0x38) = D0`). `sites.txt` lines 22–23 and 32–33. The function ends by logging `CheckModeDirectSubAppStateShooting` (`610b43f9.c` line 269). On the `0xaf` path it sets `_DAT_62b7f9b8 = 0`; otherwise it sets that word to 1 (lines 241–246).

STATIC. `FUN_610b9fdb` (`610b9fdb.c` lines 19–31) walks 16-byte entries, matches the key against dword 0, and stores dword 1 at scratch+`0x20`. The store is `0x610ba00b`, bytes `f8 14 20`: `(A0 + 0x20) = D1`. The image holds the pair key `0x01000016` / index `0x11` at `0x61311fd4`, and key `0x01000017` / index `0x13` at `0x61311fe4` (`sites.txt` lines 117–118). The same pair is repeated at the other addresses listed in that file. The register log did not record which copy was the pointer in A1.

STATIC. `FUN_6109fec4` (`6109fec4.c` lines 7–9) writes `(A1 + 0x20) = 0xb0` when `DAT_6036e9a0 != 0` and `DAT_6036ee20 == 0`. The store is `0x6109fedb`, bytes `2c b0 00` / `f8 11 20`. `FUN_61091e4b` contains the other `0xb0` store at `0x61091ef4`, bytes `2c b0 00` / `62`.

STATIC. `FUN_610b4c00` contains `0x610b4dd5`. Ghidra marked the block at `0x610b4dce` unreachable (`610b4c00.c` lines 3–4). The store bytes are `2c a0 00` / `60` (`sites.txt` lines 67–68). The emulator executed it on the close.

## The four events the brief asks for

Free Right, shooting screen. q01 `b-right-down` (`01-stdout.txt` lines 27–28): the screen becomes direct, live 526 → 529, the words are `0x9f` and `0xaf`. q04 names the scratch stores: `0x610b45d1` writes `0x9f`, `0x610b4657` writes `0xaf` (lines 105–106), and `0x610ba1b2` / `0x610ba1f4` copy them (lines 152–153).

Held Right, before any direct screen. q01 `a-right-down` stays on shooting, live stays 526, and the sample word is `0xb0` (lines 18–19). During the key the argument word goes `0xb0 → 1 → 0xb0` at `0x610ba1b2` (lines 62–63). q04's source log for that key has no `0x9f` store (lines 93–94): the scratch is still the `FUN_610b9eb7` default 1, the publisher copies 1, and a later publish copies `0xb0` from `FUN_6109fec4`. The wrapper's drop value is that 1.

AF-ON down and up on the shooting screen. q04 `afon-down-1` and `afon-up-3`: the scratch is written `0xb0` by `0x610a3fac`, `0x6109fedb`, and `0x61091ef4`, then reset to 1 (lines 89–98). The argument word returns to `0xb0`. The screen stays shooting.

Direct screen open. The free Right above. The words stay `0x9f` / `0xaf` until the key-up, which publishes `0x13` and sets the second word back to 1 (q03 lines 128–129).

Direct screen close. q01 `b-afon-down` returns to shooting (`01-stdout.txt` lines 29–30). During that key the argument word goes `0x9f → 1 → 0xa0 → 1 → 0xb0` (lines 72–76). q03 names the scratch stores on the same close: `0xa0` at `0x610b4dd5`, then `0xb0` at `0x61091ef4` (lines 83–86). The sample after the close is shooting, live unchanged, words `0xb0` and 1 (`03-stdout.txt` line 26).

In-editor Right. q03 presses Right again while the screen is already direct (`right-down-3`). The scratch goes `1 → 0x11` at `0x610ba00b` (line 79). The argument word goes `0x13 → 0x11` at `0x610ba1b2` (line 130). The sample is screen direct, live 529 → 532, word `0x11` (line 22). The key-up publishes `0x13` (line 81). AF-ON down then runs the close above, and the next free Right publishes `0x9f` again (lines 111–112).

OK is a second close. q03 `post-ok-down` / `post-ok-up` write `0x14` then `0x16` at `0x610ba00b`, then `0xb0` at `0x61091ef4` (lines 103–108). The sample returns to shooting with word `0xb0` (line 41).

A Right held after that close acts as a free press. q03 `right-down-8`, with AF-ON still down, writes `0x9f` / `0xaf` and the screen becomes direct (lines 32 and 97–98). That matches the T30 edge note: once the direct screen has been opened and closed by AF-ON, a held Right is the open-editor press.
