/**
 * TODO: replace with real Google reviews (name, text, rating) before launch.
 * These are fictional placeholders written to sound natural.
 */
export type Review = {
  name: string;
  device: string;
  text: string;
  rating: number;
};

export const reviews: Review[] = [
  {
    name: "Andrei M.",
    device: "iPhone 13",
    text: "Mi-au schimbat displayul în mai puțin de două ore. Preț corect, spus de la început, și telefonul arată ca nou.",
    rating: 5,
  },
  {
    name: "Ioana P.",
    device: "Galaxy S22",
    text: "Bateria nu mai ținea nici o jumătate de zi. Am plecat cu telefonul rezolvat în aceeași după-amiază, exact la prețul din ofertă.",
    rating: 5,
  },
  {
    name: "Radu C.",
    device: "iPhone 12",
    text: "Telefon scăpat în lac, nu mai pornea deloc. Nu doar că l-au readus la viață, dar mi-au recuperat și toate pozele.",
    rating: 5,
  },
  {
    name: "Elena D.",
    device: "Redmi Note 13",
    text: "Mufa de încărcare făcea contact doar într-o poziție. Curățată și reparată în vreo 40 de minute, cât am băut o cafea în zonă.",
    rating: 5,
  },
  {
    name: "Mihai T.",
    device: "Galaxy S21",
    text: "Alte service-uri mi-au zis că placa de bază e de aruncat. Aici au făcut microlipituri și telefonul merge impecabil de luni bune.",
    rating: 5,
  },
  {
    name: "Cristina V.",
    device: "iPhone 14",
    text: "Comunicare excelentă: mi-au explicat exact ce schimbă și de ce. Garanția pe 12 luni am primit-o în scris, nu doar „pe vorbe”.",
    rating: 5,
  },
  {
    name: "Vlad S.",
    device: "Oppo Reno 8",
    text: "Decodare făcută rapid și fără bătăi de cap. Recomand cu încredere, sunt oameni serioși.",
    rating: 5,
  },
  {
    name: "Diana N.",
    device: "iPhone 12",
    text: "Camera foto nu mai focaliza după o căzătură. Schimbată pe loc, pozele ies din nou perfect. Mulțumesc!",
    rating: 5,
  },
];
