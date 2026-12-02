# Call patterns into the 4 KiB block once it is running at 0x50002000

Byte scan of `call rel32` (opcode `0xdd`, displacement added to the instruction address) in the main image. A random `0xdd` landing in a 4 KiB window is about 0.1 hits across the file, so the counts below are not the noise floor. The analysed listing confirms the cited sites. The other hits use the same encoding and were not each opened.

| target | pattern count | what it is |
|---|---|---|
| `0x50002a15` | 7551 | library entry. T23's loader walk stopped at calls to this address because it is outside `0x60000000`–`0x62000000`. |
| `0x50002909` | 2677 | library entry. Confirmed calls at `0x60155948` and `0x6015596d` (`work/out/listing2.txt`). |
| `0x50002900` | 21 | nine bytes before `0x50002909`. Not opened one by one. |
| `0x50002363` | 2 | not opened |
| `0x50002098`, `0x500022d6`, `0x500020ed`, `0x50002d42` | 1 each | not opened |

No absolute immediate outside the block names an address in `0x50002000`–`0x50003000` except the four copy destinations `mov 0x50002000,A0` and the three stack sets `mov 0x500027fc,A0`. The string addresses `0x50002d6c`, `0x50002d7e` and `0x50002d94` occur only inside the block (`work/out/power-targets.txt`).
