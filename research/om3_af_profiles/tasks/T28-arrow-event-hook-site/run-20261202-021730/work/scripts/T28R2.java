// Read-only disassembly for the T28 correction. Does not analyse or save the program.
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.app.util.PseudoDisassembler;
import ghidra.app.util.PseudoInstruction;
import java.nio.file.*;
import java.util.*;

public class T28R2 extends GhidraScript {
  @Override
  public void run() throws Exception {
    String outPath = getScriptArgs()[0];
    long[][] ranges = new long[][] {
      {0x600460ffL, 0x70},
      {0x60047156L, 0x40},
      {0x60047195L, 0x110},
      {0x6002551eL, 0x90},
      {0x601777a4L, 0x40},
      {0x610c7fa9L, 0x80},
      {0x61083040L, 0x40},
      {0x610831e6L, 0x40},
      {0x61257424L, 0xe0},
      {0x6119bed3L, 0x40},
      {0x6119c01dL, 0x28},
      {0x610fd05cL, 0x60},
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
      while (pc < start + maxBytes && insns < 240) {
        byte[] b = getBytes(toAddr(pc), 16);
        if (b == null) {
          out.add(String.format("%08x\t??", pc));
          break;
        }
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
        insns++;
      }
      out.add("");
    }
    Files.write(Paths.get(outPath), out);
    println("T28R2 wrote " + out.size() + " lines");
  }
}
