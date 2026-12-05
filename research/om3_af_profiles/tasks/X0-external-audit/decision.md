# X0 decision (Opus): external audit concluded

Date: 2026-12-05. Owner instructions: `owner-instructions.md`. The knowledge base is in `external-research/` (README,
ASSESSMENT A–G, ERRATA).

## Result

**Scope.**
- 41 repositories, pinned in pass 1 and pass 2.
- 54 fork remotes, with their divergence precomputed.
- 21 OM-C release notes.

These were audited in four Grok scopes (X1–X4), each accepted with corrections by Sol, and consolidated (X5, two Sol
rounds).

**Headline.** No external project implements our AF-ON features:
- independent half-press/AF-ON profiles;
- quick move and the position link;
- the Position Link row and its title;
- codec v4 persistence in `0x5b82`;
- portrait bank selection;
- the hold-mode producer handling.

No open item is closed, shortened or replaced by external work (`ROADMAP-IMPACT.md`).

**What we take from it**, as verification questions, not rules:
- **Packaging (T26).** Firsthand OM-3 notes (camera-stuff, one camera) show that unloaded-gap RAM is not the file's
  `0xff`, and that a raised section-6 end loads. Caduceus raised section 6 on E147. Section 10 is unmeasured
  externally. The probe design must:
  - keep its state out of the loaded image;
  - ask the section-ready question on this image;
  - not treat a static free-space PASS as proof.
- **Overlap.** Caduceus's `.ext1` uses `0x6031e920`, the same section-1 tail our T31 row recipe uses. The two cannot be
  co-installed as drawn.
- **Hardware stage.** Our stock-restore plan matches other projects' restore practice. The same-build E147 install
  record (fork Ax72864) is a precedent for a different container, not a pass. The NO-GO stands; any flash is the
  owner's decision.
- **Leads.**
  - Caduceus E-P7's half-press plugin loader and EPM2Mod's settings-bank save are architecturally relevant only.
  - ghidra-mn103's callee-frame model may improve our Ghidra (GPL-3.0-or-later; evaluate before use).
  - OM-Emu upstream has moved 443 files past our pin, and has E147 touch on. Moving the pin means re-running the
    sealed sessions.

**Standing gate (§13).** Before any new firmware investigation:
- consult `external-research/`;
- diff each relevant repository from its `SOURCE-MANIFEST.md` commit.

## Development resumes

1. T37's Sol review.
2. The T30/v29 harness.
