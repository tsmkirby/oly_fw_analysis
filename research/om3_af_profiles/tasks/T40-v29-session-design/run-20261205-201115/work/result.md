# T40 result

1. **Task identifier and brief version used:** T40-v29-session-design, brief version 2026-12-05 (`brief.md`).

2. **Research baseline used:** `ref/tasks/T30-v29-harness/v29/SESSIONS.md` (draft 1) and `PLAN.md` (v2). The v29 build: `plan_v16.mjs`, `gate_v17.mjs`, `exec_v23.mjs`, `real_v25.mjs`, `relations_t29_v1.mjs`, `afon_hooks_v15.mjs`, and the `mk_*.cjs` generators. `session_v6.mjs`, `codec_v4.mjs`. Sealed T15 pieces used for the run-4 comparison and the capture: `state_v1.mjs`, `afon_hooks_v14.mjs` (settle wrapper), `relations_t15_v10.mjs` (v3 source strings), `predicates_v3.mjs`, `table_v2.mjs`, `fixtures/references_v2.json`, `make_freeze_v28.mjs`, `lib_valid_t9d.mjs` (display edges), `pose.mjs`. OM-Emu `play.mjs`, `nav.mjs`, `camapp.mjs`, `menuwalk.mjs`. Decisions T34, T38, T39. No container, main image, resource 0106, or OM-Emu patch was read. This brief is static and names none of them as inputs. Their hashes were not verified.

3. **Work performed:** Read the brief and the files in section 2. Compared each §3 session with `plan_v16` / `gate_v17` / `real_v25`, each §1 `v29Check` with the fields `exec_v23` actually has and with `applyQuickMoves`, each `ref:` with the §4 order, §5.2 with `play.mjs` `key` and with the v15 settle wrapper, and the v23/v25/v29 relation edits with `compareRun4` and the nine session ids. Wrote the five notes under `work/out/`. Hashed every file read and every output with `node26 work/scripts/hash-manifest.mjs`. No emulator, no Ghidra, no harness run.

4. **Files examined:** The files in section 2. No disassembly and no addresses beyond the addresses those files already name.

5. **Files created:** `work/result.md`, `work/out/expressibility.md`, `work/out/checks.md`, `work/out/refs.md`, `work/out/settle.md`, `work/out/run4.md`, `work/scripts/hash-manifest.mjs`, `work/evidence-manifest.json`. The manifest lists every created file except itself.

6. **Findings:**

   1. `STATIC` `v29Check` is not an op key (`plan_v16.mjs:541-548`). `exec_v23.mjs` does not call `judgeV29`. The only v29 judgement that runs is `sdcafCheck` (`exec_v23.mjs:281-288`). None of the twelve §1 kinds can be written or evaluated.

   2. `STATIC` The standard zone and point are `set` of `0x99a1[b]`, `0x84d1[0]`, `0x88b2[0]`, and `0x5962[b]`. All four are live slots (`state_v1.mjs:6-17`). Kind 2 is All (`afon_hooks_v15.mjs:825`, `plan_v16.mjs:277`). The setter is passed through while the editor flag is not 1 (`afon_hooks_v15.mjs:575-576`).

   3. `STATIC` `0x2c` and `0x3b69` can be passed to the same setter. They are not live slots. The read-back is `qmRec.cells.c2c` and `c3b69`, and only on a `spec.v29` session (`real_v25.mjs:523-531`). `0x0cac` is the donor string id of the title "EVF Auto Switch" (`session_v6.mjs:441`). No capture reads it. The lab's EVF auto-switch property is 1947 (`play.mjs:179`).

   4. `STATIC` A `pose` op does not settle (`pose.mjs:120-124`). The next key may follow it with no plan op between them, provided that pose op does not set `refreshAfter`. `endPose` only clears the pose-copy flag (`predicates_v3.mjs:28`). `applyQuickMoves` then calls `refresh()` before `bank()`, and `bank()` reads the pose word live (`afon_hooks_v15.mjs:432-439`, `876-877`).

   5. `STATIC` `screenText` copies drawn texts on a persistence session (`real_v25.mjs:452`, `session_v6.mjs:542-556`). The chooser title hook rewrites the chooser word when `linkRow` and `linkText` are set (`session_v6.mjs:415-425`) and does not write `titleLog` into the capture. `saveTitle` / `saveRow` / `saveScreen` are the judgements that read `texts`. There is no text kind among the §1 checks.

   6. `STATIC` A move is logged on the arrow-down settle, because `key` settles before it returns (`play.mjs:1578`, `1787`, `1796`) and the wrapper applies pending before that return (`afon_hooks_v15.mjs:708-718`). §1 names the up op, or a `settle` op, as the op whose log contains the move. A check placed there sees no move event.

   7. `STATIC` The grid is 39 by 27. A step off that grid logs `edge` with the current `pos` and does not move (`afon_hooks_v15.mjs:900`). A step that stays on the grid is clamped to columns 1..37 and rows 1..25 for a preset, and to the full grid for zones 6–9 (`893-901`). If the clamp leaves `pos` unchanged, the function returns with no event (`904`). A linked move uses the live `0x5871` step even when the standard zone is 6–9 (`887-892`). The drop field is `why`.

   8. `INFERRED` `move`, `moveLinked`, `edge`, `skip`, and `stored` fail closed when their event is missing. `noMove` without a `drop` passes when the op never logged a move. `linkPub` passes for an unlinked press when the own point already publishes the stock target. `linkAll` has no named session. `epoch` and `reloadDrop` fail on the sequences in §3, because the queue is empty by the time the later settle runs. Detail: `work/out/checks.md`.

   9. `STATIC` `ref:self`, `linkAll`, `v-p-new-open`, and the page-27 baseline do not name an earlier §4 session and an op. The stock-prefix sessions are earlier than the candidates only as a heading. The candidate order is not a list. `nvramFrom` orders `v-p-open` and `v-p-v3-open` inside a plan. `persistCheck` cannot carry `link` or `version` (`plan_v16.mjs:552`), which is what those opens need. Detail: `work/out/refs.md`.

   10. `STATIC` Every posted key edge settles inside `PlaySession.key`, through `push_group`, `g4_set`, or `inject` (`play.mjs:1578`, `1787`, `1796`). `keymap` returns a null index (`play.mjs:1605`), so `nav.mjs` `event` (`297`) is not called from `key`. `idleMs: 0` does not batch edges (`gate_v17.mjs:96`). `set`, `plantRecord`, `mode`, `mirror`, `flip`, and `pose` do not settle. Detail: `work/out/settle.md`.

   11. `INFERRED` `earlier-hold` and `hold-ended` are not reached by the §3 key sequences. The press is applied in the same settle that queues it, while the owner is still 2. Epoch increments when the owner leaves 2, and that same settle clears pending as `hold-ended` before the `earlier-hold` filter (`afon_hooks_v15.mjs:703`, `713-717`). `record-reloaded` is the same shape once the arrow down has already applied. §5.2 records only the epoch case as a boundary. `test_v30` is not a file under `ref/tasks/T30-v29-harness`.

   12. `STATIC` For the nine run-4 sessions, `qmrec`, `qmMark`, `sdcaf`, `bindAfon`, and the extra getter reads are off (`exec_v23.mjs:204`, `281-288`; `real_v25.mjs:154-155`, `312`, `523`). The subject source string stays `literal:0 (0x1e71[0])`. The v4 relation strings are on persistence judgements (`relations_t29_v1.mjs:212-218` and the `codec v4` lines). The nine are not persistence sessions (`plan_v16.mjs:494`, `510`).

   13. `INFERRED` Hooked T15 persistence sessions that store write codec v4 (`codec_v4.mjs:140`, `166`; `afon_hooks_v15.mjs:386-387`). Their `cells5b82` rows and their log relation sources change relative to the sealed v3 strings (`relations_t15_v10.mjs:206`). `compareRun4` does not read those sessions. Among the nine, `candidate`, `zcand`, and the three hooked display sessions install `afon_hooks_v15` anyway (`real_v25.mjs:310`). Their keys do not meet the arrow claim (`lib_valid_t9d.mjs:11-15`; `table_v2.mjs:38-39`; `plan_v16.mjs:322`). The new observe on `0x600460ff` (`afon_hooks_v15.mjs:865`) is still installed, and late-return rows and refresh files are part of the comparison (`exec_v23.mjs:82-99`). The nine are not shown identical by this reading. Detail: `work/out/run4.md`.

7. **Evidence for each claim:** Findings 1–7 and 9–10 and 12 cite the lines in the finding. Findings 8, 11, and 13 are the conclusions in `work/out/checks.md`, `work/out/settle.md`, and `work/out/run4.md`. Hashes of every file read are in `work/evidence-manifest.json`.

8. **Tests and outcomes:** BOUNDARY. No harness test, no emulator, no freeze, no seal. The brief forbids those runs. Nothing here is a pass or a fail of R1–R14.

9. **New versus previously established:** Findings 1, 6, 7, and 11 are new against `SESSIONS.md` draft 1. Finding 2 confirms the live map and the T38 linked-move policy for a preset standard zone, and records that a linked custom zone uses the live step. Finding 10 confirms §5.2's conclusion that a key edge settles, and records that `event()` is not the call `key` makes. Finding 12 confirms the T38 decision's gate (v29-only records, sdcaf only on v29 ops, extra reads and `bindAfon` only for `spec.v29`). Finding 13 confirms the T38 decision's v4 cascade and limits the "rows identical" claim to the nine's relation sources and to the quick-move write path. No claim contradicts a T15 run decision about behaviour that was actually run.

10. **Remaining uncertainties.** Whether the setter `0x60063431` stores `0x2c` and `0x3b69` so that the getter returns 1. Whether a preset's second outward hold ever logs `edge` for a step larger than 1. Whether the new observe on `0x600460ff` changes a display session's late-return row or refresh file. Whether `MenuWalk.read` includes the chooser title and the two-line help after the title hook. The numeric zone ids for Single, Small, Cross, Mid, and Large, which are not in `plan_v16.mjs`. What `v-p-new-open` loads.

11. **Recommended next actions.** No decision is taken. In the order the gaps block a session:

    1. Add `v29Check` to the op keys and call one judge from `exec_v23` with `before`, `after`, `q`, and the earlier identity rows. Keep expected `to`, `step`, `zone`, `link`, and `version` as literals or as the judge's own grid. Compare them to the event. Do not copy the expected value out of the event.
    2. Put each move, skip, and claim check on the arrow-down op. The up op's `qm` slice starts after the move has been applied.
    3. For preset edges, treat the first hold's `move.to` as the stop (columns 1 and 37, rows 1 and 25). Treat a second hold that logs nothing as that stop holding. Keep `edge` for the C1 step that leaves 39×27.
    4. Keep `earlier-hold`, `hold-ended` across a key boundary, and `record-reloaded` as scripted settles. §5.2 already calls the epoch case a boundary. The reload sequence in §3 has the same empty queue. `test_v30` is not in this tree.
    5. State that a linked custom zone moves by the live `0x5871` step. The code does that (`afon_hooks_v15.mjs:887-892`). Single, as a preset, already matches the "standard zone's step" sentence.
    6. Name every ref as a session id and an op id. List the candidate order. Mark every stock control that must be `v29` so `qmrec` exists. Allow `link` and `version` on `persistCheck`. Give `v-p-new-open` an `nvramFrom`.
    7. Read the EVF auto-switch value from the settings id the row actually writes. `0x0cac` is a title string. Record `linkMap`'s returned word if R14 needs it. Record `0x90a1` only if R12 still wants it; `sdcafCheck` does not read it. Add a text compare that ignores page 27's row id `0x3D70`.
    8. Leave the nine run-4 sessions' capture and their relation sources as they are. Accept that hooked T15 persistence sessions change `cells5b82` and the codec source strings, and that this is outside `compareRun4`. Before trusting the nine, compare their late-return rows and the four refresh files, because v15 observes `0x600460ff` on the hooked members.

12. **Deviations from the brief:** none.
