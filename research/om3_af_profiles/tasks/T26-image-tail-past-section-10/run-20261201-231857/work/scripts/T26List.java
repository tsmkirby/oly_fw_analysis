// Linear listing. Args: out-file, then pairs of start-hex and instruction count.
// Uses the listing when the address is already an instruction. Otherwise a
// PseudoDisassembler, which does not modify the program (read-only session).
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.app.util.PseudoDisassembler;
import ghidra.program.model.listing.Instruction;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

public class T26List extends GhidraScript {
  @Override public void run() throws Exception {
    String[] a = getScriptArgs();
    List<String> out = new ArrayList<>();
    PseudoDisassembler pd = new PseudoDisassembler(currentProgram);
    pd.setRespectExecuteFlag(false);
    int ranges = 0;
    for (int i = 1; i + 1 < a.length; i += 2) {
      long pc = Long.parseLong(a[i], 16);
      int n = Integer.parseInt(a[i + 1]);
      ranges++;
      out.add(String.format("RANGE %08x count %d", pc, n));
      for (int k = 0; k < n; k++) {
        Instruction ins = currentProgram.getListing().getInstructionAt(toAddr(pc));
        String how = "listing";
        if (ins == null) {
          try {
            ins = pd.disassemble(toAddr(pc));
            how = "pseudo";
          } catch (Exception ex) {
            ins = null;
          }
        }
        if (ins == null) {
          int b = currentProgram.getMemory().getByte(toAddr(pc)) & 0xff;
          out.add(String.format("%08x\t%02x\t??", pc, b));
          pc++;
          continue;
        }
        byte[] raw = ins.getBytes();
        StringBuilder h = new StringBuilder();
        for (byte v : raw) h.append(String.format("%02x", v & 0xff));
        out.add(String.format("%08x\t%s\t%s\t%s", pc, h, ins, how));
        pc += ins.getLength();
      }
      out.add("");
    }
    Files.write(Paths.get(a[0]), out, StandardCharsets.UTF_8);
    println("listed ranges " + ranges);
  }
}
