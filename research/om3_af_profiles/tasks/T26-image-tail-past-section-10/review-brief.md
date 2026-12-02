# T26 review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work/result.md`, `work/out/*`, `work/scripts/*`, `work/evidence-manifest.json`, the audit
files, and the sources they cite (the decoded image, the T22/T23 decisions, Ghidra outputs).

Check:
1. **Rules.** Static only (no emulator start); Ghidra read-only; `ref` unchanged; manifest complete.
2. **Hashes.** Recompute the manifest, including the brief.
3. **The tail block (Q1).** The content and any readers of `0x61aad000`–`0x61aaddc0` follow from the bytes and the
   references found; absence claims state the search that supports them.
4. **Runtime range (Q2).** Every listed reference into `0x61aa4800`–`0x62020fe0` is real; the bss, heap and pool
   ranges are supported; the search's limits (computed addresses, DMA, the secondary CPU) are stated.
5. **Section 10 and the loader (Q3).** The end immediate, lengths and checks follow from the loader code; dependants of
   the end are supported or bounded.
6. **Flash execution (Q4) and the updater (Q5).** Claims follow from the code and archived records; unknowns are marked.
7. **The conclusion** separates established, likely and unknown for each route, and takes no decision.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.

## Round 2

Read your previous review (`audit/previous-review.md`, from `run-20261202-000529-review`) and the brief's §4. Check each
of the five corrections and the §5 contradictions; that run 1's records are unchanged apart from `result.md` and the
manifest; and recompute the hashes. Give a fresh verdict on the corrected result.
Also check that the round stayed static.
