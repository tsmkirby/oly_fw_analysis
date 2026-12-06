# T41 result

1. **Task identifier and brief version used:** T41, brief version 2026-12-05. Emulator only (E147 firmware 1.1, `OM_EMU_NVRAM=off`, checkout `om-emu`). No physical camera. Nothing under `ref\` was modified.

2. **Research baseline used:** The standing gate in `ref\external-research\README.md` points at `ROADMAP-IMPACT.md`, `TRANSFER-MATRIX.md`, and `RESEARCH-GAPS.md`. Those four files were read. Gaps 5 (chooser title: face key 0 is not string `0x0cac`; the T37 options stay open; do not rewrite `0x61574874` or `GetString(0x0cac)` unscoped), 6 (no inspected external source implements the position link, the row, or the hold-mode producer), and 7 (portrait banks: T34 measured the bypass at zero; `0x2c` and `0x3b69` are unnamed externally) bear on questions 2, 4, and 5 as open questions. `ROADMAP-IMPACT.md` says the same for the chooser title, the T33 producer, and the portrait bypass. `TRANSFER-MATRIX.md` marks the external AF-ON artefacts not applicable. None of that is a measurement of these five observations, and none was used as one. The knowledge base was not rewritten, and the external clones were not fetched. Input hashes are in `work\evidence-manifest.json`. The main image and `inputs\00_0100_50000020.decoded.bin` are the same bytes, sha256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`.

3. **Work performed:** Driver `work\scripts\probe.mjs` (adapted from `v29\check\qm_row_v2.mjs` and `qm_evf.mjs`; the v29 session and `afon_hooks_v15.mjs` stay in `ref`). Each boot is a fresh `runZone`. Candidate means `session_v6` with the Position Link row, the owner label `AF-ON Position Link`, the owner help, and `installCombined(..., { testHooks: true })`. Stock means no candidate hooks. Commands, from the workspace root, with Node `v26.12.1` (`node26`):

   - `node26 work/scripts/probe.mjs ui cand b1`
   - `node26 work/scripts/probe.mjs ui cand b2`
   - `node26 work/scripts/probe.mjs ui stock b1`
   - `node26 work/scripts/probe.mjs ui stock b2`
   - `node26 work/scripts/probe.mjs prod cand b1`
   - `node26 work/scripts/probe.mjs prod cand b2`
   - `node26 work/scripts/probe.mjs prod stock b1`
   - `node26 work/scripts/probe.mjs prod stock b2`
   - `node26 work/scripts/probe.mjs setup stock b1`
   - `node26 work/scripts/probe.mjs setup stock b2`

   Every one exited 0. The two boots of each arm agree on every value cited below, including the screenshot sha256. `node26 --check work/scripts/probe.mjs` was run after the driver edits.

4. **Files examined:** `TASK.md`, `brief.md`, `templates\result.md`. `ref\external-research\README.md`, `RESEARCH-GAPS.md`, `ROADMAP-IMPACT.md`, `TRANSFER-MATRIX.md`. `ref\tasks\T30-v29-harness\v29\SESSIONS.md` §1a (the observation spec). `ref\tasks\T30-v29-harness\v29\session_v6.mjs` and `afon_hooks_v15.mjs` (the QM claim at `0x61081e41` / `0x61081e59`, the T33 skip at `0x610a2553`, `setKey` / `readGetter`). The module that actually ran reports itself as `C:\Dev\OM3-research\tasks\T30-v29-harness\v29\session_v6.mjs`. That file and the workspace copy are the same bytes, sha256 `e7428d5cc94d94f7db451aafe3d552aa90504d80ddefd77ee8ea96ddb8571d55`. Decompilations `61086a44.c`, `610a5f10.c`, `610b43f9.c`. Lab `play.mjs` (`EYE_SWITCH_PROPERTY = 1947`), `menu.mjs` (`get` / `descriptor`). T34 `t34.mjs` (`toZone`, the portrait seed). Addresses used for the reads are in `work\out\reads.md`.

5. **Files created:** `work\scripts\probe.mjs`, `work\out\reads.md`, `work\result.md`, `work\evidence-manifest.json`, and the per-boot `work\out\ui\`, `work\out\prod\`, and `work\out\setup\` trees (`summary.json`, `session.jsonl`, and the UI PNGs). Every one is in the manifest.

6. **Findings:**

   1. `OBSERVED-EMU` — On the candidate AF Button page, the source walk returns entry 27 at `0x61529ce8`, group `0x115`, pointer `0x60322730`, count 4, ids `0x086A`, `0x086B`, `0x3D6F`, `0x3D70`, in that order. The same four are on the page-27 rows and in the live provider (`0x62482030`, count at +`0x48`, ids at the pointer at +`0x54`). The page text includes `AF-ON Position Link` and the owner help. Stable on `ui cand b1` and `ui cand b2`.
   2. `OBSERVED-EMU` — On stock, the same walk returns entry 27 at `0x61529ce8`, group `0x115`, pointer `0x61529812`, count 2, ids `0x086A`, `0x086B`. Page-27 and the provider agree. The page text has no Position Link row. Stable on `ui stock b1` and `ui stock b2`.
   3. `OBSERVED-EMU` — The row read is the firmware table. It does not read a hook variable. The candidate list is whatever the session wrote into that record before the walk.
   4. `OBSERVED-EMU` — Position Link chooser, both candidate boots. Object from `0x611f7f6d` (`slot = A1+4`, object `slot-0x28`). Parent UI `0x3D70`. Title pointer `0x60322880`, kind 4, id `0x12F0`. Help face `0x6032283c`, list `0x60322860`, count 2, both records id `0x12F1` (values 1 then 0). Drawn help id at +`0xca8` is `0x12F1` before and after Right. Screen help is the owner text. The frame shows Off highlighted on open and On after Right (frame sha256 `72ab2784…` then `99e46f08…`, same on both boots).
   5. `OBSERVED-EMU` — EVF Auto Switch chooser, candidate and stock, both boots. Parent UI `0x07B7`. Title pointer `0x61574874`, kind 4, id `0x0CAC`. Help list `0x61575c50`, entry 0 id `0x063D` (value 1), entry 1 id `0x0CB0` (value 0). Open: drawn help `0x063D`, screen text "Enable the eye sensor", frame shows On. After Right: drawn help `0x0CB0`, text "Disable the eye sensor", frame shows Off. Entry 0 stays `0x063D`.
   6. `OBSERVED-EMU` — The byte at chooser+`0x4` is 0 on open and 1 after one Right, on both choosers and both arms. It is not a fixed Off/On code. After an Off commit, the EVF chooser opens with that byte at 0 while the drawn help is `0x0CB0` (Off). One Right sets the byte to 1 and the drawn help to `0x063D` (On).
   7. `OBSERVED-EMU` — `s.get(1947)` stays 1 through On, then Off, then On, on the highlight, after OK, and after the return to shooting. Candidate and stock, both boots. `readGetter(1947, 0)` stays 2. The descriptor of 1947 is key 128, type 1, allowed keys 1..7.
   8. `OBSERVED-EMU` — `readGetter(0x4671, 0)` follows the commits: 1 after OK on On, 0 after OK on Off, 1 after OK on On. The same OK writes setter key `0x4671` index 0, UI setter id `0x07B7`, setter key `0x8B54` index 1975 (`0x7B7`), and a call at the property-setter address with id 1975, not 1947. Highlight Right does not change `0x4671` or `s.get(1947)`.
   9. `OBSERVED-EMU` — AF-ON down, then Right down/up, shooting screen, both arms, both boots. The word at `0x62b7f9b8` is 0 before and after, and so is `0xa2b7f9b8`. During AF-ON down, `FUN_61086a44` is entered once, return address `0x610a5f1e`. During the Right, `FUN_61086a44`, `FUN_610b43f9`, and the call site `0x610a2553` are entered 0 times. Live `0x88b2[0]` stays 526.
   10. `STATIC` — `FUN_610a5f10` begins with `FUN_61086a44(10)`. The observed return `0x610a5f1e` is that call, not the call inside `FUN_610b43f9` (`610b43f9.c` calls `FUN_61086a44` later in that function).
   11. `OBSERVED-EMU` — On the candidate the AF-ON hold sets the owner byte to 2, and the Right is claimed at `0x61081e41` and `0x61081e59` (the QM wrapper claim). The T33 hook at `0x610a2553` does not fire. The saved point is unset (`0xffff`), so the claim records `unset` and does not move `0x88b2`. On stock the owner byte stays 255 and there is no claim. The producer counts and the DAT word do not differ.
   12. `OBSERVED-EMU` — `setKey` of `0x99a1[0]=2`, `0x84d1[0]=3`, `0x88b2[0]=400`, `0x5962[0]=400` reads back as those values. Both setup boots.
   13. `OBSERVED-EMU` — The 10 bytes at `0xa33ca384` stay `0e 02 02 00 1b 00 27 00 00 00` through S1 after the seed and through S1 after the editor has put the live point at 400. The first halfword is 526, the boot point. S1 does not publish 400.
   14. `OBSERVED-EMU` — Opening the direct editor replaces the seeded point. First open: 400 becomes 283, and Right moves 283 to 286 (the live step is 3). Second open: 286 becomes 169. Walking left, down, down reaches 400, and `0x88b2[0]` and `0x5962[0]` both read 400. The editor can select that point. The seed is not what the editor opens on.
   15. `OBSERVED-EMU` — With `0x5a11[5]` set to 1 (it reads back 1), the direct-editor main dial never lands on zone 8. Forward from zone 2 the settled zones are 3, 5, 10, 6, 0, 1, 2, and then the same cycle. Reverse from 5 is 3, 2, 1, 0, 6, 10, 5, and then that cycle. Zones 7, 8, and 9 do not appear. When the dial is on zone 6, kind `0x84d1[0]` is 7 and `0x5871` is `[1, 1]`. C3 was not selected, so C3's step pair was not read.
   16. `OBSERVED-EMU` — `setKey(0x2c, 0, 1)` reads back 0. `setKey(0x2c, 0, 0)` reads back 0. `setKey(0x3b69, 0, 0)` reads back 0, and `setKey(0x3b69, 0, 1)` reads back 1. Boot value of `0x3b69[0]` is 57. Both setup boots.
   17. `OBSERVED-EMU` — After a Single-zone reseed, EXIF 6 (`pose` word 2, the stand-in reports exif 6), a Right moves `0x5962[0]` and the live point, and the screen becomes `direct`. With `0x2c` and `0x3b69` at 0, the pose itself moves the seeded 526 to 283 on bank 0, and the Right moves 283 to 286. With `0x3b69` at 1 and `0x2c` still 0, the pose leaves 526, and the Right moves 526 to 529. Banks 1..5 stay 526. The Right does not move a different bank.
   18. `INFERRED` — The harness reads to use, or the ones that cannot be made reliable, are in section 11. No choice among them is made here.

7. **Evidence for each claim:** Boots write `work\out\<mode>\<arm>-<id>\summary.json`. The step names below are the objects in `steps`.

   1. `ui/cand-b1` and `ui/cand-b2`, steps `af-source` and `af-provider`. Frame `ui-cand-b1-af-page.png` sha256 `4d219f3675521bd399426c8845800e564d155adaf51f875afba073a9d0f9370a` (same on b2). Owner help is the chooser frame in claim 4.
   2. `ui/stock-b1` and `ui/stock-b2`, steps `af-source` and `af-provider`. Frame sha256 `bba804805e32b8c2ac7f9ab3572984e926586627f413b7e95b62528f8895ef05`.
   3. The walk is `readRowSource` in `work\scripts\probe.mjs`: table `0x61529ba4`, stride 12, first halfword `0x086A`. No hook field is read.
   4. `ui/cand-b1` and `ui/cand-b2`, steps `link-chooser` and `link-right`. Frames `…-link-chooser.png` `72ab278430e4b90113c1c1e043446039d70fb0d1934fc73ceb0fbc7fcf2d69cc` and `…-link-on.png` `99e46f081119b9ce98595fe9cdf1ce2735bfe1d4cbea6b347cd87afda3d757f3`.
   5. `ui/cand-b1`, `ui/cand-b2`, `ui/stock-b1`, `ui/stock-b2`, steps `evf-chooser` and `evf-right`. Frames `…-evf-chooser.png` `cb9d14caafc4d914bcc36a7d7ad5af2eecc7a6c405bd01134d0e899107d56441` and `…-evf-right.png` `dff44d4bd97cf1edd656b8ba0b84c98ebe70e7edc7b05ba9e1789eb5a01a483d` on all four boots. Object diff: byte +`0x4` `00→01`, and halfword +`0xca8` `3d 06 → b0 0c` (`0x063D` to `0x0CB0`).
   6. `evf-commit-on2` in the same four summaries: `opened.indexByte` 0 with `drawnHelpId` `0x0cb0`, then after Right `indexByte` 1 with `0x063d`.
   7. `evf-commit-on`, `evf-commit-off`, `evf-commit-on2`: `prop0.sget`, `afterOk.sget`, `afterHome.sget` are 1; `getter1947` is 2. `boot-1947` has the descriptor.
   8. The same three steps: `getter4671` is 1, then 0, then 1, and `setters` lists keys `0x8b54` / `0x4671`, ui id `0x07b7`, and `prop-set` id 1975. `evf-right-prop` shows the highlight does not change them.
   9. `prod/*/summary.json` steps `prod-hold` and `prod-up`. `before` is after AF-ON down. `after` is after the Right. `callers` is `61086a44@0x610a5f1e` once, then empty.
   10. `ref\analysis\decompiled-main\functions\610a5f10.c` line 19, `FUN_61086a44(10)`. `610b43f9.c` line 183 is the other call.
   11. `prod/cand-b1` and `prod/cand-b2` session behaviour rows `qm-claim` (sites 1627921985 = `0x61081e41` and 1627922009 = `0x61081e59`, owner 2) and `qm-tail` event `unset`. No `qm-mode-skip` row. Stock `prod-hold.before.owner` is 255.
   12. `setup/stock-b1` and `setup/stock-b2`, step `setkey-readback`.
   13. Steps `setup-boot`, `s1-setkey`, `s1-editor`. Consumer array `[14,2,2,0,27,0,39,0,0,0]`; `14 | (2<<8) = 526`.
   14. Steps `setkey-direct-open`, `setkey-direct-right`, `editor-open`, `editor-point`.
   15. Steps `c3-offer`, `c3-open`, `c3-selected` (`trace`, `back`, `reached: false`).
   16. Steps `portrait-zero.readBack` and `portrait-bypass.readBack`. Boot `c3b69` is 57 in `setup-boot`.
   17. Steps `portrait-zone`, `portrait-zero`, `portrait-bypass`. `changed` has only index 0. `screen` after the Right is `direct`.
   18. Section 11, from claims 1–17.

8. **Tests and outcomes:**

   | Item | Result | What was compared |
   |---|---|---|
   | Row ids, candidate | PASS | Both boots, source and provider, the four ids in order, with the owner row on screen |
   | Row ids, stock | PASS | Both boots, source and provider, `0x086A`, `0x086B` |
   | Chooser identity | PASS | Title, help entry 0, and parent UI separate the link chooser from EVF, both candidate boots; EVF matches stock |
   | Off versus On | PASS for the drawn help on EVF; BOUNDARY for a single index code | EVF help id and the frame separate Off from On. The byte at +`0x4` separates them only within one open |
   | `s.get(1947)` follows On→Off→On | FAIL | Stays 1 on four boots while the commits land |
   | Cell `0x4671[0]` follows On→Off→On | PASS | 1, then 0, then 1, four boots |
   | Producer DAT and `FUN_61086a44` count | PASS as a read; the arms match | Both arms, both boots: DAT stays 0; one entry on AF-ON down; zero during Right |
   | Difference is only the skipped `0x610a2553` call | FAIL | That call is not entered on either arm. The candidate's extra event is the wrapper claim |
   | setKey seed is what S1 and the direct screen use | FAIL | Getter sees 400. S1 bytes stay at 526. The editor open replaces 400 |
   | Editor can select point 400 | PASS | Both boots, live and `0x5962[0]` read 400 |
   | C3 selected, `0x5871` becomes C3's pair | BOUNDARY | Zone 8 is not on the dial. Zone 6 shows `[1,1]`, which is not a C3 measurement |
   | `0x2c` and `0x3b69` set to 1 and read back | FAIL for `0x2c`; PASS for `0x3b69` | `0x2c` reads 0. `0x3b69` reads 1 |
   | EXIF 6 Right moves a different bank when those cells are 1 | FAIL | Both trials move bank 0. `0x2c` never stayed at 1, and the Right opens the direct screen |

9. **New versus previously established:**

   - Claims 1–3: new as a harness read. Confirms the candidate list in `SESSIONS.md` (the four ids) and the stock pair the page descriptor already carried.
   - Claims 4–6: new for the drawn-help halfword and for the cursor byte resetting on open. Confirms T37's title store and the stock title id `0x0CAC`. The owner title `0x12F0` and help `0x12F1` are the strings this boot passed in.
   - Claims 7–8: new. Contradicts using `s.get(1947)` as the witness that the EVF Auto Switch commit changed. The lab names 1947 as the property the eye callback reads (`play.mjs`); that getter did not follow the menu commit in these boots.
   - Claims 9–11: new for this key on the shooting screen. Does not contradict T33's static account of `FUN_610b43f9`. That function was not entered, so its DAT store was not tested.
   - Claims 12–14: confirms T34: the direct editor does not keep a raw `0x88b2` seed. New that this S1 press leaves `0xa33ca384` at the boot point.
   - Claim 15: confirms T34's stock dial not offering C2–C4 (`result.md` remaining uncertainties). New that the cycle, with `0x5a11[5]=1`, is 3, 5, 10, 6, 0, 1, 2 and that zone 6 shows `0x5871` `[1,1]`.
   - Claims 16–17: new. T34 left `0x2c` and `0x3b69` at 0 and did not observe the bypass. Here `0x3b69` can be 1 and `0x2c` cannot, and the Right still moves bank 0.

10. **Remaining uncertainties.** The heap address of the chooser was stable across these boots; a later boot can allocate it elsewhere, so the harness should use the offsets, not `0x62484550`. The face value-list pointer read at `face+0x0c` returned a shared address and a second word that is not an option value; the option values cited are the ones inside the help records, not that list. `s.get(1947)` staying at 1 was not traced into the property getter's load, so the report is the return value, not why the getter misses `0x4671[0]`. The producer window is this bring-up's shooting screen with the boot zone; a direct-editor arrow, or an AF-ON profile that is not `0xffff`, can enter `0x610a2553`, and that was not run. `0x2c` failing to stay at 1 was not separated into "the setter rejected it" and "the getter reads a different byte". The EXIF 6 Right opened the direct editor, so it is not the free shooting-screen arrow T34 counted; which bank a Right moves while the screen stays `shooting` is still open. Ghidra was not run.

11. **Recommended next actions.** No decision is taken. The reads a harness can use from these boots:

    - **Rows.** Walk `0x61529ba4` for the entry whose list starts at `0x086A`, and read the halfwords. Check the provider after `FUN_611afaa1` if a live copy is wanted. Do not read a hook variable. This is stable.
    - **Chooser.** After `0x611f7f6d` returns, title id from `[chooser+0x28]+2`, help entry 0 from `[[chooser+0xdb8]+0x10]+6`, parent UI from `[chooser+0x998]+0x54`. Those three separate the link chooser (`0x12F0`, `0x12F1`, `0x3D70`) from EVF (`0x0CAC`, `0x063D`, `0x07B7`). For Off versus On, use the drawn help id at `chooser+0xca8` where the records differ (EVF: `0x063D` On, `0x0CB0` Off). Do not store the byte at `chooser+4` as Off=0 and On=1; it restarts at 0 on whatever option the chooser opened on. The link's two help ids are both `0x12F1`, so that halfword cannot separate link Off from link On. On a fresh boot the frame shows Off at byte 0 and On at byte 1, and that is only the open's current value.
    - **EVF value.** Do not use `s.get(1947)` for the commit. It stayed 1. `readGetter(0x4671, 0)` followed On, Off, On. Whether the harness should change `q.ui.evf` is not decided here.
    - **Producer.** The DAT word and an observe-only count of `FUN_61086a44` are stable reads. On this AF-ON-hold Right they match stock: the word stays 0, and the Right adds no entry. The one entry is on AF-ON down, from `FUN_610a5f10`. The T33 site is not in this path, so a matching count is not evidence that the skip ran. The candidate's difference on this key is the claim at `0x61081e41`, and with an unset saved point that claim does not move the live point.
    - **Seed.** `setKey` of the four cells is a reliable getter write. It is not a reliable S1 publication and not what the direct screen opens on. Walking the stock editor does leave `0x88b2[0]` and `0x5962[0]` at the walked point. The 10 bytes at `0xa33ca384` did not follow either one under this S1 press.
    - **C3.** The main dial, either way, with `0x5a11[5]=1`, does not select zone 8. C3's `0x5871` pair cannot be read this way. Zone 6 does appear, and while it is selected `0x5871` is `[1,1]`.
    - **`0x2c` / `0x3b69`.** `0x3b69[0]=1` reads back. `0x2c[0]=1` does not. The EXIF 6 Right in this bring-up moved bank 0 in both trials and opened the direct screen. It is not a portrait-bank setup.

12. **Deviations from the brief.** Ghidra was not launched. Static claims cite the decompilations already under `ref\analysis` and the bytes the probes read. The first candidate UI boot replaced the session's title hook with a pass-through observer and missed the EVF page; that boot was discarded and is not cited. `session_v6.mjs` reports its URL under `C:\Dev\OM3-research\...`. The workspace copy is the same bytes. The external-clone diff in the standing gate was not run: the gap list says those trees do not implement these reads, and no external finding was taken as a measurement. Harness code was not written.
