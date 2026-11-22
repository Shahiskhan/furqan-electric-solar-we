// Builds a single contact sheet (HTML) from every derivative that was saved by
// scripts/verify-photo-ids.mjs, so a set of candidate photos can be reviewed at a
// glance instead of one at a time.
// Run with: node scripts/candidate-sheet.mjs
import {
    readdirSync,
    writeFileSync,
    mkdirSync
} from "node:fs";
import {
    dirname,
    resolve
} from "node:path";
import {
    fileURLToPath
} from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const dir = resolve(here, "..", ".qa", "candidates");
mkdirSync(dir, {
    recursive: true
});

const files = readdirSync(dir).filter((f) => f.endsWith(".webp")).sort();

const cards = files
    .map(
        (file) => `      <figure>
        <img src="candidates/${file}" alt="${file}" loading="eager" />
        <figcaption>${file.replace(/\.webp$/, "")}</figcaption>
      </figure>`,
    )
    .join("\n");

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Photo candidate contact sheet</title>
    <style>
      body { margin: 0; padding: 24px; background: #0b1b2b; color: #e8eef5;
             font: 13px/1.4 ui-sans-serif, system-ui, sans-serif; }
      h1 { font-size: 15px; font-weight: 600; letter-spacing: .08em;
           text-transform: uppercase; color: #9fc0da; margin: 0 0 18px; }
      grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }
      figure { margin: 0; background: #12283c; border: 1px solid #1e3f5a; border-radius: 8px; overflow: hidden; }
      img { display: block; width: 100%; height: 180px; object-fit: cover; }
      figcaption { padding: 8px 10px; font-weight: 600; color: #f5c928; }
    </style>
  </head>
  <body>
    <h1>Photo candidates — ${files.length} images</h1>
    <grid>
${cards}
    </grid>
  </body>
</html>
`;

writeFileSync(resolve(dir, "sheet.html"), html, "utf8");
console.log(`contact sheet written: ${resolve(dir, "sheet.html")} (${files.length} images)`);