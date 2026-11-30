# r2 stock setup writes

Session construction matches `zoneK1eSession` in `plan_v15.mjs`: candidate image, T8 overlay, help, row label, hooks false. `afon_hooks_v14` is not installed.
The boot operations are that session's prefix, through the pose and the two link sets, before `zk1e-z0`.

Direct setup writes observed with caller `harness` (MDR `0xa2100007`):

- op `zone-link-1db1` key `0x1db1` index 0 value 1 return `0xa2100007`. zk1e bootOps pose link, same set as plan_v15 bootOps for 0x1db1 index 0.
- op `zone-link-1dc1` key `0x1dc1` index 0 value 1 return `0xa2100007`. zk1e bootOps pose link, same set as plan_v15 bootOps for 0x1dc1 index 0.

Process start 01 did not select C1–C4. The menu search never read screen text, so it walked 40 Left presses and stopped with availability still off. The two harness writes above are the only direct setup writes in that start.
