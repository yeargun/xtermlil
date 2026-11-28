// Locates the LilScript compiler: $LILSCRIPT, `lilscript` on PATH, or ~/lilscript's release build.
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
export function lilscript() {
  if (process.env.LILSCRIPT) return process.env.LILSCRIPT;
  const which = spawnSync("sh", ["-c", "command -v lilscript"], { encoding: "utf8" });
  if (which.status === 0 && which.stdout.trim()) return which.stdout.trim();
  const local = join(homedir(), "lilscript/target/release/lilscript");
  if (existsSync(local)) return local;
  throw new Error("lilscript compiler not found: set LILSCRIPT");
}
