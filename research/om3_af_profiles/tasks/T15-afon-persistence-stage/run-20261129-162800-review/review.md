# T15 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT. The report satisfies the eight requirements in brief §4. T15 can close on run 11.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md` §4, the round-21 review, the original and corrected reports and manifests, and the run-11, v28, and owner art decisions. Checked the sealed identity, cited session hooks and log rows, three saved NVRAM documents, and the coordinator’s harvest and isolation records.

3. **Hash verification:** **MATCH** for all 583 manifest entries, including byte counts: 2 inputs, 4 sources, and 577 outputs. The freeze matches the external pin. The corrected report and manifest match the coordinator’s harvest.

4. **Claim-by-claim:**

   - **Findings 1–27 — SUPPORTED-NOT-INDEPENDENT.** Round 21 verified these findings. I compared the findings block with the archived run-11 report and confirmed that all 27 are unchanged.
   - **Finding 28 — CONFIRMED.** The sealed `pas-presave` state matches the reported A′ mirror, 16 cells, and 26-byte record. The decoded fields agree with `profileOf`, and the store hook agrees with the cells.
   - **Finding 29 — CONFIRMED.** Both live captures match K2’s 63 slots, 72-byte `sizeRecord`, and `half` state.
   - **Finding 30 — CONFIRMED.** The A and B loads and A reopen match their cited saved cell and mirror arrays. All three cited hooks record `decoded: true`.
   - **Finding 31 — CONFIRMED.** The reset witness is 5 before Yes and 2 after Yes and Back, matching the fresh value. All three cited reset states retain A′’s cells and mirror.
   - **Finding 32 — CONFIRMED.** The flip changes word 0 from 42767 to 42766 and preserves all other words. The reopen hook records `decoded: false`, and the fallback press matches fresh.
   - **Finding 33 — CONFIRMED.** B’s saved mirror, cells, and record match the sealed state. All eight restore rows have the reported values and K2 sources. The cells and mirror agree at `pbs-presave`, `pbs-live`, and `pbs-restored`.
   - **Finding 34 — CONFIRMED.** Both store comparisons passed within their session checks. I independently decoded the three NVRAM documents and matched every reported differing offset and value. `E` has no differences. `M` has 28 differences for A and 25 for B, with the key image at offset 1446 in both. The report labels the byte comparison `INFERRED` and cites the command.
   - **Finding 35 — CONFIRMED.** The C1 witness is 5, 10, then 5 after recall. All eight cited C1 states retain A′’s cells and mirror.
   - **Report §12 — CONFIRMED** for command transcription. All seven correction commands and their exit codes agree with the manifest. **SUPPORTED-NOT-INDEPENDENT** for the complete execution history.

5. **Contradictions with established findings:** None. The report agrees with the v28, run-11, and owner art decisions.

6. **Alternative explanations** not excluded by the evidence. The art trace leaves writes between samples and native type-3 cursor editor behavior open. The corruption check covers one bit flip. Hardware behavior, C2–C4, settings save/load, and external backups remain outside the tested scope.

7. **Scope and safety:** The two coordinator harvests list the same 28,252 files and differ only in `work/result.md` and `work/evidence-manifest.json`. The isolation audit records zero violations. The available records support that no harness, launcher, emulator, or new tag started and no helper file was created. They provide no complete process trace. No unapproved OM-Emu changes, image construction, or hardware recommendations were found. This review used read-only inspection and hash computation.

8. **Required corrections** and **optional improvements**. None.