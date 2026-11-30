# r2 stock setup writes

Session construction matches `zoneK1eSession` in `plan_v15.mjs`: candidate image, T8 overlay, help, row label, hooks false. `afon_hooks_v14` is not installed.
The boot operations are that session's prefix, through the pose and the two link sets, before `zk1e-z0`.

Direct setup writes observed with caller `harness` (MDR `0xa2100007`):

- op `zone-link-1db1` key `0x1db1` index 0 value 1 return `0xa2100007`. zk1e bootOps pose link, same set as plan_v15 bootOps for 0x1db1 index 0.
- op `zone-link-1dc1` key `0x1dc1` index 0 value 1 return `0xa2100007`. zk1e bootOps pose link, same set as plan_v15 bootOps for 0x1dc1 index 0.

Every later setter in this session is caller `firmware`. Native keys did the zone selection, the moves, and the confirm while the zone was still selected.
