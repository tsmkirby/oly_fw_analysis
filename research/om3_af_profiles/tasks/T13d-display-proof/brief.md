# T13d: run the display stage of the AF-ON acceptance harness (Grok 4.7 High, run-only)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol
Brief version: 2026-11-21 (run-only stage). Opus wrote the harness; Sol accepted it (`run-20261121-082734-review`,
ACCEPT-CODE). **Coordinator authorization:** this brief authorizes exactly the six emulator processes in §2.

## 0. Rules that override everything below

- **You only run commands.** Do not create, edit, rename or delete any file except the two report files in §3; in
  particular nothing under `work/harness/`, `work/freeze/`, `om-emu/`, `inputs/`. The launcher writes all evidence
  under `work/out/`.
- **Exactly six processes**, in the order of §2, each started once. Stop at the first process whose exit code is not
  0 or whose `work/out/<tag>.launch/exit.json` does not have `"ok": true`. No retry, no other tag, no diagnostic
  process: report and stop.
- **Do not interrupt a running process**; wait for it to exit.
- **No hardware.** EMULATOR-ONLY. Use `node26` by name from the workspace root; add no flags; set no variables.

## 1. What the processes do

1. `identity` — all nine sessions: K1e, K2, candidate, zone K1e, zone candidate (the core AF-ON behaviour, already
   proven in T13b) and the four display sessions (seeded A, seeded B, K2, K1 stock): 436 operations, all relations,
   identity seal.
2. `proof` — reproduces the core sessions against the sealed identity.
3.–6. `display-a`, `display-b`, `display-k2`, `display-k1` — reproduce one display session each and check its
   twelve edges, frames, deadline and refresh record.

A run is valid only if its `exit.json` has `"ok": true`, `"valid": true` and `"mode": "real"`.

## 2. Commands

```
node26 work/harness/launch_v7.mjs identity t13d-identity --freeze-sha 8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac
node26 work/harness/launch_v7.mjs proof t13d-proof --freeze-sha 8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac --identity t13d-identity
node26 work/harness/launch_v7.mjs display-a t13d-display-a --freeze-sha 8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac --identity t13d-identity
node26 work/harness/launch_v7.mjs display-b t13d-display-b --freeze-sha 8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac --identity t13d-identity
node26 work/harness/launch_v7.mjs display-k2 t13d-display-k2 --freeze-sha 8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac --identity t13d-identity
node26 work/harness/launch_v7.mjs display-k1 t13d-display-k1 --freeze-sha 8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac --identity t13d-identity
```

After each, read `work/out/<tag>.launch/exit.json` (`ok`, `valid`, `mode`, `problems`, `completion`). On a failure,
report from `exit.json` `problems`, `work/out/<tag>/complete.json` `error`, the last rows of `work/out/<tag>/log.jsonl`
(rows with `"active": true` or `"pass": false`), and `work/out/<tag>.launch/stderr.txt`.

## 3. Report (the only files you write)

- `work/result.md` in the structure of `templates/result.md`: per process the exact command, exit code, duration,
  `ok`/`valid`/`mode`, `problems` verbatim, and from `completion` operations executed/expected, relations
  evaluated/failed, reproduction count, refresh-record counts (windows, calls, samples), press reference; for a
  failure the first failing operation id and its problems verbatim. Label claims `OBSERVED-EMU` or `INFERRED`. No
  claim about stock-camera behaviour or hardware.
- `work/evidence-manifest.json`: every file under `work/out/<tag>/` and `work/out/<tag>.launch/` for each tag you
  started (path, sha256, bytes), and the commands. Overwrite the existing file; the implementation-stage files are
  kept as `work/result-impl.md` and `work/evidence-manifest-impl.json` (do not edit them).
