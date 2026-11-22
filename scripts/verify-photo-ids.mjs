// Verifies candidate Unsplash photo IDs by requesting a tiny derivative and
// checking that imgix actually returns an image. Prints the normalized id, the
// response content-type and the byte size so the caller can swap in real IDs.
//
// Pass a label with the id when you want a visual contact sheet, e.g.
//   node scripts/verify-photo-ids.mjs inverter:1621905251189-08b45d6a269e ...
// The labelled derivatives are saved to .qa/candidates/<width>.webp so they can be
// reviewed as one sheet with scripts/candidate-sheet.mjs.
//
// Run with: node scripts/verify-photo-ids.mjs <id|label:id> [id|label:id...]
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const args = process.argv.slice(2);
if (args.length === 0) {
  console.log("usage: node scripts/verify-photo-ids.mjs <id|label:id> [id|label:id...]");
  process.exit(0);
}

const outDir = resolve(here, "..", ".qa", "candidates");
mkdirSync(outDir, { recursive: true });

for (const arg of args) {
  const labeled = arg.includes(":") ? arg.split(":") : [null, arg];
  const label = labeled[0];
  const clean = labeled[1].replace(/^photo-/, "").replace(/^\/+/, "");
  const endpoint = `https://images.unsplash.com/photo-${clean}?auto=format&fm=webp&fit=crop&w=640&q=62`;
  try {
    const response = await fetch(endpoint, { redirect: "follow" });
    const buffer = Buffer.from(await response.arrayBuffer());
    const type = response.headers.get("content-type") ?? "?";
    const ok = response.ok && type.startsWith("image/");
    if (ok && label) writeFileSync(resolve(outDir, `${label}.webp`), buffer);
    console.log(
      `${ok ? "OK  " : "BAD "} ${label ? `${label} ` : ""}${clean} ${response.status} ${type} ${buffer.byteLength}B`,
    );
  } catch (error) {
    console.log(`ERR  ${clean} ${error.message}`);
  }
}
