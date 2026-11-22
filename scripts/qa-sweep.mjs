// Final acceptance sweep: routes, console, images, headings, links.
// Usage: node scripts/qa-sweep.mjs [baseUrl]
import {
    chromium
} from "playwright";
import {
    readFileSync
} from "node:fs";
import {
    fileURLToPath
} from "node:url";
import {
    dirname,
    resolve
} from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const base = (process.argv[2] ?? "http://localhost:4190").replace(/\/+$/, "");

const productSource = readFileSync(resolve(here, "..", "src/data/products.ts"), "utf8");
const slugs = [...productSource.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const routes = [
    "/", "/about", "/products", "/manufacturing", "/why-us", "/gallery", "/contact",
    ...slugs.map((s) => `/products/${s}`),
    "/no-such-page-404",
];

const browser = await chromium.launch();
const page = await browser.newPage({
    viewport: {
        width: 1440,
        height: 900
    }
});

const problems = [];
let pass = 0,
    brokenImages = 0,
    consoleIssues = 0;

for (const route of routes) {
    const errors = [];
    const onConsole = (msg) => {
        if (msg.type() === "error" || msg.type() === "warning") errors.push(`${msg.type()}: ${msg.text()}`);
    };
    page.on("console", onConsole);

    const res = await page.goto(base + route, {
        waitUntil: "networkidle"
    });
    const status = res?.status() ?? 0;

    // scroll whole page so lazy images load
    await page.evaluate(async () => {
        await new Promise((done) => {
            let y = 0;
            const step = () => {
                y += 600;
                window.scrollTo(0, y);
                if (y < document.body.scrollHeight) setTimeout(step, 90);
                else {
                    window.scrollTo(0, 0);
                    setTimeout(done, 350);
                }
            };
            step();
        });
    });
    await page.waitForTimeout(300);

    const audit = await page.evaluate(() => {
        const imgs = [...document.images];
        return {
            broken: imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
            noAlt: imgs.filter((i) => !i.hasAttribute("alt")).length,
            h1: document.querySelectorAll("h1").length,
            title: document.title,
            desc: document.querySelector('meta[name="description"]')?.content ?? "",
            canonical: document.querySelector('link[rel="canonical"]')?.href ?? "",
            internalLinks: [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute("href")),
        };
    });

    page.off("console", onConsole);
    consoleIssues += errors.length;
    brokenImages += audit.broken.length;
    if (audit.broken.length) problems.push(`${route} broken images: ${audit.broken.join(", ")}`);
    if (audit.noAlt) problems.push(`${route} images missing alt: ${audit.noAlt}`);
    if (audit.h1 !== 1 && route !== "/no-such-page-404") problems.push(`${route} h1 count = ${audit.h1}`);
    if (!audit.title) problems.push(`${route} missing title`);
    if (!audit.desc) problems.push(`${route} missing meta description`);
    if (!audit.canonical) problems.push(`${route} missing canonical`);
    if (errors.length) problems.push(`${route} console: ${errors.slice(0, 3).join(" | ")}`);

    const expect = route === "/no-such-page-404" ? [200, 404] : [200];
    if (!expect.includes(status)) problems.push(`${route} HTTP ${status}`);
    else pass++;
}

// link crawl
const internal = new Set();
for (const route of routes.slice(0, 7)) {
    await page.goto(base + route, {
        waitUntil: "domcontentloaded"
    });
    const hrefs = await page.evaluate(() => [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute("href")));
    hrefs.forEach((h) => internal.add(h.split("#")[0].split("?")[0] || "/"));
}
const deadLinks = [];
for (const href of internal) {
    if (!href) continue;
    const r = await page.request.get(base + href);
    if (r.status() >= 400) deadLinks.push(`${href} -> ${r.status()}`);
}
problems.push(...deadLinks.map((d) => `dead link: ${d}`));

// mobile breakpoint smoke
await page.setViewportSize({
    width: 390,
    height: 844
});
await page.goto(base + "/", {
    waitUntil: "networkidle"
});
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
if (overflow > 1) problems.push(`mobile horizontal overflow: ${overflow}px`);

await browser.close();

console.log(`\n=== QA SWEEP @ ${base} ===`);
console.log(`routes passed : ${pass}/${routes.length}`);
console.log(`broken images : ${brokenImages}`);
console.log(`console issues: ${consoleIssues}`);
console.log(`links checked : ${internal.size} (dead: ${deadLinks.length})`);
console.log(`mobile overflow: ${overflow}px`);
console.log(problems.length ? `\nPROBLEMS:\n- ${problems.join("\n- ")}` : "\nCLEAN: no problems found.");
process.exit(problems.length ? 1 : 0);