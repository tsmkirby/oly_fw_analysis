// T26 correction listing. Read-only. Args: out-file, rel-sites file.
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.program.model.address.Address;
import ghidra.program.model.listing.Function;
import ghidra.program.model.listing.Instruction;
import ghidra.program.model.listing.InstructionIterator;
import ghidra.program.model.listing.Listing;
import ghidra.program.model.scalar.Scalar;
import ghidra.program.model.symbol.Reference;
import ghidra.program.model.symbol.ReferenceIterator;
import ghidra.program.model.symbol.ReferenceManager;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

public class T26R2 extends GhidraScript {
  List<String> out = new ArrayList<>();
  Listing listing;
  ReferenceManager refs;

  void say(String s) { out.add(s); }

  String hex(long v) { return String.format("%08x", v & 0xffffffffL); }

  boolean inTail(long v) {
    long c = (v & 0xf0000000L) == 0xa0000000L ? (v ^ 0xc0000000L) : v;
    if (c >= 0x61aa4800L && c < 0x62020fe0L) return true;
    if (v >= 0x51a83800L && v < 0x51ffffe0L) return true;
    return false;
  }

  String bucket(long v) {
    long c = (v & 0xf0000000L) == 0xa0000000L ? (v ^ 0xc0000000L) : v;
    if (c >= 0x61aad000L && c < 0x61aaddc0L) return "blob";
    if (c >= 0x61aa4800L && c < 0x61aad000L) return "gap";
    if (c >= 0x61aae600L && c < 0x61aae640L) return "trailer-dest";
    if (c >= 0x61aa4800L && c < 0x62020fe0L) return "tail-other";
    if (v >= 0x51a8c000L && v < 0x51a8cdc0L) return "flash-blob";
    if (v >= 0x51a83800L && v < 0x51ffffe0L) return "flash-tail";
    return "other";
  }

  void listRange(long pc, int n) throws Exception {
    say(String.format("RANGE %08x count %d", pc, n));
    for (int k = 0; k < n; k++) {
      Instruction ins = listing.getInstructionAt(toAddr(pc));
      String how = "listing";
      if (ins == null) {
        int b = currentProgram.getMemory().getByte(toAddr(pc)) & 0xff;
        say(String.format("%08x\t%02x\t??", pc, b));
        pc++;
        continue;
      }
      byte[] raw = ins.getBytes();
      StringBuilder h = new StringBuilder();
      for (byte v : raw) h.append(String.format("%02x", v & 0xff));
      say(String.format("%08x\t%s\t%s\t%s", pc, h, ins, how));
      pc += ins.getLength();
    }
    say("");
  }

  int dumpRefs(String label, Address a, int limit) {
    ReferenceIterator it = refs.getReferencesTo(a);
    int n = 0;
    int shown = 0;
    while (it.hasNext()) {
      Reference r = it.next();
      n++;
      if (shown < limit) {
        say("  " + label + " from " + r.getFromAddress() + " " + r.getReferenceType());
        shown++;
      }
    }
    say("  " + label + " count " + n);
    return n;
  }

  void functionReport(long pc) {
    Address a = toAddr(pc);
    Function f = currentProgram.getFunctionManager().getFunctionContaining(a);
    say(String.format("FUNC-AT %08x", pc));
    Instruction ins0 = listing.getInstructionAt(a);
    say("  instruction-at " + (ins0 == null ? "none" : ins0.toString()));
    if (f == null) {
      say("  no function");
      dumpRefs("address", a, 12);
      say("");
      return;
    }
    say("  entry " + f.getEntryPoint() + " name " + f.getName()
        + " body " + f.getBody().getMinAddress() + ".." + f.getBody().getMaxAddress()
        + " contains " + f.getBody().contains(a));
    dumpRefs("entry", f.getEntryPoint(), 12);
    dumpRefs("address", a, 12);
    Instruction prev = listing.getInstructionBefore(a);
    if (prev != null) {
      Address ft = prev.getFallThrough();
      say("  previous " + prev.getAddress() + " " + prev + " fallthrough "
          + (ft == null ? "none" : ft.toString())
          + " reaches " + (ft != null && ft.equals(a)));
    }
    say("");
  }

  void startupImmediates(long entry) {
    Function f = getFunctionAt(toAddr(entry));
    say("STARTUP " + hex(entry) + (f == null ? " missing" : " " + f.getName()));
    if (f == null) return;
    InstructionIterator ii = listing.getInstructions(f.getBody(), true);
    int n = 0;
    while (ii.hasNext() && n < 400) {
      Instruction ins = ii.next();
      String text = ins.toString();
      boolean call = text.startsWith("call") || text.startsWith("calls") || text.startsWith("jmp");
      boolean interesting = call;
      StringBuilder extra = new StringBuilder();
      for (int i = 0; i < ins.getNumOperands(); i++) {
        for (Object o : ins.getOpObjects(i)) {
          long v = 0;
          boolean have = false;
          if (o instanceof Scalar) { v = ((Scalar) o).getUnsignedValue(); have = true; }
          else if (o instanceof Address) { v = ((Address) o).getOffset(); have = true; }
          if (!have) continue;
          if (v >= 0x50000000L && v < 0x70000000L) {
            interesting = true;
            extra.append(" ").append(hex(v));
          }
        }
      }
      if (interesting) say("  " + ins.getAddress() + " " + text + extra);
      n++;
    }
    say("  instructions-walked " + n);
    say("");
  }

  void triageRel(Path siteFile) throws Exception {
    say("REL-TRIAGE");
    List<String> rows = Files.readAllLines(siteFile, StandardCharsets.UTF_8);
    int total = 0;
    int start = 0;
    int inside = 0;
    int none = 0;
    int realTransfer = 0;
    Map<String, Integer> byKind = new TreeMap<>();
    for (String row : rows) {
      if (row.startsWith("kind ") || row.isEmpty()) continue;
      String[] p = row.split(" ");
      if (p.length < 3) continue;
      total++;
      long site = Long.parseLong(p[1], 16);
      Address a = toAddr(site);
      Instruction ins = listing.getInstructionContaining(a);
      String mark;
      if (ins == null) { none++; mark = "no-instruction"; }
      else if (ins.getAddress().getOffset() == site) {
        start++;
        String mnem = ins.getMnemonicString();
        mark = "START " + mnem + " " + ins;
        if (mnem.startsWith("CALL") || mnem.startsWith("JMP") || mnem.equals("calls")) {
          realTransfer++;
          byKind.put(p[0], byKind.getOrDefault(p[0], 0) + 1);
          say(String.format("  REAL %s site %08x %s", p[0], site, ins));
        }
      } else {
        inside++;
        mark = "INSIDE " + ins.getAddress();
      }
      if (total <= 0) say(mark);
    }
    say("  patterns " + total + " no-instruction " + none + " inside " + inside
        + " instruction-start " + start + " transfer-mnemonic " + realTransfer);
    say("  real-by-kind " + byKind);
    say("");
  }

  void sweepRefs() {
    say("REF-SWEEP");
    Map<String, Integer> counts = new TreeMap<>();
    int shown = 0;
    int scanned = 0;
    ReferenceIterator it = refs.getReferenceIterator(currentProgram.getMinAddress());
    while (it.hasNext()) {
      Reference r = it.next();
      scanned++;
      if (!r.getToAddress().isMemoryAddress()) continue;
      long v = r.getToAddress().getOffset();
      if (!inTail(v)) continue;
      String b = bucket(v);
      String key = b + " " + r.getReferenceType().getName();
      counts.put(key, counts.getOrDefault(key, 0) + 1);
      if (shown < 160) {
        say("  " + r.getFromAddress() + " -> " + r.getToAddress() + " " + r.getReferenceType() + " " + b);
        shown++;
      }
    }
    say("  scanned " + scanned);
    for (Map.Entry<String, Integer> e : counts.entrySet()) {
      say("  count " + e.getKey() + " " + e.getValue());
    }
    say("");
  }

  @Override public void run() throws Exception {
    String[] a = getScriptArgs();
    listing = currentProgram.getListing();
    refs = currentProgram.getReferenceManager();
    listRange(0x60045640L, 220);
    listRange(0x60045f44L, 120);
    listRange(0x6005a3aaL, 70);
    listRange(0x6005a430L, 90);
    listRange(0x607f0ab0L, 40);
    listRange(0x607f0b33L, 8);
    listRange(0x60d41e05L, 80);
    listRange(0x600210c5L, 80);
    listRange(0x608f3480L, 16);
    listRange(0x60964990L, 16);
    listRange(0x60d434f0L, 16);
    listRange(0x61212320L, 16);
    functionReport(0x607f0b33L);
    functionReport(0x607f0ab7L);
    functionReport(0x60d41ea8L);
    functionReport(0x60045f88L);
    functionReport(0x600458bcL);
    functionReport(0x600458beL);
    startupImmediates(0x600210c5L);
    say("REFS-TO 60024018");
    dumpRefs("60024018", toAddr(0x60024018L), 20);
    say("REFS-TO 600241a6");
    dumpRefs("600241a6", toAddr(0x600241a6L), 15);
    say("");
    triageRel(Paths.get(a[1]));
    sweepRefs();
    Files.write(Paths.get(a[0]), out, StandardCharsets.UTF_8);
    println("r2 lines " + out.size());
  }
}
