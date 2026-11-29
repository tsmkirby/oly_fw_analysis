# T15: run the AF-ON acceptance harness with the persistence stage (Grok 4.7 High, run-only)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol
Brief version: 2026-11-29 (run-only stage, run 9). Opus wrote the harness, v26. Sol accepted it (round 18; see `ref/tasks/T15-afon-persistence-stage/decision-code-v26.md`).
**Coordinator authorization:** this brief authorizes exactly the seven emulator processes in §2.

**Context.**
- **The accepted stages.** The display stage was accepted on the emulator (T13d run 4). This stage adds the persistence
  sessions: the AF-ON profile is stored in the unnamed `0x5b82` cells with codec v3, and reloaded after a power cycle
  modelled as a second boot from the first boot's saved NVRAM.
- **The regression.** The identity process also compares the nine accepted sessions with the accepted T13d run-4
  identity.
- **The design.** `ref/tasks/T15-afon-persistence-stage/decision-design-v5.md` and `work/design_v5.md`; the code is
  described in the top section of `work/result.md` (v26). v26 contains the fixes after:
  - run 1, which stopped at the store comparison (`ref/tasks/T15-afon-persistence-stage/decision-run1.md`);
  - run 2, which stopped in `zcand` (`decision-run2.md`; `ref/tasks/T15c-afon-editor-cursor-cells/decision.md`);
  - run 3, which stopped at the C1 Recall witness (`decision-run3.md`; `ref/tasks/T15d-c1-witness-trace/decision.md`);
  - run 4, which stopped at the reset entry (`decision-run4.md`);
  - run 5, which stopped at the reset cells (`decision-run5.md`; `ref/tasks/T15e-reset-5b82-trace/decision.md`,
    `ref/tasks/T15f-reset-effect-control/decision.md`);
  - run 6, which stopped at the menu save after the reset (`decision-run6.md`;
    `ref/tasks/T15g-save-path-after-reset/decision.md`);
  - run 7, which stopped at the profile B store (`decision-run7.md`; T15h–T15n,
    `ref/tasks/T15n-editor-5871-source/decision.md`);
  - run 8, which stopped at the B store comparison (`decision-run8.md`).
- **New in this run.** Before the menu save, `p-b-save` restores the eight live pair cells that its zone-candidate
  sequence set to the custom zone, using the K2 control's recorded values (`pbs-live-back-*`). It then checks the live
  state against K2 (`pbs-live`) and the stored record again (`pbs-restored`). The v25 changes stay: the hook passes
  `0x5a11` through, and the editor exit gets the stock custom selection's availability and step. Each menu save still
  reaches `2.AF` by the bounded title seek (`seekTitle`). As in run 8, by the owner's decision (`ref/tasks/T15f-reset-effect-control/decision-owner.md`), the reset
  keeps the AF-ON profile, as the stock reset keeps `0x5b82`. The reset check is `resetKept`, and `p-a-reopen` expects
  profile A.
- **Do not read or write** `work/superseded-*`.

## 0. Rules that override everything below

- **You only run commands.** Do not create, edit, rename or delete any file except the two report files in §3. In
  particular, nothing under `work/harness/`, `work/freeze/`, `om-emu/` or `inputs/`.
  - Do not create any helper script or temporary file anywhere, not even one you delete afterwards. If you need to
    total records, read them with your own file-reading tools and count in your report.
  - The launcher writes all evidence under `work/out/`.
- **Exactly seven processes**, in the order of §2, each started once. Stop at the first process whose exit code is not
  0, or whose `work/out/<tag>.launch/exit.json` does not have `"ok": true`. No retry, no other tag, no diagnostic
  process: report and stop.
- **Do not interrupt a running process**; wait for it to exit. The identity process is long: about three times run
  4's.
- **No hardware.** EMULATOR-ONLY. Use `node26` by name from the workspace root. Add no flags and set no variables.

## 1. What the processes do

1. **`identity`.** All 21 sessions, 1,132 operations, all relations, the run-4 regression comparison and the identity
   seal. The sessions are:
   - the five core sessions;
   - the four display sessions;
   - the twelve persistence sessions.
2. **`proof`.** Reproduces the core sessions against the sealed identity.
3.–6. **`display-a`, `display-b`, `display-k2`, `display-k1`.** Each reproduces one display session.
7. **`persist`.** Reproduces the twelve persistence sessions and their three reference sessions, including the bound
   NVRAM documents.

A run is valid only if its `exit.json` has `"ok": true`, `"valid": true` and `"mode": "real"`.

## 2. Commands

```
node26 work/harness/launch_v26.mjs identity t15r9-identity --freeze-sha 662990bf9ae90b6c45e6b8891397be8fa1e2d3f2cc27d8aa7f6e32417ed41757
node26 work/harness/launch_v26.mjs proof t15r9-proof --freeze-sha 662990bf9ae90b6c45e6b8891397be8fa1e2d3f2cc27d8aa7f6e32417ed41757 --identity t15r9-identity
node26 work/harness/launch_v26.mjs display-a t15r9-display-a --freeze-sha 662990bf9ae90b6c45e6b8891397be8fa1e2d3f2cc27d8aa7f6e32417ed41757 --identity t15r9-identity
node26 work/harness/launch_v26.mjs display-b t15r9-display-b --freeze-sha 662990bf9ae90b6c45e6b8891397be8fa1e2d3f2cc27d8aa7f6e32417ed41757 --identity t15r9-identity
node26 work/harness/launch_v26.mjs display-k2 t15r9-display-k2 --freeze-sha 662990bf9ae90b6c45e6b8891397be8fa1e2d3f2cc27d8aa7f6e32417ed41757 --identity t15r9-identity
node26 work/harness/launch_v26.mjs display-k1 t15r9-display-k1 --freeze-sha 662990bf9ae90b6c45e6b8891397be8fa1e2d3f2cc27d8aa7f6e32417ed41757 --identity t15r9-identity
node26 work/harness/launch_v26.mjs persist t15r9-persist --freeze-sha 662990bf9ae90b6c45e6b8891397be8fa1e2d3f2cc27d8aa7f6e32417ed41757 --identity t15r9-identity
```

After each, read `work/out/<tag>.launch/exit.json` (`ok`, `valid`, `mode`, `problems`, `completion`). On a failure,
report from:
- `exit.json` `problems`;
- `work/out/<tag>/complete.json` `error`;
- the last rows of `work/out/<tag>/log.jsonl` (rows with `"active": true` or `"pass": false`, verbatim);
- `work/out/<tag>.launch/stderr.txt`.

## 3. Report (the only files you write)

- **`work/result.md`**, in the structure of `templates/result.md`. For each process give:
  - the exact command, exit code and duration;
  - `ok`, `valid` and `mode`, and `problems` verbatim;
  - from `completion`: operations executed and expected, relations evaluated and failed, the reproduction count,
    the refresh-record counts, the NVRAM documents (session, sha256, seedSha256) and `run4Rows`;
  - for a failure, the first failing operation id and its problems verbatim.

  Label claims `OBSERVED-EMU` or `INFERRED`. Make no claim about stock-camera behaviour or hardware.
- **`work/evidence-manifest.json`.** Every file under `work/out/<tag>/` and `work/out/<tag>.launch/` for each tag
  you started (path, sha256, bytes), and the commands. Overwrite the existing file. The implementation-stage files
  are kept as `work/result-impl-v26.md` and `work/evidence-manifest-impl-v26.json`, v25's as `work/result-impl-v25.md`
  and `work/evidence-manifest-impl-v25.json`, v24's as `work/result-impl-v24.md`
  and `work/evidence-manifest-impl-v24.json`, v23's as `work/result-impl-v23.md`
  and `work/evidence-manifest-impl-v23.json`, v22's as `work/result-impl-v22.md`
  and `work/evidence-manifest-impl-v22.json`, v21's as `work/result-impl-v21.md`
  and `work/evidence-manifest-impl-v21.json`, v20's as `work/result-impl-v20.md` and
  `work/evidence-manifest-impl-v20.json`, v19's as
  `work/result-impl-v19.md` and `work/evidence-manifest-impl-v19.json`, v17's as
  `work/result-impl-v17.md` and `work/evidence-manifest-impl-v17.json`, v15's as
  `work/result-impl-v15.md` and `work/evidence-manifest-impl-v15.json`, and v14's as `work/result-impl.md` and
  `work/evidence-manifest-impl.json`. Do not edit any of them.
- **Also in `work/result.md`, for the identity process:**
  - the `run4-regression` log row (pass, rows, problems);
  - every `*-session-checks` row (pass, problems, nvram);
  - the persistence relation results for these operations, with the observed values:
    - `pas-presave` (profile A' and cells);
    - `pas-live`;
    - the store comparison (`p-a-save-store-compare`);
    - `pao-load` and `pbo-load`;
    - `pao-rs-yes` (`resetKept`), `pao-rs-back`, `pao-rs-af-down`, and `par-load` (reset and reopen);
    - every `*-sv-seek` row (its `result`: title and presses) and the `*-sv-cp1`–`cp4` rows;
    - `pco-flip`;
    - `pbs-custom-offer` and `pbs-custom-unoffer` (the availability readbacks);
    - `pbs-presave` (B store), `pbs-live` and `pbs-restored`, and the B store comparison (`p-b-save-store-compare`);
    - the C1 checks (`pao-c1-*`);
    - `p-art-art-compare`.
