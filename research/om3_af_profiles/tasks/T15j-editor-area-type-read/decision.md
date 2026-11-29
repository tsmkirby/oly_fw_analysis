# T15j decision (Opus)

**ACCEPTED-WITH-CORRECTIONS** (`run-20261129-013642-review`, gpt-6.2-sol, model verified; Grok run `run-20261129-002735`).

**Accepted findings** (`OBSERVED-EMU` unless labelled).
- **Hooked Up edge.** The firmware writes the working-copy zone cell `0x8b54[163]` = 1 (caller return
  `0x6041987e`). The pose copier (return `0x604193c7`) then writes zone 1, kind 0 and dimensions 1 × 1 into the
  mirror, through the MODE-1 setter routing.
- **The reads before those writes** return the old custom values: zone 6, kind 7, dimensions 3 × 3. That the copier
  takes its value from `[163]` is `INFERRED`.
- **No `0x90d1` getter** occurs in the window. The `0x90d1[0]`-only trial still gives the run-7 record, so the T15i
  lead (the mirror's stale `0x90d1`) is withdrawn.
- **The candidate control's pose copier** writes only the position (58 → 19).
- **A strict no-hooks control is not possible** with this harness (`STATIC`):
  - `attachPose` is required for the boot pose (`real_v21.mjs` 141–143, 281, 316; `pose.mjs` 83–108);
  - the `0x120b` override is installed by every `runZone` (`session_v4.mjs` 271–278).

  The T15h/T15i requirement is closed as infeasible without a harness change. The candidate-image control, with its
  hooks listed, is the reference.

**Sol's finding: the custom-target availability flag.**
- Across all 63 mapped slots there is one more difference from the control: `0x5a11[5]`, the custom-target
  availability that `offer-custom` sets (`plan_v13.mjs` 169). It is 1 live and 0 in fixture B's mirror.
- The hooked editor reads it from the mirror on Up, as 0, at call 1476, before the zone write. The control reads 1.

**Corrections** (Sol 1–4). They are recorded here, not re-run.
1. The layout comparison is completed by the `0x5a11[5]` difference and call 1476. Start 03 was a `0x90d1[0]`-only
   trial, so the effect of the availability flag is outstanding (T15k).
2. The candidate control also had the T3a value and face-record hooks (`cand/session.jsonl` 8–9).
3. **The full settled decode:**
   - zones `[1,2,2]` and positions `[175,526,526]`;
   - size 0, dimensions `[1,1,3,3,3,3,3,3,3,3]`, steps all 1;
   - kind 0, priority 0, aux 1, current 175.

   From entry, the stored fields that change are the position, current and priority. The `0x5b82` words are the raw
   values.
4. The copier's data dependency stays `INFERRED`.

**What this suggests** (`STATIC`, Opus).
- **The codec does not store `0x5a11`.** `codec_v3`'s profile has no such field.
- **The mirror's `0x5a11` bytes are the hook's factory slots.** `mirrorOf` writes them (`afon_hooks_v13.mjs` 115–135,
  `FACTORY`), and `initMirror` writes them into unset slots. So `[5]` = 0.
- **The getter answers `0x5a11` from the mirror in MODE 1** (`LAYOUT` offset `0x2c`).
- **What may follow (`INFERRED`).**
  - The AF-ON editor always sees the factory availability: the custom target is not offered, whatever the camera's
    menu setting.
  - On Up it then replaces a custom-zone profile with a single target.
  - This would affect any AF-ON profile with a custom zone, including one reloaded from storage. It is not specific to
    the plan's construction of profile B.

**Decision.** Open **T15k**. It is a short trial of that explanation:
- the mirror's `0x5a11[5]` set to the live value;
- a trial in which the hook passes `0x5a11` through to the live cells.

Then Opus changes the hook (v25, code review).
