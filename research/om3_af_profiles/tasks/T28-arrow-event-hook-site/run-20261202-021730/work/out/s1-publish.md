# S1 publication from the shooting screen

Session 02. `runZone` with `candidate: true`, overlay `ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv` (3262 bytes), `help: true`, `rowLabel: true`, `hooks: false`. `driveSession` therefore does not install `afon_hooks_v14`. Because `candidate` is true, `runZone` does install the H construction hooks. Those hooks pass the call through unless D0's low half is UI `0x3D6F` (`session_v5.mjs`). The session log records that overlay and those H hooks (`work/out/cmd/02-stdout.txt`). Save witness is off. Mode dial P, stills.

The two Orientation Linked sets in the zoneK1e boot (`0x1db1[0] = 1`, `0x1dc1[0] = 1`) are the accepted K1e construction, one byte each, labelled in `work/out/02-k1e/trial-writes.json`.

## Order

OBSERVED-EMU:

1. Boot sample is on `shooting`, GUI `0x0108 SS_COMMON/ID_ST_CA_REQ_DISP`, live 526.
2. A free Right moves live 526 to 529 and opens `0x0405 SS_MENU_LV/ID_ST_MENU_DIRECT`.
3. OK, then the screen is `shooting` again, live still 529. Screenshot `work/out/screens/t28-02-k1e-shooting.png`.
4. S1 down is performed from that shooting screen. The pressed set is `["s1"]`. GUI state remains `0x0108`. Screenshot `work/out/screens/t28-02-k1e-s1-held.png`.

## What was captured at S1 down

The writer `0x609b3c79` was entered once while S1 was down.

Watchpoint stores during that down include a 2-byte write of 529 at `0xa33f2ce0` from PC `0x609b3d3d` (`s1.json`, pc 1620786493, addr 2738826464). That is the position halfword of the staging record. The ten staging bytes at the hold are `17, 2, 3, 0, 3, 0, 3, 0, 0, 0`. The first halfword is `0x0211` = 529, the live index after the arrow. Byte 2 is 3, and the kind cell `0x84d1[0]` is 3.

The consumer at `0xa33ca384` holds the same ten bytes at the hold. The cached alias was watched; the staging and consumer bytes match each other and match the new point.

S1 up leaves live 529 and clears the pressed set. The screen stays `shooting`.

The new point is published. The writer ran, and both the staging record and the consumer record carry 529, not the pre-move value 526.
