# T16 editors: UI 2017, 2031, 2034 and key 0x5b82

Brief version 2026-11-29. Questions 1–4, corrected after review `run-20261129-223508-review`. The emulator run was not repeated. Labels are `OBSERVED-EMU`, `STATIC`, and `INFERRED`.

The static map is partial. The resource names, the three map words, the descriptor and link absences, and the widget bytes below are the verified part. Handler dispatch, the value encoding and range, the inputs that change the value, and the entry preconditions of the cursor editors remain unresolved.

## 1. Where the editors are

### Resource names and map words (STATIC)

Resource 0106, stride 52, component offset `0x28803f0` (`work/out/static-scan-v1.txt` lines 27–29):

| UI id | resource name | map address | map bytes | key | index |
| --- | --- | --- | --- | --- | --- |
| 2017 | `MODE_COLORTONE_TOY_PHOTO_TYPE3_CURSOR` | `0x606274e0` | `82 5b 05 00` | `0x5b82` | 5 |
| 2031 | `MODE_COLORTONE_VINTAGE_TYPE3_CURSOR` | `0x60627518` | `82 5b 0c 00` | `0x5b82` | 12 |
| 2034 | `MODE_COLORTONE_PARTCOLOR_TYPE3_CURSOR` | `0x60627524` | `82 5b 0d 00` | `0x5b82` | 13 |

The map bytes were read from `inputs/00_0100_50000020.decoded.bin` at file offset `address - 0x60021020`.

### Absence from two tables (STATIC)

`work/out/static-scan-v1.txt` line 8: ids 2017, 2031, and 2034 are absent from the 20-byte table at `0x6061912c`. Id 2038 is in that table (record 1591 at `0x60620d78`). Line 349: `target keys present []` for the link table at `0x605b49d4` (stride `0x22`, count `0x86`). These checks establish absence from those two tables. They do not identify the handler that opens a cursor editor.

### Widget bytes (STATIC)

Each id has one `u16 0x8003` binding (`static-scan-v1.txt` lines 288–290 and 318–337):

| UI id | address | flag | a | b | n | m0 | m1 | one immediate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2017 | `0x6144147c` | `0x8003` | 9 | 5 | 2 | 15 | 15 | `0x60377060` |
| 2031 | `0x61440780` | `0x8003` | 9 | 5 | 1 | 15 | 15 | `0x60376ff0` |
| 2034 | `0x61444104` | `0x8003` | 9 | 5 | 2 | 15 | 15 | `0x60377148` |

The scan's pointer groups in `0x60376f80..0x60377800` place those bindings in:

- `0x60376ffc`, 26 slots, decoded ids include 2015–2017
- `0x60376fbc`, 15 slots, decoded ids include 2029–2031
- `0x60377140`, 26 slots, decoded ids include 2033–2034

Lines 311–315 report `xref none` for each of those three group bases. The axis meaning of `m0` and `m1`, the runtime dispatch of the lists, and any editor caller of the mapped getter or setter remain unresolved.

### Setter the map uses (STATIC), and what this task hooked

`FUN_6041937f` (`0x6041937f`) is the mapped setter. For an id below `0x1770` it resolves the map entry and calls `FUN_60063431` (`0x60063431`). `FUN_60063431` calls `FUN_600634ee` (`ref/analysis/decompiled-main/functions/60063431.c` line 59). `FUN_600634ee` writes a word, halfword, or byte and returns immediately when the stored value already equals the new value (`600634ee.c` lines 19–20 and 28–29). The replay `FUN_600630a3` also calls `FUN_600634ee` when its record type is 1 (`600630a3.c` line 35). Type 2 calls `FUN_60063684` and type 4 calls `FUN_6006398b`, which were hooked.

The passthrough hooks in this task, installed after `open_session`, were the entries `0x60063431`, `0x6041937f`, `0x604193ca`, `0x6006398b`, `0x60063962`, `0x60063567`, and `0x60063684` (`work/scripts/probe_v1.mjs` lines 38–46). Each `hooks` row records a null install result, which is that probe's success return. `0x600634ee` was not hooked. No storage-range write trace was taken.

### Value encoding, range, inputs, and entry preconditions

Unresolved. A fresh recorded read of indices 5, 12, and 13 is 3200, which is `0x0C80`, and the mapped getter of 2017, 2031, and 2034 returns 3200 on the first sample of a stock session (`OBSERVED-EMU`, `q3.jsonl` step `stock-boot-cells` and the first cell sample of `q3b`, `q3c`, `q3d`, and `q4`). The widget fields `m0` and `m1` hold 15 (`STATIC`). An inferred split of `0x0C80` into a high byte 12 and a low byte 8 is compatible with those two fields and is untested: no recorded step changed the stored word. The encoding, the range, and which inputs change the value remain unresolved. The preconditions for entering the cursor handler remain unresolved. The selector route in section 2 is a route to filter titles.

### Selector route the sessions followed (OBSERVED-EMU)

From the shooting screen, after `still_movie` 2 and mode dial 2:

1. `creative_dial` value 3 opens the direct picture-mode page. The log text is `Pop Art@A029@`. Screenshot `work/out/screens/q3-0005-art-open.png`. GUI `SS_MENU_LV/ID_ST_DIRECT_PICTUREMODE_ART`.
2. The main dial steps one art-filter variant per detent. Counts from that Pop Art title, confirmed by the log text:
   - 10 detents: `Pin Hole@A02B@` (`q3b-0015-pinhole-iii-landed.png`, and `q3.jsonl` step `main-10`).
   - 24 detents: `Vintage@A02B@` (`q3b-0050-vintage-iii-landed.png`, step `main-24`).
   - 27 detents: `Partial Color@A02B@` (`q3b-0074-partial-iii-landed.png`, step `main-27`). The log at this title includes a Color item under the effect line.
3. Up on Pin Hole III and Up on Vintage III retitle the same ART GUI to Add Effects (`q3b-0016-pinhole-iii-effect.png`, `q3b-0051-vintage-iii-effect.png`). Further main-dial steps on those pages show frame and filter overlay names (Frame Effect, Soft Focus Effect, Pin Hole Effect, White Edge Effect). Those pages are the observed Add Effects route.
4. Up on Partial Color III in run 02 (`partial-iii-effect`) and in run 04 (`partial-up`) stays on GUI `SS_MENU_LV/ID_ST_DIRECT_PICTUREMODE_ART` and `frame()` raises `PLANC_UNOBSERVED` channel 2 offset `0x0624` value `0x1100`. Run 04 then delivers main-dial and Right on that same GUI, still uncomposed. `partial-ok` returns to the shooting screen and has a screenshot (`q3d-0008-partial-ok.png`), so input handling continued. OK on the Super Control Panel cell whose text is `Partial Color@A02B@` (`q3d-0009-scp-open.png`) enters that same ART GUI again and the same compositor error (`scp-ok`). Up from there shows Add Effects and does compose (`q3d-0010-scp-up.png`). The firmware surface's identity, and whether any of these frames is entry to the type-3 cursor editor, remain unresolved. The cause of any firmware-side refusal remains unresolved. The missing pixels are the compositor gap.

Throughout the `probe-plan` samples, the mapped getter of type settings 364, 657, and 659 stayed at 1, including on `Pin Hole@A02B@`. Which stored setting holds the roman numeral remains unresolved.

### Touch (OBSERVED-EMU and STATIC)

The filter titles draw a touch mark. The 18 `touch` inputs in run 02 returned `touch is off (--touch off)` (`q3b.jsonl` step `input-error`). `om-emu/emu/src/fw/models.mjs` line 596 sets `touch: false` for E147. `om-emu/emu/src/lab/play.mjs` line 2196 throws that error when `touch_on` is false. Whether touch opens any of the three editors is unverified.

## 2. Reaching them

`OBSERVED-EMU`. Stock boots, hooks installed after `open_session`. Sessions are ledger rows 01–04. No setter call was used as a substitute for an editor.

Reached, as filter selection and as the Add Effects pages:

- The ART direct page, and the three type-III titles at main-dial detents 10, 24, and 27.
- Add Effects on Pin Hole III and on Vintage III, including the overlay names the main dial showed there.
- The shooting screen after OK, and the Super Control Panel after a further OK, with the Partial Color III cell text `Partial Color@A02B@`.

The Partial Color III Up path and the SCP OK path produced `PLANC_UNOBSERVED` at channel 2 offset `0x0624` value `0x1100` and kept the ART GUI id. Editor entry on that path remains unresolved.

Stopped, with the cause of any firmware-side refusal left unresolved:

- The hooked entries recorded no `0x5b82` indexed write, no mapped-set call whose id was 2017, 2031, or 2034, and no whole-key or span copy, across `q3.jsonl`, `q3b.jsonl`, `q3c.jsonl`, and `q3d.jsonl`. The sampled 16 words stayed at the fresh pattern after every one of the 342 snapshots in those four files.
- Touch returned the emulator configuration error above. That is the emulator gap for the touch mark. It is not a firmware refusal.

Inputs used, all native: stills switch, mode dial, creative dial, main dial, sub dial, up, down, left, right, info, OK, menu, and the multi-selector keys `js_press`, `js_right`, `js_up`. Run 01's menu-close posted saves (`q3-final-save-done`). The cells sampled there stayed the fresh pattern, and the second session loaded M and E and read that pattern (`q3-session-2`).

## 3. What each editor writes

Editor entry remains unresolved, so move, confirm, cancel, reset, other-key effects of editor code, and persistence of an editor write remain open. The probe's `exercise()` path, which is the move / confirm / cancel / reset sequence, recorded no call.

What the hooks and the samples do show (`OBSERVED-EMU`):

- Hooked entries: `0x60063431` (indexed setter), `0x6041937f` (mapped setter), `0x604193ca` (whole-key default), `0x6006398b` and `0x60063962` (whole-key copy helpers), `0x60063567` and `0x60063684` (span helpers).
- In runs 01–04 the indexed-setter bucket for key `0x5b82` has 0 calls, the mapped-set records whose `d0` is 2017, 2031, or 2034 number 0, and the bulk-helper bucket has 0 calls.
- All 342 snapshots that carry a 16-word sample in those four files are `[0,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0]`, including run 01's M/E reopen.
- The mapped setter did fire for other UI ids during ordinary dial and key steps (`writes.mapped` and `writes.otherKeys`). Those records are other ids on the hooked mapped-set entry. They are not identified as calls from cursor-editor code.

What was not observed:

- `0x600634ee` was not hooked. A commit that reaches it from somewhere other than the hooked `0x60063431`, including a type-1 replay through `0x600630a3`, is outside this log. `FUN_600634ee` also returns without storing when the value is already equal, which a post-step sample would not distinguish from a skipped call.
- No write trace of the 16-word storage was taken. The 16-word rows are getter samples the probe made after each step (`FUN_60063380`), plus the mapped getter `FUN_6041931e` on the watch ids.
- Hooks were installed after `open_session` returned, so a writer that ran before `attach()` is outside the hook log. The fresh pattern was already present at the first sample.

Runs 02–04 did not open the second session, because the probe starts that session only after an editor hit. Run 01's second session is a reread of the fresh pattern after a menu-close save, which is the persistence of that fresh pattern on this route.

## 4. With profile A present

`OBSERVED-EMU`, run 05, three sessions, nvram `work/out/nvram/q4.json`. This is the route that was run.

### Recorded fresh words, then the labelled seed

The first `open-session` row records the nvram path. It does not record file absence or a loaded-store list. The four snapshots before the seed (`still-movie`, `mode-dial`, `after-mode`, `trial-fresh`) hold the fresh 16 words above. That is the recorded fresh state.

The seed wrote the 13 unnamed cells of run-11 `pas-presave` `before.cells5b82` (`work/out/profile-a-cells.json`) through `FUN_60063431`, in the one labelled step `seed-profile-a`. Indices 5, 12, and 13 were left at 3200. The step records 13 setter calls, indices 0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 14, and 15. The 16 words after the seed are:

`[42767, 8707, 16386, 52370, 18488, 3200, 17476, 17476, 18724, 8738, 518, 7172, 3200, 3200, 14084, 162]`

`seed-check` records `unnamedOk: true` and `namedOk: true`.

### Decode checkpoints

`codec_v3.decode` of the 13 unnamed cells, read-only import, is stored on `seed-profile-a`, on `trial-session-2-boot`, and on `trial-session-3`:

```
zone {landscape:2, exif6:2, exif8:2}
size 0
position {landscape:292, exif6:409, exif8:526}
dim [3,3,3,3,3,3,3,3,3,3]
step [1,1,1,1,1,1,1,1]
kind 3
priority 1
aux90d1 2
current 526
```

`trial-session-2-boot` and `trial-session-3` each store that object as `decoded` and the seed's decode as `wantDecoded`, and the two objects are equal. `trial-boot-compare` is the word comparison: `unnamedMatch: true`, `named: [3200, 3200, 3200]`. None of these rows has a `same` field.

`STATIC`, from `decision-owner-art.md` lines 10–12 and from `codec_v3.mjs` lines 160 and 180: the AF-ON record and its CRC are the 13 unnamed cells. The probe builds that record with `recordOfCells`, which packs only the unnamed indices. A write to a named word alone cannot change the decoded profile or its CRC. The risk to the profile is a write that reaches an unnamed word.

### Save, reopen, and the route that followed

Session 1 posted one M save (`seed-session-end`, `posted` 1). Session 2 loaded M and E, booted the seeded 16 words, and compared them as above. The trial then called `navigate()`.

`navigate()` opens the ART page and walks the main dial. `main-27` is `Partial Color@A02B@` (Partial Color III), screenshot `q4-0030-main-27.png`. The interesting indices were 8, 9, 10, and 22–27. For each, `gotoArt` leaves ART and reopens it, then dials that many main-dial steps. `via-at-27` lands on `Partial Color@A02A@`. The sub-dial steps then show Partial Color I, Vintage III, and Vintage II. `idx-27-left` is `Vintage@A02A@`. `idx-27-up` shows Add Effects, with Vintage II in the drawn tail (`q4-0138-idx-27-up.png`). `navigate-done` records `found: 0`.

The run-04 route, Up on Partial Color III and OK on the SCP Partial Color cell, was not repeated with the seed.

Every one of the 159 snapshots after the seed holds the same 16 words, including session 2 and session 3. Both reopens record loaded stores M and E. On this sampled route the 13 unnamed cells still decode to the seeded profile A object. That is preservation of the sampled words. It leaves editor entry, and any write an editor would make into the unnamed words, unresolved.
