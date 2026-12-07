// VS Code-style headless workload, upstream @xterm/headless vs our dist, in fresh processes.
//   node scripts/bench-headless.mjs [runs=7] [--dist path/to/xterm-headless.js]
// Each run spawns one process per implementation (alternating), each doing 5 reps in-process
// (as ~/vscodelil/scripts/ab-libs.mjs does) and reporting the median rep. Prints the median over runs
// (wall and process CPU time) and whether both implementations produced the same text.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const median = (a) => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1]; };

if (process.argv[2] === "--child") {
  const which = process.argv[3];
  const mod = which === "upstream"
    ? await import(pathToFileURL(join(root, "node_modules/@xterm/headless/lib-headless/xterm-headless.js")).href)
    : await import(pathToFileURL(resolve(process.argv[4])).href);
  const Terminal = mod.Terminal ?? mod.default.Terminal;
  let data = "";
  for (let i = 0; i < 40000; i++) data += "\x1b[3" + (i % 8) + "m" + String(i).padStart(6, "0") + "\x1b[0m src/vs/base/common/" + "abcdefghij".repeat(i % 7) + ".ts \x1b[1mok\x1b[22m\r\n";
  const ts = [], cpu = [];
  let digest = "";
  for (let rep = 0; rep < 5; rep++) {
    globalThis.gc?.();
    const t = performance.now(), c = process.cpuUsage();
    const term = new Terminal({ cols: 120, rows: 30, scrollback: 1000, allowProposedApi: true });
    await new Promise((r) => term.write(data, r));
    const b = term.buffer.active;
    let s = "";
    for (let y = 0; y < b.length; y++) s += b.getLine(y).translateToString(true) + "\n";
    term.dispose();
    ts.push(performance.now() - t);
    const cu = process.cpuUsage(c);
    cpu.push((cu.user + cu.system) / 1000);
    digest = createHash("sha1").update(s).digest("hex").slice(0, 12);
  }
  process.stdout.write(JSON.stringify({ ms: median(ts), cpu: median(cpu), digest }));
  process.exit(0);
}

const args = process.argv.slice(2);
const di = args.indexOf("--dist");
const dist = di >= 0 ? args.splice(di, 2)[1] : join(root, "dist/xterm-headless.js");
const runs = Number(args[0] ?? 7);
const res = { upstream: [], ours: [] }, cpu = { upstream: [], ours: [] };
const digests = { upstream: new Set(), ours: new Set() };
for (let i = 0; i < runs; i++) {
  for (const which of i % 2 ? ["ours", "upstream"] : ["upstream", "ours"]) {
    const r = spawnSync(process.execPath, ["--expose-gc", fileURLToPath(import.meta.url), "--child", which, dist], { encoding: "utf8" });
    if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
    const { ms, cpu: c, digest } = JSON.parse(r.stdout);
    res[which].push(ms);
    cpu[which].push(c);
    digests[which].add(digest);
  }
}
const a = median(res.upstream), b = median(res.ours);
const same = digests.upstream.size === 1 && digests.ours.size === 1 && [...digests.upstream][0] === [...digests.ours][0];
const lo = (x) => Math.min(...x).toFixed(1);
console.log(`upstream ${a.toFixed(1)} ms  ours ${b.toFixed(1)} ms  ratio ${(a / b).toFixed(2)}x  (min ${lo(res.upstream)} vs ${lo(res.ours)})  output ${same ? "same" : "DIFFERENT"}`);
console.log(`cpu: upstream ${median(cpu.upstream).toFixed(1)} ms  ours ${median(cpu.ours).toFixed(1)} ms  ratio ${(median(cpu.upstream) / median(cpu.ours)).toFixed(2)}x`);
console.log(`  upstream runs: ${res.upstream.map((x) => x.toFixed(1)).join(" ")}`);
console.log(`  ours runs:     ${res.ours.map((x) => x.toFixed(1)).join(" ")}`);
