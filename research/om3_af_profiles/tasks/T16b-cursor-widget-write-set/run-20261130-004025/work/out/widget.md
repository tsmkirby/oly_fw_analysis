# Widget type 0x8003 and the 0x5b82 storage address

## 1. The handler

Class `0x8003` is dispatched by the screen builder, not by a compare in the widget methods.

`FUN_6116e789` (`ref/analysis/decompiled-main/functions/6116e789.c`, disassembly `work/out/dis-6116e789.txt`) walks the pointer list whose base is loaded at `0x6116e7ae` (`add 0x60376ff8, A2`). For each pointer it reads the first halfword (`movhu (A1), D0` at `0x6116e7b7`) and calls `FUN_6111caee` at `0x6116e7bd` with that halfword in D0 and the binding pointer in A1. The same shape of list is referenced at `0x6116da10` (list word `0x60376f38`) and `0x6116f098` (list word `0x60377064`). `work/out/static-widget-v1.txt` records those three outside xrefs and no others into `0x60376f00..0x60377900`.

`FUN_6111caee` (`6111caee.c`) open-addresses the 512-slot table at `0x6136dd94` (stride 8, start index `class & 0x1ff`, empty key 0 stops the search) and indirect-calls the function pointer in the matching slot. Class `0x8003` hits the thunk at `0x6111cc78` (`work/out/dis-6111cc78.txt`): `mov 0x12c, D0`, call allocator `0x610c97bb`, call constructor `0x610da490`, then call `0x610da7c5` with the new object in A0 and the binding in A1.

The constructor (`work/out/dis-610da490.txt`) calls base constructor `0x610ccd1e`, stores vtable `0x6135993c`, and executes `mov 0x8003, D0` at `0x610da49f` into the halfword at object+4. The base constructor (`work/out/dis-610ccd1e.txt`) first calls `FUN_610c8943`, which stores 0 at object+0x14 (`610c8943.c` line 16, `in_A0[5] = 0`).

The three bindings, decoded with the `widget()` layout in `om-emu/emu/src/lab/menudata.mjs`, are class `0x8003` (`work/out/static-widget-v1.txt`):

| UI id | binding | list slot | style s4 / s8 at +0x1c / +0x20 |
| --- | --- | --- | --- |
| 2017 | `0x6144147c` | `0x60377060` in the `0x60376ff8` list | 15, 15 |
| 2031 | `0x61440780` | `0x60376ff0` | 15, 15 |
| 2034 | `0x61444104` | `0x60377148` | 15, 15 |

The bytes at binding+0x1c are `0f000000 0f000000`. Those two words are style fields s4 and s8. The code that reads them is the 24-byte copy in `FUN_610da7c0` at `0x610da853`: source `binding+0x18`, destination `object+0x94`, length `0x18`, call `0x50002909` (`work/out/dis-610da7c0.txt`). Offsets +0x1c and +0x20 fall inside that copy, so both 15s are copied into the object at +0x98 and +0x9c. `FUN_610da72d` (vtable slot 155) later compares those object words with an incoming style buffer and recopies the 24 bytes when any word differs. Nothing in that function treats 15 as a numeric limit.

Other `0x8003` compares are not this dispatch. `FUN_60bf368e` compares a pointer with `0x8003`. `FUN_610fec2a` maps `0x8003` on an HDMI path. `FUN_61298e4c` is a resolution switch. `FUN_603c1126` and `FUN_605452e4` store `0x8003` as a constant.

## 2. Call paths from that handler to a settings write

The vtable at `0x6135993c` has 256 pointers, all inside the image, covering 167 functions. A direct-call walk of `calls.tsv` from those functions reaches 353 functions (`work/out/vtable-bfs.txt`). Every listed writer is outside that set:

| writer | address | in the 0x8003 closure |
| --- | --- | --- |
| mapped setter | `0x6041937f` | no |
| mapped guard | `0x60419368` | no |
| indexed setter | `0x60063431` | no |
| indexed commit | `0x600634ee` | no |
| replay | `0x600630a3` | no |
| fillers | `0x600634d9`, `0x60063668`, `0x6006397b` | no |
| whole-key default | `0x604193ca` | no |
| whole-key wrap / copy | `0x60063962`, `0x6006398b` | no |
| span copies | `0x60063567`, `0x60063684` | no |

A byte scan of the image for direct `call` encodings finds the same picture for the writers the widget would have to reach: commit has two direct callers (`0x600630de` in the replay, returning at `0x600630e3`, and `0x600634e6` in the indexed setter, returning at `0x600634eb`); replay and the three fillers have zero direct call sites. `calls.tsv` names the mapped setter's callers as `FUN_60419368` and `FUN_60419c7d`, and the whole-key default's only caller as `FUN_618cfda1`.

What those writers can store, when something else calls them:

- Mapped setter `FUN_6041937f`: for an id below `0x8d0` the map word is at `0x6062555c+id*4`. Id 2017 is `825b0500` (key `0x5b82`, index 5), 2031 is index 12, 2034 is index 13. The setter then calls the indexed setter with that key and that index. A call with one of these three ids writes that id's own index. It does not receive a different index.
- Indexed setter `FUN_60063431` and commit `FUN_600634ee`: the key and index are the caller's arguments. The commit writes one element. For width 2 it returns before the store when the halfword already equals the new value (`600634ee.c` lines 28–29). Any index, including an unnamed one, is reachable if the caller passes it.
- Whole-key default `FUN_604193ca` → `FUN_60063962` → `FUN_6006398b`: writes the registration record's ROM payload. For `0x5b82` that payload is 16 zero words (`work/out/static-widget-v1.txt`). Invoking it would write every index, including the unnamed ones, to 0. Its only `calls.tsv` caller is `FUN_618cfda1`.
- Span `FUN_60063567` copies a caller-supplied span. Its direct callers are `FUN_60196b06`, `FUN_6182411a`, `FUN_6183cc7d`, and `FUN_61930f66`.
- Replay `FUN_600630a3` and the three fillers have no direct call site in the image. A queued entry can name any key and index. Nothing in the 0x8003 closure calls them.

`FUN_60419c7d` calls the mapped setter across whole id ranges. It can pass ids 2017, 2031, and 2034. It is a catalog sync, and it is not in the 0x8003 closure.

Value changes inside the class store coordinates in the object (`FUN_610da55a` writes object+0x82, `FUN_610da667` writes object+0x80, `FUN_610dae1e` writes object+0x84) and then call `FUN_610cd4fe` → `FUN_610c947b`. That function reads the parent with vtable slot `0x80`, which is `FUN_610c91f6` and returns the dword at object+0x14. The constructor stored 0 there. When the pointer is 0, `FUN_610c947b` returns before the parent calls (`610c947b.c` lines 89–91 and 99–100). The calls it would make if the pointer were set are `parent->vtable[0x114]` and `parent->vtable[0x128]`. No store of an object pointer into this widget's +0x14 was found on the constructor or the binding-apply path. Those two virtual calls are unbounded if some later method fills +0x14.

`FUN_610c947b` also calls through the object returned by `FUN_6111cad7` (slot `0x2a8`). `FUN_6111cad7` returns `DAT_60371440`, a RAM singleton. The factory and the allocator call the same singleton at slots `0xf4` and `0xf8`. That object's vtable is fixed only at runtime. Those indirect calls are unbounded.

The direct-call trace from the vtable is complete: it reaches none of the settings writers. The trace as a whole is not complete. The unbounded calls are the parent methods at `+0x114` and `+0x128` (taken only when object+0x14 is non-zero; construction leaves it zero) and the virtual calls on `DAT_60371440`.

## 3. Where the 32 bytes live

Registration record `0x600e5874` in table `0x600e4bec`: header `825b1000`, count 16, width 2, ROM payload 32 zero bytes (`work/out/static-widget-v1.txt`). `FUN_600624d3` (`600624d3.c`) uses slot A at `0xA32B46CC` when `DAT_a32a9908` is non-zero and the pointer at `0xA32B46D0` is non-zero, and otherwise slot B at `0xA32AC6CC` (pointer `0xA32AC6D0`). The RAM base is the dword at record+4.

In each booted session the gate word was 0 and slot A's pointer was 0, so the base came from slot B: `0x62920CA6` (`work/out/q3b.jsonl` step `arm`, and the same address on the q3 and q4 arms). `FUN_60070fd4` maps an address with bit `0x40000000` set, inside `0x40000000..0x47ffffff` or `0x60000000..0x7fffffff`, to `(addr & 0x3fffffff) | 0x80000000`. `0x62920CA6` aliases to `0xA2920CA6`. The commit stores the halfword at the pointer (`0x60063534`, disassembly notation `0x50042514`) and then at that alias (`0x60063536`, notation `0x50042516`). The seed writes in `work/out/q4.jsonl` step `seed-profile-a` hit both addresses, two bytes apart per index.

Immediately after the watch was armed, a fresh session's 16 words were `[0,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0]`. Indices 5, 12, and 13 are the named cells. The ROM payload is zeros, so the 3200s are written during `open_session`, before a watch can be armed.

M and E saves are issued from `FUN_60061183`. The observed return addresses on the NAND write are `0x6006124a` (the unposted write of E and of M) and `0x60061268` (the posted write of M), recorded in `store_log.nvram.saves` (`q3b.jsonl` step `q3-final-save-done`, `q4.jsonl` step `seed-save-done`). The lab copies the image at the write's `r.a0` (`om-emu/emu/src/lab/menu.mjs` `_s_nand_write`). `FUN_60061183` copies a prepared buffer with `0x50002909` before that write. This trace does not identify that buffer with the live pointer `0x62920CA6`. The write watch saw no store to the 32 bytes during the menu-close that posted the save. The next session, after its unwatched boot, held the same 16 words, and its loaded stores were M and E.
