// Scrapes Unsplash search result pages for candidate photo IDs (no API key
// needed) and downloads a small thumbnail of each so the choices can be
// reviewed visually before they are wired into scripts/fetch-photos.mjs.
//
// Run with: node scripts/find-photos.mjs
// Output:   .qa/search/<slot>/<n>-<id>.jpg  +  .qa/search/index.json
import {
    mkdirSync,
    writeFileSync,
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
const outRoot = resolve(here, "..", ".qa", "search");

const queries = {
    "product-inverter": "solar inverter",
    "product-vfd": "variable frequency drive industrial panel",
    "product-led": "led bulb lighting",
    "product-electrical": "electrical circuit breaker switchgear",
    "product-cable": "electrical cable wires coil",
    "control-panel": "industrial control panel",
    "testing-lab": "electronics laboratory bench testing",
    "assembly-bench": "electronics assembly workbench",
    "workshop-floor": "industrial workshop factory interior",
    warehouse: "electrical warehouse shelves",
    "solar-installation": "solar panel installation worker roof",
};

const perQuery = 8;

rmSync(outRoot, {
    recursive: true,
    force: true
});
mkdirSync(outRoot, {
    recursive: true
});

const index = {};

for (const [slot, query] of Object.entries(queries)) {
    const dir = resolve(outRoot, slot);
    mkdirSync(dir, {
        recursive: true
    });
    const ids = new Set();

    try {
        const res = await fetch(
            `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=${perQuery}`, {
                headers: {
                    accept: "application/json",
                    "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36",
                },
            },
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        for (const item of json.results ?? []) {
            const id = (item.id ?? "").replace(/^photo-/, "");
            if (id) ids.add(id);
        }
    } catch (error) {
        console.warn(`FAIL search ${slot}: ${error.message}`);
    }

    index[slot] = [...ids];

    let n = 0;
    for (const id of index[slot]) {
        n += 1;
        try {
            const res = await fetch(
                `https://images.unsplash.com/photo-${id}?auto=format&fm=jpg&fit=crop&w=420&h=315&q=70`,
            );
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const buf = Buffer.from(await res.arrayBuffer());
            if (buf.byteLength < 3000) throw new Error("small");
            writeFileSync(resolve(dir, `${String(n).padStart(2, "0")}-${id}.jpg`), buf);
            console.log(`ok   ${slot} #${n} ${id}`);
        } catch (error) {
            console.warn(`FAIL ${slot} ${id}: ${error.message}`);
        }
    }
}

writeFileSync(resolve(outRoot, "index.json"), JSON.stringify(index, null, 2));
console.log(`\nCandidates written to ${outRoot}`);