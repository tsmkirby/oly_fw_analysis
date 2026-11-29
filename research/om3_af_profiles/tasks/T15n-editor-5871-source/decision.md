# T15n decision (Opus)

**ACCEPTED-WITH-CORRECTIONS** (`run-20261129-062522-review`, gpt-6.2-sol, model verified; Grok run `run-20261129-051350`, four of four starts;
isolation audit clean).

**Accepted findings** (`OBSERVED-EMU` unless labelled).
- **What `0x5871` is** (`STATIC`). A bank-7 key, two one-byte cells at `0x62920be4`, ROM default `00 00`. UI ids 1987
  and 1988 bind it: `MODE_AF_AREA_STEP_VERTICAL` (index 0, values 1–5) and `MODE_AF_AREA_STEP_HORIZONTAL` (index 1,
  values 1–8). It is the AF-area step.
- **Its writers.** In the candidate control the only setters are on `seek-3-dial`, the stock selection of the custom zone:
  `[1]` = 1 then `[0]` = 1, firmware passthrough at the pose-copier return `0x604193c7`. In the hooked `p-b-save` there
  is no setter at all. Both sessions hold `3,3` from the first post-idle sample; its writer is not known.
- **Why `p-b-save` has 3.** It builds the custom zone by copying zone, kind, dimensions and position (`pairOps`) instead
  of selecting it, so the step selection writes never happen. No plan op and no hook path writes the key.
- **Trial G** (availability 1 live and mirror, `0x5871` = 1,1, the hook's own pair 1/1) and **trial G0** (`[0]` = 1 only):
  Up writes `0x8b54[1338]` then the mirror position and current 19; Down returns them to 58. **Both store
  `encode(fixture B)` byte for byte** (CRC `0x7134`). The working-copy pair is not needed.

**Corrections** (Sol 1–5). They are recorded here, not re-run.
1. The watch starts at the first post-idle sample; the initial `3,3`'s writer and mechanism are unknown.
2. The negative static claims cover the four scanned UI maps and the tested immediate forms only; 52 is a byte-scan count.
3. The stock control's last pre-custom zone is zone 10 (`seek-2-dial`), not z5; both hold `3,3` with no setter.
4. **Timing deviation:** the `0x5871` writes were made after `pbs-exit-enter` and `seedWork`, before Up, not just before
   the entry. The outcomes hold for that timing.
5. The overlay CSV should have been in the manifest.

**What this settles** (`INFERRED`, Opus).
- **Both differences from stock come from building profile B by copying cells rather than selecting the custom zone.**
  Stock selection makes the custom target available (`offer-custom` in `zk1e`) and writes the step `0x5871` = 1,1.
  `p-b-save` does neither.
- **One hook gap is independent of the plan.** In MODE 1 the getter answers `0x5a11` from the mirror's FACTORY slot, which
  the codec does not store. Live-only availability still singles the target (T15m). The availability is a camera
  setting, not a profile field.
- **Not separated:** whether index 0 must change (no trial ran with availability 1 and the step at `3,3` and the hook's pair).
  The fix copies both indices from the stock selection, so it does not depend on that.
- **Open design note** (not a blocker): `0x5871` is a live setting outside the profile. A real custom-zone AF-ON profile
  edited while the shooting setting's step differs would move by the shooting step. That is listed for the C2–C4 and
  settings work.

**Decision.** Implement **v25** (Opus), then Sol code review, then run 8:
1. **Hook** (`afon_hooks_v14`): `0x5a11` is passed through to live in MODE 1, for the getter and the setter. The mirror's
   `0x5a11` bytes are kept as written by `initMirror`, so the frozen 71-byte mirror relations are unchanged.
2. **Capture** (`state_v2`): add `0x5871` (2 × 1 byte, `0x62920be4`) to the live keys.
3. **Plan** (`plan_v14`): `p-b-save` makes the custom target available and copies the step from `zk1e`'s
   `custom-s1-down` (`valueFrom`), as stock selection leaves them, before `pbs-exit-enter`. The `zcand` proof session is
   not changed.
4. **No change to the expectation.** `storedFixture` B stays `encode(fixture B)`.
