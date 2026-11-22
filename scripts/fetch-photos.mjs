// Downloads the temporary, appropriately licensed photography used by the site.
//
// All images come from Unsplash and are published under the Unsplash License
// (https://unsplash.com/license): free to use for commercial purposes, no
// attribution required, no permission needed. They are TEMPORARY placeholders
// and are documented as illustrative photography in src/data/photos.ts.
//
// Photography on Unsplash is served through imgix, which transcodes on the fly,
// so we can request AVIF/WebP derivative widths without any local build tooling.
//
// Run with: node scripts/fetch-photos.mjs
// Force a re-download of every derivative: node scripts/fetch-photos.mjs --force
import {
    mkdirSync,
    writeFileSync,
    existsSync,
    rmSync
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
const force = process.argv.includes("--force");

/** @typedef {{ id: string, widths?: number[], ratio?: string }} Photo */

/**
 * Verified Unsplash IDs. Every `id` below has been visually reviewed so the
 * subject matches the slot (inverter / VFD / LED panel / switchgear / cable).
 */
const photos = /** @type {Record<string, Photo>} */ ({
    "hero-solar-facility": {
        id: "1509391366360-2e959784a276",
        widths: [1280, 1920, 2560],
        ratio: "16:9"
    },
    "workshop-floor": {
        id: "1581092160562-40aa08e78837",
        widths: [640, 960, 1280, 1920],
        ratio: "16:9"
    },
    "assembly-bench": {
        id: "1581092918056-0c4c3acd3789",
        widths: [640, 960, 1280],
        ratio: "16:9"
    },
    "control-panel": {
        id: "1592833159155-c62df1b65634",
        widths: [640, 960, 1280],
        ratio: "16:9"
    },
    "testing-lab": {
        id: "1581092160562-40aa08e78837",
        widths: [640, 960, 1280],
        ratio: "16:9"
    },
    "solar-installation": {
        id: "1508514177221-188b1cf16e9d",
        widths: [640, 960, 1280, 1920],
        ratio: "16:9"
    },
    warehouse: {
        id: "1553413077-190dd305871c",
        widths: [640, 960, 1280],
        ratio: "16:9"
    },
    "product-inverter": {
        id: "1621905251189-08b45d6a269e",
        widths: [640, 960, 1280],
        ratio: "4:3"
    },
    "product-vfd": {
        id: "1606761568499-6d2451b23c66",
        widths: [640, 960, 1280],
        ratio: "4:3"
    },
    "product-led": {
        id: "1550985616-10810253b84d",
        widths: [640, 960, 1280],
        ratio: "4:3"
    },
    "product-electrical": {
        id: "1559302504-64aae6ca6b6d",
        widths: [640, 960, 1280],
        ratio: "4:3"
    },
    "product-cable": {
        id: "1594818379496-da1e345b0ded",
        widths: [640, 960, 1280],
        ratio: "4:3"
    },
});

const variants = ["avif", "webp"];

const heightFor = (width, ratio) => {
    if (ratio === "4:3") return Math.round((width * 3) / 4);
    if (ratio === "3:2") return Math.round((width * 2) / 3);
    if (ratio === "16:9") return Math.round((width * 9) / 16);
    return undefined;
};

const url = (photo, width, format) => {
    const h = heightFor(width, photo.ratio);
    return `https://images.unsplash.com/photo-${photo.id}?auto=format&fm=${format}&fit=crop&crop=entropy&w=${width}${
    h ? `&h=${h}` : ""
  }&q=${format === "avif" ? 58 : 74}`;
};

let downloaded = 0;
let skipped = 0;
let failed = 0;

for (const [slug, photo] of Object.entries(photos)) {
    const dir = resolve(outRoot, slug);
    if (force) rmSync(dir, {
        recursive: true,
        force: true
    });
    mkdirSync(dir, {
        recursive: true
    });

    for (const width of photo.widths ?? [640, 960, 1280]) {
        for (const format of variants) {
            const target = resolve(dir, `${slug}-${width}.${format}`);
            if (!force && existsSync(target)) {
                skipped += 1;
                continue;
            }
            try {
                const response = await fetch(url(photo, width, format));
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const buffer = Buffer.from(await response.arrayBuffer());
                if (buffer.byteLength < 4000) throw new Error("suspiciously small payload");
                writeFileSync(target, buffer);
                downloaded += 1;
                console.log(`ok   ${slug}-${width}.${format} ${(buffer.byteLength / 1024).toFixed(0)}kB`);
            } catch (error) {
                failed += 1;
                console.warn(`FAIL ${slug}-${width}.${format}: ${error.message}`);
            }
        }
    }
}

console.log(`\nDone. downloaded=${downloaded} skipped=${skipped} failed=${failed}`);