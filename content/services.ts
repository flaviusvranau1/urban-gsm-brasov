export type Service = {
  slug: string;
  title: string;
  description: string;
  priceFrom: number; // RON, "de la" price hint
  image: string; // TODO: replace placeholders with real photos, same paths
  alt: string;
};

export const services: Service[] = [
  {
    slug: "display",
    title: "Înlocuire display / sticlă",
    description:
      "Schimbăm displayul spart sau doar sticla, cu piese testate înainte de montaj.",
    priceFrom: 250,
    image: "/images/services/display.jpg", // TODO: replace
    alt: "Înlocuire display spart la telefon",
  },
  {
    slug: "baterie",
    title: "Înlocuire baterie",
    description:
      "Baterii noi, cu capacitate verificată — telefonul tău ține din nou o zi întreagă.",
    priceFrom: 150,
    image: "/images/services/battery.jpg", // TODO: replace
    alt: "Înlocuire baterie telefon",
  },
  {
    slug: "mufa-incarcare",
    title: "Reparație mufă de încărcare",
    description:
      "Curățăm sau înlocuim portul de încărcare atunci când cablul nu mai face contact.",
    priceFrom: 120,
    image: "/images/services/charging-port.jpg", // TODO: replace
    alt: "Reparație mufă de încărcare telefon",
  },
  {
    slug: "camera",
    title: "Reparații cameră foto",
    description:
      "Înlocuim camera principală sau cea frontală și geamul de protecție al camerei.",
    priceFrom: 180,
    image: "/images/services/camera.jpg", // TODO: replace
    alt: "Reparație cameră foto telefon",
  },
  {
    slug: "placa-de-baza",
    title: "Reparații placă de bază",
    description:
      "Microlipituri și intervenții la nivel de componentă, acolo unde alții spun „nu se mai poate”.",
    priceFrom: 200,
    image: "/images/services/motherboard.jpg", // TODO: replace
    alt: "Microlipituri pe placa de bază a unui telefon",
  },
  {
    slug: "lichide",
    title: "Tratament după contact cu lichide",
    description:
      "Curățare ultrasonică și verificare completă după apă, cafea sau orice alt lichid.",
    priceFrom: 150,
    image: "/images/services/liquid.jpg", // TODO: replace
    alt: "Tratament telefon după contact cu lichide",
  },
  {
    slug: "recuperare-date",
    title: "Recuperare date",
    description:
      "Recuperăm poze, contacte și fișiere de pe telefoane care nu mai pornesc.",
    priceFrom: 200,
    image: "/images/services/data-recovery.jpg", // TODO: replace
    alt: "Recuperare date de pe telefon defect",
  },
  {
    slug: "software",
    title: "Decodare & servicii software",
    description:
      "Decodare rețea, resoftare, actualizări și rezolvarea blocajelor de sistem.",
    priceFrom: 80,
    image: "/images/services/software.jpg", // TODO: replace
    alt: "Decodare și servicii software pentru telefoane",
  },
];
