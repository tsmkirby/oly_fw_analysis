# T18 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Rules and the cap.** No OM-Emu, harness or `ref` file changed; Ghidra was read-only. At most eight emulator
   starts; session opens and dry imports counted separately; four raw files per start, exit files well formed. Stock
   controls built as run-11's `zoneK1eSession` without the hook, with every setup write (including `session_v5.mjs`
   §H construction) listed; candidate sessions used `afon_hooks_v14` unchanged; instrumentation passthrough only;
   every other write labelled.
2. **Hashes.** Recompute the manifest hashes, including the brief and every compared source.
3. **The calls.** Counts, keys, return addresses, callers, values and the hook's answer for each outside-window read
   follow from the records, and the comparison with T13d run 4 is like for like.
4. **The code.** Each return address maps to the cited function, and what it does with the value follows from the
   cited addresses. Is the stock/AF-ON branch identified, or left open?
5. **The effect trial.** The size change was made by native inputs; each read's value is reported as profile or live
   faithfully; the claims about what reaches the consumer bytes, a setter or the frame follow from the records.
6. **The availability trial.** Native inputs only; the press, release, half-press and decode are reported faithfully.
7. **The conclusion.** "Harmless" or "differs" is supported, and listed choices follow from it.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.

## Round 2

Read your previous review (`audit/previous-review.md`, from `run-20261130-093403-review`) and the brief's §4. Check the
cap (at most five further starts) and the r2 records; each of the five §8 corrections; that run 1's records are
unchanged apart from `result.md`, `out/reads.md`, `out/avail.md`, the manifest and its script; and recompute the hashes.
Give a fresh verdict on the corrected result.
