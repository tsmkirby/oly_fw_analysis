# T13d-display-proof result

1. **Task identifier and brief version used:** T13d-display-proof. Brief version 2026-11-24 (run-only stage, fourth run), file `brief.md`, sha256 `eada63ef0938dfe48249c50ae7d5715ee76cd01a12a7ea9ff470b5dbe58676d2`. Agent: Grok 4.7 High. EMULATOR-ONLY. No claim about stock-camera behaviour or hardware. In this report, "stock" names the plan session `disp-k1`.

2. **Research baseline used:** `brief.md` (section 0 overrides the rest), `TASK.md`, and `templates/result.md`. The freeze file `work/freeze/freeze_v1.json` hashes to `28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb` (82103 bytes), the same value as the `--freeze-sha` argument (`OBSERVED`). Input hashes are in `work/evidence-manifest.json`: `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`, `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`.

3. **Work performed:** Six launcher processes, in the order of brief §2, each started once from the workspace root with `node26` and no added flags and no added variables. Each process was left running until it exited. Every exit code was 0 and every `work/out/<tag>.launch/exit.json` has `"ok": true`, so the run continued through `display-k1`.

```
node26 work/harness/launch_v12.mjs identity t13d4-identity --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb
```

- Shell exit code: **0**. `exit.json` `childExit`: **0**.
- Launcher interval: `start` `2026-11-25T00:40:33.895Z` to `end` `2026-11-25T00:45:20.560Z`, duration **286665 ms**. Shell elapsed **287140 ms**.
- `ok` / `valid` / `mode`: **true / true / "real"** (`OBSERVED-EMU`).
- `problems`: `[]`.

```
node26 work/harness/launch_v12.mjs proof t13d4-proof --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity
```

- Shell exit code: **0**. `exit.json` `childExit`: **0**.
- Launcher interval: `start` `2026-11-25T00:45:29.552Z` to `end` `2026-11-25T00:48:12.844Z`, duration **163292 ms**. Shell elapsed **163749 ms**.
- `ok` / `valid` / `mode`: **true / true / "real"** (`OBSERVED-EMU`).
- `problems`: `[]`.

```
node26 work/harness/launch_v12.mjs display-a t13d4-display-a --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity
```

- Shell exit code: **0**. `exit.json` `childExit`: **0**.
- Launcher interval: `start` `2026-11-25T00:48:20.057Z` to `end` `2026-11-25T00:48:53.378Z`, duration **33321 ms**. Shell elapsed **33754 ms**.
- `ok` / `valid` / `mode`: **true / true / "real"** (`OBSERVED-EMU`).
- `problems`: `[]`.

```
node26 work/harness/launch_v12.mjs display-b t13d4-display-b --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity
```

- Shell exit code: **0**. `exit.json` `childExit`: **0**.
- Launcher interval: `start` `2026-11-25T00:48:59.723Z` to `end` `2026-11-25T00:49:33.156Z`, duration **33433 ms**. Shell elapsed **33876 ms**.
- `ok` / `valid` / `mode`: **true / true / "real"** (`OBSERVED-EMU`).
- `problems`: `[]`.

```
node26 work/harness/launch_v12.mjs display-k2 t13d4-display-k2 --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity
```

- Shell exit code: **0**. `exit.json` `childExit`: **0**.
- Launcher interval: `start` `2026-11-25T00:49:38.271Z` to `end` `2026-11-25T00:50:12.082Z`, duration **33811 ms**. Shell elapsed **34253 ms**.
- `ok` / `valid` / `mode`: **true / true / "real"** (`OBSERVED-EMU`).
- `problems`: `[]`.

```
node26 work/harness/launch_v12.mjs display-k1 t13d4-display-k1 --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity
```

- Shell exit code: **0**. `exit.json` `childExit`: **0**.
- Launcher interval: `start` `2026-11-25T00:50:16.361Z` to `end` `2026-11-25T00:50:42.719Z`, duration **26358 ms**. Shell elapsed **26776 ms**.
- `ok` / `valid` / `mode`: **true / true / "real"** (`OBSERVED-EMU`).
- `problems`: `[]`.

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`, and for each tag `work/out/<tag>.launch/exit.json`, `stdout.txt`, `stderr.txt`, and `work/out/<tag>/complete.json`, `log.jsonl`, the `session-*.jsonl` files, and the `refresh-*.jsonl` files. Harness sources read to interpret those records: `launch_v12.mjs`, `exitcheck_v12.mjs`, `exec_v6.mjs`, `real_v9.mjs`, `refresh_v5.mjs`, `relations_v4.mjs`, `plan_v2.mjs`. No disassembly.

5. **Files created:** The launcher wrote `work/out/<tag>/` and `work/out/<tag>.launch/` for the six tags (302 files). This report overwrites `work/result.md` and `work/evidence-manifest.json`. `work/result-impl.md` and `work/evidence-manifest-impl.json` were left unchanged. Every file under the six tag directories is listed in the manifest with path, sha256, and bytes.

6. **Findings:**

1. `OBSERVED-EMU` All six processes exited 0. Each `exit.json` has `"ok": true`, `"valid": true`, `"mode": "real"`, and `"problems": []`. Each `complete.json` has `"ok": true` and no `error` field. Each `stderr.txt` is 0 bytes.
2. `OBSERVED-EMU` `completion` counts are in the process table in §8. Relations failed are 0 in every process. Press reference is `k1e-s1-down-halfTarget` in every process.
3. `OBSERVED-EMU` No log row has `"pass": false` or `"active": true`. The single log row per process with no `pass` field is the plan row.
4. `OBSERVED-EMU` There are 78 `settle-late-return` rows in the identity run (seed-a 20, seed-b 20, k2 19, k1 19) and the same 78 rows, with the same `op`, `predicted`, `actual`, and `overNs`, in the four display processes. `overNs` is `16682820` on 70 rows and `33365640` on 8 rows. Proof has none.
5. `OBSERVED-EMU` For every display edge, the largest actual sample time relative to `t0` is either `583898700` ns or `567215880` ns. `boundNs` is `599607940`. Zero samples are past the bound, and zero samples are before `t0`. The identity edge rows and the matching display-process edge rows are JSON-equal.
6. `OBSERVED-EMU` On `display-a`, owner-2 edges 2, 5, and 8 record `after.target` `[17,2,3,0,3,0,3,0,0,0]` under source `literal:owner 2 takeover (stock writer record)`. Edges 9 and 10 record `after.target` `[17,2,3,0,1,0,1,0,0,0]` under source `literal:owner 2 held (stock reconcile record; T9d)`. Each of those rows has `"pass": true` and `"problems": []`.
7. `INFERRED` A failing target comparison is written into the log row `problems` (`exec_v6.mjs`). Those five rows passed with empty `problems`, so the expected target record equals the observed `after.target`.
8. `OBSERVED-EMU` Each display refresh record has 0 orphans, 0 null returns, and 0 refused-return rows. Outside calls are categorised `frame`, `assert`, and either `seed` (seed-a, seed-b) or `link` (k2, k1). In-window calls are all category `refresh`. The display-process refresh file is byte-identical to the identity refresh file for the same session.
9. `OBSERVED-EMU` Frame-category calls with key `0x1dd1` are 38 (seed-a), 38 (seed-b), 32 (k2), and 0 (k1). Key `0x1e01` is 31, 31, 28, and 0. Key `0x1e71` is 45, 45, 45, and 38. Return sites are in §8. `disp-k1` is the stock session and is reported beside the three AF-ON sessions.

7. **Evidence for each claim:** `work/out/<tag>.launch/exit.json` (`ok`, `valid`, `mode`, `problems`, `completion`, `start`, `end`, `childExit`, `runtime`); `work/out/<tag>/complete.json` (`ok`, `executed` length); `work/out/<tag>/log.jsonl` edge rows (`settle`, `sourceMap`, `after.target`, `pass`, `problems`); `work/out/<tag>/session-disp-*.jsonl` and `work/out/<tag>.launch/stdout.txt` rows with `"step": "settle-late-return"`; `work/out/<tag>/refresh-disp-*.jsonl` (`kind` `window`, `outside`, `orphan`, `end`). File hashes are in `work/evidence-manifest.json`.

8. **Tests and outcomes:**

| Process | Result |
|---|---|
| identity `t13d4-identity` | **PASS** |
| proof `t13d4-proof` | **PASS** |
| display-a `t13d4-display-a` | **PASS** |
| display-b `t13d4-display-b` | **PASS** |
| display-k2 `t13d4-display-k2` | **PASS** |
| display-k1 `t13d4-display-k1` | **PASS** |

A run is valid when `exit.json` has `"ok": true`, `"valid": true`, and `"mode": "real"`. All six runs meet that.

Runtime on every `exit.json`: node `v26.12.1`, sha256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`, 105319752 bytes (`OBSERVED-EMU`).

### identity `t13d4-identity`

Identity runs all nine sessions and writes the seal. It does not reproduce a prior seal.

- Command: `node26 work/harness/launch_v12.mjs identity t13d4-identity --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb`
- Exit code: 0 (`childExit` 0)
- Duration: 286665 ms (`2026-11-25T00:40:33.895Z` to `2026-11-25T00:45:20.560Z`). Shell elapsed 287140 ms.
- `ok` / `valid` / `mode`: true / true / real
- `problems` verbatim: `[]`
- Operations executed / expected (`completion`): 436 / 436 (`complete.json` `executed` length 436)
- Relations evaluated / failed (`completion`): 1862 / 0
- Reproduction count (`completion.reproduction.evaluated`): 0
- Press reference (`completion`): `k1e-s1-down-halfTarget`
- Refresh-record counts (`completion.recorder`):

| session | windows | calls | samples |
|---|---:|---:|---:|
| `disp-seed-a` | 33 | 179 | 220 |
| `disp-seed-b` | 33 | 179 | 220 |
| `disp-k2` | 33 | 167 | 223 |
| `disp-k1` | 33 | 165 | 223 |

- Failing operation: none. Log rows: 444 (443 with `"pass": true`, 0 with `"pass": false`, 1 plan row with no `pass`).

### proof `t13d4-proof`

Proof reproduces the five core sessions against the sealed identity. It has no display recorder.

- Command: `node26 work/harness/launch_v12.mjs proof t13d4-proof --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity`
- Exit code: 0 (`childExit` 0)
- Duration: 163292 ms (`2026-11-25T00:45:29.552Z` to `2026-11-25T00:48:12.844Z`). Shell elapsed 163749 ms.
- `ok` / `valid` / `mode`: true / true / real
- `problems` verbatim: `[]`
- Operations executed / expected (`completion`): 324 / 324 (`complete.json` `executed` length 324)
- Relations evaluated / failed (`completion`): 1096 / 0
- Reproduction count (`completion.reproduction.evaluated`): 324
- Press reference (`completion`): `k1e-s1-down-halfTarget`
- Refresh-record counts (`completion.recorder`): `[]`
- Failing operation: none. Log rows: 329 (328 with `"pass": true`, 0 with `"pass": false`, 1 plan row with no `pass`).

### display-a `t13d4-display-a`

Reproduces `disp-seed-a` and checks its twelve edges.

- Command: `node26 work/harness/launch_v12.mjs display-a t13d4-display-a --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity`
- Exit code: 0 (`childExit` 0)
- Duration: 33321 ms (`2026-11-25T00:48:20.057Z` to `2026-11-25T00:48:53.378Z`). Shell elapsed 33754 ms.
- `ok` / `valid` / `mode`: true / true / real
- `problems` verbatim: `[]`
- Operations executed / expected (`completion`): 30 / 30 (`complete.json` `executed` length 30)
- Relations evaluated / failed (`completion`): 208 / 0
- Reproduction count (`completion.reproduction.evaluated`): 30
- Press reference (`completion`): `k1e-s1-down-halfTarget`
- Refresh-record counts (`completion.recorder`):

| session | windows | calls | samples |
|---|---:|---:|---:|
| `disp-seed-a` | 33 | 179 | 220 |

- Failing operation: none. Log rows: 34 (33 with `"pass": true`, 0 with `"pass": false`, 1 plan row with no `pass`).

### display-b `t13d4-display-b`

Reproduces `disp-seed-b` and checks its twelve edges.

- Command: `node26 work/harness/launch_v12.mjs display-b t13d4-display-b --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity`
- Exit code: 0 (`childExit` 0)
- Duration: 33433 ms (`2026-11-25T00:48:59.723Z` to `2026-11-25T00:49:33.156Z`). Shell elapsed 33876 ms.
- `ok` / `valid` / `mode`: true / true / real
- `problems` verbatim: `[]`
- Operations executed / expected (`completion`): 30 / 30 (`complete.json` `executed` length 30)
- Relations evaluated / failed (`completion`): 208 / 0
- Reproduction count (`completion.reproduction.evaluated`): 30
- Press reference (`completion`): `k1e-s1-down-halfTarget`
- Refresh-record counts (`completion.recorder`):

| session | windows | calls | samples |
|---|---:|---:|---:|
| `disp-seed-b` | 33 | 179 | 220 |

- Failing operation: none. Log rows: 34 (33 with `"pass": true`, 0 with `"pass": false`, 1 plan row with no `pass`).

### display-k2 `t13d4-display-k2`

Reproduces `disp-k2` and checks its twelve edges.

- Command: `node26 work/harness/launch_v12.mjs display-k2 t13d4-display-k2 --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity`
- Exit code: 0 (`childExit` 0)
- Duration: 33811 ms (`2026-11-25T00:49:38.271Z` to `2026-11-25T00:50:12.082Z`). Shell elapsed 34253 ms.
- `ok` / `valid` / `mode`: true / true / real
- `problems` verbatim: `[]`
- Operations executed / expected (`completion`): 29 / 29 (`complete.json` `executed` length 29)
- Relations evaluated / failed (`completion`): 199 / 0
- Reproduction count (`completion.reproduction.evaluated`): 29
- Press reference (`completion`): `k1e-s1-down-halfTarget`
- Refresh-record counts (`completion.recorder`):

| session | windows | calls | samples |
|---|---:|---:|---:|
| `disp-k2` | 33 | 167 | 223 |

- Failing operation: none. Log rows: 33 (32 with `"pass": true`, 0 with `"pass": false`, 1 plan row with no `pass`).

### display-k1 `t13d4-display-k1`

Reproduces `disp-k1` (stock session) and checks its twelve edges.

- Command: `node26 work/harness/launch_v12.mjs display-k1 t13d4-display-k1 --freeze-sha 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb --identity t13d4-identity`
- Exit code: 0 (`childExit` 0)
- Duration: 26358 ms (`2026-11-25T00:50:16.361Z` to `2026-11-25T00:50:42.719Z`). Shell elapsed 26776 ms.
- `ok` / `valid` / `mode`: true / true / real
- `problems` verbatim: `[]`
- Operations executed / expected (`completion`): 23 / 23 (`complete.json` `executed` length 23)
- Relations evaluated / failed (`completion`): 151 / 0
- Reproduction count (`completion.reproduction.evaluated`): 23
- Press reference (`completion`): `k1e-s1-down-halfTarget`
- Refresh-record counts (`completion.recorder`):

| session | windows | calls | samples |
|---|---:|---:|---:|
| `disp-k1` | 33 | 165 | 223 |

- Failing operation: none. Log rows: 27 (26 with `"pass": true`, 0 with `"pass": false`, 1 plan row with no `pass`).

Identity seal (`completion.identity`, `OBSERVED-EMU`): sha256 `3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748`, 2884076 bytes, file `identity.json`, mode `real`.

### settle-late-return rows

`OBSERVED-EMU`. A row is a shot whose actual time differs from the predicted next-boundary time (`real_v9.mjs` writes `overNs` = actual − predicted). The identity session files and the display-process session files contain the same rows, in the same order, including `predicted` and `actual`. Each display-process `stdout.txt` repeats that session file. Identity `stdout.txt` is the four session lists in the order seed-a, seed-b, k2, k1. `log.jsonl` has none. Proof has none. Core sessions in the identity run have none.

#### `disp-seed-a` (20 rows; `overNs` `16682820` × 18, `33365640` × 2)

Same sequence in `work/out/t13d4-identity/session-disp-seed-a.jsonl`, `work/out/t13d4-display-a/session-disp-seed-a.jsonl`, and `work/out/t13d4-display-a.launch/stdout.txt`.

| op | predicted | actual | overNs |
|---|---:|---:|---:|
| `seed-a-e0` | 4856700620 | 4873383440 | 16682820 |
| `seed-a-e0` | 4906749080 | 4923431900 | 16682820 |
| `seed-a-e0` | 4956797540 | 4973480360 | 16682820 |
| `seed-a-e0` | 5006846000 | 5023528820 | 16682820 |
| `seed-a-e0` | 5056894460 | 5090260100 | 33365640 |
| `seed-a-e0` | 5123625740 | 5140308560 | 16682820 |
| `seed-a-e0` | 5173674200 | 5190357020 | 16682820 |
| `seed-a-e1` | 5373868040 | 5390550860 | 16682820 |
| `seed-a-e1` | 5423916500 | 5440599320 | 16682820 |
| `seed-a-e1` | 5473964960 | 5490647780 | 16682820 |
| `seed-a-e1` | 5524013420 | 5540696240 | 16682820 |
| `seed-a-e1` | 5574061880 | 5590744700 | 16682820 |
| `seed-a-e1` | 5624110340 | 5640793160 | 16682820 |
| `seed-a-e1` | 5674158800 | 5690841620 | 16682820 |
| `seed-a-e1` | 5724207260 | 5740890080 | 16682820 |
| `seed-a-e1` | 5774255720 | 5790938540 | 16682820 |
| `seed-a-e1` | 5824304180 | 5857669820 | 33365640 |
| `seed-a-e2` | 6274740320 | 6291423140 | 16682820 |
| `seed-a-e7` | 9461158940 | 9477841760 | 16682820 |
| `seed-a-e9` | 10562225060 | 10578907880 | 16682820 |

#### `disp-seed-b` (20 rows; `overNs` `16682820` × 18, `33365640` × 2)

Same sequence in `work/out/t13d4-identity/session-disp-seed-b.jsonl`, `work/out/t13d4-display-b/session-disp-seed-b.jsonl`, and `work/out/t13d4-display-b.launch/stdout.txt`.

| op | predicted | actual | overNs |
|---|---:|---:|---:|
| `seed-b-e0` | 4856700620 | 4873383440 | 16682820 |
| `seed-b-e0` | 4906749080 | 4923431900 | 16682820 |
| `seed-b-e0` | 4956797540 | 4973480360 | 16682820 |
| `seed-b-e0` | 5006846000 | 5023528820 | 16682820 |
| `seed-b-e0` | 5056894460 | 5090260100 | 33365640 |
| `seed-b-e0` | 5123625740 | 5140308560 | 16682820 |
| `seed-b-e0` | 5173674200 | 5190357020 | 16682820 |
| `seed-b-e1` | 5373868040 | 5390550860 | 16682820 |
| `seed-b-e1` | 5423916500 | 5440599320 | 16682820 |
| `seed-b-e1` | 5473964960 | 5490647780 | 16682820 |
| `seed-b-e1` | 5524013420 | 5540696240 | 16682820 |
| `seed-b-e1` | 5574061880 | 5590744700 | 16682820 |
| `seed-b-e1` | 5624110340 | 5640793160 | 16682820 |
| `seed-b-e1` | 5674158800 | 5690841620 | 16682820 |
| `seed-b-e1` | 5724207260 | 5740890080 | 16682820 |
| `seed-b-e1` | 5774255720 | 5790938540 | 16682820 |
| `seed-b-e1` | 5824304180 | 5857669820 | 33365640 |
| `seed-b-e2` | 6274740320 | 6291423140 | 16682820 |
| `seed-b-e7` | 9461158940 | 9477841760 | 16682820 |
| `seed-b-e9` | 10562225060 | 10578907880 | 16682820 |

#### `disp-k2` (19 rows; `overNs` `16682820` × 17, `33365640` × 2)

Same sequence in `work/out/t13d4-identity/session-disp-k2.jsonl`, `work/out/t13d4-display-k2/session-disp-k2.jsonl`, and `work/out/t13d4-display-k2.launch/stdout.txt`.

| op | predicted | actual | overNs |
|---|---:|---:|---:|
| `k2-e0` | 4856700620 | 4873383440 | 16682820 |
| `k2-e0` | 4906749080 | 4923431900 | 16682820 |
| `k2-e0` | 4956797540 | 4973480360 | 16682820 |
| `k2-e0` | 5006846000 | 5023528820 | 16682820 |
| `k2-e0` | 5056894460 | 5090260100 | 33365640 |
| `k2-e0` | 5123625740 | 5140308560 | 16682820 |
| `k2-e0` | 5173674200 | 5190357020 | 16682820 |
| `k2-e1` | 5373868040 | 5390550860 | 16682820 |
| `k2-e1` | 5423916500 | 5440599320 | 16682820 |
| `k2-e1` | 5473964960 | 5490647780 | 16682820 |
| `k2-e1` | 5524013420 | 5540696240 | 16682820 |
| `k2-e1` | 5574061880 | 5590744700 | 16682820 |
| `k2-e1` | 5624110340 | 5640793160 | 16682820 |
| `k2-e1` | 5674158800 | 5690841620 | 16682820 |
| `k2-e1` | 5724207260 | 5740890080 | 16682820 |
| `k2-e1` | 5774255720 | 5790938540 | 16682820 |
| `k2-e1` | 5824304180 | 5857669820 | 33365640 |
| `k2-e2` | 6274740320 | 6291423140 | 16682820 |
| `k2-e5` | 8343410000 | 8360092820 | 16682820 |

#### `disp-k1` (19 rows; `overNs` `16682820` × 17, `33365640` × 2)

Same sequence in `work/out/t13d4-identity/session-disp-k1.jsonl`, `work/out/t13d4-display-k1/session-disp-k1.jsonl`, and `work/out/t13d4-display-k1.launch/stdout.txt`.

| op | predicted | actual | overNs |
|---|---:|---:|---:|
| `k1-e0` | 4856700620 | 4873383440 | 16682820 |
| `k1-e0` | 4906749080 | 4923431900 | 16682820 |
| `k1-e0` | 4956797540 | 4973480360 | 16682820 |
| `k1-e0` | 5006846000 | 5023528820 | 16682820 |
| `k1-e0` | 5056894460 | 5090260100 | 33365640 |
| `k1-e0` | 5123625740 | 5140308560 | 16682820 |
| `k1-e0` | 5173674200 | 5190357020 | 16682820 |
| `k1-e1` | 5373868040 | 5390550860 | 16682820 |
| `k1-e1` | 5423916500 | 5440599320 | 16682820 |
| `k1-e1` | 5473964960 | 5490647780 | 16682820 |
| `k1-e1` | 5524013420 | 5540696240 | 16682820 |
| `k1-e1` | 5574061880 | 5590744700 | 16682820 |
| `k1-e1` | 5624110340 | 5640793160 | 16682820 |
| `k1-e1` | 5674158800 | 5690841620 | 16682820 |
| `k1-e1` | 5724207260 | 5740890080 | 16682820 |
| `k1-e1` | 5774255720 | 5790938540 | 16682820 |
| `k1-e1` | 5824304180 | 5857669820 | 33365640 |
| `k1-e2` | 6274740320 | 6291423140 | 16682820 |
| `k1-e5` | 8343410000 | 8360092820 | 16682820 |

### Largest actual sample time relative to t0

`OBSERVED-EMU`. For each edge, largest = max(`settle.times`) − `settle.t0` from `log.jsonl`. The twelve edge objects in each display-process log are JSON-equal to the same edges in `work/out/t13d4-identity/log.jsonl`, so one table per session covers both processes. Every `belowT0` count is 0.

#### `disp-seed-a`

| edge | samples | largest actual − t0 (ns) | boundNs | samples past bound |
|---|---:|---:|---:|---:|
| `seed-a-e0` | 10 | 583898700 | 599607940 | 0 |
| `seed-a-e1` | 11 | 567215880 | 599607940 | 0 |
| `seed-a-e2` | 16 | 567215880 | 599607940 | 0 |
| `seed-a-e3` | 17 | 583898700 | 599607940 | 0 |
| `seed-a-e4` | 17 | 583898700 | 599607940 | 0 |
| `seed-a-e5` | 16 | 583898700 | 599607940 | 0 |
| `seed-a-e6` | 17 | 567215880 | 599607940 | 0 |
| `seed-a-e7` | 17 | 583898700 | 599607940 | 0 |
| `seed-a-e8` | 17 | 583898700 | 599607940 | 0 |
| `seed-a-e9` | 16 | 567215880 | 599607940 | 0 |
| `seed-a-e10` | 16 | 567215880 | 599607940 | 0 |
| `seed-a-e11` | 16 | 567215880 | 599607940 | 0 |

#### `disp-seed-b`

| edge | samples | largest actual − t0 (ns) | boundNs | samples past bound |
|---|---:|---:|---:|---:|
| `seed-b-e0` | 10 | 583898700 | 599607940 | 0 |
| `seed-b-e1` | 11 | 567215880 | 599607940 | 0 |
| `seed-b-e2` | 16 | 567215880 | 599607940 | 0 |
| `seed-b-e3` | 17 | 583898700 | 599607940 | 0 |
| `seed-b-e4` | 17 | 583898700 | 599607940 | 0 |
| `seed-b-e5` | 16 | 583898700 | 599607940 | 0 |
| `seed-b-e6` | 17 | 567215880 | 599607940 | 0 |
| `seed-b-e7` | 17 | 583898700 | 599607940 | 0 |
| `seed-b-e8` | 17 | 583898700 | 599607940 | 0 |
| `seed-b-e9` | 16 | 567215880 | 599607940 | 0 |
| `seed-b-e10` | 16 | 567215880 | 599607940 | 0 |
| `seed-b-e11` | 16 | 567215880 | 599607940 | 0 |

#### `disp-k2`

| edge | samples | largest actual − t0 (ns) | boundNs | samples past bound |
|---|---:|---:|---:|---:|
| `k2-e0` | 10 | 583898700 | 599607940 | 0 |
| `k2-e1` | 11 | 567215880 | 599607940 | 0 |
| `k2-e2` | 16 | 567215880 | 599607940 | 0 |
| `k2-e3` | 17 | 567215880 | 599607940 | 0 |
| `k2-e4` | 16 | 567215880 | 599607940 | 0 |
| `k2-e5` | 17 | 583898700 | 599607940 | 0 |
| `k2-e6` | 17 | 583898700 | 599607940 | 0 |
| `k2-e7` | 17 | 583898700 | 599607940 | 0 |
| `k2-e8` | 17 | 583898700 | 599607940 | 0 |
| `k2-e9` | 17 | 583898700 | 599607940 | 0 |
| `k2-e10` | 17 | 583898700 | 599607940 | 0 |
| `k2-e11` | 17 | 583898700 | 599607940 | 0 |

#### `disp-k1`

| edge | samples | largest actual − t0 (ns) | boundNs | samples past bound |
|---|---:|---:|---:|---:|
| `k1-e0` | 10 | 583898700 | 599607940 | 0 |
| `k1-e1` | 11 | 567215880 | 599607940 | 0 |
| `k1-e2` | 16 | 567215880 | 599607940 | 0 |
| `k1-e3` | 17 | 567215880 | 599607940 | 0 |
| `k1-e4` | 16 | 567215880 | 599607940 | 0 |
| `k1-e5` | 17 | 583898700 | 599607940 | 0 |
| `k1-e6` | 17 | 583898700 | 599607940 | 0 |
| `k1-e7` | 17 | 583898700 | 599607940 | 0 |
| `k1-e8` | 17 | 583898700 | 599607940 | 0 |
| `k1-e9` | 17 | 583898700 | 599607940 | 0 |
| `k1-e10` | 17 | 583898700 | 599607940 | 0 |
| `k1-e11` | 17 | 583898700 | 599607940 | 0 |

### display-a owner-2 target records

`OBSERVED-EMU` from `work/out/t13d4-display-a/log.jsonl`. The same five objects in `work/out/t13d4-identity/log.jsonl` are JSON-equal. Edges 2, 5, and 8 are the takeover edges. Edges 9 and 10 are the held edges.

| edge | relation source | observed `after.target` | expected | pass | problems |
|---|---|---|---|---|---|
| `seed-a-e2` | `literal:owner 2 takeover (stock writer record)` | `[17,2,3,0,3,0,3,0,0,0]` | `[17,2,3,0,3,0,3,0,0,0]` | true | `[]` |
| `seed-a-e5` | `literal:owner 2 takeover (stock writer record)` | `[17,2,3,0,3,0,3,0,0,0]` | `[17,2,3,0,3,0,3,0,0,0]` | true | `[]` |
| `seed-a-e8` | `literal:owner 2 takeover (stock writer record)` | `[17,2,3,0,3,0,3,0,0,0]` | `[17,2,3,0,3,0,3,0,0,0]` | true | `[]` |
| `seed-a-e9` | `literal:owner 2 held (stock reconcile record; T9d)` | `[17,2,3,0,1,0,1,0,0,0]` | `[17,2,3,0,1,0,1,0,0,0]` | true | `[]` |
| `seed-a-e10` | `literal:owner 2 held (stock reconcile record; T9d)` | `[17,2,3,0,1,0,1,0,0,0]` | `[17,2,3,0,1,0,1,0,0,0]` | true | `[]` |

`INFERRED` The expected column equals the observed column because each row has `"pass": true` and `"problems": []`. `exec_v6.mjs` records a failed `eq` in `problems`, and `relations_v4.mjs` stores a separate want value only on that failure. The source string is the string that judged the edge.

### Refresh records

`OBSERVED-EMU`. Counts below are parsed from `refresh-<session>.jsonl` and match `completion.recorder` and the file `kind: end` row. In-window calls are the calls stored on `kind: window` rows. Null returns are calls with `ret == null` (in-window, outside, and orphan). The display-process file sha256 equals the identity file sha256 for that session, so the table is one row per session and both paths apply.

| session | role | windows | in-window calls | outside `frame` | outside `assert` | outside other | orphans | null returns | samples |
|---|---|---:|---:|---:|---:|---|---:|---:|---:|
| `disp-seed-a` | AF-ON seeded A | 33 | 179 | 40339 | 1 | `seed` 996 | 0 | 0 | 220 |
| `disp-seed-b` | AF-ON seeded B | 33 | 179 | 40333 | 1 | `seed` 996 | 0 | 0 | 220 |
| `disp-k2` | AF-ON K2 | 33 | 167 | 40304 | 989 | `link` 996 | 0 | 0 | 223 |
| `disp-k1` | stock K1 | 33 | 165 | 40039 | 989 | `link` 996 | 0 | 0 | 223 |

Outside categories present: `frame`, `assert`, `seed`, `link`. Counts of `setup`, `boot`, and `watch` are 0. Every in-window call has category `refresh`. Orphan rows are 0, so there is no uncategorised call. Null returns are 0 in every class. Refused-return rows are 0.

Refresh file sha256 (`OBSERVED-EMU`):

- `disp-seed-a`: `b954b8ef7e39b062ae0564ae7c5e4c0c9e94d2efcc5b58e55562dcecb92129dd` (5486068 bytes), paths `work/out/t13d4-identity/refresh-disp-seed-a.jsonl` and `work/out/t13d4-display-a/refresh-disp-seed-a.jsonl`
- `disp-seed-b`: `27502f6535d25ea95e7312fa4c1414c5747ccd80763b038f61f833e2f5643cb5` (5485161 bytes), paths `work/out/t13d4-identity/refresh-disp-seed-b.jsonl` and `work/out/t13d4-display-b/refresh-disp-seed-b.jsonl`
- `disp-k2`: `04dbe62c5b065a03ba9340855fec793359086eeea53dd79c153ec673a5182141` (5610309 bytes), paths `work/out/t13d4-identity/refresh-disp-k2.jsonl` and `work/out/t13d4-display-k2/refresh-disp-k2.jsonl`
- `disp-k1`: `ec956634ad903d550106c4af58fb9ee94168219ca4c4c41d9874114450eb68a0` (5580278 bytes), paths `work/out/t13d4-identity/refresh-disp-k1.jsonl` and `work/out/t13d4-display-k1/refresh-disp-k1.jsonl`

### Frame-category calls for keys `0x1dd1`, `0x1e01`, and `0x1e71`

`OBSERVED-EMU`. Counted only where `kind` is `outside` and `category` is `frame`. `back` is the return site. `disp-k1` is in the last column.

| key | disp-seed-a | disp-seed-b | disp-k2 | disp-k1 (stock) |
|---|---|---|---|---|
| `0x1dd1` | 38; backs `0x609b3c99`, `0x609b3caa` | 38; backs `0x609b3c99`, `0x609b3caa` | 32; backs `0x609b3c99`, `0x609b3caa` | 0; backs (none) |
| `0x1e01` | 31; backs `0x609b3cee`, `0x60a8f789` | 31; backs `0x609b3cee`, `0x60a8f789` | 28; backs `0x609b3cee`, `0x60a8f789` | 0; backs (none) |
| `0x1e71` | 45; backs `0x6041a202`, `0x60a8f15f` | 45; backs `0x6041a202`, `0x60a8f15f` | 45; backs `0x6041a202`, `0x60a8f15f` | 38; backs `0x6041a202` |

Other `frame` calls, keys other than those three (`OBSERVED-EMU`): seed-a 40225, seed-b 40219, k2 40199, k1 40001. Those keys are counted and not listed one by one.

Distinct `back` values:

- `0x1dd1` on the three AF-ON sessions: `0x609b3c99`, `0x609b3caa`. On `disp-k1`: none.
- `0x1e01` on the three AF-ON sessions: `0x609b3cee`, `0x60a8f789`. On `disp-k1`: none.
- `0x1e71` on the three AF-ON sessions: `0x6041a202`, `0x60a8f15f`. On `disp-k1`: `0x6041a202` only.

9. **New versus previously established:**

1. New. These six `t13d4-*` real runs, their exit records, sample times, late-return rows, owner-2 target bytes, and refresh counts.
2. The brief states that the third run failed the session-end recorder check `disp-seed-a-refresh`. This run's recorder counts have orphans 0 and null returns 0, and each display session's refresh log row is among the passing rows (`OBSERVED-EMU` for this run).

10. **Remaining uncertainties.**

1. `settle-late-return` records a shot later than the predicted boundary. This report lists `predicted`, `actual`, and `overNs` and does not assign a further cause. The deadline comparison is separate: every sample stays within `t0 + boundNs`.
2. The identity run and the later display processes produced the same absolute `predicted` and `actual` lab times on these rows. The report records that equality.
3. Frame calls on keys other than `0x1dd1`, `0x1e01`, and `0x1e71` are counted above and not itemised.

11. **Recommended next actions.**

Review this run's `exit.json` records and the tables in §8 against the v12 harness that was accepted as code.

12. **Deviations from the brief.**

The six launcher processes were started once each, in order, and none was interrupted or repeated. A local counting script was used to hash `work/out` and to total the records, and that script's extra files were removed after `work/result.md` and `work/evidence-manifest.json` were written. No file under `work/harness/`, `work/freeze/`, `om-emu/`, or `inputs/` was edited.
