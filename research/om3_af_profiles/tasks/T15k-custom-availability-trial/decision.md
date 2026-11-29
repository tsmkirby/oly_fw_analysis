# T15k decision (Opus)

**ACCEPTED-WITH-CORRECTIONS** (`run-20261129-024458-review`, gpt-6.2-sol, model verified; Grok run `run-20261129-014538`, three of four starts).

**Accepted findings** (`OBSERVED-EMU` unless labelled).
- **In `p-b-save` the availability byte is 0 on both sides.** At `pbs-custom-flag-clear` and `pbs-exit-enter`, the mirror
  (both aliases) and the live `0x5a11[0..10]` are the FACTORY row `[1,1,1,0,1,0,0,0,0,1,1]`. Index 5 is 0.
- **Where the mirror bytes come from** (`STATIC`). `initMirror` fills them from `FACTORY_HALF.k5a11` (`lib_map_c1.mjs` 25,
  61–69) at the first editor entry. The load before that is undecoded.
- **`p-b-save` never makes the custom target available** (`STATIC`). `offer-custom` (`plan_v13.mjs` 169), which sets live
  `0x5a11[5]` = 1, is only in `zk1e`. `PAIRS` has no `0x5a11` entry. Profile B's custom zone is installed by copying
  the `zk1e` custom cells (`pairOps`), not by selecting it.
- **So the T15j comparison was across sessions.** The live 1 was the `zk1e` candidate's value after `offer-custom`.
- **Both trials were no-ops for index 5.** Trial A wrote 0 over 0. Trial B's passthrough returned the same 0. In both, call
  1476 returns 0 and the record is run 7's: zones `[1,2,2]`, positions `[175,526,526]`, size 0, dimensions
  `[1,1,3,3,3,3,3,3,3,3]`, kind 0, priority 0, aux 1, current 175 (CRC `0x0c8f` checked by Sol).
- **Earlier rows do not change** under trial B, for the fields T15j kept.

**Corrections** (Sol 1–3). They are recorded here, not re-run.
1. The ledger groups several dry imports under `00` and keeps only the last; their exact count is not recorded. The
   `*-stdout.txt` files are script-side captures. Shell-capture provenance cannot be established from the saved files.
2. The equal-return claim holds for the 58 logged trial B diversions only, not all 318. The comparison with T15j does not
   cover target, half-target or raw mirror arrays, which T15j did not keep.
3. The mirror's current stays 58 through Up and becomes 175 on Down in both trials.

**Isolation note** (Opus). The review audit reports one created file, `contribution\.claude\scheduled_tasks.lock`. It is
the coordinator's Claude Code scheduler lock (session `e4a351b7`, created 02:45 when Opus set a fallback wakeup), excluded
by `.git/info/exclude`. It is not a Sol write. Opus stopped the fallback wakeups so they do not recur during agent runs.

**What remains open** (`INFERRED`).
- **Is the single target stock behaviour for an unavailable custom target?** In `zk1e`, stock offers the custom target only
  after `offer-custom`. Profile B's construction gives the editor a custom zone with availability 0. The editor may be
  correctly normalising it.
- **The hook gap stands either way.** The codec does not store `0x5a11`, and in MODE 1 the getter answers it from the
  mirror's FACTORY slot. With live availability 1, the AF-ON editor would still read 0.
- Neither trial presented a 1 at call 1476, so the effect of availability 1 is not yet observed.

**Decision.** Open **T15l**: the profile B editor exit with the custom target available (live 1, with the mirror at 1 and,
separately, with the getter passing through), and the candidate control with availability 0. Then Opus decides between a
plan change (make the custom target available in `p-b-save`, as stock does), a hook change (v25, `0x5a11` passthrough),
or both, with code review before run 8. If stock singles an unavailable custom target, whether a stored profile may hold one
goes to the owner.
