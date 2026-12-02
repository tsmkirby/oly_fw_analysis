// Read-only disassembly of the stock arrow and position functions.
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.app.util.PseudoDisassembler;
import ghidra.app.util.PseudoInstruction;
import java.nio.file.*;
import java.util.*;

public class T25Disasm extends GhidraScript {
  @Override
  public void run() throws Exception {
    String outPath = getScriptArgs()[0];
    long[][] ranges = new long[][] {
      {0x603f3feeL, 90},
      {0x603f4223L, 55},
      {0x603f42e5L, 80},
      {0x603f46cbL, 30},
      {0x6041937fL, 22},
      {0x6041985dL, 14},
      {0x609b3c79L, 45},
      {0x6119af02L, 24},
    };
    PseudoDisassembler dis = new PseudoDisassembler(currentProgram);
    dis.setRespectExecuteFlag(false);
    List<String> out = new ArrayList<>();
    for (long[] r : ranges) {
      long pc = r[0];
      int n = (int) r[1];
      out.add("## " + String.format("%08x", pc) + " count " + n);
      for (int i = 0; i < n; i++) {
        byte[] b = getBytes(toAddr(pc), 16);
        PseudoInstruction ins = dis.disassemble(toAddr(pc), b);
        if (ins == null) {
          out.add(String.format("%08x\t??", pc));
          pc++;
          continue;
        }
        StringBuilder h = new StringBuilder();
        for (int k = 0; k < ins.getLength(); k++) h.append(String.format("%02x", b[k] & 0xff));
        out.add(String.format("%08x\t%s\t%s", pc, h, ins));
        pc += ins.getLength();
      }
      out.add("");
    }
    Files.write(Paths.get(outPath), out);
    println("T25Disasm wrote " + out.size() + " lines");
  }
}
