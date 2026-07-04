/**
 * Central business data — edit here, never inside components.
 */
export const site = {
  name: "Urban GSM Brașov",
  shortName: "Urban GSM",
  tagline: "Service GSM & reparații telefoane în Brașov",
  description:
    "Service GSM în Brașov — reparații telefoane cu diagnostic gratuit, piese de calitate și garanție 12 luni. Display, baterie, mufă de încărcare, placă de bază, recuperare date.",
  address: {
    street: "Strada Jupiter 1",
    postalCode: "500360",
    city: "Brașov",
    country: "România",
    full: "Strada Jupiter 1, 500360, Brașov",
  },
  // Approximate coordinates for Strada Jupiter, Brașov. TODO: verify exact pin.
  geo: { lat: 45.6358, lng: 25.6203 },
  phone: {
    display: "0770 195 816",
    href: "tel:+40770195816",
    e164: "+40770195816",
  },
  whatsapp: {
    href: "https://wa.me/40770195816",
    label: "WhatsApp",
  },
  // TODO: confirm real opening hours with the client.
  hours: [
    { days: "Luni – Vineri", value: "09:00 – 19:00" },
    { days: "Sâmbătă", value: "10:00 – 14:00" },
    { days: "Duminică", value: "Închis" },
  ],
  // Used by the LocalBusiness JSON-LD schema.
  openingHoursSchema: ["Mo-Fr 09:00-19:00", "Sa 10:00-14:00"],
  // TODO: replace with the client's real domain at launch (currently the demo URL).
  url: "https://flaviusvranau1.github.io/urban-gsm-brasov",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Strada+Jupiter+1,+500360,+Bra%C8%99ov&output=embed",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Strada+Jupiter+1+500360+Bra%C8%99ov",
} as const;

/** Trust bar numbers. Fictional but plausible. TODO: confirm with the client. */
export const stats = [
  { value: 12, suffix: "+", label: "ani de experiență", decimals: 0 },
  { value: 12000, suffix: "+", label: "telefoane reparate", decimals: 0 },
  { value: 12, suffix: "", label: "luni garanție scrisă", decimals: 0 },
  { value: 4.9, suffix: "★", label: "rating Google", decimals: 1 },
] as const;

export const navLinks = [
  { href: "#servicii", label: "Servicii" },
  { href: "#proces", label: "Proces" },
  { href: "#preturi", label: "Prețuri" },
  { href: "#recenzii", label: "Recenzii" },
  { href: "#intrebari", label: "Întrebări" },
  { href: "#contact", label: "Contact" },
] as const;
