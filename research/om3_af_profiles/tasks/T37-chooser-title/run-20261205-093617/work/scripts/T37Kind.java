// T37: kind-4 arm of FUN_6128b0fd. Read-only.
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.app.util.PseudoDisassembler;
import ghidra.app.util.PseudoInstruction;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

public class T37Kind extends GhidraScript {
  @Override public void run() throws Exception {
    PseudoDisassembler dis = new PseudoDisassembler(currentProgram);
    dis.setRespectExecuteFlag(false);
    long pc = 0x6128b1c9L;
    List<String> out = new ArrayList<>();
    for (int i = 0; i < 16; i++) {
      byte[] b = getBytes(toAddr(pc), 16);
      PseudoInstruction ins = dis.disassemble(toAddr(pc), b);
      if (ins == null) { out.add(String.format("%08x\t??", pc)); pc++; continue; }
      StringBuilder h = new StringBuilder();
      for (int k = 0; k < ins.getLength(); k++) h.append(String.format("%02x", b[k] & 0xff));
      out.add(String.format("%08x\t%s\t%s", pc, h, ins));
      pc += ins.getLength();
    }
    Path dest = Paths.get("work", "out", "listings", "6128b1c9.txt");
    Files.createDirectories(dest.getParent());
    Files.write(dest, out, StandardCharsets.UTF_8);
    println("listing 6128b1c9 " + out.size());
  }
}
