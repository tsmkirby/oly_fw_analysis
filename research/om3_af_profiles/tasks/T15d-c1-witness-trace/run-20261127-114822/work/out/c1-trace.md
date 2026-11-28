# C1 Assign and Recall trace (questions 1–3)

Session `03`, `node26 work/scripts/trace.mjs hooked`, exit 0. Fresh boot, then the `p-a-open` `c1Ops` only. Combined AF-ON hook installed, candidate image, T8 overlay, help and row labels on, clock `1764000000`, `OM_EMU_NVRAM=off`, model E147. No AF-ON editor entry. The hook was wrapped, not replaced (`layer setter wrap getter wrap` in `work/out/cmd/03-stdout.txt`). Session `ok: true`.

The witness sets are the harness direct calls: `gate.perform(op, op.value)` calls setter `0x60063431` with return address `0xa2100007`. Counted start `01` omitted that value and is not used below. It is kept under `work/out/hooked-unset`.

A fourth session, `05` (`locate`), is used only to name the slot addresses. After `pao-c1-v1` it called the same setter for key `0x8b54` index 163 value 7. That call is not part of `c1Ops`. The `c1Ops` answers are the `03` rows.

Addresses used below: live `0x99a1[0]` is `0x6295946c` (`afon_hooks_v13.mjs` line 542); its alias is `+0x40000000` = `0xa295946c`. Working copy `0x8b54` base is `0x62952724`; index 163 is `0x629529b0` (T15c `result.md` claim 11). Setter entry `0x60063431`. Width-4 compare/store `0x60063511` / `0x60063519` (`disasm-setter-b1.txt` lines 103–108). Width-1 compare/store `0x60063546` / `0x6006354e` and alias `0x60063550` (lines 128–133). Getter load `0x60063a58` (T15c `readers.md` line 3). Decimal trace values convert to these addresses.

The mode byte at `0xa031eef7` is 255 at every C1 snap. The hook takes its mirror path only when that byte is 1 (`afon_hooks_v13.mjs`). 255 is passthrough.

## 1. Witness writes (`pao-c1-v1`, `pao-c1-v2`)

`OBSERVED-EMU` `pao-c1-v1` calls setter key `0x99a1` (39329), index 0, value 5, return `0xa2100007` (`calls.jsonl` line 1). The width-1 path reads the old live byte 2 at `0x60063546`, then stores 5 at `0x6295946c` (`0x6006354e`) and at the alias `0xa295946c` (`0x60063550`) (`hits.jsonl` lines 1–3). The getter then reads 5 (`ops.jsonl` line 14, `getter99` 5).

`OBSERVED-EMU` `pao-c1-v2` does the same with value 10. The live byte goes from 5 to 10 (`calls.jsonl` line 11, `hits.jsonl` lines 11–13, `ops.jsonl` line 24).

`OBSERVED-EMU` Neither call writes the working copy. `0x8b54[163]` stays 2, `[240]` stays 2, and `[1338]`, `[1646]`, `[1648]` stay 526, before and after both sets (`ops.jsonl` lines 14 and 24). There is no `t15d-w163` write hit on either op.

`STATIC` Key `0x99a1` is width 1 (`afon_hooks_v13.mjs` line 79), so the setter takes the byte path at `0x60063544` and does not touch the dword table `0x8b54`.

## 2. Assign (`pao-c1-assign-ok`)

The confirm walks the row `Set` on the C1 page. Highlight is `Assign`. Texts are Recall, Assign, Save Settings, Custom Mode Name, Set, Reset, C1 (`ops.jsonl` line 22).

`OBSERVED-EMU` During that confirm the firmware reads the working copy through the getter, not the live key's planted value. Getter key `0x8b54` (35668), indexes 163, 240, 1338, 1646, 1648, return `0x6041a202` (`calls.jsonl` lines 4–8). The load at `0x60063a58` reads index 163 as dword 2 (`hits.jsonl` line 6), index 240 as 2 (line 7), index 1338 as 526 (line 8). The live byte is also read, and it is 5 (`hits.jsonl` line 9, pc `0x60063a63`). That read is not what is stored: the value that comes back on Recall is 2.

`OBSERVED-EMU` After Assign the live byte is still 5 and the five working-copy cells are unchanged (`ops.jsonl` line 22). No write hit landed on `0x629529b0`. The profile cells `0x5b82[0..15]` stay `[0,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0]` and the 71-byte mirror at `0xa031eeb0` stays `0xff` (`ops.jsonl` line 22).

`STATIC` The width-4 setter returns without storing when the old dword equals the new one (`disasm-setter-b1.txt` lines 104–106, `cmp A3,D1` then `beq` to `ret`). Every signature copy of this table already held 2 at cell 163 (`scans.jsonl` line 1, every `at163` is 2). A store of 2 into those cells does not fire a write watch.

`OBSERVED-EMU` Session `05` makes the store visible. After v1 the script wrote `0x8b54[163] = 7` through setter `0x60063431` (store `0x60063519`, `hits.jsonl` line 6 of `work/out/locate`). Assign then stored 7 in two places, both with `a3 = 7` and pc `0x60063519`:

- Key `0x8b64` (35684), index 163, address `0x62954dc0`. Base `0x62954b14` (`locate/hits.jsonl` line 10; `d0` 35684, chain index 163, base 1653951252).
- Key `0x85d4` (34260), index 4675, address `0x629258dc`. Base `0x62920fd0` (`locate/hits.jsonl` line 13; chain index 4675, base 1653739472).

`STATIC` Those bases are the sibling keys in T15b `layout-ui.json` lines 130–144: `0x85d4` at `0x62920fd0`, and `0x8b64` at `0x62954b14`.

`OBSERVED-EMU` In `work/out/locate/scans.jsonl` line 1 the successive signature bases in the second scan range have 24 gaps. Twenty-two of those gaps are 9024 bytes. The other two are 13076 and 9200. `9024 / 4 = 2256`.

`INFERRED` Index 4675 is bank 2, cell 163 of the `0x85d4` array: `2 * 2256 + 163 = 4675`, and `0x62920fd0 + 2 * 9024 + 163 * 4 = 0x629258dc`, the address of the store. The 2256-cell stride is that scan spacing. The `live: 2256` field on key `0x85d4` in T15b `layout-ui.json` is a byte offset in that file.

`OBSERVED-EMU` In the `c1Ops` session the witness value those slots hold afterwards is the working-copy value 2, not 5. Recall's setter for `0x8b54[163]` is called with 2 (`calls.jsonl` line 13). The locate session shows the same path with a value that was not already there: the slots hold 7, and Recall's setter for `0x8b54[163]` is called with 7 (`locate/calls.jsonl` line 14).

## 3. Recall (`pao-c1-recall-ok`)

The confirm walks the row `Yes`. Highlight is `Recall`. Same C1 text list (`ops.jsonl` line 26).

`OBSERVED-EMU` The settings commit calls setter `0x8b54` index 163 with value 2, return `0x6041987e` (`calls.jsonl` line 13). Indexes 240, 1338, 1646, 1648 are called with 2, 526, 526, 526 (lines 14–17). The compare-load at `0x60063511` sees the old dword already equal to that argument (`hits.jsonl` lines 15–17: index 163 value 2, index 240 value 2, index 1338 value 526), so the store at `0x60063519` does not run. The working copy stays 2 / 2 / 526 / 526 / 526 (`ops.jsonl` line 26).

`OBSERVED-EMU` The live key is then written to 2. Setter key `0x99a1` index 0, value 2, return `0x604193c7` (`calls.jsonl` line 20). The byte path reads the old value 10 at `0x60063546` and stores 2 at `0x6295946c` and `0xa295946c` (`hits.jsonl` lines 20–22). The getter reads 2 (`ops.jsonl` line 26, `getter99` 2). The profile cells and the mirror are the same as before Recall.

`STATIC` `0x604193c7` is the pose-copier return (`afon_hooks_v13.mjs` lines 28 and 217; T3b `stock-target-screen.md`). `0x6041987e` is the settings-commit return of `FUN_6041985d` (T15b `leak-trace.md`).

`OBSERVED-EMU` The live value 2 is not taken from the C1 slot. In session `05` the slot and the working copy hold 7, and Recall still calls setter `0x99a1[0]` with 2 (`locate/calls.jsonl` line 21) while calling setter `0x8b54[163]` with 7 (`locate/calls.jsonl` line 14). The live byte ends at 2 (`locate/ops.jsonl` line 26).

`INFERRED` On the unmodified `c1Ops` path, Recall's setter argument for `0x8b54[163]` is the value Assign read from that cell. In sessions 03 and 05 the cell already held that argument, so the store was skipped. The live byte `0x99a1[0]` is a separate pose-copier write. On the live-key poke path that write is 2. Session 06, below, is the run that changes the working-copy cell between Assign and Recall.

## 4. Loaded profile (correction session 07)

Session `07`, `node26 work/scripts/correct.mjs loaded`. Host exit 0 (`work/out/cmd/07-exit.txt`). Script-intended exit 0 (`work/out/cmd/07-script-exit.txt`). Hooked candidate image, T8 overlay, combined hook wrapped (`layer setter wrap getter wrap` in `work/out/cmd/07-stdout.txt`). NVRAM seed is the retained `nvram-p-a-save.json`, sha256 `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326`. The plan then runs the same working-copy sequence as session 06: setter key `0x8b54` index 163 value 5, Assign, value 10, Recall.

`OBSERVED-EMU` `ldw-load` decodes a profile. `work/out/loaded/session.jsonl` line 11 records cells `[42767,8707,16386,52370,18488,3200,17476,17476,18724,8738,518,7172,3200,3200,14084,162]` and `decoded: true`. Those are the cells on `session-p-a-open.jsonl` line 11 of run `20261127-101437`. The gate mirror before that load is 71 bytes of `0xff`. The mirror after the load is 71 bytes beginning `0200020002000505000124010e020e02` (`work/out/loaded/points.json`, `afterLoad`).

`OBSERVED-EMU` That cell list and that mirror are the same before Assign (`assign`), after Assign (`afterAssign`), and after Recall (`recall` and `final`). Assign and Recall leave both of them in place. The working-copy cell still goes 5, then 10, then back to 5, and the live byte ends at 5 (`work/out/cmd/07-stdout.txt` ops 23–29). The profile record is a different memory from the C1 witness cell.
