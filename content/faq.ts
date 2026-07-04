export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "Cât durează o reparație?",
    answer:
      "Majoritatea reparațiilor — display, baterie, mufă de încărcare — sunt gata în aceeași zi, de multe ori în 1–2 ore. Pentru intervențiile la placa de bază sau recuperarea de date îți spunem un termen exact după diagnostic.",
  },
  {
    question: "Pierd datele din telefon?",
    answer:
      "La reparațiile obișnuite (display, baterie, mufă) datele rămân neatinse. Îți recomandăm totuși un backup înainte de orice intervenție — te putem ajuta noi cu el, gratuit, înainte să începem.",
  },
  {
    question: "Ce garanție primesc?",
    answer:
      "12 luni garanție scrisă, atât pentru piesa montată, cât și pentru manoperă. Dacă apare orice problemă legată de reparație, revii la noi și o rezolvăm fără costuri suplimentare.",
  },
  {
    question: "Diagnosticul costă ceva?",
    answer:
      "Nu. Diagnosticul este întotdeauna gratuit și fără obligații — îți spunem exact ce are telefonul și cât ar costa reparația, iar decizia îți aparține.",
  },
  {
    question: "Folosiți piese originale?",
    answer:
      "Lucrăm cu piese originale, OEM sau premium aftermarket, în funcție de model și de buget. Îți prezentăm opțiunile la ofertă, cu prețul și diferențele dintre ele, și alegi tu varianta potrivită.",
  },
  {
    question: "Am nevoie de programare?",
    answer:
      "Nu e obligatorie — poți veni direct în service, pe Strada Jupiter 1. Pentru modelele mai rare îți recomandăm să ne suni înainte, ca să rezervăm piesa și să nu aștepți.",
  },
  {
    question: "Reparați și tablete sau smartwatch-uri?",
    answer:
      "Da. Pe lângă telefoane, reparăm tablete și smartwatch-uri — aceleași condiții: diagnostic gratuit și garanție pentru intervenție.",
  },
  {
    question: "Cum pot plăti?",
    answer:
      "Cash sau cu cardul, direct în service. Primești bon fiscal și certificatul de garanție pentru fiecare reparație.",
  },
];
