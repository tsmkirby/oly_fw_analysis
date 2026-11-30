# T16 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Rules and the cap.**
   - No OM-Emu, harness or `ref` file changed; Ghidra was read-only. There were at most eight emulator starts.
   - The ledger lists every start and each dry import, with its own capture, and the shell-capture account is stated.
   - Only native inputs reached and operated the editors. Instrumentation was passthrough, apart from question 4's
     labelled seed write. No setter call or cell write stands in for an editor.
2. **Hashes.** Recompute the manifest hashes.
3. **The static map.** The screens, handlers, value encoding and routes for UI ids 2017, 2031 and 2034 follow from the
   cited addresses and are labelled correctly.
4. **The routes.** Each editor claimed as reached was reached by the stated inputs; the screenshots show the route. For
   any editor not reached, the stated stopping point and its cause are supported.
5. **The write sets.** The recorded writes are complete for each stated window, including span copies and whole-key
   defaults, and the conclusion about which indices each editor touches follows from them. The second-session reads are
   reported faithfully.
6. **The profile trial.** It starts clean and writes only the stated seed. The unnamed cells and the `codec_v3` decode
   are reported faithfully at every step and in the second session.
7. **What it establishes** for the AF-ON profile's safety, and what stays open.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.

## Round 2: the report correction (report only)

Your previous review is `audit/previous-review.md` (`run-20261129-223508-review`) (REJECT, four required corrections).
`brief.md` §4 is the correction round. Check:
1. Only `work/result.md`, `work/out/editors.md`, `work/out/cmd/ledger.md` and `work/evidence-manifest.json` changed,
   and no emulator, Ghidra or probe process ran.
2. Each of your four required corrections is made, faithfully to the records.
3. The manifest hashes match, and the added sources are listed.
4. What T16 establishes, and what stays open, is now stated correctly.

Verdict: ACCEPT, ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
