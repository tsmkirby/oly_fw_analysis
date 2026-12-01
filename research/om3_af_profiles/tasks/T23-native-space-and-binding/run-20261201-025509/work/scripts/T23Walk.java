// T23 read-only walk. Args: <outDir> <runs.txt> <branch-candidates.txt> <caller-candidates.txt>
// Bound: direct calls only, depth 6 from 0x60045ed5, 320 functions, 400
// instructions (1200 for the copy-path functions named below). Mode-0x100,
// mode-0x300 and the mode-mismatch call sites in FUN_600232d1 are recorded
// and not followed. 0x60023f80 is listed once and its callees are not followed.
// @category OM3
import ghidra.app.script.GhidraScript;
import ghidra.program.model.address.Address;
import ghidra.program.model.listing.Function;
import ghidra.program.model.listing.Instruction;
import ghidra.program.model.symbol.Reference;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

public class T23Walk extends GhidraScript {
  static final int MAX_DEPTH = 6;
  static final int MAX_FUNCS = 320;
  static final int MAX_INS = 400;
  static final int DEEP_INS = 1200;
  static final long[] DEEP = {
      0x60045ed5L, 0x600232d1L, 0x60023389L, 0x60021812L, 0x60023042L,
      0x60023228L, 0x600218eaL, 0x600236eaL, 0x600236a2L, 0x600226c0L,
      0x60022c32L, 0x60021d89L, 0x600229c2L, 0x60023debL, 0x600219edL,
      0x60035febL, 0x60068a54L, 0x60070fd4L, 0x6002347cL, 0x600235b5L,
      0x600235ffL, 0x60023653L
  };
  // Calls in the flash entry that are not the mode 0x10200 path.
  static final long[] SKIP_FROM = {0x600232ecL, 0x600232fbL, 0x6002331cL};
  static final long LOG = 0x60023f80L;
  static final long[] HOOKS = {
      0x6041931eL, 0x6041935bL, 0x6041937fL, 0x604193c0L, 0x604193caL,
      0x60419446L, 0x60419696L, 0x6041a1fbL, 0x609b3c79L
  };
  static final long[] WALKERS = {0x6124f4e5L, 0x6124f55eL, 0x6124f63dL};
  static final long[] WALKER_CALLEES = {
      0x60dd92aeL, 0x6124f11aL, 0x61292972L, 0x6124f23eL, 0x6124f32aL
  };
  static final long[] REF_ADDRS = {
      0x615cc934L, 0x615cc938L, 0x615c540cL, 0x615c59dcL, 0x615c6234L,
      0x60029b28L
  };

  final Set<Long> visited = new HashSet<>();
  final List<String> walk = new ArrayList<>();
  int listed = 0;
  int truncated = 0;
  int notFollowed = 0;

  @Override public void run() throws Exception {
    String[] a = getScriptArgs();
    Path outDir = Paths.get(a[0]);
    Path runs = Paths.get(a[1]);
    Path branches = Paths.get(a[2]);
    Path callers = Paths.get(a[3]);
    Files.createDirectories(outDir);
    println("program " + currentProgram.getName() + " " + currentProgram.getLanguage().getLanguageID());

    hooks(outDir);
    walkLoader();
    Files.write(outDir.resolve("ghidra-walk.txt"), walk, StandardCharsets.UTF_8);
    println("walk functions " + listed + " truncated " + truncated + " not-followed " + notFollowed);

    refs(outDir, runs);
    checkBranches(outDir, branches);
    checkCallers(outDir, callers);
    walkerCallees(outDir);
    println("T23Walk done");
  }

  boolean deep(long addr) {
    for (long d : DEEP) if (d == addr) return true;
    return false;
  }

  boolean skipFrom(long from) {
    for (long s : SKIP_FROM) if (s == from) return true;
    return false;
  }

  void walkLoader() throws Exception {
    ArrayDeque<long[]> q = new ArrayDeque<>();
    q.add(new long[] {0x60045ed5L, 0L, 0L});
    while (!q.isEmpty()) {
      long[] item = q.removeFirst();
      long addr = item[0];
      int depth = (int) item[1];
      long from = item[2];
      if (!visited.add(addr)) {
        walk.add(String.format("ALREADY %08x depth %d from %08x", addr, depth, from));
        continue;
      }
      if (listed >= MAX_FUNCS) {
        notFollowed++;
        walk.add(String.format("CAP-FUNC %08x depth %d from %08x", addr, depth, from));
        continue;
      }
      List<Long> calls = listOne(addr, depth, from);
      for (int i = 0; i + 1 < calls.size(); i += 2) {
        long site = calls.get(i);
        long target = calls.get(i + 1);
        if (skipFrom(site)) {
          notFollowed++;
          walk.add(String.format("SKIP-MODE %08x -> %08x not on mode 0x10200", site, target));
          continue;
        }
        if (addr == LOG) {
          notFollowed++;
          walk.add(String.format("SKIP-LOG %08x -> %08x", site, target));
          continue;
        }
        if (depth + 1 > MAX_DEPTH) {
          notFollowed++;
          walk.add(String.format("NOT-FOLLOWED depth %08x -> %08x", site, target));
          continue;
        }
        if (target < 0x60000000L || target >= 0x62000000L) {
          notFollowed++;
          walk.add(String.format("SKIP-RANGE %08x -> %08x", site, target));
          continue;
        }
        q.add(new long[] {target, depth + 1L, site});
      }
    }
  }

  List<Long> listOne(long addr, int depth, long from) throws Exception {
    listed++;
    int cap = deep(addr) ? DEEP_INS : MAX_INS;
    List<Long> calls = new ArrayList<>();
    Function fn = getFunctionAt(toAddr(addr));
    String how = fn == null ? "no-function" : fn.getName();
    walk.add(String.format("FUNC %08x depth %d from %08x cap %d %s", addr, depth, from, cap, how));
    int n = 0;
    boolean cut = false;
    if (fn != null && fn.getEntryPoint().getOffset() == addr) {
      var it = currentProgram.getListing().getInstructions(fn.getBody(), true);
      while (it.hasNext()) {
        if (n >= cap) { cut = true; break; }
        Instruction ins = it.next();
        walk.add(fmt(ins));
        if (ins.getFlowType().isCall()) collect(ins, calls);
        n++;
      }
    } else {
      long pc = addr;
      while (n < cap) {
        Instruction ins = currentProgram.getListing().getInstructionAt(toAddr(pc));
        if (ins == null) {
          walk.add(String.format("%08x\t??\tno-instruction", pc));
          break;
        }
        walk.add(fmt(ins));
        if (ins.getFlowType().isCall()) collect(ins, calls);
        n++;
        if (ins.getFlowType().isTerminal() && !ins.getFlowType().isCall()) break;
        pc += ins.getLength();
      }
      if (n >= cap) cut = true;
    }
    if (cut) {
      truncated++;
      walk.add(String.format("TRUNCATED %08x cap %d", addr, cap));
    }
    walk.add(String.format("END %08x ins %d calls %d", addr, n, calls.size() / 2));
    return calls;
  }

  void collect(Instruction ins, List<Long> calls) {
    Address[] flows = ins.getFlows();
    if (flows == null || flows.length == 0) {
      walk.add(String.format("CALL-NOFLOW %08x %s", ins.getAddress().getOffset(), ins));
      return;
    }
    for (Address t : flows) {
      calls.add(ins.getAddress().getOffset());
      calls.add(t.getOffset());
      walk.add(String.format("CALL %08x -> %08x", ins.getAddress().getOffset(), t.getOffset()));
    }
  }

  String fmt(Instruction ins) throws Exception {
    byte[] b = ins.getBytes();
    StringBuilder h = new StringBuilder();
    for (byte v : b) h.append(String.format("%02x", v & 0xff));
    return String.format("%08x\t%s\t%s", ins.getAddress().getOffset(), h, ins);
  }

  void hooks(Path outDir) throws Exception {
    List<String> lines = new ArrayList<>();
    lines.add("program " + currentProgram.getName());
    for (long addr : HOOKS) {
      lines.add(String.format("SITE %08x", addr));
      Instruction ins = currentProgram.getListing().getInstructionAt(toAddr(addr));
      if (ins == null) {
        lines.add("  no instruction at site");
        continue;
      }
      int total = 0;
      for (int i = 0; i < 8 && ins != null; i++) {
        lines.add("  " + fmt(ins) + String.format(" len %d", ins.getLength()));
        total += ins.getLength();
        ghidra.program.model.listing.CodeUnit nxt = ins.getNext();
        ins = nxt instanceof Instruction ? (Instruction) nxt : null;
      }
      lines.add(String.format("  first-8-bytes-span %d", total));
    }
    Files.write(outDir.resolve("ghidra-hooks.txt"), lines, StandardCharsets.UTF_8);
  }

  void refs(Path outDir, Path runs) throws Exception {
    List<String> lines = new ArrayList<>();
    List<long[]> spans = new ArrayList<>();
    for (String line : Files.readAllLines(runs, StandardCharsets.UTF_8)) {
      line = line.trim();
      if (line.isEmpty() || line.startsWith("#")) continue;
      String[] p = line.split("\\s+");
      long start = Long.parseLong(p[2], 16);
      long end = Long.parseLong(p[3], 16);
      spans.add(new long[] {start, end});
      lines.add("RUN " + p[0] + " " + p[2] + " " + p[3]);
      dumpRefs(lines, start, "start");
      dumpRefs(lines, end, "end-exclusive");
    }
    for (long addr : REF_ADDRS) dumpRefs(lines, addr, "fixed");
    Files.write(outDir.resolve("ghidra-refs.txt"), lines, StandardCharsets.UTF_8);
  }

  void dumpRefs(List<String> lines, long addr, String tag) {
    int n = 0;
    for (Reference r : currentProgram.getReferenceManager().getReferencesTo(toAddr(addr))) {
      n++;
      if (n <= 30) {
        lines.add(String.format("  REF %s 0x%08x from 0x%08x %s", tag, addr,
            r.getFromAddress().getOffset(), r.getReferenceType()));
      }
    }
    lines.add(String.format("  REF %s 0x%08x count %d", tag, addr, n));
  }

  void checkBranches(Path outDir, Path branches) throws Exception {
    List<String> lines = new ArrayList<>();
    int n = 0;
    int real = 0;
    int shown = 0;
    if (!Files.exists(branches)) {
      lines.add("no candidate file");
    } else {
      for (String line : Files.readAllLines(branches, StandardCharsets.UTF_8)) {
        line = line.trim();
        if (line.isEmpty() || line.startsWith("#")) continue;
        n++;
        String[] p = line.split("\\s+");
        long site = Long.parseLong(p[1], 16);
        Instruction ins = currentProgram.getListing().getInstructionAt(toAddr(site));
        if (ins == null) continue;
        real++;
        if (shown < 80) {
          StringBuilder flows = new StringBuilder();
          Address[] fs = ins.getFlows();
          if (fs != null) for (Address f : fs) flows.append(String.format(" %08x", f.getOffset()));
          lines.add(String.format("INS %s site %08x decoded %s flows%s", p[0], site, ins, flows));
          shown++;
        }
      }
    }
    lines.add(0, "candidates " + n + " instruction-starts " + real);
    Files.write(outDir.resolve("ghidra-branches.txt"), lines, StandardCharsets.UTF_8);
    println("branch candidates " + n + " instruction-starts " + real);
  }

  void checkCallers(Path outDir, Path callers) throws Exception {
    List<String> lines = new ArrayList<>();
    for (long w : WALKERS) {
      lines.add(String.format("WALKER %08x", w));
      int n = 0;
      for (Reference r : currentProgram.getReferenceManager().getReferencesTo(toAddr(w))) {
        n++;
        long from = r.getFromAddress().getOffset();
        lines.add(String.format("  ref from %08x %s", from, r.getReferenceType()));
        dumpBefore(lines, from, 24);
      }
      lines.add("  ref count " + n);
    }
    lines.add("BYTE-PATTERNS");
    if (Files.exists(callers)) {
      for (String line : Files.readAllLines(callers, StandardCharsets.UTF_8)) {
        line = line.trim();
        if (line.isEmpty() || line.startsWith("#")) continue;
        String[] p = line.split("\\s+");
        long site = Long.parseLong(p[1], 16);
        Instruction ins = currentProgram.getListing().getInstructionAt(toAddr(site));
        lines.add(String.format("  pattern %s site %08x ins %s", p[0], site, ins == null ? "none" : ins.toString()));
      }
    }
    Files.write(outDir.resolve("ghidra-callers.txt"), lines, StandardCharsets.UTF_8);
  }

  void dumpBefore(List<String> lines, long addr, int count) throws Exception {
    Instruction ins = currentProgram.getListing().getInstructionAt(toAddr(addr));
    if (ins == null) ins = currentProgram.getListing().getInstructionContaining(toAddr(addr));
    if (ins == null) {
      lines.add("    no instruction");
      return;
    }
    ArrayDeque<Instruction> prev = new ArrayDeque<>();
    Instruction cur = ins;
    for (int i = 0; i < count; i++) {
      ghidra.program.model.listing.CodeUnit p = cur.getPrevious();
      if (!(p instanceof Instruction)) break;
      Instruction pi = (Instruction) p;
      prev.addFirst(pi);
      cur = pi;
    }
    for (Instruction p : prev) lines.add("    " + fmt(p));
    lines.add("    " + fmt(ins) + "  <-- site");
  }

  void walkerCallees(Path outDir) throws Exception {
    List<String> lines = new ArrayList<>();
    for (long addr : WALKER_CALLEES) {
      Function fn = getFunctionContaining(toAddr(addr));
      if (fn == null) fn = getFunctionAt(toAddr(addr));
      if (fn == null) {
        lines.add(String.format("CALLEE %08x no-function", addr));
        continue;
      }
      int mul = 0;
      int n = 0;
      var it = currentProgram.getListing().getInstructions(fn.getBody(), true);
      while (it.hasNext()) {
        Instruction ins = it.next();
        n++;
        byte[] b = ins.getBytes();
        if (b.length >= 3 && (b[0] & 0xff) == 0xF9 && (b[2] & 0xff) == 0x18
            && (b[1] & 0xff) >= 0x14 && (b[1] & 0xff) <= 0x17) mul++;
        String text = ins.toString();
        if (text.contains("0x615cc934") || text.contains("0x615c540c") || text.contains("0x615c59dc")
            || text.contains("0x615c6234")) {
          lines.add(String.format("  HIT %08x %s", ins.getAddress().getOffset(), text));
        }
      }
      lines.add(String.format("CALLEE %08x %s body %08x-%08x ins %d mul24 %d",
          addr, fn.getName(), fn.getBody().getMinAddress().getOffset(),
          fn.getBody().getMaxAddress().getOffset(), n, mul));
    }
    Files.write(outDir.resolve("ghidra-callees.txt"), lines, StandardCharsets.UTF_8);
  }
}
