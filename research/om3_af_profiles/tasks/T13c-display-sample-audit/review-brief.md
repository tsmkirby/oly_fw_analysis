# T13c review brief (Codex Sol, read-only)

Read `TASK.md`, `brief.md`, `work\result.md`, `work\out\call-chains.md`, `work\evidence-manifest.json`, and the
OM-Emu and harness sources they cite. Your T13 reviews `ref\tasks\T13-afon-harness-opus\run-20261120-231437-review\review.md`
and `run-20261120-232617-review\review.md` are the context.

Check:
1. Every file:line citation matches the source (recompute hashes for the files in the manifest).
2. Each call chain is complete; no step that executes, advances time or delivers events is missed.
3. The answer to question 2 (passive sample) and question 4 (getter discriminator) follows from the cited code;
   any residual mutation is correctly assessed.
4. The conclusion letter is justified; labels are honest.

Rules: read-only; PowerShell; do not run OM-Emu, Node, Ghidra or Java. Verdict in the structure of
`templates\review.md`: ACCEPT, ACCEPT-WITH-CORRECTIONS (numbered), or REJECT.

## Correction round

Also read `brief.md` §4 and your previous review (`audit\previous-review.md`). Review `work\result-v2.md` and
`work\out\call-chains-v2.md`. For each of your five required corrections report DONE / NOT DONE / WRONG, and judge
whether conclusion (a) and the getter discriminator stand.
