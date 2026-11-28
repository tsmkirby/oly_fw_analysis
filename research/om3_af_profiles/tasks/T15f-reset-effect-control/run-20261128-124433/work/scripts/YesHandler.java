// Read-only dump of the property-id 0xFFFF reset target and callers of the reset chain.
// Args: <out-file>
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.app.util.PseudoDisassembler;
import ghidra.app.util.PseudoInstruction;
import ghidra.program.model.symbol.Reference;
import java.nio.file.*;
import java.util.*;

public class YesHandler extends GhidraScript {
  static final long TABLE = 0x619954b8L;
  static final long[] ENTRY = {
    0x618bb95dL, 0x618bb0b8L, 0x618bae0bL, 0x618d7d3fL, 0x618cfda1L,
    0x604193caL, 0x60419446L, 0x60063962L, 0x6006398bL, 0x60063116L,
    0x600630a3L, 0x6004f3bdL, 0x60063431L
  };

  void disasm(List<String> out, long pc, int n) throws Exception {
    PseudoDisassembler dis = new PseudoDisassembler(currentProgram);
    dis.setRespectExecuteFlag(false);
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
  }

  @Override
  public void run() throws Exception {
    String[] a = getScriptArgs();
    List<String> out = new ArrayList<>();
    out.add("imageBase " + currentProgram.getImageBase());
    out.add("program " + currentProgram.getName());
    long slot = TABLE + 0x1fL * 8L;
    byte[] ent = getBytes(toAddr(slot), 8);
    long delta = (ent[0] & 0xffL) | ((ent[1] & 0xffL) << 8) | ((ent[2] & 0xffL) << 16) | ((ent[3] & 0xffL) << 24);
    long target = (ent[4] & 0xffL) | ((ent[5] & 0xffL) << 8) | ((ent[6] & 0xffL) << 16) | ((ent[7] & 0xffL) << 24);
    out.add(String.format("table %08x entry 0x1f delta %08x target %08x", slot, delta, target));
    var fn = getFunctionContaining(toAddr(target));
    out.add("target function " + (fn == null ? "none" : fn.getName() + " " + fn.getEntryPoint()));
    out.add("disasm-target");
    disasm(out, target, 40);
    for (long addr : ENTRY) {
      out.add(String.format("refs-to %08x", addr));
      var f = getFunctionAt(toAddr(addr));
      out.add("  function " + (f == null ? "none" : f.getName() + " body " + f.getBody().getNumAddresses()));
      int n = 0;
      for (Reference ref : currentProgram.getReferenceManager().getReferencesTo(toAddr(addr))) {
        if (n >= 40) { out.add("  ..."); break; }
        out.add("  from " + ref.getFromAddress() + " type " + ref.getReferenceType());
        n++;
      }
      if (n == 0) out.add("  none");
    }
    Files.write(Paths.get(a[0]), out);
  }
}
