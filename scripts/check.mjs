// Type-checks modules: node scripts/check.mjs src/common/buffer/CellData.lil ...
// (each module is checked together with everything it imports; no files are written).
import { spawnSync } from "node:child_process";
import { lilscript } from "./compiler.mjs";
const files = process.argv.slice(2);
let failed = 0;
for (const f of files) {
  const r = spawnSync(lilscript(), [f, "--target", "js-module", "--check"], { stdio: "inherit" });
  if (r.status !== 0) failed++;
}
process.exit(failed ? 1 : 0);
