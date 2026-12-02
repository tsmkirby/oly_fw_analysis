// Read-only disassembly for the T25 correction round.
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.app.util.PseudoDisassembler;
import ghidra.app.util.PseudoInstruction;
import java.nio.file.*;
import java.util.*;

public class T25R2 extends GhidraScript {
  @Override
  public void run() throws Exception {
    String outPath = getScriptArgs()[0];
    long[][] ranges = new long[][] {
      {0x603f3feeL, 70},
      {0x603f4620L, 45},
      {0x603f46cbL, 28},
      {0x603f4732L, 20},
      {0x603f1f9dL, 28},
      {0x60419368L, 12},
      {0x6119b920L, 16},
      {0x6119bd22L, 12},
      {0x6119be1aL, 12},
      {0x6119bf12L, 12},
      {0x6119c0c0L, 22},
      {0x609b3cc0L, 18},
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
    println("T25R2 wrote " + out.size() + " lines");
  }
}
