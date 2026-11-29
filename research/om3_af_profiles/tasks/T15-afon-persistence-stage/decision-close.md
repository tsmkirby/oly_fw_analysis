# T15 closing decision (Opus)

**ACCEPTED (emulator).** T15 closes on run 11 (`run-20261129-113702`, v28) with the report corrected in
`run-20261129-133813`.

**The review chain.**
- **Round 21** (`run-20261129-132122-review`, gpt-6.2-sol, model verified): ACCEPT-WITH-CORRECTIONS. The run is valid and needs no
  rerun. Correction 1: the report must give the observed persistence values.
- **The correction** (`run-20261129-133813`, Grok, report only). No harness process, launcher, emulator or tag ran. Only
  `work/result.md` and `work/evidence-manifest.json` changed, and the outputs, harness and freeze equal run 11's.
  Findings 28–35 give the values for brief §4 items 1–8. Opus spot-checked the A' cells, the corruption flip
  (word 0, 42767 to 42766) and the NVRAM differences (`E` none; `M` 28 bytes for A and 25 for B).
- **Round 22.** The first attempt (`run-20261129-151943-review`) stopped on the Codex usage limit before reading anything; it changed
  nothing. The rerun (`run-20261129-162800-review`, gpt-6.2-sol, model verified) is **ACCEPT**, with no required or optional
  corrections. All 583 manifest entries match, findings 28–35 are confirmed against the identity, the hooks and the
  three NVRAM documents, and findings 1–27 are unchanged.

**What T15 establishes** (`OBSERVED-EMU`, OM-Emu only). The AF-ON profile in the `0x5b82` unnamed cells
persists like stock through store, menu save and reopen in both banks, reset (the profile is kept; the reset witness
`0x8b54[163]` goes from 5 to the fresh value 2), C1 assign and recall (witness 5, 10, 5), a one-bit corruption (the
record decodes as no profile, with the All fallback), and the art-filter screens. The saved `M` store differs from
the K2 control only in header bytes and the 13 unnamed words. The named cells contribute no differing byte.

**A qualification of `decision-run11.md`** (Sol's optional note, round 21). Its "Every result reproduces" means:
the six later processes reproduce the sealed run-11 identity, and `run4-regression` reproduces the accepted T13d
run-4 identity. It is not a claim of repeated independent runs.

**Limits, carried forward.**
- **BOUNDARY:** whether the stock type-3 cursor editors (UI ids 2017, 2031, 2034) write only their own named cell.
  They were never entered. This must be closed before any hardware use.
- Writes between samples are not seen, and the cells are sampled only on the tested route.
- The corruption check covers one bit flip.
- **Ownership of the unnamed cells** in general stays under T2b and PROJECT-STATE Q7.
- Outside scope: `0x5871` outside the profile (C2–C4), `0x1dd1`/`0x1e01` reads outside the refresh windows,
  settings save and load, external backups, packaging, the optional stock-camera frame comparison, and all hardware
  behaviour.

**No hardware step follows from this decision.** The next task is the owner's choice among the open items.
