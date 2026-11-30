# T18: AF-ON reads of the target/display keys outside the refresh windows, and a profile zone made unavailable (static, emulator trace, trial)

Agent: Grok 4.7 High · Coordinator: Opus 5.5 · Reviewer: Codex Sol (gpt-6.2-sol)
Brief version: 2026-11-30 · Workspace: `om-emu\` (pinned OM-Emu), `ref\` (research tree), `inputs\`, `projects\` (Ghidra)

## 0. Context and rules

**Why this task exists.** T13d run 4 found that in AF-ON display sessions the firmware calls the settings getter for
`0x1dd1` and `0x1e01` outside the screen-refresh windows (38/31, 38/31, 32/28 calls), while the stock K1 display session
makes no such calls. All four sessions read `0x1e71`. The owner's rule "Record, don't fail" (T13h `decision-owner.md`)
keeps these calls under category `frame`, so they never failed a run, but nobody has identified them. The suggested cause,
unverified, is that the stock writer runs for AF-ON outside the refresh function and the hook's writer window answers
these keys. T17 showed the profile keeps the custom size captured at save while live `0x1dd1` may differ: if these reads
see live values, the AF-ON frame or press could take a size the profile does not hold. T17 also left open what the
AF-ON press does when the profile's custom zone has been made unavailable in `0x5a11`.

Read these first:
- `ref\tasks\T13d-display-proof\decision-run4.md` and its run `run-20261124-192825\` (the `frame` records, the per-session
  counts, the scripts);
- `ref\tasks\T13h-refresh-record-diagnosis\decision.md` and `decision-owner.md`;
- `ref\tasks\T17-custom-zones-and-step\decision.md` and its run `run-20261130-052016\` (`work\scripts\r2.mjs`, which you may
  adapt, and `work\out\r2\`);
- `ref\tasks\T8d-afon-target-record-reconcile\decision.md` (the writer and its fields);
- the run-11 harness `ref\tasks\T15-afon-persistence-stage\run-20261129-113702\work\harness\`: `plan_v15.mjs`,
  `afon_hooks_v14.mjs` (the writer window, `LAYOUT`, getters and setters), `refresh_v5.mjs`, `codec_v3.mjs`,
  `session_v5.mjs`, `real_v24.mjs`; you may import these read-only.

**Rules.**
- **Emulator only.** No hardware. Do not modify OM-Emu, any harness file, or anything under `ref\`. Write your own
  scripts under `work\scripts\`.
- **Ghidra is read-only** (`-readOnly -noanalysis`, via the launcher).
- **At most eight emulator process starts in total**, counting every start, including failed imports and
  wrong-argument runs. Count session opens separately. List dry imports separately, each with its own raw capture.
  - Keep a ledger in `work\out\cmd\ledger.md`, with each attempt's files kept apart and never overwritten.
  - For each start save the command, stdout, stderr and the exit status from the same shell as four separate raw
    files. Do not reassemble or re-encode them. Check the exit-status file is well formed before moving on.
  - Use `node26` by name.
- **Stock controls** are built as run-11's `zoneK1eSession` (and T17 r2 start 05) builds them, without the candidate
  hook. List every direct setup write, **including the inherited `session_v5.mjs` §H construction writes** (descriptor,
  binding, table and directory redirects, lookup buckets), in `work\out\setup-writes.md`. **Candidate sessions** use
  the run-11 hook (`afon_hooks_v14`) unchanged. Label every other write as a trial write, with its reason.
- **Instrumentation** must be passthrough: it may record, never change a return. Record each getter's return value on
  every path (T13h correction 2), and do not wrap the shared `h.finish`.
- **Labels.** Use only `OBSERVED-EMU`, `STATIC` (file and line, or address), and `INFERRED`.
- **Manifest.** Hash every compared source you used, and the brief you ran on.

## 1. Questions

1. **The calls** (`OBSERVED-EMU`). Reproduce T13d run 4's AF-ON display session and the stock K1 display session (or
   the run-11 equivalents), and record every getter call to `0x1dd1`, `0x1e01` and `0x1e71` outside a refresh window:
   key, index, return address, the caller two levels up, the edge or op, the value returned, and whether the hook
   answered it (writer window, mirror, or passthrough to live). Give counts per session against T13d's.
2. **The code** (`STATIC`). Map each distinct return address to its function. Is it the stock AF target writer that
   T8d describes, the AF frame drawing, or something else? What does the function do with the value it reads (where it
   is stored, what it feeds)? Why does stock K1 not reach it: what branches on AF-ON state?
3. **The effect** (`OBSERVED-EMU`, trial). Make live and profile differ: store an AF-ON profile on C3 (size 3×3), then
   change the stock C3 size to a different value (T17 r2 start 03's route). Press AF-ON, release, half-press. For each
   outside-window read report whether it returned the profile's size or the live size, and whether any value read
   reaches the published consumer bytes, a setter, or the drawn AF frame (screenshot). Compare with T17 r2's press bytes.
4. **An unavailable profile zone** (trial). With the AF-ON profile on C3, disable C3 in the stock availability menu
   (`0x5a11[7]` = 0, native inputs). Report what the stock shooting zone does if it was C3, and what the AF-ON press,
   release and half-press publish, and whether the record still decodes to C3. Then re-enable C3 and press again.
5. **Conclusion.** Are the outside-window reads harmless for the profile (they read what the profile holds, or their
   values never reach a published or stored field)? If not, say what differs and where. Say what the AF-ON press does
   with an unavailable zone, against stock. List any design or hook choices this leaves; take none.

## 2. Records

- `work\result.md`, in the structure of `templates\result.md`.
- `work\out\reads.md` (questions 1–3, 5), `work\out\avail.md` (question 4), `work\out\screens\` (a screenshot per
  navigation step), `work\out\setup-writes.md`, `work\out\cmd\`.
- `work\evidence-manifest.json`.

## 3. Out of scope

Changing the hook, the codec, the plan, the harness or the recorder rule; any acceptance decision or design choice;
hardware.

## 4. Correction round (Opus, after Sol's review `run-20261130-093403-review`: REJECT)

Read Sol's review `ref/tasks/T18-afon-outside-window-reads/run-20261130-093403-review/review.md` first. Keep run 1's records;
write new records under `work/out/r2/` and do not overwrite earlier files. The §0 rules still hold, with these changes:
- **At most five further emulator process starts** in this round, counted as §0 says.
- **Keep every script revision** used for a recorded start (copy before changing it; name the copy after the start).

Make Sol's required corrections (review §8):
1. **The controls.** Keep the unpatched K1 display session as the T13d comparator. Add the hook-free run-11 K1e control
   (`zoneK1eSession`, as T17 r2 start 05) for the availability comparison: stock with C3 selected, then C3 disabled by
   native OK, then re-enabled, reporting the live zone and S1-down consumer bytes at each step. List its inherited
   `session_v5.mjs` §H writes, the `0x120b` matrix override and every other direct setup write in
   `work/out/r2/setup-writes.md`. Label the candidate size edit as native use of the stock menu in the overlay session.
2. **Per-edge captures.** In both trials (size and availability) capture **AF-ON down** (held), **AF-ON up**, and
   **S1 down** separately: consumer bytes (decimal) and a screenshot at each edge. Reconcile them with run 1's
   `19,0,7,0,3,0,3,0,0,0` writer events. Compare down with down against T17 (noting the saved position differs).
   Keep run 1's post-pair snapshots described under their actual timing.
3. **Setters.** Record setters with instrumentation that survives the candidate hook's installation and does not change
   its behaviour (for example by observing at the setter's return or reading the hook's own setter log). Classify each
   read value against the live and mirror bytes **at that read**, not at press time.
4. **Static.** Complete the data flow for the wrapper `0x6041a1f9`, the overlay reader and the converter through its
   dimension stores; correct claim 5's addresses (Sol §4 item 5). Mark the `0x60a8f608` caller as derived from the
   static call site. State the `0xa33f2cea == 1` guard (T14) for the stock writer call and leave its session-specific
   cause open.
5. **Records.** Add the omitted compared-source hashes (T13d run-4 result and raw refresh traces, both T13h decisions,
   the T17 r2 script, size record and C3 press samples). Record attempt 00's missing exit as an unrecoverable capture
   gap. Limit the conclusion to the demonstrated consumer writes and snapshots, and list the open availability choices
   without choosing one.

Update `work/result.md`, `work/out/reads.md` and `work/out/avail.md` in place for the corrected claims, citing r2 records.
