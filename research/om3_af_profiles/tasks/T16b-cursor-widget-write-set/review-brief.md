# T16b review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*` and `work/evidence-manifest.json`, and
the sources they cite.

Check:
1. **Rules and the cap.** No OM-Emu, harness or `ref` file changed; Ghidra was read-only. At most eight emulator
   starts; session opens and dry imports counted separately; raw captures kept. Native inputs and passthrough
   instrumentation only, apart from question 4's labelled seed.
2. **Hashes.** Recompute the manifest hashes, including the brief and every compared source.
3. **The handler trace.** The `0x8003` dispatch, the binding reads and every write path follow from the cited
   addresses. Is the claimed completeness justified? Are unbounded indirect calls named?
4. **The storage address and the watch.** Is the address right, and did the watch cover every write to the 32 bytes for
   the stated window? If a substitute was used, is what it leaves unwatched stated?
5. **The routes.** Each screen claimed was reached by the stated inputs (screenshots), including the Partial Color route
   in the seeded trial.
6. **The trial.** It starts from an absent NVRAM file, writes only the stated seed, and reports the words and decode
   faithfully.
7. **The conclusion.** Which paths are bounded, which stay open, and whether any can write an unnamed `0x5b82` word.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.
