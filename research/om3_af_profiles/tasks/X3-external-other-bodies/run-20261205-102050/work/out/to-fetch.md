# Projects named by this scope and not cloned

URLs are recorded only where a pinned file states them. These were not fetched (no network).

## OMKit (necrostaz)

- URL: not stated in the nsud-dev files that were read. The project is named OMKit, author necrostaz.
- Why it matters: `nsud-dev/olympus-firmware-notes` credits it as the card-loader pattern on the OM-5 II since 2026-10-30, including the uncached hook write and the OK-held skip (`docs/firmware/patching-techniques.md` section 21, `docs/features/card-mods.md`). That is the modern-body loader our E-M5 III notes are following. X3's account of it is only nsud's summary, so the OM-5 II row stays E0 on our side until the tree is read. It may already be assigned to another audit scope; if so, do not clone it twice.

## camera-stuff (fernandezk26)

- URL: not stated in the nsud-dev files that were read.
- Why it matters: nsud attributes two OM-3 1.1 observations to it: a section-6 end raised by 4 KB and by 64 KB with a probe on every pass, and unloaded gaps that held leftover data rather than the file's `0xff` (`docs/firmware/patching-techniques.md` technique 2). Both touch the T26 section-tail route. They are leads, not measurements of our image, until that project's notes are in the tree.

## nsud-dev/ghidra-mn103

- URL: https://github.com/nsud-dev/ghidra-mn103 (named in `nsud-dev/olympus-firmware-notes` `README.md`).
- Why it matters: fenykl's optional ISA check and nsud's decompiler support depend on this processor module. It is GPL-3.0-or-later because it is generated from the GNU opcode table. Our Ghidra tree may already contain an MN103 module; this audit did not compare them. Fetch only if the existing module cannot disassemble AM33 encodings the external notes rely on. Do not copy GPL sources into the research tree.
