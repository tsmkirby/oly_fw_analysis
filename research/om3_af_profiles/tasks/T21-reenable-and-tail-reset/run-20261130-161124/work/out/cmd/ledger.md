# T21 command ledger

A process start is one `node26` invocation that reaches `runZone`. A dry import that does not call `runZone` is listed here and is not a process start. Each start keeps `work/out/cmd/<id>-command.txt`, `-stdout.txt`, `-stderr.txt` and `-exit.txt`. The exit file is one line, `LASTEXITCODE=N`.

## dry imports

Not process starts. None of these called `runZone`.

- `node26 --check` on the scripts, and `node26 --input-type=module -e` importing `loadHarness`. It printed the zoneK1e boot prefix (12 ops with the link sets, 10 without).
- `work/scripts/check-paths.mjs`. Dynamic import of `env.mjs` after `OM_EMU_MODEL=E147`. E147 `ORIGINAL` and `BLOCK` exist; `NAND` is null.
- `node26 work/scripts/peek.mjs`, a reader for the JSON already on disk. Removed after the records were written.
- Directory copies of `work/out/reenable` into `reenable-02`, `reenable-03` and `reenable-04` before later starts overwrote that folder.

## starts

Cap: 5. All five were used. Session opens are in `work/out/cmd/session-opens.log`.

### 01 reenable

Process start 1 of 5. Command `node26 work/scripts/t21-reenable.mjs`. `01-exit.txt` is `LASTEXITCODE=1`. Stdout is the import line only. Stderr is ENOENT for the E143 main block: `model.mjs` was imported before `runZone` set `OM_EMU_MODEL`, so the cached model stayed E143. Script revision `work/scripts/kept/01/`.

### 02 reenable

Process start 2 of 5. Same command. `02-exit.txt` is `LASTEXITCODE=1`. Stderr is empty. Model is E147. Candidate session: editor stored zone 8, held AF-ON down on zone 8 published `19,0,7,0,3,0,3,0,0,0`, and the native OK on the C3 row cleared `0x5a11[7]` (zone 8 to 2). The following home stopped at `0x00008940` fault=3, so the disabled edges were not sampled. Stock session: S1 down on zone 8 published `19,0,7,0,3,0,3,0,0,0`, then the OK back into AF Target Mode Settings stopped at the same address. Script revision `work/scripts/kept/02/`. Outputs copied to `work/out/reenable-02/`.

### 03 rest

Process start 3 of 5. Command `node26 work/scripts/t21-rest.mjs`. `03-exit.txt` is `LASTEXITCODE=1`. Stderr is empty. One process, four session opens: candidate, stock, tail s1, tail s2.

Candidate: S1 down on zone 8 was `53,2,7,0,3,0,3,0,0,0` and AF-ON down was `19,0,7,0,3,0,3,0,0,0`. The first return to the mode page stayed at the top of the list and the OK did not change the bit. A later visit's OK on the labelled C3 row cleared the bit and moved the zone to 2, and the Right / Menu / OK route set the bit back to 1 while the zone stayed 2. Those edges were sampled on zone 2. Stock's second entry into the mode page stopped at `0x00008940` again. Tail s1 and s2 completed: the 26 bytes survived Initialize All Settings, a save, and the second session, and `0x8b54[163]` returned from 5 to 2. Outputs copied to `work/out/reenable-03/`.

### 04 q1b

Process start 4 of 5. Command `node26 work/scripts/t21-q1b.mjs`. `04-exit.txt` is `LASTEXITCODE=0`. Stderr is empty. Twelve Up presses before the seven Downs left the highlight on an unlabelled row. Candidate and stock-b both left the bit at 1. Stock-c's OK reported the bit already 1, so that S1 (`97,0,7,...`) is not a re-enable sample. Enabled edges repeated the earlier bytes. Outputs copied to `work/out/reenable-04/`.

### 05 q1b

Process start 5 of 5. Same command. `05-exit.txt` is `LASTEXITCODE=0`. Stderr is empty. Candidate walked 16 rows from the top of the mode list; none of those OK presses changed `0x5a11[7]`, and the row-0 screenshot is the unlabelled top of the list, so the disabled and re-enabled candidate edges were not sampled. Stock-b's first OK was on the labelled C3 row and cleared the bit; S1 on zone 2 was `14,2,3,0,3,0,3,0,0,0`. Stock-c's first OK set the bit back to 1, zone 8 was selected, and S1 was `19,0,7,0,3,0,3,0,0,0`. Script revision `work/scripts/kept/05/`.
