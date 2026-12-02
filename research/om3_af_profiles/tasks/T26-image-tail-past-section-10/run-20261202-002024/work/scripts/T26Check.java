// For each address, say whether the analysed listing has an instruction there.
// Args: out-file, then hex addresses.
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.program.model.listing.Instruction;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

public class T26Check extends GhidraScript {
  @Override public void run() throws Exception {
    String[] a = getScriptArgs();
    List<String> out = new ArrayList<>();
    for (int i = 1; i < a.length; i++) {
      long pc = Long.parseLong(a[i], 16);
      Instruction ins = currentProgram.getListing().getInstructionContaining(toAddr(pc));
      if (ins == null) {
        out.add(String.format("%08x\tno-instruction", pc));
        continue;
      }
      long start = ins.getAddress().getOffset();
      String mark = start == pc ? "START" : String.format("INSIDE %08x", start);
      out.add(String.format("%08x\t%s\t%s", pc, mark, ins));
    }
    Files.write(Paths.get(a[0]), out, StandardCharsets.UTF_8);
    println("checked " + (a.length - 1));
  }
}
