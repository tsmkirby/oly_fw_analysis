# Not in the pin

These were cited by in-scope projects. They were not cloned here. No fetch was attempted (no network). The audit does not depend on them for the dispositions in `task-impact.md`.

| URL | Why it would matter |
|---|---|
| https://github.com/necrostaz/omkit | Caduceus (`X2-D01`) treats OMKit `cc55893` as the primary source for the E148 run-time loader: `FastEndCb` `0x601b1362`, uncached writes, the 16-byte line rule, and camera notes that hooks ran on CPU 0, 1, and 2. This pin only has Caduceus's secondary summary. Primary evidence is needed before anyone copies that loader. |
| https://github.com/azqeurio/om-c-firmware/releases | The git pin is two READMEs (`X2-D15`). v0.4.5's button hold, menu rows, persistence, and the OM-1 II / OM-5 II ports have no addresses until a release archive is read as data. Our earlier study already covered 0.3.2. Do not execute the tool. |
| https://github.com/nsud-dev/olympus-firmware-notes | Caduceus quotes this for E148 code-room rules and for the untraced subject-AF entry (`X2-D05`, `X2-D06`). The fishcu forks under remote `nsud-dev` are E-M5 III branches, not this notes site. |

kred's OM-3 V22 patcher is a mega.nz folder already analysed by fishcu (`X2-D08`, `X2-D09`). It is not a git project to clone. The fishcu write-up is enough for this audit.
