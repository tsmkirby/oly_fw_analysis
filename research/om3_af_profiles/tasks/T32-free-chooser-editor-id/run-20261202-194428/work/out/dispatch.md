# Dispatch from a page-27 OK to the screen

STATIC. The editor id is not a key in a screen table. `FUN_6124f4e5` finds the binding record, and word +12 of that record is the key of the screen-class table.

## From the OK press to the handler

Page 27's action record carries the editor id at +0x10 and the first dispatch word 8 at +0xc (`AFON-MENU-RESEARCH.md` §8; T3f). On a match, `FUN_6124f4e5` at `0x6124f4e5` walks the directory at `0x615cc934`, stride 12, count 14. Incoming D0 is the first dispatch word. The key-8 entry points at `0x615c540c`, count 416 (`ref/tasks/T3f-afon-editor-binding/run-20261118-095558/work/out/disasm-f4e5-f1.txt` lines 9–16 and T3f `design/T3f-binding.md`). The second loop strides 24 and compares the record's first word with D1, the editor id (`disasm-f4e5-f1.txt` lines 36–37, `0x6124f522` `mov (A2),D0` / `0x6124f523` `cmp D0,D1`).

On a match the six words of the record are copied to the stack (`0x6124f54c`–`0x6124f551`, six iterations from D1 = -6) and `FUN_6124f11a` is called (`0x6124f556` `call 0x6124f11a,[d3,a2,a3],0x34`).

The call stores the return address at (SP) and sets the callee SP to the caller SP minus the immediate. Register saves do not move SP (`C:\Dev\OM3-research\tooling\ghidra_12.2_PUBLIC\Ghidra\Extensions\MN10300\data\languages\mn103_base.sinc` lines 97–107). Word i of the copy, written at caller SP+4+4i, is therefore at callee SP+0x38+4i.

| Word | Binding offset | Callee slot | Where it goes |
|---|---|---|---|
| 0 | +0 editor id | SP+0x38 | not the screen key |
| 1 | +4 | SP+0x3c | 0xf4-byte object +8 (`0x6124f170`, `disasm-f11a-f1.txt` line 48) |
| 2 | +8 UI id | SP+0x40 | local SP+0x14 (`0x6124f179`) |
| 3 | +12 | SP+0x44 | object +0xc (`0x6124f181`–`0x6124f186`, `disasm-f11a-f1.txt` lines 56–58) |
| 4 | +0x10 face key | SP+0x48 | local SP+0x18, then the low halfword of the 8-byte key object +4 (`0x6124f215`, `work/out/disasm-ranges.txt` line 45). T3h already identified this halfword as the face key |
| 5 | +0x14 | SP+0x4c | called if non-zero |

`FUN_6124f11a` then loads object +0xc into D0 and calls `FUN_611c7718` (`work/out/disasm-ranges.txt` lines 47–51, `0x6124f21a`–`0x6124f221`).

## The table

`FUN_611c7718` at `0x611c7718` compares D0 with each key of the table at `0x6153ad38`, stride 8, count `0x7d` (125). On a match it calls the function at +4 and passes the saved A0 through (`ref/analysis/button-af/readiness/t9d-afon-display-size/out/disasm-tpl-r4.txt` lines 17–33: `mov 0x6153ad38,A1`, `cmp D0,D1`, `mov (0x4,A1),A1`, `calls (A1)`, stop at `cmp 0x7d,D2`). The full key list is `work/out/bind-keys.txt` lines 1–126.

That function is the screen constructor. It receives the 8-byte key object: +0 is the parent `FUN_6119a1aa` built (UI id at parent +0x54, T3h), and +4 is the face key from binding +0x10.

## What 0x1E6's entry is

`0x1E6` has no stock record in the 416 (T3f; this scan, `work/out/bind-keys.txt` line 200). The zone harness writes one, the `0x1e3` record with the id and the UI changed and the other words kept (`session_v6dev.mjs` lines 378–379; T3f raw `e60100003b0000006f3d0000420000002d00000000000000`). Word +12 stays `0x42`.

Table index 92, address `0x6153b018`: key `0x42`, handler `FUN_611f7ee1` at `0x611f7ee1` (`work/out/bind-keys.txt` line 94). That handler allocates `0xdbc` bytes and calls `FUN_611f7f01` (`ref/analysis/decompiled-main/functions/611f7ee1.c` lines 8–12). `FUN_611f7f01` is the chooser T3h describes: it copies the halfword at the key object +4 and walks the face table at `0x6037bedc`. The UI on the parent selects the setting. This is the generic chooser, and it reads the binding record's UI and face key. No other key in the 125 entries points at `0x611f7ee1`.

The link driver's own record does not take this entry. It is a copy of `0x615c6624` (`7c0000003600000050000000540000000000000000000000`: editor `0x7c`, +4 `0x36`, UI `0x50`, +12 `0x54`, +16 `0`) with only the editor id and the UI rewritten (`session_v6dev.mjs` line 411). Key `0x54` is table index 71 at `0x6153af70`, handler `FUN_61205433` (`work/out/bind-keys.txt` line 73), which allocates `0xd3c` and calls `FUN_61205453` (`61205433.c`). That is a different screen class. The two emulator runs opened that screen ("Assign Folder to Copy to"), not the generic chooser. See `work/out/test.md`.
