// Read-only: references and disassembly for the 10-byte consumer at 0xa33ca384.
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.app.util.PseudoDisassembler;
import ghidra.app.util.PseudoInstruction;
import ghidra.program.model.address.Address;
import ghidra.program.model.listing.Function;
import ghidra.program.model.symbol.Reference;
import ghidra.program.model.symbol.ReferenceIterator;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;

public class OM3ConsumerRefs extends GhidraScript {
  void disasm(List<String> out, long pc, int n) throws Exception {
    PseudoDisassembler dis = new PseudoDisassembler(currentProgram);
    dis.setRespectExecuteFlag(false);
    out.add("DISASM " + Long.toHexString(pc) + " n=" + n);
    for (int i = 0; i < n; i++) {
      Address a = toAddr(pc);
      byte[] b;
      try {
        b = getBytes(a, 16);
      } catch (Exception e) {
        out.add(String.format("%08x\tunreadable %s", pc, e.getMessage()));
        break;
      }
      PseudoInstruction ins = dis.disassemble(a, b);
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
    List<String> out = new ArrayList<>();
    long target = 0xa33ca384L;
    Address addr = toAddr(target);
    out.add("ADDR " + addr + " space " + addr.getAddressSpace().getName());
    ReferenceIterator it = currentProgram.getReferenceManager().getReferencesTo(addr);
    int n = 0;
    while (it.hasNext()) {
      Reference r = it.next();
      n++;
      Function fn = null;
      try {
        fn = getFunctionContaining(r.getFromAddress());
      } catch (Exception e) {
        fn = null;
      }
      out.add("XREF from=" + r.getFromAddress() + " type=" + r.getReferenceType()
          + " fn=" + (fn == null ? "-" : fn.getName() + "@" + fn.getEntryPoint()));
    }
    out.add("XREF_COUNT " + n);
    byte[] pat = new byte[] {(byte) 0x84, (byte) 0xa3, (byte) 0x3c, (byte) 0xa3};
    Address found = currentProgram.getMemory().findBytes(currentProgram.getMinAddress(), pat, null, true, monitor);
    int hits = 0;
    while (found != null && hits < 48) {
      out.add("BYTES " + found);
      hits++;
      found = currentProgram.getMemory().findBytes(found.add(1), pat, null, true, monitor);
    }
    out.add("BYTE_HITS " + hits);
    disasm(out, 0x60902c64L, 8);
    disasm(out, 0x60902d06L, 8);
    disasm(out, 0x60903e55L, 24);
    disasm(out, 0x609b3bb2L, 16);
    disasm(out, 0x609b3c79L, 90);
    disasm(out, 0x608fe3e8L, 40);
    disasm(out, 0x609025cfL, 16);
    String dest = getScriptArgs()[0];
    Files.write(Paths.get(dest), out);
    println("T42 consumer refs xrefs=" + n + " bytes=" + hits + " -> " + dest);
  }
}
