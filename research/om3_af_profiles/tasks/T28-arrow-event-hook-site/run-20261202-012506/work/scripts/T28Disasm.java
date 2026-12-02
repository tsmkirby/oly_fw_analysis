// Read-only disassembly for T28. Does not analyse or save the program.
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.app.util.PseudoDisassembler;
import ghidra.app.util.PseudoInstruction;
import java.nio.file.*;
import java.util.*;

public class T28Disasm extends GhidraScript {
  @Override
  public void run() throws Exception {
    String outPath = getScriptArgs()[0];
    long[][] ranges = new long[][] {
      {0x601785a4L, 0x40},
      {0x601789b8L, 0x120},
      {0x60178ac3L, 0x60},
      {0x60178b0cL, 0x140},
      {0x601777a4L, 0x40},
      {0x610831e6L, 0x40},
      {0x610f48efL, 0x180},
      {0x610fd05cL, 0x80},
      {0x611998ecL, 0x200},
      {0x6119b920L, 0x30},
      {0x6119bd22L, 0x20},
      {0x6119be1aL, 0x20},
      {0x6119bf12L, 0x30},
      {0x6119c0c0L, 0x40},
      {0x6119c01dL, 0x50},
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
      while (pc < start + maxBytes && insns < 220) {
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
    println("T28Disasm wrote " + out.size() + " lines");
  }
}
