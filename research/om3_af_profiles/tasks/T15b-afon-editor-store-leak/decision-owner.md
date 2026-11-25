# T15b owner decision

**Question.** M offset 4 is the settings bank's generation (save counter). After the AF-ON edit the camera saves once more
than the stock K2 control (3 against 2), because the editor session dirties the bank; this remains after the position
leak is fixed, since the profile-cell stores dirty the bank too. Should offset 4 be allowed in the store comparison?

**Owner answer (2026-11-25):** "Allow offset 4 (Recommended)". The store comparison allows M offset 4 together with the
checksum (offsets 2–3) and the 13 profile cells. Every other byte must still equal the K2 control's.
