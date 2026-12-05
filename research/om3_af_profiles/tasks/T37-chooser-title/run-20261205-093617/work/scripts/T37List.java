// T37 read-only listings and references. Args: none.
// Writes work/out/listings/<name>.txt and work/out/xrefs.txt.
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.app.util.PseudoDisassembler;
import ghidra.app.util.PseudoInstruction;
import ghidra.program.model.address.Address;
import ghidra.program.model.symbol.Reference;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

public class T37List extends GhidraScript {
  @Override public void run() throws Exception {
    PseudoDisassembler dis = new PseudoDisassembler(currentProgram);
    dis.setRespectExecuteFlag(false);
    String[][] ranges = new String[][] {
      {"611f7f01", "611f7f01", "100"},
      {"611c782f", "611c782f", "40"},
      {"611c85b5", "611c85b5", "50"},
      {"611c8567", "611c8567", "30"},
      {"610e1694", "610e1694", "30"},
      {"6128ab86", "6128ab86", "20"},
      {"6128b0fd", "6128b0fd", "50"},
      {"610e1c80", "610e1c80", "30"},
      {"610f56a6", "610f56a6", "12"},
      {"611f7ee1", "611f7ee1", "20"}
    };
    for (String[] r : ranges) {
      long pc = Long.parseLong(r[1], 16);
      int n = Integer.parseInt(r[2]);
      List<String> out = new ArrayList<>();
      for (int i = 0; i < n; i++) {
        byte[] b = getBytes(toAddr(pc), 16);
        PseudoInstruction ins = dis.disassemble(toAddr(pc), b);
        if (ins == null) {
          out.add(String.format("%08x\t%02x\t??", pc, b[0] & 0xff));
          pc++;
          continue;
        }
        StringBuilder h = new StringBuilder();
        for (int k = 0; k < ins.getLength(); k++) h.append(String.format("%02x", b[k] & 0xff));
        out.add(String.format("%08x\t%s\t%s", pc, h, ins));
        pc += ins.getLength();
      }
      Path dest = Paths.get("work", "out", "listings", r[0] + ".txt");
      Files.createDirectories(dest.getParent());
      Files.write(dest, out, StandardCharsets.UTF_8);
      println("listing " + r[0] + " " + out.size());
    }
    long[] targets = new long[] {
      0x611c782fL, 0x611c85b5L, 0x610e1694L, 0x6128ab86L, 0x6128b0fdL,
      0x6037bedcL, 0x610f56a6L, 0x611f7f01L, 0x611f7f42L, 0x611f7f67L,
      0x610e1cadL, 0x611c8567L
    };
    List<String> xref = new ArrayList<>();
    for (long v : targets) {
      Address addr = toAddr(v);
      Reference[] refs = getReferencesTo(addr);
      xref.add(String.format("to %08x refs %d", v, refs.length));
      int shown = 0;
      for (Reference ref : refs) {
        if (shown++ >= 40) {
          xref.add("  ...");
          break;
        }
        xref.add(String.format("  from %s type %s", ref.getFromAddress(), ref.getReferenceType()));
      }
    }
    Path xrefOut = Paths.get("work", "out", "xrefs.txt");
    Files.write(xrefOut, xref, StandardCharsets.UTF_8);
    println("xrefs " + xref.size());
  }
}
