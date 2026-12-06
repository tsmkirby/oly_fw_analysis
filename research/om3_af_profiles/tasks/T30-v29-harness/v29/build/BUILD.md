# v29 build record (Opus, 2026-12-06)

The v29 harness is the sealed T15 v28 harness (`tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/`)
plus the 17 modules in this folder. No sealed file is changed; every v29 module has a new name (T43, Grok finding 2).

## Rebuild first

Run from the workspace root, then verify that every line says MATCH and that the total is 17/17:

```
node <build>/replay_v29.mjs <sealed T15 harness> <build> <empty out dir>
```

The replay uses only archived inputs: the sealed T15 parents, `diffs/` (13) and `sources/` (4).

## What pins the build

- **`SHA256SUMS`** pins every module here. These files are the build; an acceptance run assembles them over the
  sealed harness. T43 verified all 17.
- **`diffs/`** has a unified diff of each module derived from a sealed parent against that parent, with its own
  `SHA256SUMS`. They are the reviewable record of every change.

| Module | Sealed parent |
|---|---|
| exec_v23 | exec_v22 |
| plan_v16 | plan_v15 |
| gate_v17 | gate_v16 |
| real_v25 | real_v24 |
| relations_t29_v1 | relations_t15_v10 |
| fake_v19 | fake_v18 |
| run_v29 | run_v28 |
| launch_v29 | launch_v28 |
| exitcheck_v29 | exitcheck_v28 |
| make_freeze_v29 | make_freeze_v28 |
| afon_hooks_v15 | afon_hooks_v14 |
| session_v6 | session_v5 |
| codec_v4 | codec_v3 |

**Modules with no sealed parent (new):**
- `relations_v29_v1`: the `v29Check` kinds;
- `grid_v29`: the relations' own quick-move arithmetic;
- `v29_fixtures`: the v3 seed computation;
- `test_v30`: the v29 unit and boundary tests.

## The generator scripts (`mk_*.cjs`) are a history, not a rebuild recipe

T43 (Grok findings 11–16) found that the numbered generators do not rebuild the published files from a fresh sealed
copy. That is correct, for three reasons:

1. **Some modules were written directly, not generated:**
   - `relations_v29_v1`, `grid_v29`, `v29_fixtures` and `test_v30`;
   - `afon_hooks_v15` and `session_v6`, developed in T30 dev (`tasks/T30-v29-harness/dev/`), with their
     machine-absolute imports then made relative;
   - `codec_v4`, from `dev/mk_codec_v4.cjs`. T43 finding 13: that script reproduces it from the sealed `codec_v3`.
2. **Later generators patch directly written files.** For example, `relations_v29_v1` is patched by
   `mk_rel_v29b`, `mk_v29nm`, `mk_v29s4` and later steps, so from a fresh copy those steps have no input.
3. **Some steps were made in place in a scratch build.**
   - `afon_hooks_v15`'s import paths were edited with `sed`.
   - Each development run's identity list was edited in a separate scratch copy (`w29dev`), never in the build.

The generators record the order and the reason of each change. The diffs above are the complete record of what changed
relative to the sealed harness.

## Not in the build

- **The development runs** (`tasks/T30-v29-harness/dev/v29-d*`, `dev/fake_smoke.mjs`, `dev/dev_run.mjs` in `v29-d2`)
  are evidence of development, not acceptance.
- **`codec_v4.test.mjs`** is in `v29/`, not here. Its cases are covered by `test_v30` together with the codec use in
  the relations.
