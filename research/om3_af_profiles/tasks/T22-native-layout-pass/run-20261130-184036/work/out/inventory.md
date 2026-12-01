# T22 inventory and sizes

Accepted prototype: T15 run-11 harness (`afon_hooks_v14.mjs`, `codec_v3.mjs`, `session_v5.mjs`, `plan_v15.mjs`) and the image it plants. `plan_v15.mjs` line 42 names `overlay-combined-t8.csv`. That file and the T6 overlay are the same 3,262 addresses and the same proposed bytes (`measure.txt` lines 94–136).

Labels: **STATIC** is a file line or an address and bytes. **INFERRED** is a size or a native form reasoned from those. A size marked estimated is not a count of firmware bytes. The basis is the instruction groups in the last section. The range uses 2 bytes and 4 bytes as the ends, because this image's listed instructions in the face helper run from 1 to 6 bytes (`packaging-c1.md` lines 48–66 sum to 48).

The two image placements compared below:

- Prototype overlay `overlay-combined-t8.csv`: 3,262 rows. Sections 1 / 2 / 4 / 7 = 1,308 / 95 / 1,856 / 3. Sources: Z 368, central-edge 2,161, new 718, profile-read 15 (`measure.txt` lines 94–99).
- Archived installer `proposed-changed-bytes.csv`: 3,617 rows, sections 1, 2 and 4 only (`measure.txt` lines 182–242 and 329–343).

Shared addresses: 3,214. Overlay-only: 48. Archived-only: 403. Of the shared addresses, 2,289 propose the same byte and 925 propose a different byte (`measure.txt` lines 135 and 321).

## Table

Code and data figures are bytes. "Site" is the branch or the stored field. "Body" is added code. RAM is not flash.

| ID | Change | Prototype | Native site, stock bytes | Form | Code | Data | Basis |
|---|---|---|---|---|---|---|---|
| R1 | Page-27 third row, UI `0x3D6F`, kind 4, label `0x0DD2` | Overlay purpose "row kind 4", 36 bytes. Session builds it at `0x6031e978` (`session_v5.mjs` lines 34, 195–207) | `0x6031e978` for 36, stock `ff` (`sites.txt`) | data record | 0 | 36 counted | overlay rows |
| R2 | Provider id list the row and the source record point at | Overlay purpose "prerequisite T3a section-1 tail", 84 bytes, inside `0x6031e920`–`0x6031eae3` | same span, stock `ff` | data record | 0 | 84 counted | overlay rows |
| R3 | Editor descriptor, clone of UI 238 with id `0x3D6F` | Overlay purpose "Z1 descriptor", 20 bytes at `0x6031e9a0` (`session_v5.mjs` lines 35–36, 189–191) | `0x6031e9a0` for 20, stock `ff` | data record | 0 | 20 counted | overlay rows |
| R4 | Page-27 action table, third record, editor `0x1e6` | Overlay purpose "page-27 action table", 72 bytes at `0x6031ea00` (`session_v5.mjs` lines 33, 208–217) | `0x6031ea00` for 72, stock `ff` | data record | 0 | 72 counted | overlay rows |
| R5 | Private face record, count 10, list `0x6158ba1c` | 36 bytes at `0x6031ea48` (`session_v5.mjs` lines 49, 218–230). Purpose split 32+4 | `0x6031ea48` for 36, stock `ff` | data record | 0 | 36 counted | overlay rows |
| R6 | Ten help records, text `0x01a8` | 120 bytes at `0x6031ea6c` (`session_v5.mjs` lines 50, 70–79, 231–236) | `0x6031ea6c` for 120, stock `ff` | data record | 0 | 120 counted | overlay rows |
| R7 | Face walker uses the private record on UI `0x3D6F` | JS hook at `0x611f7f42` (`session_v5.mjs` lines 54, 370–378). No helper bytes in the overlay | Stock at `0x611f7f3e` is `c9 06 f0 18 ca 08` (`sites.txt`). Section 7 | branch to added code | 48 counted helper; 6 site bytes replace stock | 0 | helper listing sums to 48; site is a replacement |
| R8 | Point page 27, the source record and the action table at the new records | After boot, three stores (`session_v5.mjs` lines 359–361) | `0x6158f0fc` = `44 dc 58 61 02 00 00 00`; `0x61529cec` = `12 98 52 61 02 00 00 00`; `0x6150f5f0` = `14 c5 50 61 02 00 00 00` (`sites.txt`). Section 7, word2 `1` | table redirect | included in R23 | 24 stored | three pointer/count pairs |
| R9 | Editor binding `0x1e6` → `0x3D6F` | Copies 416×24 plus one record to `0x60320000` and retargets the directory (`session_v5.mjs` lines 41–44, 362–366) | Directory `0x615cc934`: `+4` = `0x615c540c`, `+8` = `0x01a0` (`sites.txt`). Two identical `0x216` records at `0x615c59dc` and `0x615c6234` (`measure.txt` lines 82–85) | data record, home not established | 0 | 24 if the duplicate is the home; 10,008 is the prototype copy | record size 24 counted; the copy is scaffolding S4 |
| R10 | Hash node for descriptor `0x3D6F`, bucket `0x62a84b2c` | 8-byte node at `0x6031e9b8`, then one word store (`session_v5.mjs` lines 37–38, 367–369). `0x3D6F & 0x7f` is `0x6f`; `0x62a84970 + 0x6f*4` = `0x62a84b2c` | Node hole stock `ff`. Bucket address is RAM, not in the decoded file (`measure.txt` line 79) | runtime-installed node | included in R23 | 8 node + 4 bucket word | node is inside the 368 |
| R11 | Menu value of `0x3D6F`: getter, setter, mapped getter `0xA70F`, index getter 0 | Hooks `0x6041931e`, `0x6041937f`, `0x60419446`, `0x60419696` (`session_v5.mjs` lines 352–358) | Bytes at those addresses start `82 00 42 04 1e`, `f1 e6 82 00 42 04`, `43 04 83 8e`, `1c a0 00 c0` (`measure.txt` lines 58–62). Section 2. T4 measured the first two sites as 5 and 6 bytes; this pass did not re-measure those lengths | branch to added code | est. 40–80, midpoint 58 | 0 | four compare-and-return stubs; sites replace existing bytes |
| R12 | Getter answers the 71-byte mirror for the editor (MODE 1), for the writer, and for the profile-read returns | `installCombined` hook on `0x60063380` (`afon_hooks_v14.mjs` lines 438–535). Returns at `0x60a8f71c`, `0x60a8f757`, `0x60a8f76e`, `0x60a8f789`; converter window `0x60a8f71f`–`0x60a8f726` | `0x60063380` stock `87 82 b0 00 c9 12 1c cd`, not in a loaded section (`measure.txt` line 66). `0x5a11` is passed through (lines 94–95, 240–244) | branch to added code | est. 190–380, midpoint 280 | 70 factory constants | groups G1–G10 below |
| R13 | Setter writes the mirror while MODE is 1, and refuses a pose-time leak into live `0x5962` / `0x99a1` | Hook on `0x60063431` (`afon_hooks_v14.mjs` lines 536–579) plus `shouldRefusePoseWrite` (`predicates_v3.mjs` lines 10–17) | `0x60063431` stock `97 87 82 92 f1 d9 fc ed` (`measure.txt` line 67). Pose issue `0x6006a8ab`, publish `0x6007805e` | branch to added code | est. 70–150 setter + 24–48 predicate, midpoint 146 | 0 | groups S1–S3, P1 |
| R14 | Editor entry seeds the cursor cells; exit restores them and the position and size copies | Entry `seedWork` and exit `leave` / `restoreLeaks` / `restoreWork` (`afon_hooks_v14.mjs` lines 255–353, 405–421). Working copy `0x62952724`. Indexes 1338, 1646, 1648, 163, 240. Copies: `0x60379d64` (16), `0x62953c10` (4), `0x62954108` (72), object `+0x42` | Editor-copy function `0x6119af02` stock `cf 30 f8 fe fc 93 fc cc`, section 7 (`measure.txt` line 75). The menu-state wrapper is scaffolding S3 | branch to added code | est. 50–110, midpoint 80 | 112 RAM snapshot (16+4+72+20) | five dword restores and three copy-backs; the 2,300-dword image is S5 |
| R15 | AF-ON press publishes the stock writer's record from the mirror; `0x88b2[0]` is the saved-bank cell | Observe `0x60a8f2be`, `0x60a8f4c1`, `0x60a8f647`; on owner 2 after the builder, call `0x609b3c79` (`afon_hooks_v14.mjs` lines 225–228, 638–712; `predicates_v3.mjs` lines 6–8). Consumer `0xa33ca384` | Those three addresses sit in the section-4 tail the overlay already fills (`measure.txt` lines 169–179). Writer stock `04 fc cc 41 9a 00 00 90` (`measure.txt` line 77) | branch to added code | est. 40–80, midpoint 60 | 12 RAM to save and restore the half-press record | one call plus a 10-byte save/restore |
| R16 | Builder reads `0x99a1` rather than legacy `0x9fa1` | 15 overlay rows, source `profile-read`, at `0x60a8f709`–`0x60a8f71b` with a gap (`sites.txt`) | Stock `ff`. Against the archived CSV, 13 proposed bytes match; `0x60a8f70b` is `a1` in T8 and `9f` in the archive | in-place patch | 0 | 15 rows; 1 byte differs from the archived proposal | counted rows |
| R17 | While owner is 2, the frame position, zone and custom size come from the mirror | Hooks `0x6041935b` and `0x6041a1fb` (`afon_hooks_v14.mjs` lines 757–796) | Stock `cd 9e 0e 00 04 df e0 14` and `dd 85 91 c4 ff c0 0c df` (`measure.txt` lines 76–77). Section 2. Neither address is an overlay row | branch to added code | est. 60–120, midpoint 90 | 0 | two owner/key checks and a mirror load |
| R18 | Saved-index bank: link bytes `0x1db1`/`0x1dc1`, pose word `0xa32c568c`, map 2→4 and 4→2, else 0 | `bank()` (`afon_hooks_v14.mjs` lines 427–435). Pose producer is stock (`t7-orientation-producer/README.md` lines 16–24) | no new site; reads stock cells | branch to added code | included in R12 | 0 | group G9 |
| R19 | Codec v3 load and store of the 13 unnamed `0x5b82` words, and the save trigger | `codec_v3.mjs` (`RECORD_BYTES` 26, `PAYLOAD_BITS` 156, `USED_BITS` 200, lines 14–47). Store and load in `afon_hooks_v14.mjs` lines 366–421 and 702–705. Trigger: editor leave sets the store owed, except session end | Existing key `0x5b82` through setter `0x60063431`. No new registry slot | added code, stored in the existing key | est. 250–500 codec + 40–80 glue, midpoint 420 | 49 domain tables; 26-byte record inside the key's unnamed words | field walk in `pack` / `decode` |
| R20 | Relocated feature image the hooks call into (central-edge blocks, moved state, mode block, redirect table) | 2,161 central-edge + 718 `new` rows (`measure.txt` lines 100–132 and 143–180) | Same addresses as the archived blocks: section-4 tail `0x60a8f088`–`0x60a8f7d4`, wrappers from `0x6031eb80`, mode block `0x607187a4`–`0x607187ff`, entry `0x603cedfe` (5), accessor `0x609b3bb2` (5) | in-place patch | 2,879 counted image bytes | included | overlay rows; 2,851 of them are also archived addresses |
| R21 | Three-byte call site in section 7 | `0x610bf5e3`–`0x610bf5e5` proposed `9e f5 25` (`measure.txt` lines 265–269) | Stock `98 2c fd` (`sites.txt`). Not in the archived CSV | in-place patch, or a runtime store | 3 site bytes | 0 | counted |
| R22 | First-use installer and the key-port hook that reaches it | Not in the overlay. The archived CSV changes `0x6017a5fc`–`0x6017a600` (`measure.txt` line 183) and 167 bytes of `0x6031ead0`–`0x6031eb7f` (`measure.txt` lines 256–259) | Stock prologue `cf 20 f8 fe f8` (`measure.txt` line 65). Stage-0 record: 174 of 176 bytes in that gap, and the earlier table-driven installer was 111 code + 48 table (`HARDWARE-STAGE0-RECORD.md` lines 380–381 and 436–439) | branch to added code, chained from the one prologue | archived body is the existing 174-byte span; AF-ON publication est. 50–100, midpoint 72 | est. 32 for a five-entry store table | R23's stores; the 174 is the stage-0 span, the 167 is this CSV count |
| R23 | Publish R8, R9's directory word and R10's bucket after section 7 is loaded, before the first lookup | The session writes them from JS after `open_session` (`session_v5.mjs` lines 349–369) | Same destinations as R8–R10 | added code inside R22 | included in R22 | included in R8–R10 | — |
| R24 | Instruction-cache sync after a runtime store into section-7 code | No such sequence is in the harness | Needed only for R7 and R21 if they are stored after the core has fetched them. Data stores R8–R10 are not code | added code | est. 8–16, midpoint 12 | 0 | no stock helper was identified in this pass |
| B1 | Custom step stays the live `0x5871` value; C1 selection may write `1,1`, as stock's dial does | Getter and setter pass `0x5871` through; codec has no step-availability field (`T17-custom-zones-and-step/decision.md` lines 12–14 and 41–44) | no added site | no added bytes | 0 | 0 | pass-through is the behaviour |
| B2 | Profile keeps the custom size captured at save, and keeps a disabled custom zone | Mirror answers; no availability test (`T17` lines 45–50; `T18-afon-outside-window-reads/decision.md` lines 20–28 and 47–54) | no added site | no added bytes | 0 | 0 | absence of a check |
| B3 | myset / PTP export does not carry the 13 unnamed words | Stock export lists (`T19-settings-export-import/decision.md` lines 16–23) | no added site | no added bytes | 0 | 0 | stock path |
| B4 | Store stays in `0x5b82` (Q7 a). The bank-7 tail is not the record. Initialize All Settings leaves both the unnamed words and a tail that was written there | Codec row R19. Tail evidence is `T20-new-key-feasibility/decision.md` lines 11–22 and `T21` result findings 5–6 | no new key | no added bytes beyond R19 | 0 | 0 | Q7 (a) |
| S1 | Logs, watchpoints, getter traces, press logs | `armWatches`, `onGetter`, `ctx.emit` throughout `afon_hooks_v14.mjs` | none | do not carry | 0 | 0 | instrumentation; the refusal predicate does not read the watch (`predicates_v3.mjs` lines 19–21) |
| S2 | Page 28 construction | `opts.page28` (`session_v5.mjs` lines 387–408). The emit text says it is not a native route | none | do not carry | 0 | 0 | reference construction |
| S3 | Host wrappers: `settle`, `key`, `dial_input`, menu `STATE_LOG`, `cbDepth` | `afon_hooks_v14.mjs` lines 190–195, 604–619, 701–713 | none as host objects | do not carry the wrappers | 0 | 0 | the calls they stand in for are R14, R15 and R19 |
| S4 | Binding array copied to `0x60320000` | `session_v5.mjs` lines 362–366 | `0x60320000` for 10,008 is `ff` and is in no loaded section (`measure.txt` lines 30 and 54–55) | do not carry this home | 0 | 0 | the loader does not copy that gap |
| S5 | Second cache alias, and the snapshot of all 2,300 working-copy dwords | `aliasOf` and `st.workSnap` (`afon_hooks_v14.mjs` lines 202–206, 261, 333–351) | none | the duplicate alias write is emulator scaffolding | 0 | 0 | the archived installer already uses the uncached alias; which alias is written is that earlier policy. Only five working-copy dwords are restored (R14) |
| S6 | Accelerometer sample injection | T7 `pose.mjs`, named by the T7 decision as emulator-only (`t7-orientation-producer/README.md` lines 23–25) | stock producer `0x6006a8ab` / `0x6007805e` | do not carry | 0 | 0 | the camera has the producer |

Z's 368 = 84+36+20+72+36+120 (`measure.txt` lines 104–110 and 397–405). That reproduces the T4 split. Of those 368, 349 addresses are also in the archived CSV and 19 are not (`measure.txt` line 328). That is T4's 349/368 collision, measured again on this overlay.

## What the estimated bodies are

Midpoint uses 3 bytes an instruction. Low uses 2, high uses 4. The face helper is not in this estimate; its 48 bytes are the listing total.

| Group | Instructions | What they are |
|---|---:|---|
| G1 | 6 | Replay the displaced getter prologue and return to it |
| G2 | 4 | Read MODE, branch |
| G3 | 12 | Fill `ff` mirror slots from the 63 factory slots (70 value bytes: cell widths 8+2+12+10+1+2+8+11+8+8) |
| G4 | 15 | Snapshot the three position copies and the 72-byte size record |
| G5 | 12 | Seed three position dwords and two zone dwords |
| G6 | 10 | Writer-mode answers, including `0x88b2` from the saved bank and `0x1e01` = 0 |
| G7 | 14 | Four return-address compares and the `0x1dd1` converter window |
| G8 | 8 | MODE 1 mirror answer, `0x5a11` excluded |
| G9 | 12 | `bank()` |
| G10 | 2 | Fall through |
| S1–S3 | 37 | Setter prologue, pose refusal, MODE 1 store, `0x99a1[0]` and `[1]` also written to `0xa031e920` |
| P1 | 12 | `shouldRefusePoseWrite` |
| R11 | 4 stubs | Compare `d0` with `0x3D6F`, then a byte load, a byte store, `0xA70F`, or 0 |
| R14 | 25 | Restore five dwords and three copy-backs, both the call's own buffers |
| R15 | 20 | Save 12 bytes, call `0x609b3c79`, restore, store the consumer |
| R17 | 30 | Two display stubs |
| R19 codec | — | Shared bit loop, CRC-16 loop (`codec_v3.mjs` lines 96–118), and the straight-line field walk. `pack` writes marker, version, 3 zones, size, 3 positions, 5+5 dimensions, 4+4 steps, kind, priority, aux, current, pad, CRC (lines 125–163). Decode repeats the walk (lines 173–238). Tables: zone 10, dim V 11, dim H 13, step V 6, step H 9 = 49 |
| R19 glue | 20 | Loop 13 setter stores; on leave, mark the store owed; reload when the 26 bytes change |
| R22 add-on | 24 | Loaded-bit test already exists in the archived installer; five more stores |
| R24 | 4 | One cache op and a return, only if R7 or R21 is written at run time |

Getter groups G1–G10 are 95 instructions: 190 / 280 / 380. Setter plus predicate 49 instructions: 98 / 146 / 196, of which the table's setter midpoint 110 is S1–S3 (37×3) and the predicate midpoint 36 is separate. Codec is not an instruction count of the JS file. It is one walk each way plus the two loops, estimated 250–500 because each of the ~30 field steps is a short call into the shared loop rather than an inlined bit loop.

## Totals

Counted image rows in the overlay: **3,262**. Of those, Z menu data is **368**, which already includes the 8-byte node hole only if the node bytes are among the Z rows. The node address `0x6031e9b8` is inside the span and is in both CSVs (`measure.txt` lines 394–395). T4 counted the node as 8 bytes on top of 368 because the node was not an overlay row in that pass. In this overlay the span holds **447** rows (368 Z + 79 central-edge), so the node bytes are inside the 447 (`measure.txt` lines 137–141).

Estimated added code that is not one of those 3,262 rows, midpoint (low–high):

| Piece | Mid | Low | High |
|---|---:|---:|---:|
| R11 menu stubs | 58 | 40 | 80 |
| R12 getter body | 280 | 190 | 380 |
| R13 setter body | 110 | 70 | 150 |
| R13 pose predicate | 36 | 24 | 48 |
| R14 editor restore | 80 | 50 | 110 |
| R15 writer arm | 60 | 40 | 80 |
| R17 display | 90 | 60 | 120 |
| R19 codec | 360 | 250 | 500 |
| R19 glue | 60 | 40 | 80 |
| R22 AF-ON publication | 72 | 50 | 100 |
| R7 face helper | 48 | 48 | 48 |
| R24 I-cache | 12 | 8 | 16 |
| **Sum** | **1,266** | **870** | **1,712** |

Estimated added data with that code: 70 factory constants + 49 codec tables + 32 publication table = **151**. The 26-byte codec record lives in `0x5b82`, which already exists. The 24-byte binding record is only a data need if that home is the one used (R9).

R20's 2,879 bytes are already inside the 3,262. They are not added again here.
