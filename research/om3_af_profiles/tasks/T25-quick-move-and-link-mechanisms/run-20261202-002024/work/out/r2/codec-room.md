# Codec room

Question 5 is unchanged. Sol confirmed the run-1 reading of `codec_v3.mjs`: 200 of 208 bits used, byte 25 outside the CRC, the four pad bits covered and required to be zero, version 3 only. A set bit in byte 25 leaves the CRC intact and takes the existing null fallback. Accepting the bit would change the decoder's validation.

The file is `work/out/codec-room.md`. The codec was not edited.
