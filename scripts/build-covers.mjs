import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { COVER_ASPECTS, COVER_SOURCES, coverCrop, coverSrc, coverVariant } from "../app/shared/coverCrop.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "covers");
await mkdir(outDir, { recursive: true });

let written = 0;
for (const source of COVER_SOURCES) {
  const inputPath = path.join(root, "public", source.file.replace(/^\//, ""));
  const input = await sharp(inputPath).rotate().toBuffer();
  const meta = await sharp(input).metadata();
  const sourceW = meta.width ?? 0;
  const sourceH = meta.height ?? 0;
  for (const aspect of COVER_ASPECTS) {
    const variant = coverVariant(sourceW, sourceH, aspect.key, 100000);
    if (!variant) continue;
    for (const [focusX, focusY] of source.focus) {
      const crop = coverCrop(sourceW, sourceH, variant.w, variant.h, focusX, focusY);
      const body = await sharp(input)
        .extract({ left: crop.left, top: crop.top, width: crop.width, height: crop.height })
        .resize(crop.outW, crop.outH)
        .webp({ quality: 90 })
        .toBuffer();
      const dest = path.join(root, "public", coverSrc(source.file, aspect.key, focusX, focusY).slice(1));
      await writeFile(dest, body);
      written += 1;
    }
  }
}

console.log(`covers: ${written}`);
