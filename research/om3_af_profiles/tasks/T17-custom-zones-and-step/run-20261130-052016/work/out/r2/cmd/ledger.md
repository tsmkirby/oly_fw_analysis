# T17 r2 command ledger

Run 1 captures under `work/out/cmd/` are unchanged. Run 1 starts 00 and 01 keep their malformed `LASTEXITCODE` lines. This round does not edit them.

This round's cap is six emulator process starts. A process start is one `node26 work/scripts/r2.mjs` invocation that reaches `runZone`. A dry import that exits before `runZone` is listed separately and is not a process start. Each `runZone` is one session open, listed in `session-opens.log`.

`OM_EMU_NVRAM=off`, `OM_EMU_MODEL=E147`, checkout `om-emu`. `node26` is invoked by name. No Ghidra. The hook, codec, plan, and harness were not modified.

Each launch is `cmd /c work\out\r2\cmd\run-NN.cmd`. The batch writes `NN-command.txt`, redirects stdout to `NN-stdout.txt` and stderr to `NN-stderr.txt`, and writes `NN-exit.txt` from that shell's `ERRORLEVEL`.

## Counts

- Dry import, not a process start: `00` (`node26 work/scripts/r2.mjs --dry 00`). `00-exit.txt` is `LASTEXITCODE=0`. `runZone` was not called.
- Process starts, six, in `starts.log`: `01` stock, `05` stock, `02` save, `06` tail, `03` size, `04` reopen.
- Session opens, nine, in `session-opens.log`: `01-stock`, `05-stock`, `02-save`, `06-tail`, `03-size`, `04-reopen-c1`, `04-reopen-c2`, `04-reopen-c4`, `04-reopen-c3`.

## 00 dry

Command: `node26 work/scripts/r2.mjs --dry 00`.

Result: exit 0. Import only.

## 01 stock

Command: `node26 work/scripts/r2.mjs stock 01`.

Result: exit 0. Counted. The menu search did not read screen text, so C1–C4 were not enabled. This file is kept. It is not the stock control. Its setup-write note is `work/out/r2/01-stock/setup-writes.md`.

## 05 stock

Command: `node26 work/scripts/r2.mjs stock 05`.

Result: exit 0. Stock control. Zones 6, 7, 8, 9. C3 stayed selected through confirm. Canonical harness setup writes: `work/out/r2/setup-writes.md`.

## 02 save

Command: `node26 work/scripts/r2.mjs save 02`.

Result: exit 1. Counted. C1, C2, and C3 were saved, including each AF-down and release. C4 faulted on `c9-s1-down` (`FirmwareError`, S-CPU3 ring, function `0x608418fe`). Checkpoints `c1`, `c2`, and `c3` were already written. The `decoded` field in those checkpoint JSON files is null because that run looked for a `decode` export the hook module does not provide. The record bytes decode with `codec_v3.mjs`.

## 06 tail

Command: `node26 work/scripts/r2.mjs tail 06`.

Result: exit 0. C4 record saved. No in-session S1 or AF on C4. The C3 step trial `c3-step-3-3` is in this session.

## 03 size

Command: `node26 work/scripts/r2.mjs size 03`.

Result: exit 0. Stock C3 size edit on menu `0x0b02`, seeded from `c3.json`. The same two harness link sets run in this boot (`0x1db1[0]=1`, `0x1dc1[0]=1`). OK wrote `0x1dd1[6]=19` and `[7]=27`. Checkpoint `c3-after-size.json`.

## 04 reopen

Command: `node26 work/scripts/r2.mjs reopen 04`.

Result: exit 0. One process, four session opens, in order C1, C2, C4, then C3 from `c3-after-size.json`. Each session loads, presses S1, presses AF, and releases AF.
