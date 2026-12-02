# S1 publication (corrected from run 1)

No new K1e session was opened this round. The records are run 1 session `02`.

## What the session is

`zoneK1eSession` (`plan_v15.mjs` lines 184–188) uses the T8 overlay `ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv`, with `help` and `rowLabel` set and `hooks` false. `hooks` false means `driveSession` does not install `afon_hooks_v14`. The session spec's `image` is `'candidate'`. `work/scripts/t28.mjs` line 436 passes `candidate: spec.image === 'candidate'`, so `runZone` takes the candidate branch and installs the H construction in `session_v5.mjs` (the `if (candidate)` block at line 349). `constructionOf` in `real_v24.mjs` sets `pose` for every non-display role, so `attachPose` from `ref/tasks/T7-orientation-producer/run-20261119-072701/work/scripts/pose.mjs` is installed. That is the inherited H construction and the inherited pose path. It is not `afon_hooks_v14`.

## Screenshot label

`work/out/screens/t28-02-k1e-s1-held.png` was captured after S1 up.

`work/out/cmd/02-stdout.txt`:

- line 39, `k1e-s1-held`: screen shooting, GUI `0x0108` `SS_COMMON/ID_ST_CA_REQ_DISP`, live 529, owner 1, `pressed ["s1"]`. This is the down window.
- line 40, `k1e-s1-up`: the same screen and GUI, live 529, owner 0, `pressed []`.
- line 41, `T28 shot k1e-s1-held ok`: the file named `s1-held` is written after the up sample.

The picture shows the shooting screen after the half-press has been released. The down-window state is the line 39 sample, not the picture.

## Down-window stores

`work/out/02-k1e/s1.json`, `storesWhileDown`. The point that the free arrow left at 529 is published while S1 is down.

| role | PC | address | value | size | json lines |
| --- | --- | --- | --- | --- | --- |
| staging | `0x609b3d3d` (1620786493) | `0xa33f2ce0` (2738826464) | 529 | 2 | 105–110 |
| consumer | `0x60903e5f` (1620065887) | `0xa33ca384` (2738660228) | 529 | 2 | 147–152 |

The consumer store is the halfword of the ten-byte record. The following bytes in the same array are the rest of that record (kind and size fields), still inside the down window. Writer entry `0x609b3c79` ran in this session (run 1 hits). The new point does publish on S1 down from the shooting screen.

## Write inventory

These writes are emulator constructions. They are labeled here because run 1's trial-write file omitted the pose buffers and the candidate publication.

Pose, installed for the zone role, `pose.mjs` lines 87–99. `hook()` at these addresses replaces the firmware call:

- `SYNC_READ` `0x6006f3a5` writes up to 16 bytes to the buffer in A0.
- `ASYNC_READ` `0x6006f28e` writes 14 bytes to A0: the landscape sample when the low byte of D1 is `0x20`, otherwise 14 zero bytes.

The r2 script does not hook those addresses, so the destination A0 of each call was not captured. `04-stock/trial-writes.json` and `05-cand/trial-writes.json` record the sites and the byte counts. Stock, K1e, and the candidate all take this path.

H construction, `session_v5.mjs`, on the candidate branch (K1e and the candidate session). Image patches are applied to the session ROM before boot (lines 207–253): 36 bytes at `ROW` `0x6031e978`, 72 bytes at `TABLE_RAM` `0x6031ea00`, `0x24` bytes at `FACE` `0x6031ea48`, and, because `help` is set, the help list at `HELP_AT` `0x6031ea6c`. Runtime writes after the lab exists (lines 349–369):

- the setter hook writes one byte at `PROFILE` `0xa031e920` and `PROFILE_CACHED` `0x6031e920` when it handles UI `0x3D6F`;
- 8 bytes at `PAGE27+4` (`0x6158f0f8`) and 8 bytes at `SOURCE+4` (`0x61529ce8`);
- two words at `TABLE_PTR` `0x6150f5f0`;
- the bind image (`BIND_COUNT` 416 records plus one extra record) at `BIND_RAM` `0x60320000`, the word at `DIR+4` (`0x615cc934`), and the halfword at `DIR+8`;
- 8 bytes at `NODE` `0x6031e9b8` and the bucket word at `BUCKET_BASE + (0x3D6F & 0x7f) * 4` (`0x62a84970`);
- the chooser hook may store the `FACE` pointer into the caller's A0.

`page28` is not set on these sessions, so the page-28 stores at lines 391–392 are not taken.

Orientation Linked cells written at zone boot, one byte each, keys `0x1db1` and `0x1dc1`, are in the r2 `trial-writes.json` entries `zone-link-1db1` and `zone-link-1dc1`.

Candidate publication, session 05 only, `afon_hooks_v14.mjs` unchanged:

- mirror seed, 71 bytes at `0xa031eeb0` and alias `0x6031eeb0` (`trial-writes.json` entry `mirror-seed`);
- `applyWriter` writes 10 bytes at `CONSUMER` `0xa33ca384` and the cached alias (lines 674–676).

Observed in `05-cand/watches.json`, window `afon-down`: PC `0x60903e5f` stores halfword 400 at `0xa33ca384`, then the rest of the record. 400 is the seeded mirror position. The same window stores owner byte 2 at `0xa031ed04` from PC `0x60a8f213`. The four held-arrow windows record no consumer or mirror store.
