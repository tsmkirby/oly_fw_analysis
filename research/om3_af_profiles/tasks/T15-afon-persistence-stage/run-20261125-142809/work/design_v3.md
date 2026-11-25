# T15 persistence stage of the AF-ON acceptance harness: design v3 (Opus)

EMULATOR-ONLY. This design extends the accepted T13d harness (v12, `tasks/T13d-display-proof/decision-run4.md`). Its
basis is T13 `design_v2.md`: the launch boundary, freeze, inventory, gate, source map, reproduction, seal and stop
rule all carry over unchanged. Only the additions are described here. The owner's role decision stands: Opus writes
the harness, Grok only runs it, and Sol reviews both.

## 0. Requirement and basis

- **Requirement** (FEATURE-SPEC, 10 Nov revision): the AF-ON profile survives power-off.
- **Storage:** owner decision Q7 = (a), the 13 unnamed cells of `0x5b82` (indices 0–4, 6–11, 14 and 15). The named
  indices 5, 12 and 13 must not change.
- **Codec:** T10b codec v2 (`analysis/button-af/readiness/t10b-afon-profile-codec/scripts/codec_v2.mjs`, accepted),
  used read-only. It is pose-keyed (landscape, EXIF 6, EXIF 8). The pose-to-cell mapping belongs to the reader: the
  saved indices 0, 4 and 2 (T8c; the accepted hook's `bank()`).
- **T10's deferred items** (T10 decision, "Different approach"):
  - save and reopen for each bank;
  - the native reset (*Initialize All Settings → Yes*);
  - a corrupted record on reopen;
  - the art-filter cursor;
  - C1;
  - two candidates;
  - the store comparison against K2, kept as a separate check.
- **Accepted T10 facts** used as relations:
  - After the stock menu save, K2's and a candidate's M differ only at offsets 2–3 (the bank checksum) and at the
    unnamed-cell offsets. E is byte-identical.
  - C1 does not store the key.
  - Reset zeroes the cells, which decode as "no profile".

## 1. Behaviour change: `afon_hooks_v10.mjs`, the store and the load

All other parts of `afon_hooks_v9` stay byte-identical. A text-identity test, like v12's, bounds the change.

**Arming.** The store and the load are armed only by the explicit `load` operation (item 2a). A session without it,
which covers every existing core and display session, runs exactly the v9 behaviour. In the product, the load would
run at every boot. The arming only scopes the test, so the accepted sessions stay behaviour-identical (§5.6).

1. **Store.** When the editor closes and keeps the edit (every `leave(why)` except `session-end`), the hook sets
   `storeOwed`. It does not call firmware inside the `STATE_LOG` callback, because T13 faulted on exactly that.
   - **Where it runs.** The existing `ctx.s.settle` wrapper, which already runs the owed writer outside callbacks,
     performs the store after the settle.
   - **What it does.** It builds the pose-keyed profile from the mirror (landscape ← bank 0, EXIF 6 ← bank 4,
     EXIF 8 ← bank 2, with the shared custom slots), calls `encode`, and writes the 13 unnamed cells. Each cell goes
     through the stock setter `0x60063431` as a direct `l.call` (MDR sentinel, so not recorded as a firmware getter),
     and is read back through the stock getter.
   - **Failure is closed.** An `encode` RangeError or a readback mismatch is an instrumentation error. It stops the
     session and fails the run.
   - **No change to named indices.** Indices 5, 12 and 13 are read before and after the store, and any change fails.
2. **Load.**
   - **(a) At boot.** After bring-up, the driver calls `hooks.load()` (an explicit operation, outside callbacks). It
     reads the 13 cells through the stock getter and calls `decode`. A profile is written into the mirror. `null`
     writes the accepted "unset" mirror (all `0xFF`), after which the accepted `initMirror` factory rule applies
     unchanged.
   - **(b) After each settle while the editor is closed.** The settle wrapper rereads the 13 cells. If they differ
     from the record the hook last loaded or stored, it loads again. This follows a native reset or any other change
     to the stored record before the next press. T10 saw the same thing ("the mirror still holds profile A until the
     next AF-ON entry"), but its republish point read RAM inside an observer.
   - Test-setup mirror seeds (the display sessions) do not touch the cells, so they are not overwritten.
3. **Logged steps.** Every load and store emits a `behaviour` row with these fields: why, the cells before and after,
   whether it decoded, and the bank mapping.

## 2. Two-boot sessions: `session_v3.mjs`, `real_v10.mjs`

- **One boot per session.** A persistence session may name `nvramFrom: '<session id>'`. Its in-memory NVRAM then
  starts from that earlier session's retained saves.
  - The document is folded in save order with `nvramdoc.mjs` `nvramSave`, `nvramSaveScpu` and
    `nvramSaveScpuMemory`, starting from `null`, so `load()` returns `nvramDecode(doc)`.
  - Without `nvramFrom`, behaviour is unchanged (`load()` is null).
  - No NVRAM file is read or written.
- **Order within the plan.** The executor passes the named session's saves in-process. That session must come earlier
  in the same plan, and a plan with a forward or missing reference is refused by the validator.
- **Binding.** The SHA-256 of the seed's M and E images is logged, and reproduction requires the same seed hashes.
- **Saves are evidence.** Each session's final M and E (base64) are written as `nvram-<session>.json` under the tag,
  listed in the completion and hashed by the launcher.

## 3. New operations (`plan_v3.mjs`)

- **`save`.** T10's `menuSave` sequence, ported as gated key operations:
  - menu, 20× left, with a check that the page title is `2.AF`;
  - down, down, ok, ok, menu, down, ok, menu, down, with a check that the row "AF Target Mode" is shown;
  - ok, right, ok, menu, menu, then idle 800 ms.

  Then a `saved` check: a fresh posted M with status 0 (T8b's amended save criterion), using a store witness ported
  from T10 `installWitness`.
- **`load`.** Calls `hooks.load()` (candidate roles), after bring-up.
- **`reset`.** T10's `stockReset`: Initialize All Settings → Yes, through the walker.
- **`c1`.** T10's `customMode`: the C1 Assign and Recall sequence.
- **`art`.** T10's `artPass`. The screens and the named cells after each step are recorded.
- **`flip`** (test setup, labelled). It rewrites the stored record through the stock setter with one bit flipped
  (bit 0 of byte 0, as T10), and checks that the result no longer decodes.

## 4. Sessions

All sessions are added to the identity plan. They reproduce in a new `persist` plan.

| Session | Boot from | Role | Operations (outline) |
|---|---|---|---|
| `p-k2-save` | fresh | K2 control (no hook) | bring-up, T8d K2's landscape edit and its EXIF 6 edit, `save` |
| `p-k2-open` | `p-k2-save` | K2 | bring-up, AF-ON down and up, half-press down and up |
| `p-fresh` | fresh | candidate | bring-up, `load` (no profile), AF-ON down and up: the "no profile" reference |
| `p-a-save` | fresh | candidate | bring-up, `load`, T8d candidate's landscape and EXIF 6 edits, AF-ON press in each pose, `save` |
| `p-a-open` | `p-a-save` | candidate | bring-up, `load`, pose landscape and EXIF 6 with AF-ON down and up in each, then `c1`, then AF-ON again, then `reset`, then AF-ON again, then `save` |
| `p-a-reopen` | `p-a-open` | candidate | bring-up, `load` (no profile after the reset), AF-ON down and up |
| `p-b-save` | fresh | candidate | bring-up, `load`, mirror seed of profile B (zero and partly initialized custom fields, T10b domain; test setup), editor enter and OK exit (which triggers the store), `save` |
| `p-b-open` | `p-b-save` | candidate | bring-up, `load`, AF-ON down and up |
| `p-corrupt` | `p-a-save` | candidate | bring-up, `load`, `flip`, `save` |
| `p-corrupt-open` | `p-corrupt` | candidate | bring-up, `load` (no profile), AF-ON down and up |
| `p-art-k1` | fresh | K1 stock | bring-up, `art` |
| `p-art` | `p-a-save` | candidate | bring-up, `load`, `art`, then the stored record checked |

## 5. Relations (all plans; the source map names each)

1. **Reopen.**
   - **The mirror.** After `load` on `p-a-open`, the mirror equals `p-a-save`'s mirror at its `save`, in all three
     banks and in the custom slots (`ref:p-a-save:<save op>:mirror`).
   - **The press records.** The AF-ON press in landscape and EXIF 6 equals `p-a-save`'s press in the same pose.
     Releases equal the session's own half-press records (T8d's `releaseFrom` rule). Owner 2 on the press, 0 on the
     release.
   - **The same for `p-b-open`** against `p-b-save`.
2. **No profile.**
   - After `load` on `p-fresh`, `p-a-reopen` and `p-corrupt-open`, the decode is `null` and the mirror is the unset
     image.
   - Their AF-ON press and release records equal `p-fresh`'s.
   - **The stored-record check.** After `reset` the cells are all zero, and the hook's next load gives `null`.
3. **Store.**
   - After each store, the unnamed cells equal `encode(profile)` and the named indices are unchanged.
   - **Store comparison.** `p-a-save`'s final M against `p-k2-save`'s final M may differ only at offsets 2–3 and the
     unnamed-cell offsets of the located key image (T10 `classify`). E must be identical, and the lengths equal.
4. **C1.** The cells and the mirror are unchanged across Assign and Recall.
5. **Art.**
   - **Screens and named cells.** `p-art`'s named-cell trace and screen hashes equal `p-art-k1`'s at every step, and
     the named cells change at least once (T10 `art-filters`).
   - **The stored record.** It still decodes to `p-a-save`'s profile afterwards.
6. **Regression.** The core and display sessions have no `load` operation, so the hook behaves as v9 in them.
   - They must pass all their v12 relations unchanged.
   - **Cross-check.** Every observed field of their identity rows (states, frames, times, refresh records) must equal
     the accepted run-4 identity (`t13d4-identity`, seal `3d82b502…c748`). Only the plan, freeze and seal bindings
     may differ.
   - The new identity is sealed as usual.

## 6. Plans and processes

The plans are `identity` (the existing nine sessions plus the twelve above), `proof`, the four `display-*` plans, and
`persist` (reproduce the twelve persistence sessions).

**Seven processes**, in order, with the stop at the first failure.

`fake_v6` models the saves, the `nvramFrom` seed, and a toy cell store with codec v2, so that the freeze is execution
derived (design_v2 §5).

## 7. Tests (pure Node)

- Text identity of `afon_hooks_v10` against `afon_hooks_v9`, except the store and load blocks.
- **The store, in a controlled lab with a toy setter and getter:**
  - a setter fault and a readback mismatch fail;
  - encoding an out-of-domain mirror fails;
  - named cells are untouched;
  - no firmware call happens inside a callback (the setter is called only from the settle wrapper).
- **The load:** null gives the unset mirror; a cell change after a settle reloads; a mirror seed without a cell change
  does not reload.
- **The `nvramFrom` fold** round-trips M, E and the SCPU parts. A forward or missing reference is refused.
- **The relations:** the store comparison against synthetic M images with an allowed and a disallowed difference;
  each relation in §5 fails on a wrong value.
- **Plan validation and the fake run** of all seven plans.

## 8. Questions for the design review

1. **Store point.** Editor exit with a deferred settle store, against storing at the stock menu save. The
   accepted T10 store was a runner-driven stand-in for the editor exit.
2. **Load after every settle.** Rereading the record after every settle while the editor is closed costs 16 direct
   getter calls per settle. Is "the record changed since the hook last loaded or stored it" the right trigger, rather
   than T10's republish inside an observer?
3. **Arming and regression.** Persistence is armed only by the `load` operation, and the accepted sessions are
   cross-checked field by field against run 4's identity (§5.6). Is that the right bar? The alternative is to arm
   persistence in every candidate session and re-baseline them.
4. **EXIF 8.** No session edits EXIF 8 (the T8d sessions edit landscape and EXIF 6). It is checked only through the
   mirror comparison and the codec. Is an EXIF 8 edit needed?
5. **The save sequence** changes AF Target Mode as a side effect, identically for K2 and the candidates (ported from
   T10). Is that acceptable for the store comparison?
