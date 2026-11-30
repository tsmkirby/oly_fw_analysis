# T18 command ledger

A process start is one `node26` invocation that reaches `runZone`. A dry import that prints `T18 runZone-called false` is not a process start. Each attempt keeps its own files. Nothing here was overwritten.

| id | kind | process start | exit file | result |
| --- | --- | --- | --- | --- |
| 00 | dry import | no | missing | `node26` was invoked without `call`, so the parent batch never resumed and `00-exit.txt` was not written. `00-stdout.txt` shows the import finished and did not call `runZone`. Files kept. |
| 00b | dry import | no | `00b-exit.txt` = `LASTEXITCODE=0` | Same dry import, invoked with `call node26`. Static byte checks passed. |
| 01 | disp | yes, start 1 of 8 | `01-exit.txt` = `LASTEXITCODE=0` | One process, four session opens: disp-seed-a, disp-seed-b, disp-k2, disp-k1. Frame counts match T13d. |
| 02 | trial | yes, start 2 of 8 | `02-exit.txt` = `LASTEXITCODE=1` | Session `effect` saved the C3 profile, then the OK that opens AF Target Mode Settings stopped the CPU (`fault=3` at `0x8940`). Availability was not opened. |
| 03 | trial resume | yes, start 3 of 8 | `03-exit.txt` = `LASTEXITCODE=0` | Seeded from `effect/nvram.json`. Sessions `effect-b` and `avail` both finished. |

Starts used: 3. Cap: 8. `work/out/cmd/starts.log` has the three process lines. `work/out/cmd/session-opens.log` lists the session opens.

## r2 04 all

Correction-round process start. Raw files are `work/out/r2/cmd/04-command.txt`, `-stdout.txt`, `-stderr.txt`, and `-exit.txt`.

`04-exit.txt` is one line, `LASTEXITCODE=1`. `04-stderr.txt` is empty. The sessions died because `observe` was pointed at runtime return addresses. Files kept. This start is not used for a claim about the keys.

## r2 05 all

Correction-round process start. Raw files are `work/out/r2/cmd/05-command.txt`, `-stdout.txt`, `-stderr.txt`, and `-exit.txt`.

`05-exit.txt` is one line, `LASTEXITCODE=0`. `05-stderr.txt` is empty. Sessions `05-size`, `05-avail`, and `05-stock` finished. The script that ran is `work/scripts/r2-05.mjs`. `work/scripts/r2-04.mjs` is the revision start 04 ran, kept unchanged.

Attempt `00` still has no exit file. The batch never resumed, so that line cannot be recovered. No exit file was written for it after the fact.

Correction starts used: 2. Cap: 5.
