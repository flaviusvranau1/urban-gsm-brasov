/**
 * Generates dark, on-brand placeholder JPEGs for every image slot on the site.
 * Run: node scripts/generate-placeholders.mjs
 * Replace the output files with real photos later — same paths, same names.
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve("public/images");
const VOLT = "#CCFF00";
const INK = "#0B0C0E";

const stroke = ({ opacity = 0.9, width = 3 } = {}) =>
  `fill="none" stroke="${VOLT}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"`;
const faint = ({ opacity = 1, width = 2 } = {}) =>
  `fill="none" stroke="rgba(250,250,248,0.25)" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"`;

/** Line-art for each service, centered on (0,0), roughly ±140 in size. */
const art = {
  display: `
    <rect x="-70" y="-130" width="140" height="260" rx="26" ${faint()}/>
    <path d="M-70 -46 L-18 8 L-44 34 L4 82" ${stroke()}/>
    <path d="M-8 -130 L14 -66 L-12 -22" ${stroke({ opacity: 0.5 })}/>
    <circle cx="0" cy="104" r="7" ${faint()}/>`,
  battery: `
    <rect x="-100" y="-52" width="186" height="104" rx="18" ${faint()}/>
    <rect x="94" y="-20" width="16" height="40" rx="6" ${faint()}/>
    <path d="M-2 -34 L-34 6 L-8 6 L-16 38 L22 -6 L-4 -6 Z" ${stroke()}/>`,
  "charging-port": `
    <rect x="-84" y="-24" width="168" height="48" rx="24" ${faint()}/>
    <rect x="-62" y="-9" width="124" height="18" rx="9" ${stroke()}/>
    <path d="M0 24 L0 92 M0 92 C 0 116, 36 116, 36 92" ${faint()}/>`,
  camera: `
    <circle cx="0" cy="0" r="92" ${faint()}/>
    <circle cx="0" cy="0" r="54" ${stroke()}/>
    <circle cx="0" cy="0" r="20" ${stroke({ opacity: 0.55 })}/>
    <circle cx="34" cy="-34" r="9" ${faint()}/>`,
  motherboard: `
    <rect x="-120" y="-84" width="240" height="168" rx="14" ${faint()}/>
    <rect x="-46" y="-30" width="60" height="60" rx="8" ${stroke()}/>
    <path d="M14 0 L74 0 L74 -46" ${stroke({ opacity: 0.6 })}/>
    <path d="M-46 16 L-90 16 L-90 56" ${stroke({ opacity: 0.6 })}/>
    <path d="M-16 -30 L-16 -66" ${stroke({ opacity: 0.6 })}/>
    <circle cx="74" cy="-46" r="5" fill="${VOLT}"/>
    <circle cx="-90" cy="56" r="5" fill="${VOLT}"/>
    <circle cx="-16" cy="-66" r="5" fill="${VOLT}"/>`,
  liquid: `
    <path d="M0 -104 C 52 -30, 84 12, 84 52 A 84 84 0 1 1 -84 52 C -84 12, -52 -30, 0 -104 Z" ${faint()}/>
    <path d="M-38 58 A 44 44 0 0 0 6 96" ${stroke()}/>`,
  "data-recovery": `
    <circle cx="0" cy="0" r="86" ${faint()}/>
    <circle cx="0" cy="0" r="24" ${stroke()}/>
    <path d="M62 -62 A 88 88 0 0 1 86 14" ${stroke({ opacity: 0.6 })}/>
    <path d="M86 14 L70 -6 M86 14 L104 0" ${stroke({ opacity: 0.6 })}/>`,
  software: `
    <path d="M-56 -52 L-112 0 L-56 52" ${stroke()}/>
    <path d="M56 -52 L112 0 L56 52" ${stroke()}/>
    <path d="M22 -76 L-22 76" ${faint()}/>`,
};

function frame({ w, h, label, sub, artSvg, artScale = 1 }) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="50%" cy="42%" r="70%">
      <stop offset="0%" stop-color="#1a2007"/>
      <stop offset="45%" stop-color="#111307"/>
      <stop offset="100%" stop-color="${INK}"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#glow)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>
  <g transform="translate(${w / 2} ${h / 2 - h * 0.05}) scale(${artScale})">${artSvg}</g>
  <text x="40" y="${h - 52}" font-family="Arial, sans-serif" font-size="${Math.round(h * 0.034)}" font-weight="bold" letter-spacing="5" fill="rgba(250,250,248,0.9)">${label}</text>
  <text x="40" y="${h - 24}" font-family="Arial, sans-serif" font-size="${Math.round(h * 0.02)}" letter-spacing="2" fill="rgba(250,250,248,0.35)">${sub}</text>
</svg>`;
}

/** Hero poster: giant phone on a workbench, abstract line-art version. */
function heroPoster(w, h) {
  const artSvg = `
    <rect x="-430" y="-190" width="860" height="380" rx="52" ${faint({ width: 2.5 })}/>
    <rect x="-390" y="-150" width="290" height="300" rx="16" ${faint()}/>
    <rect x="-330" y="-90" width="170" height="180" rx="10" ${stroke({ opacity: 0.55 })}/>
    <rect x="60" y="-130" width="300" height="260" rx="18" ${faint()}/>
    <path d="M-160 0 L60 0 M110 -130 L110 -190 M310 130 L310 190" ${stroke({ opacity: 0.45 })}/>
    <circle cx="110" cy="-190" r="6" fill="${VOLT}"/>
    <circle cx="310" cy="190" r="6" fill="${VOLT}"/>
    <circle cx="-245" cy="150" r="6" fill="${VOLT}"/>
    <circle cx="-430" cy="-40" r="10" ${stroke()}/>
    <circle cx="430" cy="60" r="10" ${stroke()}/>`;
  return frame({
    w,
    h,
    label: "URBAN GSM BRAȘOV",
    sub: "Poster temporar — înlocuiește cu posterul real al videoclipului hero",
    artSvg,
    artScale: Math.min(w / 1100, 1.4),
  });
}

/** OG image: bold wordmark card. */
function ogImage(w, h) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="50%" cy="40%" r="75%">
      <stop offset="0%" stop-color="#1a2007"/>
      <stop offset="50%" stop-color="#111307"/>
      <stop offset="100%" stop-color="${INK}"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#glow)"/>
  <text x="50%" y="46%" text-anchor="middle" font-family="Arial, sans-serif" font-size="96" font-weight="bold" letter-spacing="4" fill="#FAFAF8">URBAN <tspan fill="${VOLT}">GSM</tspan></text>
  <text x="50%" y="60%" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" letter-spacing="6" fill="rgba(250,250,248,0.6)">SERVICE GSM · BRAȘOV</text>
  <text x="50%" y="72%" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" letter-spacing="2" fill="rgba(250,250,248,0.4)">Diagnostic gratuit · Reparații în aceeași zi · Garanție 12 luni</text>
</svg>`;
}

const services = [
  ["display", "ÎNLOCUIRE DISPLAY"],
  ["battery", "ÎNLOCUIRE BATERIE"],
  ["charging-port", "MUFĂ DE ÎNCĂRCARE"],
  ["camera", "CAMERĂ FOTO"],
  ["motherboard", "PLACĂ DE BAZĂ"],
  ["liquid", "CONTACT CU LICHIDE"],
  ["data-recovery", "RECUPERARE DATE"],
  ["software", "DECODARE &amp; SOFTWARE"],
];

await mkdir(path.join(OUT, "services"), { recursive: true });

async function render(svg, file) {
  await sharp(Buffer.from(svg)).jpeg({ quality: 82, mozjpeg: true }).toFile(file);
  console.log("ok", path.relative(process.cwd(), file));
}

// Optional target filter: `node scripts/generate-placeholders.mjs og` regenerates
// only the OG image, `hero` only the poster, `services` only the service cards.
// No argument = everything (careful: overwrites real photos placed at these paths).
const target = process.argv[2] ?? "all";

if (target === "all" || target === "hero") {
  await render(heroPoster(1920, 1080), path.join(OUT, "hero-poster.jpg"));
}
if (target === "all" || target === "og") {
  await render(ogImage(1200, 630), path.join(OUT, "og.jpg"));
}
if (target === "all" || target === "services") {
  for (const [slug, label] of services) {
    const svg = frame({
      w: 960,
      h: 720,
      label,
      sub: "Imagine temporară — înlocuiește cu o fotografie reală",
      artSvg: art[slug],
      artScale: 1.15,
    });
    await render(svg, path.join(OUT, "services", `${slug}.jpg`));
  }
}

console.log("Done.");
