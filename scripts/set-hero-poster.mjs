/**
 * Converts any image into the hero poster (JPEG, cover crop).
 * Run: node scripts/set-hero-poster.mjs <path-to-image>          → 1920x1080 hero-poster.jpg
 *      node scripts/set-hero-poster.mjs <path-to-image> mobile   → 1080x1920 hero-poster-mobile.jpg
 */
import sharp from "sharp";
import path from "node:path";

const input = process.argv[2];
const variant = process.argv[3] === "mobile" ? "mobile" : "desktop";
if (!input) {
  console.error("Usage: node scripts/set-hero-poster.mjs <path-to-image> [mobile]");
  process.exit(1);
}

const size = variant === "mobile" ? { w: 1080, h: 1920 } : { w: 1920, h: 1080 };
const out = path.resolve(
  "public/images",
  variant === "mobile" ? "hero-poster-mobile.jpg" : "hero-poster.jpg",
);

await sharp(input)
  .resize(size.w, size.h, { fit: "cover", position: "centre" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(out);
console.log("ok", out);
