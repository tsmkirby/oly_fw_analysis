# T15 design decision, v5 (Opus)

**Design v5 ACCEPTED WITH CHANGES** (`run-20261125-133625-review`, ACCEPT-DESIGN-WITH-CHANGES).

**Accepted at design level:**
- codec v3 (156 payload bits, 25 used bytes, one zero spare byte, v2 records refused);
- the extended field table and the full-mirror relation;
- the fixture provenance from the run-4 `identity.json`;
- the authenticated run-4 regression chain;
- the C1 and save witnesses;
- Sol's answers to v3 §8 Q1–Q5.

**Binding amendments.** Sol's three required corrections are binding on the implementation, and the code review
checks them. The design text is not edited.

1. **One expected A profile.**
   - **The source.** `p-k1e-x8` supplies two values after its EXIF 8 edit: the EXIF 8 position, from live
     `0x5962[2]`, and `current`, from live `0x88b2[0]`.
   - **The profile.** The expected profile A' is `profile_a.json` with `position.exif8` and `current` replaced by
     those two values.
   - **Where it is used.** A' is the only expectation for:
     - `p-a-save`'s projection;
     - its mirror, where the exceptions `0x0e–0x0f` and `0x22–0x23` take A' values;
     - the stored cells (`encode(A')`);
     - every reopen check.
2. **B's store.**
   - **The exit.** After the zone-candidate segment, `p-b-save` enters the editor (`enter`) and leaves with OK
     (`ok` down and up, a `leave('direct-…')` exit). That schedules the store.
   - **Before the save.** A completed store row is required, with the cells equal to `encode(profile_b)`.
   - **The "after each store" relation** fails when an expected store did not occur. It must not pass vacuously.
3. **B's prerequisites.** `p-b-save` runs the zone candidate's **full** operation sequence, with the same step names,
   so every zone relation applies. That reproduces the prior state, including `aux90d1 = 1`.
   - **Before the exit.** At `custom-flag-clear` the full 71-byte mirror must equal `profile_b.json`'s frozen mirror.
   - **The anchors.** The custom press and release stay anchored to `zk1e`.

**Optional, adopted:**
- negative tests for a missing B store and for omitted B prerequisites;
- the `persist` plan consumes authenticated zone-reference rows and fails if they are absent.

**Next:** implementation by Opus (harness v13 with codec v3), then Sol code review, then Grok's seven-process run.
