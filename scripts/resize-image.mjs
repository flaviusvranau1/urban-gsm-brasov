/**
 * Generic cover-crop resize to JPEG.
 * Run: node scripts/resize-image.mjs <input> <output> [width=1200] [height=900]
 */
import sharp from "sharp";

const [input, output, w = "1200", h = "900"] = process.argv.slice(2);
if (!input || !output) {
  console.error("Usage: node scripts/resize-image.mjs <input> <output> [width] [height]");
  process.exit(1);
}

await sharp(input)
  .resize(Number(w), Number(h), { fit: "cover", position: "centre" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(output);
console.log("ok", output);
