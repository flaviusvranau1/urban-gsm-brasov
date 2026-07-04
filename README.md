# Urban GSM Brașov — site de prezentare

Landing page premium pentru service-ul GSM **Urban GSM Brașov** (Strada Jupiter 1, 500360, Brașov · 0770 195 816).

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Lenis. Complet static (SSG), fără backend.

## Rulare

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de producție
```

## Unde editezi conținutul

Tot textul și prețurile stau în `content/` — nu trebuie să atingi componentele:

| Fișier | Conține |
| --- | --- |
| `content/site.ts` | date firmă: telefon, adresă, program, statistici, linkuri nav |
| `content/services.ts` | cele 8 servicii + prețuri „de la" + căi imagini |
| `content/pricing.ts` | tabelele de prețuri pe branduri |
| `content/reviews.ts` | recenzii (fictive — de înlocuit cu cele reale de pe Google) |
| `content/faq.ts` | întrebările frecvente |
| `content/process.ts` | cei 4 pași din secțiunea „Cum lucrăm" |

## De făcut înainte de lansare (TODO)

1. ~~**Video hero**~~ — ✅ generat pe Higgsfield (imagine Nano Banana 2 + animație Kling 3.0 pro, 8s, comprimat la 1,4 MB) și instalat la `public/videos/hero.mp4`, cu poster potrivit la `public/images/hero-poster.jpg`.
2. **Fotografii reale** — înlocuiește imaginile din `public/images/services/` (păstrează aceleași nume de fișiere). Se regenerează placeholder-ele cu `node scripts/generate-placeholders.mjs`.
3. **Recenzii reale** — `content/reviews.ts`.
4. **Program de lucru** — confirmă orele cu clientul (`content/site.ts`).
5. **Domeniul real** — schimbă `site.url` în `content/site.ts` (folosit de metadata + JSON-LD).
6. **Coordonate GPS exacte** — `site.geo` e aproximativ.

## Structură

```
app/            layout (fonturi, SEO, JSON-LD), pagina, stiluri globale
components/
  sections/     Hero, TrustBar, Services, Process, Pricing, WhyUs, Reviews, Faq, Contact, Footer
  ui/           Navbar, Counter, Reveal, Magnetic, SectionHeading, FloatingCallBar
  providers/    Lenis + MotionConfig (prefers-reduced-motion respectat)
content/        toate textele și prețurile
scripts/        generator de imagini placeholder (sharp)
```
