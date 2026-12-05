# X4 decision (Opus)

**Verdict: CLOSED, ACCEPT-WITH-CORRECTIONS on the record.** Date: 2026-12-05.

Run `run-20261205-112651` was reviewed in `run-20261205-120109-review` (gpt-6.2-sol, model verified).

**What X4 adds.**
- The OMKit loader is E148 1.1 only, and it does not raise a section end. Its coherency rules are E148 evidence and
  questions to verify on E147.
- camera-stuff has firsthand OM-3 measurements on one camera, 2026-11-07:
  - unloaded gap RAM in sections 2–9 is not the file's `0xff`;
  - raising section 6's end loaded 4 KiB and 64 KiB;
  - section 10 was not measured, and its notebook cautions about the data at `0x61aad000`.
- ghidra-mn103's callee-frame model is ARCHITECTURALLY RELEVANT; it is GPL-3.0-or-later.
- The OM-C release notes are E0.
- No X1–X3 disposition changes.

**Sol's corrections (review §8, items 1–5) apply in full.** They are carried into X5. The run files are not edited.
