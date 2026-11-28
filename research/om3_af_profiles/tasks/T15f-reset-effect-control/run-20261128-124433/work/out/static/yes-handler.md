# Yes handler, static, before any emulator session

Evidence classes: STATIC is a file line or an address. DATA is bytes read from the image. INFERRED is a conclusion from those. The emulator has not been started.

## Where property id 0xFFFF goes

`FUN_618cfda1` (`ref\analysis\decompiled-main\functions\618cfda1.c` lines 16–21 and 103–124) takes a property id. For an id at or above `0x5001` it indexes `DAT_619954b8` with `(id - 0x5000) & 0x1f`. The entry matches only when its first dword equals `id - 0x5000`. Id `0xFFFF` selects slot `0x1f` (`0xAFFF & 0x1f`).

DATA, confirmed by `work\out\static\yes-table.json` and by Ghidra `work\out\static\ghidra-yes.txt`: the 8 bytes at `0x619955b0` are delta `0x0000AFFF` and target `0x618cfe85`. The byte at `0x618cfda1` is `0x1c`. Ghidra places `0x618cfe85` inside `FUN_618cfda1`.

STATIC, Ghidra disassembly at `0x618cfe85`: the target moves UI ids `3`, `0x19`, `0x6b6`, `0x2726`, `1`, `0x10`, `0x6bd`, `0x6be`, `0x6c1`, `4`, `0x18`, `6`, `0x6c6`, `0x6c5` into D0 and calls `FUN_604193ca` (`0x604193ca`) for each, then `movhu (0x60043176),D0`, `mov 0x3,D1`, and calls `FUN_6004f3bd` (`0x6004f3bd`). It does not call `FUN_6006398b`.

## What each UI id resets

`FUN_604193ca` (`604193ca.c` lines 8–13) calls `FUN_60419446` and, when that returns a non-zero key, calls `FUN_60063962`. `FUN_60063962` (`60063962.c` lines 8–13) calls `FUN_6006398b` when `(0x8050) == 0`, and otherwise calls `FUN_60063116`.

DATA, image halfwords at `0x6062555c + id * 4` (key) and `+ 2` (index), for every id below `0x8d0`:

| UI id | key | index | name where the setting-name table id matches the UI id |
|---:|---:|---:|---|
| 1 | 0x80a1 | 0 | MODE_AE (`setting-name-candidates.json` id 1) |
| 3 | 0x80ca | 0 | MODE_APERTURE (id 3) |
| 4 | 0x80da | 0 | MODE_SHUTTER (id 4) |
| 6 | 0x810a | 0 | MODE_ISO (id 6) |
| 0x10 | 0x8171 | 0 | |
| 0x18 | 0xc011 | 0 | |
| 0x19 | 0xc021 | 0 | MODE_FOCUS (id 25) |
| 0x6b6 | 0x8091 | 0 | |
| 0x6bd | 0x8181 | 0 | |
| 0x6be | 0x8191 | 0 | |
| 0x6c1 | 0x83a1 | 0 | |
| 0x6c5 | 0x8381 | 0 | |
| 0x6c6 | 0x8391 | 0 | |

UI id `0x2726` is outside that table. `FUN_60419446` (`60419446.c` lines 51–64) tests the halfword at `DAT_6061dd72 + id * 4`. DATA: that halfword is `0x8251` and the next halfword is recorded in `yes-table.json`. The index formula is not the low-table `+2` slot, so `0x8251` is the ROM halfword at the tested address, not a confirmed key/index pair.

`0x5b82` and `0x8b54` are not among these keys. STATIC: this handler does not pass `0x5b82` to `FUN_6006398b`.

## Who calls the reset-one-key routine

Ghidra references to `FUN_6006398b` (`0x6006398b`): `0x60063983` and `0x60063100` only. Those are the direct call in `FUN_60063962` and the type-4 call in `FUN_600630a3` (`600630a3.c` lines 50–58). The pointer `0x600630a3` is a DATA reference from `0x600631cd`, inside `FUN_60063116`. `FUN_60063116` is called from `0x6006397b`, inside `FUN_60063962`.

So `Yes` does not call `FUN_6006398b` directly. The routine that resets one key runs only if `FUN_60063962` or the queued callback `FUN_600630a3` runs.

## The command that selects property 0xFFFF

`FUN_618bb95d` (`618bb95d.c` line 20) calls `FUN_618bb0b8(0xffff)` and, on success, further calls for `0xd023`, `0x500e`, `0x500a`, and `0x500c`. Ghidra: the only call to `FUN_618bb0b8` is from `0x618bb963` (inside `FUN_618bb95d`). `FUN_618bb0b8` (`618bb0b8.c` lines 12–14) calls `FUN_618bae0b(0x1017, ...)`. On a failure it logs the string `ResetDeviceProperty(0x%X):0x%X`.

`FUN_618d7d3f` (`618d7d3f.c` lines 57 and 145) reads the property id from the message and calls `FUN_618cfda1`. Ghidra references to `FUN_618cfda1`: `0x618d7e8c` and `0x618d7e9b`, both inside `FUN_618d7d3f`. The only reference to `FUN_618d7d3f` is DATA at `0x618ca6ce`.

Ghidra lists many call sites of `FUN_618bb95d` (the `ghidra-yes.txt` refs-to `618bb95d` lines). None of them is a menu-string xref, and there is no absolute pointer to `FUN_618bb95d`. INFERRED: the Initialize All Settings dialog reaches this chain only if its Yes button is one of those callers, or posts command `0x1017` by another path. That is not settled by the xrefs. The stock sessions observe `FUN_618bb95d`, `FUN_618bb0b8`, `FUN_618bae0b`, `FUN_618d7d3f`, `FUN_618cfda1`, `0x618cfe85`, `FUN_604193ca`, `FUN_60063962`, `FUN_6006398b`, `FUN_60063116`, and `FUN_600630a3`.

## Ordinary setting chosen for the plant

Menu page `1. AF` shows row `@A02C@AF Mode` with value text `S-AF` (T8c `work\out\q2.jsonl` step `tab-left-21`). UI id `0x19` is on the `0xFFFF` reset list and maps to key `0xc021` index 0, setting name MODE_FOCUS. The reset page's own text, recorded by T15e, says the reset covers functions other than date, language, and some settings. AF Mode is one of the functions on this handler's list. The plant changes that row with menu keys when the screen allows it.

## Task that would run a queued reset

If `(0x8050) != 0`, `FUN_60063962` does not call `FUN_6006398b` itself. It calls `FUN_60063116`, whose body loads the callback `FUN_600630a3` (`0x600631cd`). `FUN_600630a3` calls `FUN_6006398b` for a type-4 item. Which kernel task runs that callback is not named by these functions. The session records `ctx.l.nk.tasks()` at Yes, and the observers record whether `FUN_60063116` or `FUN_600630a3` is entered.
