# T15 run 9 decision (Opus)

**CLOSED-PARTIAL.** Run 9 (`run-20261129-081907`, Grok, v26, freeze `662990bf…1757`, tags `t15r9-*`) stopped in the
identity process, in `p-art-k1`, after `pak-art-creative` was logged as passing:
- **The error.** `fs.existsSync` threw `Access to this API has been restricted. Use --allow-fs-read to manage
  permissions.`
- **How far it got.** All 1,047 judged log rows passed. The other six processes were not started. The run was clean
  (`workspace_unchanged=True`, `inputs_unchanged=True`).

**What passed** (`OBSERVED-EMU`, Grok's report).
- **v26 worked.** The eight `pbs-live-back-*` restores, `pbs-live`, `pbs-restored` and `p-b-save-session-checks`
  all passed, so the B store comparison with K2 passed.
- **Then, for the first time:** `p-b-open` (the B reopen), `p-corrupt`, `p-corrupt-open`, and `p-art-k1` up to
  its art step.

**The cause** (`STATIC`, harness defect; no emulator behaviour is involved).
- **The rule.** The child has read permission only on frozen inputs, never on its own outputs. `seal_v1` states this
  ("The child writes identity.json and identity.seal.json from memory (it has no read permission on its own
  outputs)"). The exit check also counts every read outside the freeze as a problem.
- **Where `exec_v20` breaks it.** Two real-mode paths read the child's own outputs back:
  1. **The art trace** hashes each art screenshot by reading the PNG back (`fs.existsSync(file)`, then
     `fs.readFileSync`). That is the run-9 stop.
  2. **The run-4 regression** (`compareRun4`) reads this run's `session-<id>.jsonl` and `refresh-<id>.jsonl` back
     from `work/out`. It runs only at the end of the identity plan, so run 9 would have stopped there next.
- **Why nothing caught them.** Neither path runs in fake mode: the fake shot has no file, and the run-4 regression
  is real-mode only. The unit tests that call `compareRun4` run without the permission model. No earlier run
  reached either path.

**Decision.** v27 (Opus), sent to Sol for code review before run 10. It keeps all three values in memory and changes
no permission:
- `session_v5`'s shot returns the frame's sha256 (the dimensions, then the RGB bytes the PNG is written from).
  `runZone` returns its JSONL rows.
- `real_v24` hands the rows to the executor.
- `exec_v21` keeps each refresh buffer and compares from memory.
- A new test runs `compareRun4` under `--permission` with no read grant on the output directory. It checks that the
  directory is refused and that the comparison still completes.

Granting the child read access to its outputs is rejected: it breaks the established rule, and the exit check would
flag each such read.
