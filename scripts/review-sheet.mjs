// Builds a small HTML contact sheet of candidate Unsplash photos so they can be
// visually reviewed quickly (one screenshot instead of many file reads).
//
// Run with: node scripts/review-sheet.mjs <sheet-slug> id1 id2 id3 ...
import {
    mkdirSync,
    writeFileSync
} from "node:fs";
import {
    dirname,
    resolve
} from "node:path";
import {
    fileURLToPath
} from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const [slug, ...ids] = process.argv.slice(2);

if (!slug || ids.length === 0) {
    console.error("usage: node scripts/review-sheet.mjs <sheet-slug> id1 id2 ...");
    process.exit(1);
}

const outDir = resolve(here, "..", ".qa", "sheets");
mkdirSync(outDir, {
    recursive: true
});

const cards = ids
    .map(
        (id, index) => `  <figure>
    <img src="https://images.unsplash.com/photo-${id}?auto=format&fm=webp&fit=crop&w=480&q=60" alt="">
    <figcaption>#${index + 1} ${id}</figcaption>
  </figure>`,
    )
    .join("\n");

const html = `<!doctype html>
<html><head><meta charset="utf-8"><title>${slug}</title>
<style>
  body{margin:0;background:#0b1622;color:#dbe6f0;font:12px/1.4 system-ui,sans-serif}
  h1{font-size:14px;padding:10px 14px;margin:0;letter-spacing:.08em;text-transform:uppercase}
  .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:0 14px 14px}
  figure{margin:0;background:#132435;border:1px solid #1e3a52;border-radius:6px;overflow:hidden}
  img{display:block;width:100%;height:190px;object-fit:cover;background:#1b2f43}
  figcaption{padding:4px 6px;color:#8fb3d0;font-size:11px}
</style></head>
<body><h1>${slug}</h1><div class="grid">
${cards}
</div></body></html>`;

const target = resolve(outDir, `${slug}.html`);
writeFileSync(target, html, "utf8");
console.log(target);