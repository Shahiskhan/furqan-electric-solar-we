// Re-downloads photo slots from a hand-picked, visually verified set of
// Unsplash photo IDs, replacing the previous (wrong-subject) picks.
//
// Run with: node scripts/pick-photos.mjs
import {
    mkdirSync,
    writeFileSync,
    rmSync,
    existsSync
} from "node:fs";
import {
    dirname,
    resolve
} from "node:path";
import {
    fileURLToPath
} from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outRoot = resolve(here, "..", "public", "images", "photos");

/** @type {Record<string, {id: string, widths: number[], ratio?: "4:3"}>} */
const picks = {
    "product-inverter": {
        id: "1624397640148-949b1732bb0a",
        widths: [640, 960, 1280],
        ratio: "4:3"
    },
    "product-vfd": {
        id: "1581091226825-a6a2a5aee158",
        widths: [640, 960, 1280],
        ratio: "4:3"
    },
    "product-led": {
        id: "1565814329452-e1efa11c5b89",
        widths: [640, 960, 1280],
        ratio: "4:3"
    },
    "product-electrical": {
        id: "1544724569-5f546fd6f2b5",
        widths: [640, 960, 1280],
        ratio: "4:3"
    },
    "assembly-bench": {
        id: "1565043666747-69f6646db940",
        widths: [640, 960, 1280]
    },
    "control-panel": {
        id: "1621905252507-b35492cc74b4",
        widths: [640, 960, 1280]
    },
    "testing-lab": {
        id: "1581091215367-59ab6e0d1c2a",
        widths: [640, 960, 1280]
    },
};

const url = (photo, width, format) =>
    `https://images.unsplash.com/photo-${photo.id}?auto=format&fm=${format}&fit=crop&crop=entropy&w=${width}${
    photo.ratio ? `&h=${Math.round(width * 3 / 4)}` : ""
  }&q=${format === "avif" ? 58 : 74}`;

let ok = 0;
let fail = 0;

for (const [slug, photo] of Object.entries(picks)) {
    const dir = resolve(outRoot, slug);
    if (existsSync(dir)) rmSync(dir, {
        recursive: true,
        force: true
    });
    mkdirSync(dir, {
        recursive: true
    });
    for (const width of photo.widths) {
        for (const format of ["avif", "webp"]) {
            const target = resolve(dir, `${slug}-${width}.${format}`);
            try {
                const res = await fetch(url(photo, width, format));
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const buf = Buffer.from(await res.arrayBuffer());
                if (buf.byteLength < 4000) throw new Error("tiny payload");
                writeFileSync(target, buf);
                ok += 1;
            } catch (error) {
                fail += 1;
                console.warn(`FAIL ${slug}-${width}.${format}: ${error.message}`);
            }
        }
    }
    console.log(`done ${slug}`);
}

console.log(`\nok=${ok} fail=${fail}`);