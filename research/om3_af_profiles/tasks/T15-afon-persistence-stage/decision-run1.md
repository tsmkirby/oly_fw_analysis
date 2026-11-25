# T15 run 1 decision (Opus)

**CLOSED-PARTIAL.** Run 1 (`run-20261125-142809`, Grok, v14, freeze `785cabb9…3ef0`, tags `t15r1-*`) stopped in the identity
process at the session check `p-a-save-session-checks`. The other six processes were not started, as the brief
requires.

**What passed** (`OBSERVED-EMU`, `work/out/t15r1-identity/log.jsonl`):
- **The nine accepted sessions.** The run-4 comparison runs only at the end of the identity plan, so it was not
  reached.
- **`p-k1e-x8`, `p-k2-save` and `p-fresh`.** `p-fresh`'s no-profile load passed, and its AF-ON press was `ALL`.
- **Every operation of `p-a-save`.** This includes:
  - the T8d editor steps judged by the table rows;
  - the EXIF 8 edit and press against `p-k1e-x8`;
  - `pas-presave` (profile A' in the projection, the full mirror, the cells and the stored record);
  - `pas-live` (the live slots and size record equal the K2 control's);
  - the save checkpoints and the fresh posted M.

**Where it stopped: the store comparison.** The candidate's final M differs from the K2 control's in 32 bytes. 27 are
allowed: offsets 2–3 and the unnamed cells of the key image at base 1446. Five are not:

| M offset | Candidate | K2 control | Reading (`INFERRED`) |
|---|---|---|---|
| 4 | 3 | 2 | a byte next to the bank checksum; possibly a save or generation count |
| 210188–210189 | 292 (`0x0124`) | 526 | the landscape position of the AF-ON edit |
| 211428–211429 | 409 (`0x0199`) | 526 | the EXIF 6 position of the AF-ON edit |

**What this means.** The AF-ON editor's positions reach two stock setting words that the stock menu save persists. The
63 live half-press slots the harness captures were still equal to K2's, so these words belong to a key outside the
accepted state capture. The run-4 sessions never saved, and T10's store comparison used a seeded mirror without the
editor, so neither could see this. It is a defect against the accepted requirement that the saved stores equal the
stock control's except for the profile cells.

**Decision.** The T15 code correction round is spent (v14). The different approach is **T15b**: a Grok emulator trace,
reviewed by Sol. It identifies the keys at those M offsets and the operation and instruction that write them, and finds
why the editor exit's restores do not cover them. It also explains offset 4. No harness change before T15b is decided.
