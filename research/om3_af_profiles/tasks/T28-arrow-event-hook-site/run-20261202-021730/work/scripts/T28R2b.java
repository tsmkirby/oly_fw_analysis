// Read-only disassembly of the wrapper callers and the actuator caller. Does not analyse or save.
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.app.util.PseudoDisassembler;
import ghidra.app.util.PseudoInstruction;
import java.nio.file.*;
import java.util.*;

public class T28R2b extends GhidraScript {
  @Override
  public void run() throws Exception {
    String outPath = getScriptArgs()[0];
    long[][] ranges = new long[][] {
      {0x61081d80L, 0x120},
      {0x610fd0c0L, 0xa0},
      {0x6119a4c0L, 0x80},
      {0x60047190L, 0x20},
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
      while (pc < start + maxBytes && insns < 200) {
        byte[] b = getBytes(toAddr(pc), 16);
        if (b == null) { out.add(String.format("%08x\t??", pc)); break; }
        PseudoInstruction ins = dis.disassemble(toAddr(pc), b);
        if (ins == null) { out.add(String.format("%08x\t%02x\t??", pc, b[0] & 0xff)); pc++; continue; }
        StringBuilder h = new StringBuilder();
        for (int k = 0; k < ins.getLength(); k++) h.append(String.format("%02x", b[k] & 0xff));
        out.add(String.format("%08x\t%s\t%s", pc, h, ins));
        pc += ins.getLength();
        insns++;
      }
      out.add("");
    }
    Files.write(Paths.get(outPath), out);
    println("T28R2b wrote " + out.size() + " lines");
  }
}
