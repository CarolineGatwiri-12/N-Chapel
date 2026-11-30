/**
 * Works around a Next.js static-export bug on Windows.
 *
 * The client router prefetches per-segment files named like
 *   out/watch/__next.watch.__PAGE__.txt
 * but on Windows `next build` writes them as nested folders instead
 *   out/watch/__next.watch/__PAGE__.txt
 * (node_modules/next/dist/export/index.js turns "/" into "." but the path
 * it gets uses "\" on Windows). The browser then gets 404s and some link
 * clicks fall back to full page reloads.
 *
 * This flattens any such folders back into dotted file names. On Linux
 * (e.g. Cloudflare's build servers) there is nothing to fix and it exits.
 */
import { promises as fs } from "node:fs";
import path from "node:path";

const OUT = path.resolve(process.argv[2] ?? "out");
let moved = 0;

async function walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) await flatten(full, dir, entry.name);
    else await walk(full);
  }
}

/** Move every file under `src` to `dest/<prefix>.<relative path with dots>`, then remove `src`. */
async function flatten(src, dest, prefix) {
  const files = [];
  const collect = async (d) => {
    for (const e of await fs.readdir(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) await collect(p);
      else files.push(p);
    }
  };
  await collect(src);
  for (const file of files) {
    const rel = path.relative(src, file).split(path.sep).join(".");
    await fs.rename(file, path.join(dest, `${prefix}.${rel}`));
    moved++;
  }
  await fs.rm(src, { recursive: true, force: true });
}

try {
  await fs.access(OUT);
} catch {
  console.error(`[fix-export-segments] ${OUT} not found; run next build first`);
  process.exit(1);
}
await walk(OUT);
console.log(`[fix-export-segments] ${moved ? `flattened ${moved} segment files` : "nothing to fix"}`);
