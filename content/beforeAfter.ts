export type BeforeAfterItem = {
  slug: string;
  title: string;
  meta: string;
  before: string; // TODO: replace with real photos, same paths
  after: string;
  alt: string;
};

export const beforeAfterItems: BeforeAfterItem[] = [
  {
    slug: "display",
    title: "Înlocuire display",
    meta: "Reparat în ~2 ore",
    before: "/images/before-after/display-before.jpg",
    after: "/images/before-after/display-after.jpg",
    alt: "Telefon cu displayul spart, apoi cu display nou montat",
  },
  {
    slug: "camera",
    title: "Geam cameră foto",
    meta: "Reparat în aceeași zi",
    before: "/images/before-after/camera-before.jpg",
    after: "/images/before-after/camera-after.jpg",
    alt: "Telefon cu geamul camerei spart, apoi reparat complet",
  },
];
