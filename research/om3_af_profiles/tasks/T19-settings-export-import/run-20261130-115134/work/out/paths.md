# T19 paths: settings save/load and backups, key `0x5b82`

Brief version 2026-11-30. Labels follow section 0: `STATIC` (file and line, or address) and `INFERRED`. No emulator run, so there is no `OBSERVED-EMU` row. Question 3 is the reachability note at the end. No design choice is taken.

Image base of `inputs\00_0100_50000020.decoded.bin` is `0x60021020` (file byte 0). GUI strings are in `ref\analysis\decoded\01_0101_41ec0020.decoded.bin` (file offsets below). Decompilation cited as `ref\analysis\decompiled-main\functions\<addr>.c`.

## 1. What exists

### 1.1 In-camera save/load to card — not present

`STATIC` `work\out\scan-v4.txt`: the GUI language image has three UTF-16 hits for "Save Settings", and zero hits for "Load Settings", "Save to Card", "Load from Card", "Backup", "SET.BIN", and "CAMSET". The main image has zero ASCII hits for "Save Settings", "Load Settings", "SET.BIN", and "CAMSET". The one ".SET" hit is the filename `RESO.SETUP` at `0x61986a66`.

The three "Save Settings" strings are other menus:

- File `0x228a9e`, under "Card Slot Settings" / "Settings for saving and playback by card." The row is `@A030@Save Settings`, followed by "Standard", "Records to assigned card only.", "Auto Switch", and "Dual Independent". That is which card a picture is written to.
- File `0x23507e`: "Custom Mode Save Settings", followed by "Hold" and "Reset", and the sentences about whether settings changed while shooting in a custom mode are saved. That is the custom-mode Hold/Reset row already covered by T10 and T15, not a file export.
- File `0x23a4a6`: "Save Settings", "Recall", "Assign", immediately after "Composite Settings" and the focus-stacking / high-res composite error strings, then the Live ND lines. No card-file wording.

There is no menu string for saving or loading the camera's settings as a file, and no settings-file name in the main image. There is therefore no card export/import handler and no buffer format on this firmware.

### 1.2 OI.Share / Wi-Fi myset backup — present

`STATIC` The camera advertises `mysetbackup` and the CGI names in `ref\analysis\observations\oishare-description.xml` (also the main-image copy at analysis address `0x619383cd` and following, `work\out\scan-v1.txt`).

`STATIC` Dispatcher `FUN_61828f7e` (`functions\61828f7e.c`). The 12-entry table at `0x6194ac8c` (`work\out\scan-v1.txt`):

| Index | CGI name | Handler |
| --- | --- | --- |
| 0 | `request_getmysetdata.cgi` | `0x61829009` |
| 1 | `get_mysetbackupstate.cgi` | `0x618290f6` |
| 2 | `get_partialmysetdata.cgi` | `0x618291ae` |
| 3 | `request_restoremysetdata.cgi` | `0x61829440` |
| 4 | `get_mysetrestorestate.cgi` | `0x61829518` |
| 5 | `get_mysetdatamodekind.cgi` | `0x618295d0` |
| 6 | `get_mysetdatasize.cgi` | `0x618296d3` |
| 7 | `set_mysetdatasize.cgi` | `0x618297c4` |
| 8 | `send_partialmysetdata.cgi` | `0x618298a9` |
| 9 | `exec_reboot.cgi` | `0x61829ad4` |
| 10 | `get_extmysetmode.cgi` | `0x61829a32` |
| 11 | `get_mysetname.cgi` | `0x61829e78` |

`STATIC` Export request `FUN_618ced68` (`618ced68.c` line 77) posts event `0x41b0065` after matching the request mask in `DAT_60385c14` (11 pairs, `work\out\scan-v2.txt`) and the kind mask in `DAT_60385c6c` (three pairs, values 1, 2, 4). A mask that does not match returns `0x201d`. Busy state returns `0x2002`. On success it stores the translated masks at `0xa320ff00` and `0xa320ff04`.

`STATIC` Import request `FUN_618cef44` (`618cef44.c` line 50) posts event `0x41b0066`.

`STATIC` Partial get and send use `FUN_618cea76` (`618cea76.c` lines 16–33). For both directions the buffer base is `0xa5525600`, the length word is `0xf81d780`, and the chunk size is `0x19000`. `FUN_618cece4` (`618cece4.c` lines 18–22) sets the same base into the transfer state and the surrounding code loads the string `OLPTP_MYSET` at `0x61994f36` (asm `618cecef`).

`STATIC` The text itself is built by `FUN_619fd013` and parsed by `FUN_619fd6b9`. Format strings (`work\out\scan-v4.txt`):

- `0x61a06307`: `1,%s,%04x,%s,%s,%s\r\n` (type 1 header)
- `0x61a06330`: `2,%s,%s\r\n` (type 2, one named setting)
- `0x61a0633a`: `4,%s\r\n` and `0x61a06341`: `4,\r\n` (type 4)
- `0x61a06346`: `3\r\n` (type 3 terminator)

`FUN_619fd013` (`619fd013.c` lines 22–40) allocates an `0x800`-byte workspace via `FUN_6041c897(0x800, 0x345)` at `DAT_6035fbe4`, then walks the 15 bank bits at `0x61a062b0` (`1, 2, 4, 8, 0x200, 0x400, 0x800, 0x1000, 0x2000, 0x4000, 0x10, 0x20, 0x40, 0x80, 0x100`). Type 2 records come from `FUN_619fd347`: bank bit `0x100` uses the id list at `0x619fe410` count `0x702`; other banks use the still list `0x605ff36c` count `0x5e3` (`FUN_60405847` / `FUN_60405850`) or the movie list `0x605fff32` count `0x477` (`FUN_60405856` / `FUN_6040585f`). Each id is read with `FUN_60419315` or `FUN_60419837` (`619fd347.c` lines 68–72). Type 4 is key `0x1cb4`, not `0x5b82`: `FUN_60068f4c` line 10 calls `FUN_6006336d(0x1cb4)`.

`INFERRED` The CGI and this text are one transfer. `get_partialmysetdata` returns the `FUN_618cea76` buffer, and the only builder that fills a myset backup through that descriptor is the shooting command in section 1.3, which calls `FUN_618cea76` and then `FUN_619fd013`. The direct-call graph from `FUN_618ced68` does not itself reach `FUN_619fd013` (`work\out\scan-v2.txt`: 241 functions, no writer and no builder). The event `0x41b0065` is also stored at `0x60e685d0` paired with `0x14d`, and `0x41b0066` at `0x60e685c8` paired with `0x14c` (`work\out\scan-v3.txt`). The function that consumes `0x14d` was not identified. The join is the shared buffer and the command name, not a direct call from the CGI function.

Name strings at `0x6194acf4` (`work\out\scan-v2.txt`): `myset1` through `myset5`, `moviemyset1` through `moviemyset5`, `diff`, `factory`, plus `generalerror`, `busy`, `success`, `fail`. Which request bit is "current" versus a named myset is not pinned to a quoted XML attribute order. The builder treats internal mask `0x100` as the separate id list (`619fd347.c` lines 32–35). That is the mask `FUN_618ced68` stores when the request mask is `1` (`scan-v2.txt` mode pair 0).

### 1.3 PTP/USB — same builder, internal command ids, no 16-bit opcode pinned

`STATIC` `FUN_60b88f1a` (`60b88f1a.c` lines 9–16) logs command `0x201bb`. `FUN_60af18d4(0x201bb)` resolves to `Shooting::setWifiMysetValueBackUp` at `0x60df565f` (`work\out\scan-v3.txt`). It calls `FUN_60b18fb2` → `FUN_60af935e` → `FUN_60423c82`. `FUN_60423c82` calls `FUN_618cea76(0)` and `FUN_603f09d9`, and `FUN_603f09d9` calls `FUN_619fd013` (`603f09d9.c` line 74; `calls.tsv`).

`STATIC` `FUN_60b88f7b` is command `0x201bc`, string `Shooting::setWifiMysetValueRestore` at `0x60df5681`. The chain is `FUN_60b18fd1` → `FUN_60af93a3` → `FUN_60423ea8` → `FUN_603f0a7c` → `FUN_619fd6b9`.

`STATIC` Both handlers sit in the shooting-handler table installed by `FUN_60b8879a` (`60b8879a.c` line 7, `PTR_FUN_60e57668`). The backup pointer is at `0x60e57950` and the restore pointer at `0x60e57954` (`work\out\scan-v3.txt`). The immediate `0x201bb` occurs only inside `FUN_60b88f1a` (`work\out\scan-v2.txt`). No 16-bit vendor operation code was found as an immediate that reaches `FUN_619fd013`. `FUN_618ca392` registers many `0x91xx` and `0x94xx` opcodes through `FUN_618d07aa`; that list was not tied to `0x201bb`. The string `TPC_OLPTP_MYSET` at `0x61a5b602` has no absolute pointer in the main image (`work\out\scan-v3.txt`).

`STATIC` A debug entry `FUN_61a233ed` (`61a233ed.c` lines 13–15) calls the same builder and logs `mcon_debug_user_setting_backup`. `FUN_61a2346e` calls the parser. This is not a user menu. It uses the same text format, so the inclusion answer in section 2 covers it.

Buffer format for the host command is the same text as section 1.2. The transfer descriptor is again `FUN_618cea76`: base `0xa5525600`, length `0xf81d780`, chunk `0x19000`.

### 1.4 Not a whole-settings path

`STATIC` `FUN_618cfda1` is a per-property PTP setter. It calls the whole-key default `FUN_604193ca` for other keys (`0x19`, `0x4e`, and others listed in that function). It does not reference `0x5b82` and it is not the myset backup. Reset's use of `FUN_604193ca` without `0x5b82` is already settled (T15f).

## 2. Is `0x5b82` included?

Registration, for scale. `STATIC` At `0x600e5874` the bytes are `82 5b 10 00` followed by 32 zero bytes (`work\out\scan-v4.txt`): key `0x5b82`, count `0x0010`, default payload zero. A scan of every `82 5b` halfword in the main image finds four key-shaped records (previous byte `0x00`, following u16 at most `0x10`):

| Address | Following u16 | Meaning |
| --- | --- | --- |
| `0x600e5874` | `0x0010` | registration count |
| `0x606274e0` | `0x0005` | UI map, id 2017, index 5 |
| `0x60627518` | `0x000c` | UI map, id 2031, index 12 |
| `0x60627524` | `0x000d` | UI map, id 2034, index 13 |

The other 49 halfword hits are inside a wider instruction operand or another structure (`scan-v4.txt`, "inside-wider-operand" / "other"). No decompiled function contains the constant `0x5b82`. Indices 0–4, 6–11, 14 and 15 have no UI-map entry.

### 2.1 Card path

No export and no import. The key is neither carried nor written. There is no validation step because there is no file.

### 2.2 and 2.3 Backup text (OI.Share and command `0x201bb` / `0x201bc`)

Export. `STATIC` The three id lists do not contain 2017, 2031, or 2034 (`work\out\scan-v4.txt`: still 1507 ids, movie 1143, mask-`0x100` list 1794, hits empty). Unnamed indices have no UI id, so they cannot appear as type 2 lines. Type 4 dumps key `0x1cb4` (`60068f4c.c` line 10). Type 1 and type 2 are text lines from UI getters `FUN_60419315` / `FUN_60419837`, not a copy of the M/E image. Nothing in this builder copies the 32 bytes at M-image offset `+0x5a6`. The direct-call closure of `FUN_619fd013` (216 functions, `scan-v2.txt`) does not reach the mapped setter, the indexed setter, the whole-key default, the span copy, or replay.

`INFERRED` The exported file drops `0x5b82`. It carries neither the 16 words nor the 13 unnamed words.

Import writers, in the order `FUN_619fd6b9` calls them (`all-functions.asm` `619fd748`–`619fd981`):

1. Snapshot loop `619fd748`–`619fd76e`: UI ids `0x2710`..`0x2756` (10000..10070) only. Getter `FUN_60419315`, shadow store `FUN_6041992d`. The three cursor ids are outside this loop.
2. Type 2, internal mask `0x100` (`619fd6b9.c` lines 159–165): `FUN_6041992d` writes the commit shadow at `0x62a90f48 + id*4` for ids under `0x8d0` (`6041992d.c` line 10). `60419a80.c` lines 8–11 write a second shadow at `0x62a93c34`. A line is parsed only if `FUN_619fdbdb` accepts it. The ids that identify `0x5b82` are not in the export lists, so a file this builder writes has no such line.
3. Type 2, any other bank (`619fd6b9.c` lines 175–178): `FUN_619fde10` requires the id to be on the still or movie list, then `FUN_6041985d` calls `FUN_60063431(0x8b54)` for an id under `0x8d0` (`6041985d.c` lines 8–10). That is key `0x8b54`, not `0x5b82`.
4. Epilogue `619fd925`: `FUN_60419709(0)` writes key `0x8b64` for `0x11a0` indices (`60419709.c` lines 23–26). Not `0x5b82`.
5. `619fd931`: `FUN_603fc5b3(1, 0xc80)` walks `DAT_605d9130`, 353 records, stride 20. Those ids do not include 2017, 2031, or 2034 (`scan-v4.txt`). It then calls every mode-1 special callback. The mode-1 table at `0x605bcb38` has 112 entries (`DAT_605bceb8`); its ids do not include 2017, 2031, or 2034.
6. `619fd93b` and `619fd981`: `FUN_603f2b0e(1)` then `FUN_603f2b0e(0)`. Asm `603f2b16` scales the argument by `0x18` and calls the pointer at offset `0x18` of each `0x3c`-byte record (`0x25` records from `0x605bb7d4`, `0x12` from `0x605bc080`).
7. `619fd94f`: `FUN_60419c7d` writes UI ids `0..0x8cf` from the shadow at `0x62a90f48`, ids `3000..3046` from `0x62a93288`, and ids `15000..15455` from `0x62a93514`, each through `FUN_6041937f` (`60419c7d.c` lines 46, 80, 116).
8. `619fd956`–`619fd97e`: ids `10000..10070` again, via `FUN_60419881` and `FUN_60419368`.

`STATIC` `FUN_6041937f` (`6041937f.c` lines 10–15) resolves one UI id through `FUN_60419446` and `FUN_60419696` and calls `FUN_60063431(key, index)`. It writes that one mapped index. For `0x5b82` the only mapped indices are 5, 12, and 13.

`STATIC` Direct calls from the import roots reach the mapped setter `0x6041937f`, the indexed setter `0x60063431`, and the indexed store `0x600634ee`. They do not reach whole-key default `0x604193ca` / `0x60063962` / `0x6006398b`, span copy `0x60063567`, or replay `0x600630a3` (`scan-v2.txt` goals include all of those; the import hits list only the mapped setter, the indexed setter, and the indexed store).

`STATIC` The indirect callbacks were walked the same way (`scan-v4.txt`). From 161 callback entry points the closure is 1057 functions. It reaches `0x6041937f`, `0x60419368`, `0x60063431`, and `0x600634ee`. It does not reach `0x604193ca`, `0x60063962`, `0x6006398b`, `0x60063567`, `0x600630a3`, or the replay fillers `0x600634d9`, `0x60063668`, `0x6006397b`. The same is true of the epilogue helpers `FUN_603fc448`, `FUN_603fbc31`, `FUN_603fc20b`, `FUN_60419709`, `FUN_6041985d`, `FUN_60419a80`, and `FUN_6041992d` (308 functions, same goals missed). No function in either closure contains the halfword `0x5b82`.

Validation that would rewrite unnamed words: none found. The request-mask check (`0x201d` / `0x2002` in `FUN_618ced68`) rejects the CGI request before a builder runs. `FUN_619fde10` drops a type 2 line whose id is not on the still or movie list. Neither path has a range table, a default, or a version check on the unnamed words of `0x5b82`, because those words are not in the file.

`INFERRED` On import the 13 unnamed words are not written. They are not zeroed, not replaced, and not restored. The named indices 5, 12, and 13 can be stored again by `FUN_60419c7d`, from the shadow word already at `0x62a90f48 + id*4`, because those ids are inside `0..0x8cf`. The opening snapshot does not refresh them (it copies 10000..10070 only). `FUN_603f1b24` (`603f1b24.c` lines 21–26) is the ordinary path that updates that shadow through `FUN_6041992d`. A file produced by this builder does not contain a type 2 line for ids 2017, 2031, or 2034, so the import does not load a new value for them. Codec v3 has no storage-key field (`codec_v3.mjs` line 5) and a CRC mismatch decodes as null (lines 160 and 180). T16b already established that the CRC covers the unnamed words and that a failed decode makes AF-ON fall back to All. Rewriting only indices 5, 12, and 13 does not change that record.

## 3. Reachable in OM-Emu?

No. `STATIC` of the emulator's own gap notes: USB and the PTP data path are uncovered (`om-emu\docs\hle-gaps.md` section 4.10, coverage 0 for USB and for PC connection over PTP), and Wi-Fi / OI.Share HTTP runs on CPU 1, which is not emulated (section 4.11 and the table row "Wireless"). There is no card save/load menu to open (section 1.1). Driving `FUN_60b88f1a` would mean injecting a shooting command the emulator does not deliver. The brief says to stop at the static answer in that case. No emulator process was started. Counts are in `work\out\cmd\ledger.md`. `work\out\trial.md` was not written.

## 4. Conclusion

No design choice is taken.

| Path | Profile (13 unnamed words) | Named indices 5, 12, 13 | Safe for AF-ON? |
| --- | --- | --- | --- |
| Card save/load | No such path | No such path | Nothing is written |
| OI.Share myset backup and restore | Dropped on export. Import does not write these words | Not in the file. Import may store the shadow's current value back through the mapped setter | The stored profile stays as it was. It is not cleared and not replaced from the backup |
| Host command `0x201bb` / `0x201bc` | Same text builder and same parser as OI.Share | Same | Same |
| Debug `mcon_debug_user_setting_backup` | Same builder | Same | Same |

`INFERRED` A backup does not carry the profile, and a restore does not zero it. The failure mode of these paths is "left unchanged", which keeps the current profile. The codec's safe failure (decode null, AF-ON falls back to All) would apply if some other writer corrupted an unnamed word. That writer was not found here.

Choices this leaves, none taken:

1. Accept that a backup does not carry the profile, and document that restore leaves the camera's current profile in place. A backup then cannot move the profile to another body or bring it back after something else clears it.
2. Add an export and import record for the 13 unnamed words so a backup carries the profile.
3. Exclude the profile from backups explicitly, which is what the unnamed words already do on the builders above, and document that exclusion.

## Remaining uncertainty

The consumer of event pair (`0x41b0065`, `0x14d`) was not opened. The OI.Share buffer format is tied to `FUN_619fd013` by the shared `FUN_618cea76` descriptor and by command `0x201bb`, not by a direct call from `FUN_618ced68`. A numeric 16-bit PTP vendor opcode for this backup was not found. The shadow at `0x62a90f48` for ids 2017, 2031, and 2034 is not refreshed from the live key at the start of import; only the ordinary setter path `FUN_603f1b24` was shown updating it. That can affect the three named cursor words only.
