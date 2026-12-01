// Linear listing of a few ranges. Args: out-file, then pairs start-hex count.
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.program.model.listing.Instruction;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

public class T23List extends GhidraScript {
  @Override public void run() throws Exception {
    String[] a = getScriptArgs();
    List<String> out = new ArrayList<>();
    for (int i = 1; i + 1 < a.length; i += 2) {
      long pc = Long.parseLong(a[i], 16);
      int n = Integer.parseInt(a[i + 1]);
      out.add(String.format("RANGE %08x count %d", pc, n));
      for (int k = 0; k < n; k++) {
        Instruction ins = currentProgram.getListing().getInstructionAt(toAddr(pc));
        if (ins == null) {
          out.add(String.format("%08x\t??", pc));
          pc++;
          continue;
        }
        byte[] b = ins.getBytes();
        StringBuilder h = new StringBuilder();
        for (byte v : b) h.append(String.format("%02x", v & 0xff));
        out.add(String.format("%08x\t%s\t%s", pc, h, ins));
        pc += ins.getLength();
      }
      out.add("");
    }
    Files.write(Paths.get(a[0]), out, StandardCharsets.UTF_8);
    println("listed ranges " + ((a.length - 1) / 2));
  }
}
