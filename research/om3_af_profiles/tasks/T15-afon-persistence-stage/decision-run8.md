# T15 run 8 decision (Opus)

**CLOSED-PARTIAL.** Run 8 (`run-20261129-065946`, Grok, v25, freeze `de178aa2…95b3`, tags `t15r8-*`) stopped in the
identity process, in `p-b-save`, at `p-b-save-session-checks`: the B store comparison with the K2 control found `M`
differences outside offsets 2–4 and the unnamed cells, at `extra` `[660, 1264, 1265, 2213, 204736, 204737, 232812]`.
Of the log's 938 rows, 937 passed. The other six processes were not started. The run was clean
(`workspace_unchanged=True`, `inputs_unchanged=True`).

**What v25 fixed** (`OBSERVED-EMU`, Grok's report findings 25–28).
- `pbs-custom-offer` and `pbs-custom-unoffer` read back `0x5a11[5]` = 1 and 0, and the four step ops passed.
- **`pbs-presave` passed:** the stored record is `encode(fixture B)`, the custom zone that run 7 lost. So the run-7
  cause (T15h–T15n: availability, the step, the hook's FACTORY answer) is resolved.
- Everything that passed in run 7 passed again, including profile A end to end.

**What the seven offsets are** (`OBSERVED` by Opus, from the run's NVRAM documents, `M` decoded from base64; the `M`
base is `0x62920700`, from T15b's `0x5962` at `M`+1264 and `state_v1` `LIVE`).

| M offset | live cell | K2 control | p-b-save | p-a-save |
|---|---|---|---|---|
| 660 | `0x1df1[0]` (`0x62920994`) | 1 | 0 | 1 |
| 1264–1265 | `0x5962[0]` (`0x62920bf0`, u16) | 526 | 58 | 526 |
| 2213 | `0x84d1[0]` (`0x62920fa5`) | 3 | 7 | 3 |
| 204736–204737 | `0x88b2[0]` (`0x629526c0`, u16) | 526 | 58 | 526 |
| 232812 | `0x99a1[0]` (`0x6295946c`) | 2 | 6 | 2 |

Apart from these, the K2-vs-B differences are offsets 2–3 and the unnamed-cell range 1446–1476, which are allowed.

**The cause** (`STATIC`, from `plan_v14`, and `INFERRED`). Each of the five cells is a `PAIRS` cell that the plan's
own `pbs-custom-live-*` ops set (after `pbs-custom-flag-clear`, in MODE 0) to the custom zone's values. These ops come
from the zone-candidate sequence, which makes the live shooting setting the custom zone so that the AF-ON press can be
compared with `zk1e`. Nothing restores them, so the menu save stores the shooting setting as the custom zone. The K2
control never changes it. So the failure comes from the plan and the comparison, not from the editor or the hook:
`p-a-save` changes no live pair cell and passed the same comparison. `0x1dd1` and `0x9a41` are pair cells too, but
their custom values equal K2's.

**Decision.** v26 (Opus), sent to Sol for code review before run 9:
- `p-b-save` restores the eight live pair cells after `pbs-presave` and the v25 restores, before the menu save. The
  values come from the K2 control's recorded `pk2-presave` state (`valueFrom` with a session).
- Two checks follow the restore:
  - `pbs-live`, a `liveEquals` against `pk2-presave` (slots and size record), as `pas-live` does for profile A;
  - `pbs-restored`, a second `storedFixture` B check. It catches a live write that re-stores the profile.
- The store comparison rule is unchanged, so this needs no owner decision.
