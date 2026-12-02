// Read-only disassembly of the GUI poster and the button-lookup caller.
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.app.util.PseudoDisassembler;
import ghidra.app.util.PseudoInstruction;
import java.nio.file.*;
import java.util.*;

public class T28Gate extends GhidraScript {
  @Override
  public void run() throws Exception {
    String outPath = getScriptArgs()[0];
    long[][] ranges = new long[][] {
      {0x6108166eL, 0x900},
      {0x610c7fa9L, 0x80},
      {0x61083022L, 0x60},
      {0x6002551eL, 0x90},
      {0x6119bed3L, 0x30},
      {0x6119c01dL, 0x30},
    };
    PseudoDisassembler dis = new PseudoDisassembler(currentProgram);
    dis.setRespectExecuteFlag(false);
    List<String> out = new ArrayList<>();
    for (long[] r : ranges) {
      long start = r[0];
      int maxBytes = (int) r[1];
      out.add("## " + String.format("%08x", start) + " bytes " + maxBytes);
      long pc = start;
      int insns = 0;
      while (pc < start + maxBytes && insns < 700) {
        byte[] b = getBytes(toAddr(pc), 16);
        if (b == null) break;
        PseudoInstruction ins = dis.disassemble(toAddr(pc), b);
        if (ins == null) {
          out.add(String.format("%08x\t%02x\t??", pc, b[0] & 0xff));
          pc++;
          continue;
        }
        StringBuilder h = new StringBuilder();
        for (int k = 0; k < ins.getLength(); k++) h.append(String.format("%02x", b[k] & 0xff));
        String text = ins.toString();
        if (text.contains("call") || text.contains("cmp") || text.contains("beq") || text.contains("bne") || text.contains("mov") && text.contains("0x")) {
          out.add(String.format("%08x\t%s\t%s", pc, h, text));
        }
        pc += ins.getLength();
        insns++;
      }
      out.add("");
    }
    Files.write(Paths.get(outPath), out);
    println("T28Gate wrote " + out.size() + " lines");
  }
}
