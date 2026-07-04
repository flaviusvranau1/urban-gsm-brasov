export type ProcessStep = {
  index: string;
  title: string;
  description: string;
  icon: "diagnostic" | "offer" | "repair" | "warranty";
};

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Diagnostic gratuit",
    description:
      "Aduci telefonul, îl verificăm pe loc și îți spunem exact ce are. Fără taxe ascunse, fără obligații.",
    icon: "diagnostic",
  },
  {
    index: "02",
    title: "Ofertă transparentă",
    description:
      "Primești prețul final înainte să atingem o șurubelniță. Ce ți-am spus la început e ce plătești la final.",
    icon: "offer",
  },
  {
    index: "03",
    title: "Reparație rapidă",
    description:
      "Majoritatea reparațiilor sunt gata în aceeași zi. Piesele uzuale le avem pe stoc, nu aștepți comenzi.",
    icon: "repair",
  },
  {
    index: "04",
    title: "Garanție 12 luni",
    description:
      "Pleci cu certificat de garanție scris, pentru piesă și manoperă. Dacă apare ceva, revii și rezolvăm.",
    icon: "warranty",
  },
];
