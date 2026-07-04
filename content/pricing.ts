/**
 * Orientative market prices in RON. Fictional but realistic.
 * TODO: replace with the shop's real price list.
 */
export type PriceRow = {
  model: string;
  display: number;
  battery: number;
  chargingPort: number;
};

export type PricingTab = {
  id: string;
  label: string;
  rows: PriceRow[];
};

export const pricingTabs: PricingTab[] = [
  {
    id: "iphone",
    label: "iPhone",
    rows: [
      { model: "iPhone 11", display: 280, battery: 180, chargingPort: 150 },
      { model: "iPhone 12", display: 390, battery: 220, chargingPort: 160 },
      { model: "iPhone 13", display: 450, battery: 250, chargingPort: 180 },
      { model: "iPhone 14", display: 550, battery: 280, chargingPort: 200 },
      { model: "iPhone 15", display: 700, battery: 320, chargingPort: 220 },
    ],
  },
  {
    id: "samsung",
    label: "Samsung",
    rows: [
      { model: "Galaxy A54", display: 380, battery: 180, chargingPort: 140 },
      { model: "Galaxy S21 FE", display: 420, battery: 200, chargingPort: 150 },
      { model: "Galaxy S22", display: 520, battery: 230, chargingPort: 160 },
      { model: "Galaxy S23", display: 620, battery: 250, chargingPort: 170 },
      { model: "Galaxy S24", display: 750, battery: 280, chargingPort: 180 },
    ],
  },
  {
    id: "xiaomi",
    label: "Xiaomi & altele",
    rows: [
      { model: "Redmi Note 12", display: 260, battery: 150, chargingPort: 120 },
      { model: "Redmi Note 13 Pro", display: 320, battery: 170, chargingPort: 130 },
      { model: "Xiaomi 13", display: 480, battery: 220, chargingPort: 160 },
      { model: "Huawei P30", display: 300, battery: 170, chargingPort: 140 },
      { model: "Oppo Reno 8", display: 340, battery: 180, chargingPort: 140 },
    ],
  },
];

export const pricingNote =
  "Prețurile sunt orientative și pot varia în funcție de model și de tipul piesei. Diagnosticul este întotdeauna gratuit.";
