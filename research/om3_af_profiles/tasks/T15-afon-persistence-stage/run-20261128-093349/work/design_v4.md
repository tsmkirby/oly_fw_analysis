# T15 persistence stage of the AF-ON acceptance harness: design v4 (Opus)

Supersedes `design_v3.md` (kept unchanged) after Sol's design review `run-20261124-202001-review`
(ACCEPT-DESIGN-WITH-CHANGES). §10 answers its eight required corrections one by one.

EMULATOR-ONLY. It extends the accepted T13d harness (v12, `tasks/T13d-display-proof/decision-run4.md`). From T13
`design_v2.md` these carry over unchanged:
- the launch boundary, freeze, inventory and gate;
- the source map, reproduction and seal;
- the stop rule.

## 0. Scope

**What this stage covers.** FEATURE-SPEC requirement 3 is that the AF-ON profile survives power-off, and that its
behaviour is decided for reset, custom modes C1–C4, settings save/load, and OM Workspace / OI.Share backups. This
stage establishes, on the emulator:
- **(a)** survival across a power cycle, through the stock menu save, for all three pose banks and two profiles;
- **(b)** the native reset (*Initialize All Settings → Yes*) clears it;
- **(c)** a corrupted record reads as "no profile";
- **(d)** C1 Assign and Recall leave it unchanged, so the profile is global and not per custom mode;
- **(e)** art-filter navigation is unaffected;
- **(f)** the saved M differs from an equivalent stock control only in the profile cells and the bank checksum.

**What it leaves open.** It does not establish C2–C4 (expected to behave as C1, but untested), the camera's settings
save/load, external backups, or flash durability. The acceptance report must name these as open (FEATURE-SPEC
decisions for the owner), and must not claim requirement 3 in full.

**Storage.** Q7 = (a): the 13 unnamed cells of `0x5b82`, which are indices 0–4, 6–11, 14 and 15. The named indices 5,
12 and 13 are protected. The T10 storage-reader uncertainty (unresolved occurrences) is carried into the acceptance
report.

**Codec.** T10b codec v2, used read-only.

## 1. Behaviour change: `afon_hooks_v10.mjs`

Everything outside the blocks below is byte-identical to `afon_hooks_v9`, and a text-identity test checks this.

**Arming.** The store and the load are active only after the explicit `load` operation. The existing core and display
sessions have no `load`, so they run exactly the v9 behaviour.

**1.1 Profile ↔ mirror (`profileOf`, `mirrorOf`).** This is a fixed field table, held in the hook and tested against
frozen fixtures (§3).

| Profile field | Mirror offset (`EXT = 0xa031eeb0`, alias `0x6031eeb0`) | Width |
|---|---|---|
| `zone.landscape` / `exif6` / `exif8` | `0x00 + bank`, with bank 0 / 4 / 2 (`0x99a1[bank]`) | 1 |
| `size` | `0x08` (`0x9a41[0]`) | 1 |
| `position.landscape` / `exif6` / `exif8` | `0x0a + 2·bank` (`0x5962[bank]`) | 2 |
| `dim[0..9]` | `0x16 + i` (`0x1dd1[i]`) | 1 |
| `step[0..7]` | `0x37 + i` (`0x1de1[i]`) | 1 |

- **`mirrorOf(profile)`** is the canonical full mirror: start from all `0xFF` (71 bytes), apply the accepted
  `FACTORY` slots exactly as `initMirror` does, then write the encoded fields. It writes both aliases.
- **`mirrorOf(null)`** is all `0xFF` (the accepted unset state). Loading it also sets `st.inited = false`, so the
  next editor entry applies the factory rule.
- **`profileOf(mirror)`** reads the encoded fields only.
- **The completeness relation (§5.1)** compares the **full** 71-byte mirror, so an editor-changeable byte that the
  codec does not carry fails visibly instead of being lost.

**1.2 Store.**
- **When it is owed.** `leave(why)` for any `why` except `session-end` sets `storeOwed`.
- **Where it runs.** The settle wrapper, outside every callback (§1.4).
- **What it does.**
  1. Read all 16 cells through the stock getter: 13 unnamed and 3 named, as direct sentinel `l.call`s.
  2. Encode `profileOf(mirror)`. A RangeError is an instrumentation error and fails the run.
  3. Write the 13 unnamed cells through the stock setter `0x60063431`.
  4. Read all 16 back. A readback mismatch, or any change to a named cell, fails the run.
  5. Set `lastRecord` to the stored 26 bytes.

**1.3 Load.**
- **The `load` operation** (outside callbacks) reads the 13 unnamed cells, decodes them, writes
  `mirrorOf(profile|null)`, and sets `lastRecord`.
- **After each settle while `MODE !== 1`,** the hook rereads the 13 cells. If they differ from `lastRecord`, it loads
  again. This is how a native reset takes effect before the next press.

**1.4 Order and callbacks.** The wrapper is `ctx.s.settle(label)`.
1. Run the stock settle.
2. If `storeOwed`, store.
3. If armed and the editor is closed, run the reload check.
4. If the writer is owed, run it.

If a reload changes the mirror in a settle that also owes the writer, the run fails with an instrumentation error.
The plans never do this, and a test proves the guard.

No getter or setter `l.call` from 1.2 or 1.3 may run inside an `l.hook` or `l.observe` callback. A depth counter set
by the harness wrappers around every callback enforces this, and a call at depth greater than zero throws.

**1.5 Logged steps.** Every load and store emits a `behaviour` row with: why, the 16 cells before and after, the
decode result, `lastRecord`, and the bank mapping.

## 2. Two-boot sessions: `session_v3.mjs`, `real_v10.mjs`

**The seed.** A session with `nvramFrom: '<earlier session id>'` starts from that session's **final document**. That
document is the inherited seed document with every save of the earlier session folded in, in order, through
`nvramSave`, `nvramSaveScpu` and `nvramSaveScpuMemory`.
- Its `load()` returns `nvramDecode(seedDoc)`.
- Its own saves fold onto a copy of the seed document, so chains (`p-a-open` → `p-a-reopen`) inherit correctly.
- A fresh session starts from `null`, as today.

**The clock.** Persistence sessions use a fixed `now` from the plan (`clock: <seconds>`), recorded in the log. The
existing sessions keep `hostNow`, unchanged, so run 4 stays comparable.

**Teardown.** The session's final document is captured after the emulator's teardown (after any shutdown saves).
It is written as `nvram-<session>.json` (the full document: M, E, SCPU words, SCPU memory, clock fields), listed in
the completion and hashed by the launcher.

**Binding.** The log records the SHA-256 of the seed document and of the final document.
- Reproduction requires both to equal the sealed identity's values.
- A missing or changed seed fails before the session starts.
- The validator refuses a forward or missing `nvramFrom`.

## 3. Fixtures (frozen, `work/harness/fixtures/`)

- **`profile_a.json`.** T10b `PROFILE_A` (distinct zones 2/6/1 and positions 529/532/418 across the three poses),
  and the expected 26-byte encoding. The encoding comes from T10b's sealed unit-test output, not recomputed here.
- **`profile_b.json`.** T10b `PROFILE_ZERO`, with distinct per-pose zones and positions inside the domain: all-zero
  custom dimensions and steps, and one partly initialized dimension pair. It holds the expected encoding and a
  hand-derived 71-byte canonical mirror. `mirrorOf` must reproduce that mirror byte for byte, so the adapter is
  tested against data it did not produce.
- **`references.json`.** The literals with their accepted sources:
  - `ALL` for the no-profile AF-ON press (T6 decision: the reopen AF-ON press with no profile is All; T10 reopen);
  - the T10 store-difference offsets.

## 4. Operations (`plan_v3.mjs`), each with a completion witness

- **`save`.** T10's `menuSave` order, as gated key operations, each followed by a witness:
  - menu, 20× left, then a check that the page title is `2.AF`;
  - down, down, ok, ok, menu, down, ok, menu, down, then a check that the "AF Target Mode" row is shown;
  - ok, right, ok, menu, menu, then idle 800 ms;
  - then a fresh posted M with status 0 (store witness ported from T10 `installWitness`).

  A missing witness fails the operation.
- **`load`.** Hook load (candidate roles).
- **`reset`.** Exactly *Initialize All Settings → Yes*. The row must be found by its exact text, with no fallback row,
  then the Yes confirmation. Witnesses: all 16 cells zero, and the next reload decodes `null`.
- **`c1`.**
  1. Set a live witness value (`0x99a1[0]`, the half-press zone, to a value `v1`) with a `set` operation.
  2. Assign C1, and check the confirmation screen text.
  3. Set `0x99a1[0]` to `v2`.
  4. Recall C1. The witness is that `0x99a1[0]` is `v1` again, which proves Recall completed and the Assign took
     effect.

  The AF-ON relation: the cells and the mirror are unchanged throughout.
- **`art`.** T10's `artPass` steps, in fixed order. The trace length must equal the plan's step count, and the named
  cells must change at least once.
- **`flip`** (test setup). Rewrites the stored record with bit 0 of byte 0 flipped, through the setter, then checks
  that the decode is `null`.

## 5. Sessions and relations

| Session | Boot from | Role | Outline |
|---|---|---|---|
| `p-k1e-x8` | fresh | K1e stock | bring-up; the EXIF 8 direct-editor keys (enter, down, ok) on the stock target; half-press in EXIF 8 (the EXIF 8 press reference) |
| `p-k2-save` | fresh | K2 control | bring-up; the same poses and the same half-press and AF-ON presses as `p-a-save`, **no edits**; `save` |
| `p-fresh` | fresh | candidate | bring-up; `load`; AF-ON down and up; half-press down and up |
| `p-a-save` | fresh | candidate | bring-up; `load`; the T8d candidate's landscape and EXIF 6 AF-ON editor sequences (the same op ids and keys, without the normal-edit `n-*` steps); the EXIF 8 editor sequence as `p-k1e-x8`; AF-ON and half-press in each pose; `save` |
| `p-a-open` | `p-a-save` | candidate | bring-up; `load`; AF-ON and half-press in each of the three poses; `c1`; AF-ON landscape; `reset`; AF-ON landscape; `save` |
| `p-a-reopen` | `p-a-open` | candidate | bring-up; `load`; AF-ON and half-press |
| `p-b-save` | fresh | candidate | bring-up; `load`; mirror seed `profile_b.json` (test setup); editor enter and OK exit (the store); AF-ON and half-press in each pose (the pre-save B press); `save` |
| `p-b-open` | `p-b-save` | candidate | bring-up; `load`; AF-ON and half-press in each pose |
| `p-corrupt` | `p-a-save` | candidate | bring-up; `load`; `flip`; `save` |
| `p-corrupt-open` | `p-corrupt` | candidate | bring-up; `load`; AF-ON and half-press |
| `p-art-k1` | fresh | K1 stock | bring-up; `art` |
| `p-art` | `p-a-save` | candidate | bring-up; `load`; `art`; the stored record checked |

**5.1 Store and reload.**
- **Store.** After each store, the 13 unnamed cells equal `encode(profileOf(mirror))`, and the named cells are
  unchanged. For profile B, the cells also equal `profile_b.json`'s fixture encoding.
- **Reload.** After `load` on `p-a-open`, the full 71-byte mirror equals `p-a-save`'s mirror at its `save`. That
  comparison must also equal `mirrorOf(decode(cells))`, and `profileOf` must equal `profile_a`'s edited projection.
- **The same for `p-b-open`,** which must also equal the fixture mirror.

**5.2 Presses, with independent anchors.**
- **Landscape and EXIF 6 presses of `p-a-save`.** They are judged by the accepted T8d table rules against K1e
  (`pressFrom`, `table_v2`), exactly as the T8d candidate is (the same op ids, so the same rule rows).
- **EXIF 8 press of `p-a-save`.** It equals `p-k1e-x8`'s half-press record (the T8d `pressFrom` principle).
- **`p-a-open`.** Each pose's AF-ON press equals `p-a-save`'s for that pose. The bank-2 (EXIF 8) press must differ
  from both the bank-0 and bank-4 presses, because the profile values are distinct.
- **`p-b-open`.** Each press equals `p-b-save`'s pre-save press for that pose.
- **Releases.** Each one equals the same session's half-press record for that pose (named op ids, T8d `releaseFrom`).
- **Owner.** 2 on the press, 0 on the release. Edge status 0, enabled 1, `0x1e71[0] = 0`.

**5.3 No profile.**
- **The anchor.** `p-fresh` is validated on its own terms: decode `null`, an unset mirror, an AF-ON press equal to
  `ALL` (literal; T6 decision), and a release equal to its own half-press record.
- **The followers.** `p-a-reopen` (after the reset) and `p-corrupt-open` must equal `p-fresh` on those fields.
- **After `reset` on `p-a-open`.** The cells are all zero, and the next AF-ON press equals `ALL`.

**5.4 Store comparison against K2.**
- **Live settings.** Before `save`, `p-k2-save`'s live settings (all 63 slots and the size record) equal
  `p-a-save`'s. The AF-ON editor leaves live settings unchanged (T8d), and the K2 control makes no edits.
- **M.** The final M images may differ only at offsets 2–3 and at the unnamed-cell offsets of the key image. That key
  image is located by its 32-byte pattern and must be found **exactly once**; zero or several matches fail.
- **The profile difference.** The difference must be nonempty, and the located cells must equal `profile_a`'s
  expected encoding.
- **E** is byte-identical, and the lengths are equal.

**5.5 C1, art and the stored record.**
- **C1:** §4 `c1`.
- **Art.** `p-art` and `p-art-k1` traces are equal in length, with equal named cells and screen hashes at every step.
  Afterwards `p-art`'s cells still decode to `profile_a`'s edited projection.

**5.6 Regression against run 4.**
- **The inputs.** The accepted `t13d4-identity` outputs (`log.jsonl`, the session JSONL files, the four
  `refresh-*.jsonl` files and the seal) are admitted through the launcher's input extension, with the SHA-256 values
  recorded in decision-run4 and Sol's review. They are hashed before and after.
- **The comparison.** For every core and display session, identity rows are matched by session and op id. All
  observation fields must be equal: states, frames, settle times, `settle-late-return` rows and refresh files.
- **Permitted differences.** Only `planSha`, `freezeSha`, the seal and `sourceMap.fields` may differ, and the
  comparator lists exactly these.
- **What fails.** A missing row on either side fails.

## 6. Plans and processes

The plans are `identity` (the 9 accepted sessions plus the 12 above, and the run-4 comparison), `proof`, the four
`display-*` plans, and `persist` (reproduce the 12 persistence sessions).

**Seven processes**, with the stop at the first failure. The `fake_v6` adapter models the saves, the seed document,
the clock and a toy cell store through codec v2.

## 7. Tests (pure Node)

- **The hook.** Text identity against v9. Each of the following fails:
  - a setter fault, a readback mismatch, an out-of-domain encode, or a named-cell change;
  - a firmware call at callback depth greater than zero;
  - a reload in the same settle as an owed writer.

  Order: store, then reload, then writer.
- **The adapter.** `mirrorOf` and `profileOf` against both fixtures.
- **The seed.** The fold round-trips M, E, the SCPU words, the SCPU memory and the clock. The chained inheritance
  works. Forward, missing and changed seeds are refused.
- **The witnesses.** Each of these fails:
  - a missing save witness or a wrong page title;
  - a fallback reset row;
  - a C1 sequence without a Recall witness;
  - a short art trace.
- **The relations.** Each of these fails:
  - a K2 comparison with an extra difference, zero or two pattern matches, an empty difference, or a wrong payload;
  - a reopen with a changed non-codec mirror byte;
  - an EXIF 8 press equal to another bank's;
  - a missing run-4 row, or a changed observation field.
- **Validation.** The plan validator, and the fake run of all seven plans.

## 8. Carried from v3

The decisions are unchanged: the deferred store, the explicit arming and the 0/4/2 mapping.

## 9. Open for the owner (not decided here)

- the FEATURE-SPEC behaviour for C2–C4, settings save/load and external backups;
- option (b), a registered key, which the owner asked for later.

## 10. Answers to the design review's required corrections

1. **EXIF 8 coverage.** `p-k1e-x8`, and the EXIF 8 sequence in `p-a-save` and `p-a-open`, with distinct values and
   the bank-2 assertion (§5, §5.2).
2. **Independent expectations.** Presses are anchored to the T8d table, K1e and `p-k1e-x8`. Profile B uses a frozen
   fixture mirror and has its own pre-save press. Releases are named. `p-fresh` is checked against `ALL` and its own
   half-press (§3, §5.2, §5.3).
3. **The K2 control.** No edits, with live-settings equality demonstrated before the save. Exactly one pattern match,
   a nonempty difference and the expected payload are required (§5.4).
4. **Reconstruction.** A field table, both aliases, a canonical full mirror, the unset reset of `st.inited`, and full
   71-byte equality (§1.1, §5.1).
5. **Seed binding.** The full chained document, the fixed clock, capture after teardown, and hashes bound into
   reproduction (§2).
6. **The run-4 comparison.** Run-4 outputs as authenticated inputs, matched by session and op, with the permitted
   differences enumerated. Explicit arming is kept (§1, §5.6).
7. **Operation completion.** Witnesses per key, the exact reset row, both C1 steps proven, and complete ordered art
   traces, each tested (§4, §7).
8. **The questions and scope.**
   - Q1: editor-exit store with deferred execution.
   - Q2: changed-record reload while closed and outside callbacks. Getters are included in the callback exclusion.
     A reload reads 13 cells, and a store reads 16 twice.
   - The order is store, then reload, then writer.
   - The scope is limited and the open items are named (§0, §1.4, §9).
