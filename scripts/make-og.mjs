/**
 * Builds a premium OG share image from the hero poster:
 * 1200x630 crop + dark overlay + wordmark and tagline.
 * Run: node scripts/make-og.mjs
 */
import sharp from "sharp";

const overlay = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="rgba(10,10,11,0.55)"/>
      <stop offset="60%" stop-color="rgba(10,10,11,0.35)"/>
      <stop offset="100%" stop-color="rgba(10,10,11,0.8)"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#shade)"/>
  <text x="600" y="290" text-anchor="middle" font-family="Arial, sans-serif" font-size="92" font-weight="bold" letter-spacing="4" fill="#FAFAF8">URBAN <tspan fill="#CCFF00">GSM</tspan></text>
  <text x="600" y="356" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" letter-spacing="8" fill="rgba(250,250,248,0.75)">SERVICE GSM · BRAȘOV</text>
  <text x="600" y="560" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" letter-spacing="2" fill="rgba(250,250,248,0.55)">Diagnostic gratuit · Reparații în aceeași zi · Garanție 12 luni</text>
</svg>`);

await sharp("public/images/hero-poster.jpg")
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .composite([{ input: overlay }])
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile("public/images/og.jpg");

console.log("ok public/images/og.jpg");
