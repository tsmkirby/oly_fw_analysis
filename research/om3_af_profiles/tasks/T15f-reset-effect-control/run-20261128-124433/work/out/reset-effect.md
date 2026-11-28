# T15f reset effect

Stock image only. No AF-ON hook and no candidate overlay. Passthrough observers and write watches. Four counted emulator starts. The static section was written before the first of those starts (`work/out/static/yes-handler.md`).

Lab time is `ctx.l.lab_time()` in nanoseconds. `yesAt` is that clock when the Yes walk's `gate.perform` returned, before the waits. `elapsedMs` is `(lab_time - yesAt) / 1e6`. The yes+0 sample is a few milliseconds after `yesAt` because the sample's own getter calls advance lab time. The 1,500 ms and 5,000 ms samples are the first reads after lab time reached those deadlines; the idle slices are at most 200 ms, so the samples land a few milliseconds after the deadline. The eight `stackWords` on a watch hit are the eight words at SP. They are raw stack data, not an unwound call chain.

## 1. Positive control

OBSERVED-EMU, session 01, `work/out/reset/`. Fresh stock boot uses the T15e `p-art-k1` setup and landscape pose, without that boot's two orientation-link setter writes.

Fresh, after that boot and before the plants (`checkpoint fresh`):

- `0x8b54[163]` = 2, read with `readGetterWord`.
- `0xc021[0]` = 0. Menu page `1. AF` showed row `@A02C@AF Mode` and value text `S-AF`.
- `0x5b82` cells = `0,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0`.

Plants, each read back before Yes (`checkpoint after-plants`):

| plant | how | fresh | planted | read back |
|---|---|---:|---:|---:|
| `0x8b54[163]` | setter `0x60063431` | 2 | 5 | 5 |
| `0xc021[0]`, MODE_FOCUS, UI id `0x19`, menu text `@A02C@AF Mode` | setter, after the menu attempt below | 0 | 2 | 2 |
| `0x5b82` cell 0 | setter `0x60063431` | 0 | 5605 (`0x15e5`) | 5605 |

The menu attempt did not change `0xc021[0]`. Seek left found `@A02C@AF Mode` highlighted on page `1. AF`, with `S-AF` on the page. One Right press left that page for `2. AF` / `Subject Detection`, and the getter stayed 0. The following walk of `@A02C@AF Mode` failed because that row was no longer on the screen. The setter then wrote 2, which read back as 2. Record in `work/out/reset/plants.json`.

Record bases from `FUN_600624d3`, pointer at record+4 (`work/out/reset/sites.json`): `0x8b54[163]` at `0x629529b0` (4 bytes), `0xc021[0]` at `0x6295951f` (1 byte), `0x5b82` cell 0 at `0x62920ca6` (2 bytes). Each alias watch is that address plus `0x40000000`.

`(0x8050)` was 0 at every checkpoint, including Yes.

### At Yes + 1,500 ms, Yes + 5,000 ms, and after back

OBSERVED-EMU. All three samples agree. Elapsed lab time: 1505.304 ms, 5008.696 ms, and 5542.546 ms after `yesAt`.

- `0x8b54[163]` = 2
- `0xc021[0]` = 0
- `0x5b82` cells = `5605,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0`

The yes+0 sample, 3.850 ms after the Yes walk returned, already had those same three values. The screen highlight was `Reset/Initialize Settings`. After back the screen was `shooting`.

The 63 live slots are the same at fresh, after the plants, at both Yes samples, and after back. No slot changed. Values at Yes + 1,500 ms:

- `0x99a1` 0=2, 1=0, 2=2, 3=0, 4=2, 5=0, 6=5, 7=5
- `0x9a41` 0=0, 1=1
- `0x5962` 0=526, 1=526, 2=526, 3=526, 4=526, 5=526
- `0x1dd1` 0..9 = 3
- `0x84d1` 0=3
- `0x88b2` 0=526
- `0x90d1` 0=2, 1=2, 2=2, 3=2, 4=2, 5=2, 6=5, 7=5
- `0x5a11` 0=1, 1=1, 2=1, 3=0, 4=1, 5=0, 6=0, 7=0, 8=0, 9=1, 10=1
- `0x1de1` 0..7 = 1
- `0x1df1` 0=1, 1=1, 2=1, 3=1, 4=0, 5=0, 6=0, 7=0

### Writes the watches caught

OBSERVED-EMU, `work/out/reset/hits.jsonl`. Eight hits, none dropped. The plant stores and one later store:

| when | id | PC | address | size | value |
|---|---|---|---|---:|---:|
| `plant-8b54` | `t15f-8b54` | `0x60063519` | `0x629529b0` | 4 | 5 |
| `plant-8b54` | `t15f-8b54-alias` | `0x6006351b` | `0xa29529b0` | 4 | 5 |
| `af-setter` | `t15f-c021` | `0x6006354e` | `0x6295951f` | 1 | 2 |
| `af-setter` | `t15f-c021-alias` | `0x60063550` | `0xa295951f` | 1 | 2 |
| `plant-5b82` | `t15f-5b82` | `0x60063534` | `0x62920ca6` | 2 | 5605 |
| `plant-5b82` | `t15f-5b82-alias` | `0x60063536` | `0xa2920ca6` | 2 | 5605 |
| `stk-rs-yes` | `t15f-c021` | `0x6006354e` | `0x6295951f` | 1 | 0 |
| `stk-rs-yes` | `t15f-c021-alias` | `0x60063550` | `0xa295951f` | 1 | 0 |

Those PCs are the setter's dword, byte, and halfword stores (`FUN_600634ee`). The Yes hit's raw stack words include `49185` (`0xc021`). One of the eight words is `1611011354` (`0x6006151a`). That is a raw stack word, not a proven caller.

The watch on `0x629529b0` did not fire during Yes. `readGetterWord(0x8b54, 163)` still changed from 5 to 2 by yes+0 and stayed 2. The setter entries kept in the detail log during Yes for key `0x8b54` are indices `0x8ce`, `0x4e9`, `0x4e8`, and `0x8cf`, value 0, not index 163. The detail log is capped at 500 rows (`callDrop` 112141, almost all setter entries that were counted in `setterByKey`). The watch list is not capped. A store to the watched cell would have been recorded. None was.

No watch hit on `0x62920ca6` after the plant. Cell 0 stayed 5605.

## 2. Deferred effect

The reset session saved NVRAM on menu exit, including during `stk-rs-back` after the reset. `work/out/reset/nvram.json` sha256 `696368461f3b3136cd74133d6ad48d79672f564775e587e7c4c21a94ccf79730`. The reboot session's own document hashes to the same value.

OBSERVED-EMU, session 02, loaded from that document, checkpoint `loaded`, before the harness focus setup:

- `0x8b54[163]` = 2
- `0xc021[0]` = 1
- `0x5b82` cells = `5605,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0`

After the same boot prefix as session 01, including the focus API call that the harness logs as S-AF: `0x8b54[163]` = 2, `0xc021[0]` = 0, cell 0 = 5605. The other cells are unchanged.

Control, session 03, same three plants, no Initialize All Settings. After the plants and a menu exit that saves store M, the values were still 5, 2, and 5605. `work/out/control/nvram.json` sha256 `47dd6932fc41d7b50e26ad6fc9f74ee0ab3130b663f602ff7cf5e24ae784434c`.

OBSERVED-EMU, session 04, loaded from that document, checkpoint `loaded`, before the focus setup:

- `0x8b54[163]` = 5
- `0xc021[0]` = 1
- `0x5b82` cells = `5605,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0`

After the boot prefix: work 5, focus 0, cell 0 = 5605. The other cells match the reset reboot.

Reboot alone keeps `0x8b54[163]` at the planted 5 and keeps cell 0 at 5605. The reset document restores `0x8b54[163]` as 2 instead. Both documents restore `0xc021[0]` as 1, which is also the fresh boot's value before the focus API (`checkpoint loaded` in session 01 was focus 1). The in-boot write of `0xc021[0]` to 0 is not a different value on the next boot. The focus API then sets 0 on every one of these boots.

## 3. The Yes handler

### Static, before the sessions

STATIC and DATA, `work/out/static/yes-handler.md`, `work/out/static/ghidra-yes.txt`, `work/out/static/yes-table.json`.

`FUN_618cfda1` selects property id `0xFFFF` through the jump table at `0x619954b8`. Slot `0x1f` at `0x619955b0` is delta `0x0000AFFF`, target `0x618cfe85`, inside `FUN_618cfda1`. That target calls `FUN_604193ca` for UI ids `3`, `0x19`, `0x6b6`, `0x2726`, `1`, `0x10`, `0x6bd`, `0x6be`, `0x6c1`, `4`, `0x18`, `6`, `0x6c6`, `0x6c5`, then calls `FUN_6004f3bd`. It does not call `FUN_6006398b`.

`FUN_604193ca` calls `FUN_60063962` when `FUN_60419446` returns a non-zero key. `FUN_60063962` calls `FUN_6006398b` when `(0x8050) == 0`, and otherwise `FUN_60063116`. Ghidra references to `FUN_6006398b` are only `0x60063983` and `0x60063100`. The pointer `0x600630a3` is data at `0x600631cd`, inside `FUN_60063116`. `FUN_600630a3` calls `FUN_6006398b` for a type-4 item.

UI id `0x19` is key `0xc021` index 0, the name MODE_FOCUS. The halfwords for the other ids below `0x8d0` are in `yes-handler.md`. `0x5b82` is not among them. The halfword `FUN_60419446` tests for UI id `0x2726` is `0x8251` at `0x6061dd72 + 0x2726 * 4`. That is the tested halfword, not a confirmed index.

`FUN_618bb95d` calls `FUN_618bb0b8(0xFFFF)`. That is the only caller of `FUN_618bb0b8`. `FUN_618bb0b8` calls `FUN_618bae0b(0x1017, ...)`. `FUN_618d7d3f` calls `FUN_618cfda1` and is referenced only as data at `0x618ca6ce`. Ghidra lists many call sites of `FUN_618bb95d` and no menu-string xref.

INFERRED from those references alone: the dialog reaches this chain only if Yes is one of those callers or posts command `0x1017` another way. The sessions were the check.

### What the sessions entered

OBSERVED-EMU, session 01. Counts of entries, not just the 500 detail rows: the setter 112506 times, `FUN_6004f3bd` 154 times. Zero entries of `FUN_618bb95d`, `FUN_618bb0b8`, `FUN_618bae0b`, `FUN_618d7d3f`, `FUN_618cfda1`, `0x618cfe85`, `FUN_604193ca`, `FUN_60063962`, `FUN_6006398b`, `FUN_60063116`, and `FUN_600630a3`.

During the Yes walk the kept detail rows are one `FUN_6004f3bd` entry with D0 `0x89`, four `0x8b54` setter entries at the indices above, and 303 setter entries for key `0x8b64`, plus a handful of other keys. `(0x8050)` was 0, so if `FUN_60063962` had run it would have called `FUN_6006398b` directly. It did not run.

The routine that does run during Yes is the setter. For the planted `0xc021[0]` it stored 0 at the byte store. It does not store `0x5b82` cell 0. The 16 cells and the 63 slots stay as reported above.

`ctx.l.nk.tasks()` at Yes+0, non-DMT only, 26 tasks (`work/out/reset/checkpoints.jsonl`, label `yes+0`). One is RUN: tid 160, entry `0xa2300100`. The others are WAI: tid 2 `0x5089b8ac`, 10 `0x50044861`, 13 `0x508ae684`, 14 `0x508b3770`, 16 `0x500541a0`, 58 `0x50ac6296`, 59 `0x5105fd77`, 60 `0x50056dea`, 85 `0x50156805`, 91 `0x502d0ceb`, 92 `0x5011f82d`, 93 `0x502ce98f`, 105 `0x509be82d`, 121 `0x50049640`, 122 `0x5005806c`, 140 `0x501d3ec8`, 147 `0x501e3eca`, 161 `0x50db7bf8`, 162 `0x50acc3fd`, 163 `0x50ace582`, 164 `0x50acff91`, 165 `0x510a711e`, 166 `0x510a711e`, 167 `0x510db30f`, 168 `0x51179075`.

`FUN_600630a3` was not entered, so the queued reset callback did not run on any of these tasks. The setter stores happened during the Yes walk. The current task id was not sampled at the store, so the RUN task is the session's only running task at the following checkpoint, not a recorded current task of the store itself.

The static `0xFFFF` handler does not touch `0x5b82`. The session agrees: nothing wrote the planted cell, and the 16 getter values did not change at Yes.
