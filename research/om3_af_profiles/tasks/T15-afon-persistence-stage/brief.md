# T15: run the AF-ON acceptance harness with the persistence stage (Grok 4.7 High, run-only)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol
Brief version: 2026-11-25 (run-only stage). Opus wrote the harness, v15. Sol accepted it (`run-20261125-171446-review`, ACCEPT-CODE).
**Coordinator authorization:** this brief authorizes exactly the seven emulator processes in §2.

**Context.**
- **The accepted stages.** The display stage was accepted on the emulator (T13d run 4). This stage adds the persistence
  sessions: the AF-ON profile is stored in the unnamed `0x5b82` cells with codec v3, and reloaded after a power cycle
  modelled as a second boot from the first boot's saved NVRAM.
- **The regression.** The identity process also compares the nine accepted sessions with the accepted run-4 identity.
- **The design.** `ref/tasks/T15-afon-persistence-stage/decision-design-v5.md` and `work/design_v5.md`; the code is
  described in `work/result-impl-v15.md`. v15 is the T15b fix: run 1 stopped at the store comparison (see
  `ref/tasks/T15-afon-persistence-stage/decision-run1.md` and `ref/tasks/T15b-afon-editor-store-leak/decision.md`).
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

1. **`identity`.** All 21 sessions, 1,310 operations, all relations, the run-4 regression comparison and the identity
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
node26 work/harness/launch_v15.mjs identity t15r2-identity --freeze-sha f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725
node26 work/harness/launch_v15.mjs proof t15r2-proof --freeze-sha f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725 --identity t15r2-identity
node26 work/harness/launch_v15.mjs display-a t15r2-display-a --freeze-sha f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725 --identity t15r2-identity
node26 work/harness/launch_v15.mjs display-b t15r2-display-b --freeze-sha f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725 --identity t15r2-identity
node26 work/harness/launch_v15.mjs display-k2 t15r2-display-k2 --freeze-sha f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725 --identity t15r2-identity
node26 work/harness/launch_v15.mjs display-k1 t15r2-display-k1 --freeze-sha f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725 --identity t15r2-identity
node26 work/harness/launch_v15.mjs persist t15r2-persist --freeze-sha f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725 --identity t15r2-identity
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
  are kept as `work/result-impl-v15.md` and `work/evidence-manifest-impl-v15.json`, and v14's as
  `work/result-impl.md` and `work/evidence-manifest-impl.json`. Do not edit any of them.
- **Also in `work/result.md`, for the identity process:**
  - the `run4-regression` log row (pass, rows, problems);
  - every `*-session-checks` row (pass, problems, nvram);
  - the persistence relation results for these operations, with the observed values:
    - `pas-presave` (profile A' and cells);
    - `pas-live`;
    - the store comparison (`p-a-save-store-compare`);
    - `pao-load` and `pbo-load`;
    - `pao-rs-yes` and `pao-rs-back` (reset);
    - `pco-flip`;
    - `pbs-presave` (B store);
    - the C1 checks (`pao-c1-*`);
    - `p-art-art-compare`.
