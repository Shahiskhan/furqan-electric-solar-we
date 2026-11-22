// Visual review helper: renders every downloaded photo width-960 into a single
// contact sheet so the art direction can be checked in one screenshot.
// Usage: node scripts/contact-sheet.mjs
import {
    chromium
} from "playwright";
import {
    readdirSync,
    readFileSync,
    statSync
} from "node:fs";
import {
    dirname,
    extname,
    resolve
} from "node:path";
import {
    fileURLToPath
} from "node:url";
import {
    createServer
} from "node:http";

const here = dirname(fileURLToPath(import.meta.url));
const publicDir = resolve(here, "..", "public");
const root = resolve(publicDir, "images", "photos");

const MIME = {
    ".webp": "image/webp",
    ".avif": "image/avif",
    ".png": "image/png",
    ".jpg": "image/jpeg"
};
const server = createServer((req, res) => {
    const rel = decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "");
    const path = resolve(publicDir, rel);
    if (!path.startsWith(publicDir)) {
        res.writeHead(403).end();
        return;
    }
    try {
        const body = readFileSync(path);
        res.writeHead(200, {
            "content-type": MIME[extname(path)] ?? "application/octet-stream"
        });
        res.end(body);
    } catch {
        res.writeHead(404).end();
    }
});
await new Promise((ok) => server.listen(4319, ok));
const base = "http://127.0.0.1:4319";

// Optional filter: node scripts/contact-sheet.mjs candidate
const filter = process.argv[2] ?? "";

const slugs = readdirSync(root).filter(
    (slug) => statSync(resolve(root, slug)).isDirectory() && slug.includes(filter),
);

const tiles = slugs
    .map((slug) => {
        const file = readdirSync(resolve(root, slug))
            .filter((f) => /-960\.(webp|avif|jpg|png)$/.test(f))
            .sort()[0];
        if (!file) return "";
        const src = `${base}/images/photos/${slug}/${file}`;
        return `<figure><img src="${src}" alt="${slug}"><figcaption>${slug}</figcaption></figure>`;
    })
    .join("\n");

const html = `<!doctype html><meta charset="utf-8">
<style>
  body{margin:0;background:#0d1b2a;font:13px/1.3 system-ui,sans-serif;color:#e8eef5}
  main{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:14px}
  figure{margin:0;background:#16283c;border-radius:10px;overflow:hidden}
  img{display:block;width:100%;height:260px;object-fit:cover}
  figcaption{padding:8px 10px;font-weight:600;letter-spacing:.02em}
</style>
<main>${tiles}</main>`;

const browser = await chromium.launch();
const page = await browser.newPage({
    viewport: {
        width: 1500,
        height: 1200
    }
});
await page.setContent(html, {
    waitUntil: "networkidle"
});
await page.screenshot({
    path: resolve(here, "..", ".qa", `contact-sheet${filter ? "-" + filter : ""}.png`),
    fullPage: true,
});
await browser.close();
server.close();
console.log(`contact sheet: ${slugs.length} photos`);