# T18 review (Codex Sol, read-only)

1. **Verdict:** REJECT

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` §§0–4, `audit/previous-review.md`, `work/result.md`, the evidence manifest, trial and display records, command captures, script revisions, and selected screenshots. Compared T13d run 4’s display traces, T13h’s recorder and owner decisions, T17’s size and C3 reopen records, T8d’s writer and converter listings, T14’s stock call graph, and the run-11 plan, session construction, and hook. Used saved evidence and read-only checks.

3. **Hash verification:** MATCH for `brief_sha256`, both input entries, all 37 source entries, and all 850 output entries. No MISMATCH. The files named in the previous review’s manifest correction are now included. The newly cited `disasm-getfn-t9d.txt` is missing from the manifest. Against the archived run-one manifest, 555 of 560 output entries still match. Four changes are within the allowed exceptions. The fifth is `work/out/cmd/ledger.md`, whose original text remains an exact prefix followed by round-two entries.

4. **Claim-by-claim:**

   1. **CONFIRMED.** Recounted outside-window, non-substitution `frame` rows for `0x1dd1` / `0x1e01` / `0x1e71`. Seed-a and seed-b each have 38/31/45, k2 has 32/28/45, and unpatched k1 has 0/0/38.
   2. **CONFIRMED.** The same filter on T13d run 4’s four display traces gives those counts. This is a like-for-like count comparison across hook versions.
   3. **WRONG.** Seed-a has **three** writer-window reads per size index, six total. All six returned mirror 3 while live was 1. The raw file is `work/out/disp-seed-a/reads.json`.
   4. **WRONG.** Unpatched k1 has **40** outside-window rows, of which 38 are `frame`, one is `link`, and one is `assert`. All 40 read `0x1e71[0]` at `0x6041a202`, with caller `0x60419360`, value 0, and answer `no-hook`.
   5. **CONFIRMED.** The corrected return, register move, and store addresses agree with the writer listing. The dimension stores at `0x609b3d5e` and `0x609b3d67` use the stack halves, which T14 shows can be replaced when `0xa33f2cbe == 1`.
   6. **CONFIRMED.** The wrapper zero-extends D0 and D1 and passes the getter’s D0 through. The static caller at `0x6041935b` also returns D0 unchanged at `0x60419360`.
   7. **CONFIRMED.** The getter gate, D2 selection, and D3 comparison agree with the listing. `0x60a8f608` is derived from the static call site. The data-flow account still omits the `0xa031e925 == 0` prerequisite for the cache-hit shortcut and D3’s later uses, including the calls at `0x60a8f234` and `0x60a8f24b` and the cache store at `0x60a8f270`.
   8. **CONFIRMED.** The converter returns the two custom dimensions through A2+1 and A2+2. The builder widens them into A3+4 and A3+6 and stores the hook-forced `0x1e01` result at A3+9. Those are builder fields at a different address from the consumer.
   9. **CONFIRMED.** T14 identifies `0xa33f2cea == 1` as the guard for `0x609b3bbc`. The session-specific cause remains open.
   10. **CONFIRMED.** `05-size/edges.json` under `edit` and the native OK setter rows show slots 6 and 7 changing to 27 and 19. Current slots 0 and 1 stayed 3. The stored C3 record stayed 3×3.
   11. **CONFIRMED.** At AF-ON down the converter reads returned 3 from the mirror against live 27 and 19. For indices 0 and 1, 3 equalled both cells. The records show the same distinction at AF-ON up and S1 down. Several exported `caller2` values are loose stack guesses and need the same treatment as the display caller analysis.
   12. **CONFIRMED.** The held AF-ON-down snapshot matches the writer event and run one’s `19,0,7,0,3,0,3,0,0,0` publication. AF-ON up and S1 down both sampled `14,2,3,0,3,0,3,0,0,0`. The screenshots exist at the stated edges. The run-one `consumerAf` snapshot was taken after the down/up pair.
   13. **CONFIRMED.** T17’s down sample has position 58, kind 7, and dimensions 3×3. T18’s down sample has saved position 19 with the same kind and dimensions. The size-trial up sample kept the pre-press position 526 and changed kind and dimensions. The availability-trial up bytes match the disabled-state K1e S1-down bytes.
   14. **CONFIRMED.** Native OK cleared the bit and moved live zone 8→2 in both sessions. Both return visits left the bit at 0. Run one recorded a successful candidate restore, but the required round-two held-edge comparison after re-enable is missing.
   15. **CONFIRMED for the sampled bytes and decode.** With C3 disabled, the candidate down writer events and held samples are the saved kind-7 bytes. Candidate AF-ON up and S1 down match the control’s live kind-3 snapshot. The record still decodes to C3. `avail.md` incorrectly carries over the size edit into round two’s availability sessions. They opened independently from the pre-edit seed, and their recorded reads show live slots 6 and 7 at 3 and 3.
   16. **CONFIRMED.** The setter log has 79 entries, with 77 observed returns and two harness link calls to the HLE sentinel. The return callback passes through unchanged. The only `0x1dd1[6–7]` setter entries are the native menu commits at `sz-ok-down`. No setter was logged on the sampled AF-ON down, AF-ON up, or S1 down operations.
   17. **CONFIRMED within the stated scope.** The held AF-ON publication contains the saved dimensions. The converter reads also feed the overlay builder’s dimension stores. The screenshots establish what was captured at the sampled edges. The evidence leaves the rendered frame dimensions unmeasured.

5. **Contradictions with established findings:** None in the corrected comparison with T17’s **Sol’s corrections**, item 1. The revised down-to-down comparison resolves the earlier timing contradiction. Claim 3 and claim 4 still conflict with the preserved run-one raw rows and the previous review’s §4.

6. **Alternative explanations:** The stock session’s path to the dirty-byte guard remains unresolved. In the size trial, the stock writer’s live passthrough indices 0 and 1 already matched the mirror, so the result does not distinguish those sources by value. The availability return screenshots show a different menu state from the successful clear step. The second round-two press still sampled the disabled state.

7. **Scope and safety:** The isolation audit reports zero violations and zero allowed changes. The archived OM-Emu diff matches run one. The scripts use the existing T6 and T8 overlays in memory. No Ghidra use or hardware work was found. The records document three run-one starts, seven opens, two separate dry imports, and two round-two starts with six opens. Both round-two attempts have four raw files and well-formed exit lines. Attempt `00` still lacks its exit file, and the gap is disclosed. Both round-two script revisions are preserved. The round-two trial observers delegate unchanged, but the scripts also enable the inherited save witness. `session_v5.mjs` lines 292–317 temporarily replace shared `hle.finish` during NAND saves. The session logs show that witness was enabled and saves occurred, so the unqualified claim that shared `h.finish` was left alone is inaccurate.

8. **Required corrections** and **optional improvements**:

   **Required corrections**

   1. Complete the native re-enable comparison with the remaining round-two allowance. Verify `0x5a11[7] = 1` before sampling candidate AF-ON down, AF-ON up, and S1 down, and hook-free K1e live zone and S1 down. Keep the failed return-visit records.
   2. Disable the inherited save witness for qualifying captures to meet the shared `h.finish` rule. Disclose its use in the existing captures. Complete the setup inventory with the inherited pose register-buffer writes and the two profile-byte destinations.
   3. Correct claims 3 and 4, the stale `.jsonl` and availability `press.json` references, and the round-two availability seed description. Report the setter finding and the read classifications across all sampled edges. Replace loose `caller2` guesses with verified callers or mark them unresolved.
   4. Finish the overlay reader’s data flow through the cache guard, downstream calls, and cache store. Include the writer’s conditional dimension override and hash the newly cited wrapper listing and any other compared sources added in the correction.
   5. Put the round-two ledger under `work/out/r2/cmd/` and restore the original ledger byte-for-byte. Preserve round one’s actual post-pair timing and its successful candidate re-enable observations.

   **Optional improvements:** Add a short index from each held edge to its read rows, writer event, and screenshot.