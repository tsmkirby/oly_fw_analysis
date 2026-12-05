# X0: external audit — plan (Opus, 2026-12-05)

The owner's instructions are in `owner-instructions.md` (verbatim).

## Method

**Fetch (Opus).** Grok's workspace has no network access by design: git, curl and web requests are denied. Opus
therefore did the fetching:
- discovery through the GitHub search and forks APIs;
- shallow-history clones, with blobs over 4 MB omitted, into `C:\Dev\OM3-external\repos`;
- forks added as remotes of the hub clone;
- the manifest in `C:\Dev\OM3-external\MANIFEST.tsv` (a copy is here as `SOURCE-MANIFEST-initial.tsv`).

The clones are untrusted data. Nothing in them is built or executed.

**Investigation (Grok).** Three scopes that do not overlap:
- **X1:** same camera, OM-Emu upstream and the Atlas index;
- **X2:** the OM-1/OM-5 family and the oly_fw_analysis network;
- **X3:** other-body frameworks and toolchains.

Grok reads the clones through `ws\external` (the `-External` option; read-only). Any project the Atlas or the
sources name that is not cloned goes into `to-fetch.md`, for a second fetch by Opus.

**Review (Sol).** Only findings that would change our direction, checked against the source.

**Consolidation (Opus).** The knowledge base in `C:\Dev\OM3-research\external-research\` (§11):
PROJECT-INDEX, DISCOVERY-REGISTER, EVIDENCE-MATRIX, TRANSFER-MATRIX, RESEARCH-GAPS, ROADMAP-IMPACT, SOURCE-MANIFEST,
plus the §14 assessment.

**Gate (§13).** Before any new firmware investigation, consult `external-research\` and diff the external heads
against `SOURCE-MANIFEST`.

## Paused while the audit runs

- T37 (chooser title) finished its run and awaits Sol's review.
- T30/v29 harness work.
