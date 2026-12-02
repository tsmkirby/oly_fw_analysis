# Emulator start ledger

Three starts. No fourth start and no retry. Each start is `node26` by name, working directory the workspace root. The same `cmd` process that launched `node26` wrote the exit file from `%ERRORLEVEL%`. Stderr is empty for all three. The batch files under this directory only set `QM_LINK` and redirect the two streams.

The copies were hashed against `ref\tasks\T29-quick-move-link-prototype\prototype\` before the first start (`work/out/cmd/copy-hashes.txt`). Both matched.

| id | command | environment | exit | session |
| --- | --- | --- | --- | --- |
| q11 | `node26 work/scripts/qm_v1.mjs cand q11` | `QM_LINK` unset | 0 | unlinked candidate |
| q12 | `node26 work/scripts/qm_v1.mjs cand q12` | `QM_LINK=1` | 0 | linked candidate |
| q13 | `node26 work/scripts/qm_v1.mjs stock q13` | `QM_LINK` unset | 0 | stock, no hook |

Raw files: `q11-command.txt`, `q11-stdout.txt`, `q11-stderr.txt`, `q11-exit.txt`, and the same four names for `q12` and `q13`. The exit files are the single integer `0`.
