# Owner decisions on the pre-hardware summary (2026-12-01)

Recorded by Opus from the owner's reply to the pre-hardware summary (private Artifact
`https://claude.ai/artifact/Q5SMDMH5qZWeTke69HiVTM`). Quoted text is the owner's.

1. **Behaviour choices 1–4** (step follows the shooting setting; the profile keeps its captured custom size; a disabled
   custom zone stays in use; backups exclude the profile): **accepted**, "AS LONG as the AF-ON can also use the other
   stock target options like single point, small, medium, large, and all from the editor."
   - Opus check of the condition (emulator, already accepted evidence): T15 run 11 (`run-20261129-113702`, sessions
     `t15r11-*`) selects each stock zone in the AF-ON editor (`ZONE_NAV` z0–z5: All, Single, Small, Cross, Mid,
     Large; chooser faces per `t3-afon-zone-row/README.md`) and compares the AF-ON press with the hook-free K1e S1
     reference for the same zone: `zcand-z0…z5-af-down` all pass. Custom C1–C4 are covered by T15/T17. **The condition
     holds on the emulator.** It is carried into the hardware acceptance checklist as a required case.
2. **Q7:** "stay with A for now, with B marked as a future implementation if evidence supports it." Option (b) research
   (T20, T21) is on file; no work on (b) is scheduled.
3. **Cursor-editor gate:** "add touch input to the emulator to test it before going to hardware." This is the owner's
   approval for pinned-tool development on OM-Emu: E147 touch input, limited to what the three type-3 cursor editors
   (UI ids 2017, 2031, 2034) need. Hardware stays blocked on this gate.
4. **Frame comparison:** no instruction given; stays deferred to the hardware stage, as recommended.
5. **Q1:** "The Stock re-flash rehearsal was run." **Q2:** "2 copies of the stock firmware do exist (in cloud drives)."
   No log of the rehearsal is in the archive; the owner's statement is the record.

No hardware operation is authorized by these answers.
