// Builds the npm delivery: node scripts/build.mjs [--profile dev|fast|balanced|max]
// Compiles both entries (`xterm-headless` and browser `xterm`) into dist/ (ESM + CJS + types)
// and copies the upstream public typings next to them.
// Each entry is compiled independently (avoids a Nov 2026 multi-entry delivery TDZ bug where
// hoisted class bindings could be declared after first use).
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { lilscript } from "./compiler.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const profileIdx = argv.indexOf("--profile");
const profile = profileIdx >= 0 && argv[profileIdx + 1] ? argv[profileIdx + 1] : "fast";

const entries = [
  { name: "xterm-headless", src: "src/entries/headless.lil" },
  { name: "xterm", src: "src/entries/browser.lil" },
];

mkdirSync(join(root, "dist/types"), { recursive: true });

for (const { name, src } of entries) {
  const esm = spawnSync(
    lilscript(),
    [src, "--target", "js-module", "--profile", profile, "--emit-types", "-o", `dist/${name}.js`],
    { cwd: root, stdio: "inherit" }
  );
  if (esm.status !== 0) process.exit(esm.status ?? 1);

  const cjs = spawnSync(
    lilscript(),
    [src, "--target", "js-module", "--format", "cjs", "--profile", profile, "-o", `dist/${name}.cjs`],
    { cwd: root, stdio: "inherit" }
  );
  if (cjs.status !== 0) process.exit(cjs.status ?? 1);

  copyFileSync(join(root, `upstream/typings/${name}.d.ts`), join(root, `dist/types/${name}.d.ts`));
}

for (const { name } of entries) {
  const r = spawnSync(
    process.execPath,
    ["-e", `try { require(${JSON.stringify(join(root, `dist/${name}.cjs`))}) } catch (e) { console.error(String(e)); process.exit(1) }`],
    { encoding: "utf8" }
  );
  if (r.status !== 0) console.warn(`warning: dist/${name}.cjs does not load: ${r.stderr.trim().slice(0, 200)}`);
}
