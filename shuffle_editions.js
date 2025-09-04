// Randomly reassign token IDs across the full build so 1/1, Light, Dark, Holo are interleaved.
// Usage: node shuffle_editions.js 2222
// Requires a standard HashLips/Art-Engine build layout: build/images/*.png, build/json/*.json

const fs = require("fs");
const path = require("path");

const TOTAL = parseInt(process.argv[2] || "0", 10);
if (!TOTAL) {
  console.error("Usage: node shuffle_editions.js <total_editions>");
  process.exit(1);
}

const imagesDir = path.join("build", "images");
const jsonDir   = path.join("build", "json");

// ---- helpers ----
const rnd = (arr) => {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const exists = (p) => fs.existsSync(p);

// Sanity checks
if (!exists(imagesDir) || !exists(jsonDir)) {
  console.error("Could not find build/images or build/json. Generate first, then run this.");
  process.exit(1);
}

// 1) Build a permutation of [1..TOTAL]
const oldIds = Array.from({ length: TOTAL }, (_, i) => i + 1);
const newIds = rnd([...oldIds]);

// 2) First pass: rename all files to temp names to avoid collisions
for (const id of oldIds) {
  const img = path.join(imagesDir, `${id}.png`);
  const jsn = path.join(jsonDir, `${id}.json`);
  if (!exists(img) || !exists(jsn)) {
    console.error(`Missing ${id}.png or ${id}.json — aborting.`);
    process.exit(1);
  }
  fs.renameSync(img, path.join(imagesDir, `__tmp_${id}.png`));
  fs.renameSync(jsn, path.join(jsonDir,   `__tmp_${id}.json`));
}

// 3) Second pass: move to new IDs and patch metadata
for (let i = 0; i < TOTAL; i++) {
  const oldId = oldIds[i];
  const newId = newIds[i];

  const tmpImg = path.join(imagesDir, `__tmp_${oldId}.png`);
  const tmpJson = path.join(jsonDir,  `__tmp_${oldId}.json`);

  const newImg = path.join(imagesDir, `${newId}.png`);
  const newJson = path.join(jsonDir,  `${newId}.json`);

  // Move image
  fs.renameSync(tmpImg, newImg);

  // Patch and move JSON
  const meta = JSON.parse(fs.readFileSync(tmpJson, "utf-8"));

  // Common fields in HashLips builds
  if (typeof meta.edition === "number") meta.edition = newId;

  if (typeof meta.name === "string") {
    // Standard "Name #123" pattern → preserve prefix, change number
    const m = meta.name.match(/^(.*?)(\s*#\s*)\d+$/);
    meta.name = m ? `${m[1]} #${newId}` : `${meta.name.split("#")[0].trim()} #${newId}`;
  }

  if (typeof meta.image === "string") {
    // If image ends with "/<oldId>.png" or "<oldId>.png", update it
    meta.image = meta.image.replace(/(\d+)\.png$/i, `${newId}.png`);
  }

  fs.writeFileSync(newJson, JSON.stringify(meta, null, 2), "utf-8");

  // Remove temp json
  fs.unlinkSync(tmpJson);
}

console.log(`✅ Shuffled ${TOTAL} editions. Token IDs are now fully randomized across all configs.`);
