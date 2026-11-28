# T15e reset trace

Two emulator sessions. Session 01 is the hooked candidate, seeded from the retained `nvram-p-a-save.json`, replaying `p-a-open` through `pao-rs-yes`, then 5,000 ms of emulator time, then `pao-rs-back`. Session 02 is the stock image, fresh boot, no AF-ON hook, one unnamed `0x5b82` cell written through the setter, then the same reset steps and the same waits. Neither session changed a hook answer. The setter and `FUN_6006398b` observers call through to the previous handler or only observe.

The clock is the plan's `T15_CLOCK` `1764000000`. The Yes timestamp below is `lab_time` when the `^Yes$` walk returned. That walk includes the OK press and its 450 ms settle. The plan's 800 ms idle is the `yes+800` sample. The later samples are `yes+1500` and `yes+5000`.

## 1. Candidate, session 01

`OBSERVED-EMU`. `runZone` finished, host exit 0, `work/out/hooked/summary.json`. The seed hash in `session.jsonl` is `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea`, the same value as the retained `p-a-open` seed line. The ops are the frozen `p-a-open` list through `pao-rs-yes` (`work/out/cmd/00-stdout.txt`).

### Screens

`OBSERVED-EMU`. Walk results in `work/out/hooked/ops.jsonl`: enter selected `Reset/Initialize Settings`, the row walk selected `Initialize All Settings`, the Yes walk selected `Yes`, and back took one menu press.

`work/out/hooked/keys.jsonl` after each reset key:

| Step | Screen after the key |
| --- | --- |
| `pao-rs-menu` | Tab 1, highlight `@A02C@Custom Mode`. |
| `pao-rs-seek` | Left until tab 6. Highlight `Reset/Initialize Settings`. |
| `pao-rs-enter` | OK opens the page. Text `Executing reset, reset basic shooting functions.` Rows `Reset Shooting Settings` and `Initialize All Settings`. Highlight `Reset Shooting Settings`. |
| `pao-rs-row` | Down, then OK on `Initialize All Settings`. The page text is `Executing reset, reset all the functions except date, language and some settings.` |
| `pao-rs-yes` | The dialog is `Initialize All Settings`, `Yes`, `No`, highlight `No`. Up moves to `Yes`. The screen then includes `@A002@ Caution Resetting All Settings`. OK activates `Yes`. |
| after that OK's settle, and at +0, +800, +1,500 and +5,000 ms | Tab 6 again. Highlight `Reset/Initialize Settings`. The dialog and the caution are gone. |
| `pao-rs-back` | One menu press. The next screen read has no menu texts. The home delivery returned `{presses:1}`. |

No second confirmation and no progress screen is in those samples. The first sample after the walk returned is 0.436 ms later and is already tab 6.

### `FUN_6006398b` and the setter

`OBSERVED-EMU`. The reset function was observed (`layer setter wrap reset observe` in `work/out/cmd/01-stdout.txt`). `summary.json` `resetAgg` is empty. No call of `FUN_6006398b` was recorded in the whole session, including the 5,000 ms after Yes and the menu press that left the page.

`OBSERVED-EMU`. Setter `0x60063431` for key `0x5b82` (`23426`), `work/out/hooked/calls.jsonl`:

| When | Index | Value | Return (`mdr`) | Harness call |
| --- | --- | --- | --- | --- |
| `pao-c1-recall-ok` | 5, 12, 13 | 3200 | `0x604193c7` | no |
| `pao-rs-yes`, during the Yes walk, before the wait | 5, 12, 13 | 3200 | `0x604193c7` | no |

`STATIC`. `0x604193c7` is the pose-copier return named in `afon_hooks_v13.mjs` lines 28 and 217. The hook's refuse path for that return covers keys `0x5962` and `0x99a1` only. Key `0x5b82` is passed through.

`STATIC`. The halfword store in `FUN_600634ee` compares the live halfword and skips the store when it already matches (`all-functions.asm` `0x6006352e`–`0x60063534`, lines 66577–66580).

`OBSERVED-EMU`. The write watch on the 32-byte live image `0x62920ca6` and its alias `0xa2920ca6` recorded 0 hits (`summary.json` `hits`). The three Yes entries carried 3200, which is the value already in cells 5, 12 and 13, so the compare skips the store. No other writer of those 32 bytes ran.

### Cells, mirror, live slots

`OBSERVED-EMU`. Getter cells, the raw halfwords at `0x62920ca6`, and the alias halfwords match at every checkpoint (`rawMatch` true in `work/out/hooked/checkpoints.jsonl`).

The load at `pao-load` decoded the stored record (`work/out/hooked/hook-events.jsonl` line 1, `why: load-op`, `decoded: true`). From that load through Yes+5,000 ms and after `pao-rs-back`, the 16 cells stay:

`[42767, 8707, 16386, 52370, 18488, 3200, 17476, 17476, 18724, 8738, 518, 7172, 3200, 3200, 14084, 162]`

Named cells 5, 12 and 13 stay 3200 (`0x0c80`).

| Sample | Elapsed after the Yes walk returned | Cells |
| --- | --- | --- |
| yes+0 | 0 ms | the list above |
| yes+800 | 801.2115 ms | the same list |
| yes+1500 | 1501.88994 ms | the same list |
| yes+5000 | 5005.28214 ms | the same list |
| after `pao-rs-back` | 5555.8152 ms | the same list |

`OBSERVED-EMU`. The 71-byte mirror at `0xa031eeb0` is unchanged from the post-load checkpoint through Yes+5,000 ms and after back. SHA-256 `2dde69bb8258e215ed533561844efac46d671c94377e18ad3e68581147f74a43`. The first eight bytes are `02 00 02 00 02 00 05 05`.

`OBSERVED-EMU`. The 63 live slots from `captureState` are identical from the post-load checkpoint to Yes+0, to Yes+5,000 ms, and to after back. The lists are in `checkpoints.jsonl`.

### Hook writes after Yes

`OBSERVED-EMU`. The only hook persistence event is the load above, before the reset. There is no `afon-store` and no `afon-load` with `why: record-changed`. No setter entry for `0x5b82` has the harness return `0xa2100007`. The hook does not store or reload `0x5b82` after Yes.

## 2. Stock control, session 02

`OBSERVED-EMU`. Fresh stock boot, `hooks: false`, `image: stock`, no candidate overlay. Host exit 0. `layer setter observe reset observe` in `work/out/cmd/02-stdout.txt`. `resetAgg` is empty: `FUN_6006398b` was not entered.

`OBSERVED-EMU`. After the landscape pose the 16 cells are `[0, 0, 0, 0, 0, 3200, 0, 0, 0, 0, 0, 0, 3200, 3200, 0, 0]`. `stk-plant` calls setter `0x60063431` for key `0x5b82` index 0 value 5605 (`0x15e5`). Index 0 is unnamed (`afon_hooks_v13.mjs` line 95, `T15_UNNAMED`). The return is the harness sentinel `0xa2100007`. The readback is cell 0 = 5605. The write watch records the halfword store:

| PC | Address | Size | Value |
| --- | --- | --- | --- |
| `0x60063534` | `0x62920ca6` | 2 | 5605 |
| `0x60063536` | `0xa2920ca6` | 2 | 5605 |

`work/out/stock/hits.jsonl` lines 1–2. `STATIC`. Those PCs are the halfword stores in `FUN_600634ee` (`all-functions.asm` lines 66579–66580).

`OBSERVED-EMU`. The reset screens match the candidate once the seek arrives. Stock opens the menu on `Card Formatting` rather than Custom Mode. The same left seek then highlights `Reset/Initialize Settings` on tab 6. Enter, the row walk, and Yes take the same rows: `Reset/Initialize Settings`, `Initialize All Settings`, then `Yes` with highlight moving from `No` to the caution screen `@A002@ Caution Resetting All Settings`. After the OK settle, and at +0, +800, +1,500 and +5,000 ms, the screen is tab 6 with highlight `Reset/Initialize Settings`. Back takes one menu press.

`OBSERVED-EMU`. During `stk-rs-yes` the setter is entered for indices 5, 12 and 13 with value 3200 and return `0x604193c7` (`work/out/stock/calls.jsonl` lines 2–4). Those entries produce no watch hit. The cells already hold 3200, so the compare at `0x60063530` skips the store.

`OBSERVED-EMU`. From the plant through Yes+5,000 ms and after `stk-rs-back`, the 16 cells stay:

`[5605, 0, 0, 0, 0, 3200, 0, 0, 0, 0, 0, 0, 3200, 3200, 0, 0]`

| Sample | Elapsed after the Yes walk returned | Cell 0 | Cells 5, 12, 13 |
| --- | --- | --- | --- |
| yes+0 | 0 ms | 5605 | 3200, 3200, 3200 |
| yes+800 | 801.2115 ms | 5605 | 3200, 3200, 3200 |
| yes+1500 | 1501.88994 ms | 5605 | 3200, 3200, 3200 |
| yes+5000 | 5005.28214 ms | 5605 | 3200, 3200, 3200 |
| after `stk-rs-back` | 5555.8152 ms | 5605 | 3200, 3200, 3200 |

The other twelve cells stay 0. Named cells 5, 12 and 13 stay 3200. The planted unnamed cell stays 5605. The raw image at `0x62920ca6` matches the getter at every checkpoint.

`OBSERVED-EMU`. The 71-byte mirror stays 71 bytes of `0xff` from the plant through after back. SHA-256 `5c7c276796dbe9aee79f2e7ac872d69e1ad24a4e9b425093c5c4ba7343140e81`. There is no AF-ON hook on this session, so nothing reloads that mirror.

`OBSERVED-EMU`. The 63 live slots are identical from after the plant to Yes+0, to Yes+5,000 ms, and to after back.

`OBSERVED-EMU`. The save witness count is 2 from the landscape pose through Yes+5,000 ms, and 3 after back. The Yes wait itself posts no further settings save. The cells after that later save are still the list above.

## Relation

The stock Yes path does not zero `0x5b82`. The values after the reset are the list in the stock table. The candidate session shows the same for the stored profile: the cells and the mirror stay at the loaded record, `FUN_6006398b` does not run, and the hook does not write the key after Yes. The detail and the labels for that conclusion are in `work/result.md`.
