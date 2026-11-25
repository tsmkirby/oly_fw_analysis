# Owner decision on the AF-ON codec (2026-11-25)

**The question as put to the owner.** Codec v2 does not store four mirror bytes that the AF-ON editor changes:
- `0x84d1[0]`, the target kind (values 0, 2, 3, 6 and 7 observed). The stock writer reads it.
- `0x1df1[0]`, the priority. The stock writer reads it.
- `0x90d1[0]`. The editor changes it, and the hook's writer window can answer it from the mirror. The native writer
  does not ask for it.
- `0x88b2[0]`. Only the editor reads it.

After a power cycle, the AF-ON target could differ from before; for example, a kind-2 profile would return with the
wrong position. The 26-byte record has 40 spare bits.

The options were:
1. store all four;
2. store only what the writer reads;
3. make no codec change and rebuild kind and priority from the landscape zone.

**Owner's answer: "Store all four"** (the recommended option).
- **Codec v3** stores `0x84d1[0]`, `0x1df1[0]` and `0x90d1[0]` as raw bytes (24 bits), and `0x88b2[0]` as an 11-bit
  position (domain 0..1052, as codec v2's positions). That is 35 of the 40 spare bits.
- **The record** stays in the 13 unnamed `0x5b82` cells, with the marker and CRC-16.
- **Version 3.** A v2 record decodes as "no profile" under v3.
