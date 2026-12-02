# Evidence index for the run-1 labels Sol corrected

Raw captures under `work/out/` are unchanged. This index only renames what those captures are.

| Run-1 name | What the bytes are | Use for the zone-switch claim |
| --- | --- | --- |
| `work/out/02-stock/samples.json` rows `walk-all` and `walk-all-s1` | Zone index 0 is still 10 (Large). The seek treated `0x99a1[1] == 0` as All and dialled nothing. | Do not cite as All. |
| `work/out/screens/t25-02-walk-all.png` and `t25-02-walk-all-s1.png` | The same Large screen. | Do not cite as All. |
| `work/out/03-ring/ring.json` | One detent per row on the direct screen. Zone index 0 does visit 0 (All) with live 409 kept. No S1 sample. | Zone order only. |
| `work/out/r2/05-stock/sequence.json` | Index 0 only. All is one real detent (`dials: 1`, `zone0: 0`, `zone1: 0`). | The r2 zone sequence. |

The run-1 sentence "14 All-seek detents" is withdrawn. The loop bound was 14, and the inactive-bank test stopped the loop before any All detent.
