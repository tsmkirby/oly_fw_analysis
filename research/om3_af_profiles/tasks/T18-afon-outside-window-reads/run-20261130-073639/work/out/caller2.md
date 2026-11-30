# Caller two levels up, recomputed from saved stacks

## disp-seed-a outside 115
- 39 0x1e71 0x6041a202 passthrough 0x60419360 wrapper-frame+0x4 idx {"0":39} ret {"0":39} cat {"seed":1,"frame":38}
- 12 0x1dd1 0x609b3c99 passthrough 0x60a8f3b0 writer-frame+0x20 idx {"0":12} ret {"1":12} cat {"frame":12}
- 12 0x1dd1 0x609b3caa passthrough 0x60a8f3b0 writer-frame+0x20 idx {"1":12} ret {"1":12} cat {"frame":12}
- 12 0x1e01 0x609b3cee passthrough 0x60a8f3b0 writer-frame+0x20 idx {"0":12} ret {"0":12} cat {"frame":12}
- 12 0x1e01 0x60a8f789 hook-return-site 0x60a8f4c8 reconcile-frame+0x30 idx {"0":12} ret {"0":12} cat {"frame":12}
- 7 0x1e71 0x60a8f15f passthrough 0x60a8f608 single-overlay-caller idx {"0":7} ret {"0":7} cat {"frame":7}
- 4 0x1dd1 0x609b3c99 passthrough 0x609b3bc1 writer-frame+0x20 idx {"0":4} ret {"1":4} cat {"frame":4}
- 4 0x1dd1 0x609b3caa passthrough 0x609b3bc1 writer-frame+0x20 idx {"1":4} ret {"1":4} cat {"frame":4}
- 4 0x1e01 0x609b3cee passthrough 0x609b3bc1 writer-frame+0x20 idx {"0":4} ret {"0":4} cat {"frame":4}
- 3 0x1dd1 0x609b3c99 writer-window 0xa2100007 writer-frame+0x20 idx {"0":3} ret {"3":3} cat {"frame":3}
- 3 0x1dd1 0x609b3caa writer-window 0xa2100007 writer-frame+0x20 idx {"1":3} ret {"3":3} cat {"frame":3}
- 3 0x1e01 0x609b3cee writer-window 0xa2100007 writer-frame+0x20 idx {"0":3} ret {"0":3} cat {"frame":3}
substitutions 6
- sub 6 0x1dd1 0x60419360 substitution

## disp-seed-b outside 115
- 39 0x1e71 0x6041a202 passthrough 0x60419360 wrapper-frame+0x4 idx {"0":39} ret {"0":39} cat {"seed":1,"frame":38}
- 12 0x1dd1 0x609b3c99 passthrough 0x60a8f3b0 writer-frame+0x20 idx {"0":12} ret {"1":12} cat {"frame":12}
- 12 0x1dd1 0x609b3caa passthrough 0x60a8f3b0 writer-frame+0x20 idx {"1":12} ret {"1":12} cat {"frame":12}
- 12 0x1e01 0x609b3cee passthrough 0x60a8f3b0 writer-frame+0x20 idx {"0":12} ret {"0":12} cat {"frame":12}
- 12 0x1e01 0x60a8f789 hook-return-site 0x60a8f4c8 reconcile-frame+0x30 idx {"0":12} ret {"0":12} cat {"frame":12}
- 7 0x1e71 0x60a8f15f passthrough 0x60a8f608 single-overlay-caller idx {"0":7} ret {"0":7} cat {"frame":7}
- 4 0x1dd1 0x609b3c99 passthrough 0x609b3bc1 writer-frame+0x20 idx {"0":4} ret {"1":4} cat {"frame":4}
- 4 0x1dd1 0x609b3caa passthrough 0x609b3bc1 writer-frame+0x20 idx {"1":4} ret {"1":4} cat {"frame":4}
- 4 0x1e01 0x609b3cee passthrough 0x609b3bc1 writer-frame+0x20 idx {"0":4} ret {"0":4} cat {"frame":4}
- 3 0x1dd1 0x609b3c99 writer-window 0xa2100007 writer-frame+0x20 idx {"0":3} ret {"1":3} cat {"frame":3}
- 3 0x1dd1 0x609b3caa writer-window 0xa2100007 writer-frame+0x20 idx {"1":3} ret {"1":3} cat {"frame":3}
- 3 0x1e01 0x609b3cee writer-window 0xa2100007 writer-frame+0x20 idx {"0":3} ret {"0":3} cat {"frame":3}
substitutions 6
- sub 6 0x1dd1 0x60419360 substitution

## disp-k2 outside 107
- 40 0x1e71 0x6041a202 passthrough 0x60419360 wrapper-frame+0x4 idx {"0":40} ret {"0":40} cat {"link":1,"frame":38,"assert":1}
- 12 0x1dd1 0x609b3c99 passthrough 0x60a8f3b0 writer-frame+0x20 idx {"0":12} ret {"1":12} cat {"frame":12}
- 12 0x1dd1 0x609b3caa passthrough 0x60a8f3b0 writer-frame+0x20 idx {"1":12} ret {"1":12} cat {"frame":12}
- 12 0x1e01 0x609b3cee passthrough 0x60a8f3b0 writer-frame+0x20 idx {"0":12} ret {"0":12} cat {"frame":12}
- 12 0x1e01 0x60a8f789 hook-return-site 0x60a8f4c8 reconcile-frame+0x30 idx {"0":12} ret {"0":12} cat {"frame":12}
- 7 0x1e71 0x60a8f15f passthrough 0x60a8f608 single-overlay-caller idx {"0":7} ret {"0":7} cat {"frame":7}
- 4 0x1dd1 0x609b3c99 passthrough 0x609b3bc1 writer-frame+0x20 idx {"0":4} ret {"1":4} cat {"frame":4}
- 4 0x1dd1 0x609b3caa passthrough 0x609b3bc1 writer-frame+0x20 idx {"1":4} ret {"1":4} cat {"frame":4}
- 4 0x1e01 0x609b3cee passthrough 0x609b3bc1 writer-frame+0x20 idx {"0":4} ret {"0":4} cat {"frame":4}
substitutions 0

## disp-k1 outside 40
- 40 0x1e71 0x6041a202 no-hook 0x60419360 wrapper-frame+0x4 idx {"0":40} ret {"0":40} cat {"link":1,"frame":38,"assert":1}
substitutions 0
