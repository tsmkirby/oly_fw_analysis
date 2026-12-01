# Question 2 — the `0x216` binding home

Static only. Neither duplicate is called unused. No record is chosen.

## The directory and the two records

`STATIC` The directory is 14 slots at `0x615cc934`, stride 12. The slot loop bound in all three walkers is the immediate `0xe` (`cmp 0xe` then `lcs`). Slot 0 is key `0x8`, base `0x615c540c`, count halfword `0x01a0` (416 records), extra 0. The other slots name other arrays (`work/out/scan.txt` lines 1212–1226):

| slot | key | base | count |
|---|---|---|---|
| 0 | `0x8` | `0x615c540c` | `0x1a0` |
| 1 | `0xe` | `0x615c873c` | `0x6` |
| 2 | `0xf` | `0x615c7b0c` | `0x82` |
| 3 | `0x3` | `0x615c87cc` | `0x21` |
| 4 | `0x10` | `0x615c8ae4` | `0x2` |
| 5 | `0x11` | `0x615c8b14` | `0x33` |
| 6 | `0x12` | `0x615c8fdc` | `0xdf` |
| 7 | `0x14` | `0x615ca4c4` | `0x1` |
| 8 | `0x15` | `0x615ca4dc` | `0x1` |
| 9 | `0x1a` | `0x615ca4f4` | `0xb` |
| 10 | `0x1b` | `0x615ca5fc` | `0x3` |
| 11 | `0x1c` | `0x615ca65c` | `0x8` |
| 12 | `0x1d` | `0x615ca71c` | `0x2d` |
| 13 | `0x1e` | `0x615ca644` | `0x1` |

Records are 24 bytes. Index 62 is `0x615c59dc`. Index 151 is `0x615c6234`. Both first words are `0x00000216`, and the 24 bytes are identical: `16 02 00 00 3b 00 00 00 b7 07 00 00 42 00 00 00 00 00 00 00 00 00 00 00`. They are the only duplicated first word among the 416 records. There are 415 distinct first words. 264 first words have their earliest index above 151. (`work/out/scan.txt` lines 1228–1236.)

The directory immediate `0x615cc934` occurs three times in the main image, at the three walker adds. The array base occurs once, at `0x615cc938`, which is slot 0's base field. Resource 0106 contains neither. (`work/out/scan.txt` lines 1059–1064.)

## The three walkers

Each is a first-match search. The directory key is D0. The record key is a halfword. The record loop multiplies the index by 24, reads the record's first word, and leaves the loop on the first equal. The index continues while it is below the slot's count (`cmp` then `llt`). A match then copies six dwords, which is the whole 24-byte record. Count `0x1a0` includes both index 62 and index 151.

`STATIC` Walk-1, entry `0x6124f4e5`, directory add `0x6124f4f6`, `udfu01 0x18` at `0x6124f51c`, first-word compare at `0x6124f523`, `llt` at `0x6124f52e`, six-dword copy at `0x6124f54b`, return `0x6124f55b` (`work/out/walkers-list.txt` lines 2–70). The record key is the caller's D1, saved at entry and reloaded from `(0x20, sp)`.

`STATIC` Walk-2, entry `0x6124f55e`, directory add `0x6124f577`, `udfu01 0x18` at `0x6124f5c0`, compare at `0x6124f5c7`, `llt` at `0x6124f604` (`work/out/walkers-list.txt` lines 71–143). Same first-match shape. The record key is reloaded from `(0x28, sp)`. On the way it calls `0x61292972`.

`STATIC` Walk-3, entry `0x6124f63d`, directory add `0x6124f64e` (`work/out/walkers-3.txt`). After the directory match it compares the count with 1. If the count is 1 it stores the base and skips the record scan (`0x6124f66f`–`0x6124f675`). Otherwise it loads a halfword through the caller's pointer and does the same first-match `*24` scan (`0x6124f684`, `llt` at `0x6124f698`). Slot 0's count is `0x1a0`, so the count-equals-1 path is not the path that reads this array.

For key `0x216` the first match is index 62. The loop exits there. Index 151's first word is not read on that search. Index 151's first word is read when the key's first match is after 151, or when the key is absent and the scan runs to `0x1a0`. Those scans have already compared index 62 and not matched it.

The five callees `0x60dd92ae`, `0x6124f11a`, `0x61292972`, `0x6124f23e` and `0x6124f32a` contain no `*24` (`work/out/ghidra-callees.txt`).

## The other `*24` sites

`STATIC` 454 multiply-by-24 sites: D0 314, D1 83, D2 47, D3 10 (`work/out/scan.txt` lines 1238–1244). The only three whose nearest address immediate within 128 bytes is this directory are the three walkers above. 127 sites have no imm32 address setup in that window. The nearest other bases are elsewhere (`0x0f893000` 24 times, `0x6299526c` 11 times, and so on). None of those 451 sites has this directory, this array base, or either record address as an immediate in the 128-byte window.

`INFERRED` A site that received the base in a register, with no immediate nearby, is not excluded by that window. The directory immediate itself occurs only at the three walker adds, so no other instruction in the main image names the directory by immediate. The 451 sites stay untied. They are not shown to reach index 62 or 151.

## Callers, and which key they pass

`STATIC` Ghidra records 67 unconditional calls to walk-1, one to walk-2, and one to walk-3 (`work/out/ghidra-callers.txt`). The key at each site is the last immediate moved into D0 and into D1 in the dumped window. A later `mov Dn, D0` or `mov Dn, D1` clears that immediate. The directory key is D0. The record key for walk-1 and walk-2 is D1.

Thirteen calls pass directory key 8, which selects this array (`work/out/keys.txt`):

| call | record key | first index of that key | what the scan does |
|---|---|---|---|
| `0x6124e222` | `0x263` | 232 | reads index 62, then index 151; returns neither |
| `0x6124e332` | `0x265` | 234 | same |
| `0x6124e63a` | `0x262` | 231 | same |
| `0x612554e3` | `0x23d` | 219 | same |
| `0x6125550f` | `0x256` | 220 | same |
| `0x6124e5a3` | `0x1b0` | 380 | same |
| `0x61259579` | `0xf2` | absent | full scan; reads both; returns neither |
| `0x6125a6ea` | `0x124` | absent | same |
| `0x6125a739` | `0x125` | absent | same |
| `0x6125553a` | `0x74` | 27 | stops before index 62 |
| `0x6125a6d2` | `0x189` | 0 | stops before index 62 |
| `0x6125a713` | `0x189` | 0 | stops before index 62 |
| `0x6127c985` | `0x149` | 60 | stops before index 62 |

No immediate at any of these calls is `0x216`. The nine calls that pass index 62 read the first word only. They copy the 24-byte record only on a match, and the key is not `0x216`.

The one walk-3 call, at `0x6127b70d`, moves `0x15` into D0 (`work/out/ghidra-callers.txt` line 1797). That is slot 8, whose count is 1, so walk-3 takes the count-equals-1 path and does not scan this array.

Seven calls do not have an immediate directory key in the dumped window: `0x61282f69`, `0x61283ed7`, `0x6128482c`, `0x61284d6c`, `0x6128547c`, `0x6128773e`, and the walk-2 call at `0x61283f03`. At `0x61283f03` and at `0x61283ed7` the function copies its incoming D0 and D1 into the call. Those seven can pass directory key 8 and record key `0x216`. Nothing in the dumped window shows that they do.

The remaining calls pass some other directory key (or, at `0x612862cd` and `0x61287494`, a last immediate that is not one of the fourteen slot keys). They do not select this array.

## Conclusion

`INFERRED` Index 62 is not unreachable, and it is not reachable only after its twin. It is the first match for key `0x216`. Nine immediate callers read its first word while searching for a different key. No immediate caller requests `0x216`, so none of those calls returns the record. Returning it stays open, because seven call sites pass a non-immediate key and the walker code accepts `0x216`.

Index 151 is reachable only after its twin. The scans that read its first word have already compared index 62 and not matched. A search for `0x216` stops at index 62 and does not read index 151, so index 151 is not the result of a `0x216` search. It is not statically unreachable: the nine calls above do read its first word.

The 451 untied `*24` sites are not shown to reach either index. A register-carried base at one of the 127 sites with no nearby immediate remains open.
