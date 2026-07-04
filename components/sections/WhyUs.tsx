import { PackageCheck, ShieldCheck, Zap, ReceiptText, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

type Differentiator = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const differentiators: Differentiator[] = [
  {
    icon: PackageCheck,
    title: "Piese de calitate",
    description:
      "Original, OEM sau premium aftermarket — fiecare piesă e testată înainte și după montaj.",
  },
  {
    icon: ShieldCheck,
    title: "Garanție reală",
    description:
      "12 luni în scris, pentru piesă și manoperă. Nu „pe vorbe” — primești certificat la plecare.",
  },
  {
    icon: Zap,
    title: "În aceeași zi",
    description:
      "Piesele uzuale sunt pe stoc, așa că majoritatea reparațiilor se termină în câteva ore.",
  },
  {
    icon: ReceiptText,
    title: "Prețuri transparente",
    description:
      "Oferta de la început e exact ce plătești la final. Zero costuri ascunse, zero surprize.",
  },
];

/** Differentiators band. */
export default function WhyUs() {
  return (
    <section id="de-ce" className="border-t border-ink/5 bg-white py-24 text-ink md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="De ce Urban GSM"
          title="Un service în care chiar poți avea încredere."
          intro="Suntem pe Strada Jupiter 1 și trăim din clienți care revin și ne recomandă mai departe. De aceea lucrăm curat, la vedere."
        />

        <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="border-t border-ink/10 pt-6">
                <span className="flex size-12 items-center justify-center rounded-xl bg-volt">
                  <item.icon className="size-5 text-ink" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-xl font-medium tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
