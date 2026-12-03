# T35 reproduction

The bundle scripts were copied unchanged and matched `SHA256SUMS` before any run (`work/out/cmd/copy-hashes.txt`). All seven runs exited 0. Stderr was empty. No run was retried.

## 1. Codec

`node26 work/scripts/codec_v4.test.mjs` printed `codec_v4: 28/28` (`work/out/cmd/01-stdout.txt` line 1) and exited 0. The test writes a `FAIL` line for each failed check. There is no `FAIL` line. This run does not start the emulator.

## 2. Quick move (runs 2–4)

Each `QM ` line on stdout was parsed and compared with that run's `qm-steps.json`. The two are equal: 17 objects for q01, 13 for q02, 14 for q03.

Those files were then compared, field by field, with Opus's results:

| run | our file | reference | objects | differences |
| --- | --- | --- | --- | --- |
| 2, unlinked | `work/out/qm/q01-cand/qm-steps.json` | `ref/tasks/T30-v29-harness/dev/t34fix/out/q60-cand/qm-steps.json` | 17 | none |
| 3, linked | `work/out/qm/q02-cand/qm-steps.json` | `ref/tasks/T30-v29-harness/dev/t34fix/out/q61-cand/qm-steps.json` | 13 | none |
| 4, edges | `work/out/qm/q03-cand/qm-steps.json` | `ref/tasks/T30-v29-harness/dev/t34fix/out/q62-cand/qm-steps.json` | 14 | none |

Run 2 fields are `id`, `consumer`, `mirror0`, `live`, `owner`, `screen`. Run 3 adds `cons` (ten consumer bytes) on every step. Run 4 adds `gui`. Every one of those fields matches the reference on every step.

Run 2 ends at the same place as q60. Held moves take the AF-ON point 400, 403, 406, 523, 406, 403, 400, 397, 394, 391, then two further Left presses stay at 391. Live stays 526 during the hold. The free Right after release is consumer 526, mirror 391, live 529, owner 0, screen `direct`.

Run 3 matches q61, including the consumer bytes. Linked AF-ON uses the standard point: a1-down consumer 526 (not the own point 400), a1-held-right moves consumer and live 526 to 529 while mirror0 stays 400. Four dials leave live at 532 on the direct screen. After returning to shooting, a2-down (standard All) uses the own point 400, and a2-held-left moves that point 400 to 397. a2-up restores consumer 526 and live 532.

Run 4, the final free Right (`work/out/qm/q03-cand/qm-steps.json`):

```119:127:work/out/qm/q03-cand/qm-steps.json
  {
    "id": "c-free-right",
    "consumer": 529,
    "mirror0": 406,
    "live": 532,
    "owner": 0,
    "screen": "direct",
    "gui": "0x0405 SS_MENU_LV/ID_ST_MENU_DIRECT"
  }
```

The step before it, `c-afon-up`, is still on `shooting` with live 529. The final free Right opens the direct screen and moves the live point 529 to 532. The mirror stays 406. That object is identical to q62's last step.

## 3. Link row (runs 5–6)

Page 27 has four rows. `work/out/row/r04/session-r04.jsonl` line 19: `pageCount` 4, source ids `0x86a`, `0x86b`, `0x3d6f`, `0x3d70`. The fourth row is id `0x3d70`, kind 4, label `0x122b`, option count 2.

The open page (`page27-shot`, same file line 44) shows texts `@A040@AF Target Mode`, `C-AF/C-AF+TR`, `@A066@ Priority`, `@A066@ Priority`, `Off`, and the title `@A02C@@A065@AF Button`. The cursor is `@A066@ Priority`.

`ROW` cursor path, both runs (the third element is the link value at that step):

| step | highlight | link |
| --- | --- | --- |
| down-1 | `@A066@ Priority` | false |
| down-2 | `@A040@AF Target Mode` | false |
| down-3 | `C-AF/C-AF+TR` | false |
| ok-open | null | false |
| chooser-right | null | false |
| ok-confirm | `C-AF/C-AF+TR` | true |

OK opens the donor chooser. r04 session line 48 texts are the eye-sensor help, `EVF Auto Switch`, `Off`, `On`. Link is still false. Right, then OK, returns to the AF Button page with `On` in the texts, highlight `C-AF/C-AF+TR`, and link true (r04 line 51; r05 line 53).

r04 has no profile. The confirm log is `profileValid: false`, `storeOwed: false`. After the test clears the RAM link, reload does not restore it.

r05 is seeded. The confirm log is `profileValid: true`, `storeOwed: true`. One store, v4 decode `link: true`, and reload restores link true. The driver then turns the link off and does one quick-move save.

Lines, copied from stdout:

r04, no profile (`work/out/cmd/05-stdout.txt`):

```
RELOAD {"linkForgotten":false,"linkAfterReload":false}
ROW {"steps":[["down-1","@A066@ Priority",false],["down-2","@A040@AF Target Mode",false],["down-3","C-AF/C-AF+TR",false],["ok-open",null,false],["chooser-right",null,false],["ok-confirm","C-AF/C-AF+TR",true]],"link":false,"stores":0,"storeOwed":false,"decoded":null,"linkLog":9}
```

r05, seeded (`work/out/cmd/06-stdout.txt`):

```
RELOAD {"linkForgotten":false,"linkAfterReload":true}
ROW {"steps":[["down-1","@A066@ Priority",false],["down-2","@A040@AF Target Mode",false],["down-3","C-AF/C-AF+TR",false],["ok-open",null,false],["chooser-right",null,false],["ok-confirm","C-AF/C-AF+TR",true]],"link":true,"stores":1,"storeOwed":false,"decoded":{"version":4,"link":true},"linkLog":9}
QMSAVE {"screen":"shooting","storesBefore":2,"storesAfter":3,"stored":{"version":4,"link":false,"landscape":403},"reloaded":{"landscape":403,"link":false},"qm":[{"event":"move","bank":0,"from":400,"to":403,"step":[3,3],"zone":1,"preset":true,"moves":1}]}
```

There is no `QMSAVE` line on r04. The driver prints it only when `QM_QMSAVE=1`.

Comparison:

| our line | reference | result |
| --- | --- | --- |
| r04 `PROBE`, `RELOAD`, `ROW` | `dev/row/r2/out/knoseed/result.txt` | identical |
| r05 `PROBE`, `RELOAD`, `ROW` | `dev/row/r2/out/kseed/result.txt` | identical |
| r05 `RELOAD`, `ROW` | `dev/row/r2/out/s2/result.txt` | identical |
| r05 `QMSAVE` | `s2/result.txt` | same screen, store counts, stored record, and reload; the `qm` object also has `zone` and `preset` |

s2's quick-move object is `{"event":"move","bank":0,"from":400,"to":403,"step":[3,3],"moves":1}`. Ours is that object plus `"zone":1,"preset":true`. Bank, from, to, step, and moves match. Stores go 2 to 3. The stored v4 record is link false, landscape 403. The reload reads landscape 403 and link false. The screen is `shooting`.

`work/scripts/afon_hooks_qm.mjs` line 913 pushes `zone` and `preset` on every unlinked `move` log entry. The QMSAVE line prints that log object. Those two keys are the only difference from s2.

## 4. Step, ring, and portrait (run 7)

`t34.mjs cand q06 rest` exited 0 (`T34 summary` ok true, 43332 ms, `work/out/cmd/07-stdout.txt` line 86). The eight `qm-move` behaviour lines are lines 19, 26, 33, 43, 53, 63, 73, and 81. Compared with `ref/tasks/T30-v29-harness/dev/t34fix/out/q72-cand/qm-moves.txt`, in order:

| bank | from | to | stepXY |
| --- | --- | --- | --- |
| 0 | 526 | 528 | [2, 1] |
| 0 | 526 | 487 | [2, 1] |
| 0 | 97 | 58 | [1, 1] |
| 0 | 509 | 508 | [1, 1] |
| 0 | 955 | 994 | [1, 1] |
| 0 | 543 | 544 | [1, 1] |
| 4 | 800 | 803 | [3, 3] |
| 2 | 610 | 613 | [3, 3] |

No missing event, no extra event, no field difference on `step`, `bank`, `from`, `to`, or `stepXY`.

## 5. Conclusion

The consolidated build reproduces the reference runs. The quick-move steps, the link-row cursor and commits, the v4 store and reloads, and the eight quick-move events match. The one difference is the two extra keys `zone` and `preset` on the r05 `QMSAVE` move object. The move they describe is the same move s2 recorded (bank 0, 400 to 403, step 3 by 3).
