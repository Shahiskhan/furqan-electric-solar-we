// Generates public/sitemap.xml from the product catalogue and static routes.
// Run with: node scripts/generate-sitemap.mjs
import {
    readFileSync,
    writeFileSync
} from "node:fs";
import {
    fileURLToPath
} from "node:url";
import {
    dirname,
    resolve
} from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const read = (path) => readFileSync(resolve(here, "..", path), "utf8");

const productSource = read("src/data/products.ts");
const siteSource = read("src/config/site.ts");

const slugs = [...new Set([...productSource.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]))];
const siteUrl = siteSource.match(/url:\s*"([^"]+)"/)?.[1] ?? "https://furqanelectric.com";
// Normalised once so a trailing slash in site config cannot produce "//about".
const base = siteUrl.replace(/\/+$/, "");

const staticRoutes = [{
        loc: "/",
        priority: "1.0"
    },
    {
        loc: "/about",
        priority: "0.8"
    },
    {
        loc: "/products",
        priority: "0.9"
    },
    {
        loc: "/services",
        priority: "0.8"
    },
    {
        loc: "/manufacturing",
        priority: "0.7"
    },
    {
        loc: "/why-us",
        priority: "0.7"
    },
    {
        loc: "/gallery",
        priority: "0.6"
    },
    {
        loc: "/contact",
        priority: "0.8"
    },
];

const urls = [...staticRoutes, ...slugs.map((slug) => ({
    loc: `/products/${slug}`,
    priority: "0.6"
}))];
const lastmod = new Date().toISOString().slice(0, 10);

const escapeXml = (value) =>
    value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const entries = urls
    .map(
        ({
            loc,
            priority
        }) => `  <url>
    <loc>${escapeXml(`${base}${loc}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(`${base}${loc}?lang=en`)}" />
    <xhtml:link rel="alternate" hreflang="ur" href="${escapeXml(`${base}${loc}?lang=ur`)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${base}${loc}`)}" />
  </url>`,
    )
    .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;

writeFileSync(resolve(here, "..", "public", "sitemap.xml"), xml, "utf8");
console.log(`sitemap.xml written with ${urls.length} URLs (${slugs.length} products)`);
