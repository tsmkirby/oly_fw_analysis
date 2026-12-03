# Owner decisions, 2026-12-03

Recorded by Opus. The owner replied "I accept your recommended options for both" to the two choices put to them at the
close of T35 and in the v29 plan (`tasks/T30-v29-harness/v29/PLAN.md`, R8 and R11).

1. **Position Link row text.**
   - Label: **"AF-ON Position Link"**.
   - Help: **"Use the AF target position for AF-ON. AF-ON keeps its own target mode."**

   *Consequence noted by Opus:* resource 0101 has no such strings (T31), so showing this text needs new strings in the
   resource block, or a runtime substitution. That is a packaging question to research. Until it is settled, the
   emulator keeps the placeholder string ids.
2. **Turning the link on before any AF-ON profile exists:** a profile is **created at that moment**, so the setting is
   kept across a restart. Before this decision it was RAM-only (T30).

No hardware operation is authorized by these answers.
