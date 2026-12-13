import { copyFile, mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "assets/img");
const OUT = path.join(ROOT, "public/img");
const MANIFEST = path.join(ROOT, "data/images.json");
const SCAN = ["data", "lib", "app", "components"];
const WIDTHS = [640, 1280];
const HERO_WIDTH = 1920;
const HERO = new Set([
  "portfolio/Eco/2026/mahle/vinograd.jpg",
  "portfolio/Rally/2025/IMG_1915.jpg",
  "portfolio/run/ljubljana/IMG_2660.jpg",
  "portfolio/Rally/2026/zelezniki/zelezniki-2026-action-dust.jpg",
  "portfolio/run/ljubljana/IMG_2670.jpg",
]);
const PATTERN = /(?:(?:portfolio|team|timeline|sponsors)\/[^"'`\n]+?|(?<=["'`])[\w.-]+)\.(?:jpe?g|png|svg)/gi;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return entry.name === "node_modules" ? [] : walk(full);
      return /\.(tsx?|json)$/.test(entry.name) && entry.name !== "images.json" ? [full] : [];
    }),
  );
  return files.flat();
}

async function referenced() {
  const found = new Set();
  for (const dir of SCAN) {
    for (const file of await walk(path.join(ROOT, dir))) {
      const text = await readFile(file, "utf8");
      for (const match of text.matchAll(PATTERN)) {
        const rel = match[0];
        if (rel.includes("/") || (await exists(path.join(SRC, rel)))) found.add(rel);
      }
    }
  }
  return [...found].sort();
}

function base(rel) {
  return rel.replace(/[^a-zA-Z0-9/]+/g, "-").toLowerCase();
}

async function exists(file) {
  try {
    await stat(file);
    return true;
  } catch {
    return false;
  }
}

function hex(value) {
  return Math.round(value).toString(16).padStart(2, "0");
}

async function processOne(rel, previous) {
  const input = path.join(SRC, rel);
  if (!(await exists(input))) {
    console.warn("missing", rel);
    return null;
  }
  const b = base(rel);

  if (rel.toLowerCase().endsWith(".svg")) {
    const name = b.replace(/-svg$/, "") + ".svg";
    const output = path.join(OUT, name);
    await mkdir(path.dirname(output), { recursive: true });
    await copyFile(input, output);
    const meta = await sharp(input).metadata();
    return { b: name, s: [], w: meta.width || 200, h: meta.height || 100, c: "#f3f2ef" };
  }

  const meta = await sharp(input, { failOn: "none" }).metadata();
  const rotated = (meta.orientation || 1) >= 5;
  const width = rotated ? meta.height : meta.width;
  const height = rotated ? meta.width : meta.height;
  const isLogo = rel.startsWith("sponsors/");
  const targets = isLogo
    ? [Math.min(width, 480)]
    : [...WIDTHS, ...(HERO.has(rel) ? [HERO_WIDTH] : [])].filter((w, i, all) => w < width || i === 0 || all[i - 1] < width);
  const sizes = [...new Set(targets.map((w) => Math.min(w, width)))];

  let color = previous?.c;
  if (!color) {
    const { data } = await sharp(input, { failOn: "none" }).rotate().resize(1, 1).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    color = `#${hex(data[0])}${hex(data[1])}${hex(data[2])}`;
  }

  for (const w of sizes) {
    const output = path.join(OUT, `${b}.${w}.webp`);
    if (await exists(output)) continue;
    await mkdir(path.dirname(output), { recursive: true });
    await sharp(input, { failOn: "none" })
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: isLogo ? 90 : 68, effort: 4, alphaQuality: 90 })
      .toFile(output);
  }

  return { b, s: sizes, w: width, h: height, c: color };
}

async function main() {
  const list = await referenced();
  const previous = (await exists(MANIFEST)) ? JSON.parse(await readFile(MANIFEST, "utf8")) : {};
  const manifest = {};
  let done = 0;
  const queue = [...list];
  async function worker() {
    while (queue.length) {
      const rel = queue.shift();
      const entry = await processOne(rel, previous[rel]);
      if (entry) manifest[rel] = entry;
      done += 1;
      if (done % 25 === 0) console.log(`${done}/${list.length}`);
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  const sorted = Object.fromEntries(Object.keys(manifest).sort().map((key) => [key, manifest[key]]));
  await writeFile(MANIFEST, JSON.stringify(sorted));
  console.log(`done: ${Object.keys(sorted).length} images`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
