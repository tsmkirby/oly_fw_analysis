# T15 persistence stage of the AF-ON acceptance harness: design v5 (Opus)

**What this supersedes.** It supersedes `design_v4.md`, which was rejected (`run-20261124-202803-review`), after T15a
(`tasks/T15a-afon-mirror-field-audit/decision.md`) and the owner decision "Store all four" (`decision-owner.md`).
§9 answers v4's five required corrections.

**What carries over from v4** (Sol confirmed these in both design reviews, with no change except where a section
below says so):
- §0 scope;
- §1 arming, store, load, order and the callback-depth guard;
- §2 the two-boot seed (chained document, fixed clock for persistence sessions, teardown capture, hash binding);
- the K2 control structure in §5.4;
- the EXIF 8 coverage.

They are restated briefly where v5 changes them. EMULATOR-ONLY.

## 1. Codec v3 (`codec_v3.mjs`, new, pure)

It is derived from T10b `codec_v2.mjs`. Every v2 field, domain, bit order (LSB-first), marker `0xA70F` and CRC-16
(poly `0xA001`, init `0xFFFF`) is unchanged.

| Change | Value |
|---|---|
| `VERSION` | 3. A v2 record decodes as `null` under v3. |
| New fields, after the v2 payload, in this order | `kind` 8 bits raw (`0x84d1[0]`); `priority` 8 bits raw (`0x1df1[0]`); `aux90d1` 8 bits raw (`0x90d1[0]`); `current` 11 bits, 0..1052 (`0x88b2[0]`) |
| Payload | 121 + 35 = 156 bits |
| Fields | marker 16 + version 8 + 156 = 180 bits; pad 4 |
| Used | 180 + 4 + CRC 16 = 200 bits = 25 bytes |
| Spare | 8 bits (byte 25 must be zero) |

**Raw bytes.** The domain of the three raw bytes is 0..255. The owner chose raw storage, so no value domain is
asserted. `current` out of range, or any non-integer, throws a RangeError, as in v2.

**Tests** (`codec_v3.test.mjs`):
- every v2 test, ported;
- a round trip of the four new fields at 0, 255 and the observed values;
- the record and spare checks;
- a single-bit flip at each of the 200 used bit positions of two profiles must decode `null`;
- a v2 record decodes `null`.

## 2. Behaviour change: `afon_hooks_v10.mjs` (v4 §1 with the field table extended)

| Profile field | Mirror offset (both aliases) | Width |
|---|---|---|
| `zone.landscape` / `exif6` / `exif8` | `0x00 + bank`, with bank 0 / 4 / 2 | 1 |
| `size` | `0x08` | 1 |
| `position.landscape` / `exif6` / `exif8` | `0x0a + 2·bank` | 2 |
| `dim[0..9]` | `0x16 + i` | 1 |
| `step[0..7]` | `0x37 + i` | 1 |
| `kind` | `0x20` | 1 |
| `aux90d1` | `0x24` | 1 |
| `current` | `0x22` | 2 |
| `priority` | `0x3f` | 1 |

**Canonical reload.** `mirrorOf(profile)` starts from all `0xFF`, applies the `FACTORY` slots as `initMirror` does,
then writes every field in the table.

**Which bytes may still differ.** T15a established that the editor changes 12 offsets in the accepted sessions:
`0x00`, `0x0a–0x0b`, `0x12–0x13`, `0x16–0x17`, `0x20`, `0x22–0x23`, `0x24` and `0x3f`. All of them are in this
table. A mirror byte the editor changes that is not in the table is exactly what the full-mirror relation (§5.1)
must catch.

Everything else in v4 §1 is unchanged.

## 3. Fixtures, with provenance (`work/harness/fixtures/`)

- **`profile_a.json`.** The candidate mirror projection at `candidate-p-menu-down` in the accepted run-4 identity
  (`identity.json` SHA-256 `3d82b502…c748`, verified by Sol in `run-20261124-200357-review` and T15a).
  - zones 2/2/2, size 0;
  - positions 292 / 409 / 526;
  - dimensions all 3, steps all 1;
  - kind 3, priority 1, `aux90d1` 2, `current` 409;
  - the 71-byte mirror at that op, copied from `identity.json` by a recorded script, with its source path and hash.

  For `p-a-save` the EXIF 8 position is not a literal. It comes from `p-k1e-x8` (§5.2).
- **`profile_b.json`.** The zone-candidate mirror projection and 71-byte mirror at `custom-flag-clear` in the same
  identity (zone landscape 6, kind 7, priority 0), with the same provenance.
- **`references.json`.**
  - `ALL` for the no-profile AF-ON press (T6 decision);
  - the run-4 input pins (§5.6);
  - the C1 witness values (§4).
- **The encodings.** The fixtures carry no hand-made v3 encoding. The expected cells are `encode(fixture)` under
  codec v3, whose own correctness is shown by its unit tests (§1) and by Sol's review. The T15a v2 encodings are
  kept only as a cross-check of the v2 part.

## 4. Operations, each with a completion witness

- **`save`.** T10's `menuSave` order. Each checkpoint records the screen title and highlight, and compares it with the
  literal and with `p-k2-save`'s same checkpoint (K2 is stock):
  - after menu and 20× left: title `2.AF`;
  - after down, down, ok, ok, menu, down, ok, menu, down: the highlight contains `AF Target Mode`;
  - after ok: the option screen (equal to K2's);
  - after right, ok: equal to K2's;
  - after menu, menu: the shooting screen;
  - then a fresh posted M with status 0.
- **`load`.** Unchanged from v4.
- **`reset`.** Unchanged from v4: exactly *Initialize All Settings → Yes*. The cells must all be zero, and the next
  reload must decode `null`.
- **`c1`.** Two distinct legal half-press zones, `v1 = 5` and `v2 = 10` (both in the zone domain), on live
  `0x99a1[0]`:
  1. `set` to `v1`, and read it back as `v1`;
  2. Assign C1, and check the confirmation screen;
  3. `set` to `v2`, and read it back as `v2`;
  4. Recall C1, and read back `v1`.

  The AF-ON cells and the mirror are unchanged throughout.
- **`art`, `flip`.** Unchanged from v4.

## 5. Sessions and relations

| Session | Boot from | Outline |
|---|---|---|
| `p-k1e-x8` | fresh | K1e: EXIF 8 pose; the direct-editor keys enter, down, ok on the stock target; half-press down and up in EXIF 8 |
| `p-k2-save` | fresh | K2: the same poses and presses as `p-a-save`, no edits; `save` |
| `p-fresh` | fresh | candidate: `load`; AF-ON down and up; half-press down and up |
| `p-a-save` | fresh | candidate: `load`; the T8d candidate's landscape and EXIF 6 editor segments (`enter-land` … `af-up`, `pose-exif6` … `p-af-up`, keeping their step names, so they are judged by the T8d table rows); the EXIF 8 editor segment as in `p-k1e-x8`; AF-ON and half-press in EXIF 8; `save` |
| `p-a-open` | `p-a-save` | `load`; AF-ON and half-press in each of the three poses; `c1`; AF-ON in landscape; `reset`; AF-ON in landscape; `save` |
| `p-a-reopen` | `p-a-open` | `load`; AF-ON and half-press |
| `p-b-save` | fresh | candidate: `load`; the zone candidate's custom segment (its op steps through `custom-flag-clear` and the custom press and release, judged by the accepted zone relations against `zk1e`'s custom references); `save` |
| `p-b-open` | `p-b-save` | `load`; AF-ON and half-press in landscape |
| `p-corrupt` | `p-a-save` | `load`; `flip`; `save` |
| `p-corrupt-open` | `p-corrupt` | `load`; AF-ON and half-press |
| `p-art-k1` | fresh | K1 stock: `art` |
| `p-art` | `p-a-save` | `load`; `art`; the stored record is checked |

**5.1 Store and reload.**
- **After each store.** The 13 unnamed cells equal `encode(profileOf(mirror))`, and the named cells are unchanged.
- **`p-a-save` at `save`.**
  - `profileOf(mirror)` equals `profile_a.json`, except that the EXIF 8 position equals `p-k1e-x8`'s result.
  - The mirror equals `profile_a.json`'s mirror, except at `0x0e–0x0f` (EXIF 8 position, bank 2) and `0x22–0x23`
    (`current`, which follows the last edited bank).
- **`p-b-save` at `save`.** The mirror equals `profile_b.json`'s mirror in full.
- **Reload.** After `load` on `p-a-open` and `p-b-open`, the full 71-byte mirror equals the saving session's mirror
  at its `save`, and equals `mirrorOf(decode(cells))`. This is the full-mirror relation, with every editor-changed
  offset now encoded (§2).

**5.2 Presses, with independent anchors.**
- **`p-a-save` landscape and EXIF 6.** Judged by the accepted T8d table rows (`pressFrom` against K1e), by step name.
- **`p-a-save` EXIF 8.** The press equals `p-k1e-x8`'s half-press record. The mirror's EXIF 8 position equals the
  K1e live `0x5962[2]` after the same keys.
- **`p-b-save`.** Judged by the accepted zone relations (zone K1e custom references), by step name.
- **The open sessions.** In `p-a-open` and `p-b-open`, each pose's AF-ON press equals the saving session's press for
  that pose. That press was itself judged against an independent reference. The EXIF 8 press must differ from the
  landscape and EXIF 6 presses.
- **Releases.** Each release equals the same session's half-press record for that pose:
  - `p-a-open`: release ops `a-open-<pose>-af-up` against `a-open-<pose>-s1-down`;
  - `p-b-open`: `b-open-af-up` against `b-open-s1-down`;
  - `p-a-save`: the T8d step names.
- **Owner and status.** Owner 2 on the press and 0 on the release; status 0, enabled 1, `0x1e71[0] = 0`.

**5.3 No profile.** `p-fresh` must decode `null`, have the unset mirror, press `ALL` and release to its own
half-press. `p-a-reopen`, `p-corrupt-open` and the post-reset press in `p-a-open` equal that.

**5.4 Store comparison against K2.** As v4:
- before the save, the live settings are equal;
- exactly one pattern match;
- only offsets 2–3 and the cells may differ in M;
- the difference is nonempty, and the cells equal `encode` of the saved profile;
- E is identical.

**5.5 C1 and art.** C1 is as §4. Art is as v4. After the art pass, the stored record still decodes to `p-a-save`'s
profile.

**5.6 Regression against run 4 (authenticated).**
- **The inputs.** The run-4 evidence manifest
  `tasks/T13d-display-proof/run-20261124-192825/work/evidence-manifest.json` is pinned by its SHA-256, which is
  recorded by the coordinator in `references.json` from the archived research tree. Sol verified all 308 of its
  entries in `run-20261124-200357-review`.
- **What the launcher admits** through the input extension: that manifest, and the files it lists for
  `t13d4-identity`:
  - `identity.json` (full states);
  - `identity.seal.json`;
  - `log.jsonl`;
  - the session JSONL files;
  - the four `refresh-*.jsonl` files.

  Each one is checked against the manifest's hash and length before and after the run.
- **The comparison.** Rows are matched by session and op id, and full states come from `identity.json`. The
  comparator compares every observation field:
  - states, frames and settle times;
  - the `settle-late-return` rows;
  - the refresh files.
- **Permitted differences.** Only `planSha`, `freezeSha`, the seal and `sourceMap.fields` may differ, and the
  comparator enumerates exactly these. A missing row on either side fails.

## 6. Plans, processes, fake

As v4: seven processes (`identity`, `proof`, four `display-*`, `persist`), stopping at the first failure. `fake_v6`
models the saves, the seed document, the clock, and a toy cell store with codec v3.

## 7. Tests (pure Node)

- **The v4 list, with codec v3 in place of v2.** Plus:
  - `mirrorOf` and `profileOf` reproduce both fixtures' mirrors and projections;
  - the reload of a mirror with one changed non-table byte fails the full-mirror relation.
- **C1.** A failed second write (the readback is not `v2`) fails, and a skipped Recall fails.
- **Save.** Each checkpoint fails on a wrong screen. A missing posted M fails.
- **Run-4 inputs.** A tampered input (a hash differing from the manifest) is refused by the launcher, and the
  comparator fails on a missing row or a changed observation.

## 8. Open for the owner (unchanged from v4)

These are not decided here:
- the FEATURE-SPEC behaviour for C2–C4, settings save/load and external backups;
- option (b), a registered key.

The T10 storage-reader uncertainty is carried into the acceptance report.

## 9. Answers to the v4 design review's required corrections

1. **Profile A from the actual edits.** The fixtures are taken from the accepted run-4 states with recorded
   provenance. The expected cells are the codec v3 encoding of the fixture, not an unsourced byte list (§3).
2. **Unencoded mirror state.** Resolved by the owner decision: codec v3 stores every editor-changed byte T15a found,
   including `0x88b2[0]`, so full-mirror equality is compatible with accepted edits (§1, §2, §5.1).
3. **B's anchor.** B reproduces the zone candidate's custom segment, judged against the zone K1e custom references.
   The fixture is frozen from run 4, and the release op ids are named (§3, §5.2).
4. **Run-4 inputs.** `identity.json` is included, and every input is authenticated through the pinned run-4 manifest
   in the launcher's input extension (§5.6).
5. **Witnesses.** C1 uses distinct legal values (5, 10) with a readback after every write, and has negative tests.
   The save checkpoints are explicit and compared with K2 (§4, §7).
