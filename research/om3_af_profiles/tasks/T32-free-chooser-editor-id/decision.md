# T32 decision (Opus)

**Verdict: CLOSED, ACCEPT-WITH-CORRECTIONS on the record; corrections recorded here. The route T32 left open is
built and works in the emulator (T30 dev, below).** Date: 2026-12-02.

Run `run-20261202-194428` (two emulator starts; Ghidra read-only) was reviewed in `run-20261202-203444-review`
(gpt-6.2-sol, model verified; isolation clean).

## Established (`STATIC`, confirmed by Sol)

- **Dispatch.** A page-27 OK passes dispatch word 8 and the action record's editor id to `FUN_6124f4e5`. That function
  walks the key-8 directory entry (`0x615cc934`, stride 12, 14 entries; key 8 points at the binding records, stride
  24) and matches **word 0 = editor id**. On a match the six words go to `FUN_6124f11a`.
- **Binding fields.** +8 is the UI id (stored on the parent at +0x54) and +0x10 is the face key. **+12 is the
  screen-class key**, which `FUN_611c7718` maps through the table at `0x6153ad38` (stride 8, 125 entries) to a
  constructor. The screen is chosen by the binding's +12, not by the editor id.
- **Key `0x42`** (index 92) is `FUN_611f7ee1`, which constructs the generic chooser `FUN_611f7f01`. That chooser reads
  the UI from the parent and the face key. No other key maps to it.
- **The zone row and the earlier link row.** The zone row's record (editor `0x1E6`, cloned from the `0x1E3` record)
  keeps +12 = `0x42`. The earlier link-row record, cloned from UI `0x50`'s binding, had +12 = `0x54` →
  `FUN_61205433` (the "Assign Folder to Copy to" class).
- **Selector 8.** No stock record lacks a binding while having +12 = `0x42`. All 97 such records are among the 416.

## Sol's corrections, recorded here (the run files are not edited)

1. The empty-candidate claim holds for selector 8 only. The ID interval, byte range and action-record predicate
   belong in `candidates.md`. Other row and code usage of the holes is unresolved.
2. The alternative's cost:
   - face key 0 can stay for the emulator route with the installed face-pointer hook;
   - a lookup hook would have to be scoped to the intended action and account for the compare and branch;
   - chooser commit and v4 persistence were left open by this run (and are now shown below).
3. The command bundles are reconstructed, and the zeros are reported statuses. `0x20B`/`0x20F` are the requested
   ids. `stores: 0` means zero Position Link profile stores after confirmation.
4. Add the T8 overlay CSV and run-11 `plan_v15.mjs` to the evidence. The driver loads the T30 v4 hook.

## The route, built (`OBSERVED-EMU`, Opus T30 dev, 2026-12-02; `tasks/T30-v29-harness/dev/row/`)

**Change.** The link row's binding record is a copy of the `0x1E3` template, with:
- editor `0x20A` (no stock record under selector 8);
- UI `0x3D70`;
- +12 = `0x42`;
- face key 0.

**Probes on the OK press.**
- The lookup compares 418 records and matches `0x20A` at record 418 (after the zone row's `0x1E6` at 417).
- `FUN_611c7718` receives key `0x42`, and the generic chooser constructor runs once.

**Behaviour.**
- The chooser opens with Off/On. Its title and help are the donor's placeholders ("EVF Auto Switch" and the
  eye-sensor sentences).
- Right then OK calls the `0x3D70` setter, and `getLink()` becomes true. The page row then shows **On**.
- With a valid seeded profile, one store follows, and the stored record decodes as codec v4 with `link: true`.
- Without a profile, the link stays in RAM with no store and is written with the next profile store. A first build
  threw on encoding an unset mirror; this was fixed in the hook.

**Opus's own bug, fixed.** One run showed `a5` at the binding slot because a `sed` edit had commented out the binding
write. Rerun with the write restored. T31's free-space finding is not affected.
