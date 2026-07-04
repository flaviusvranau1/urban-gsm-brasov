import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { services } from "@/content/services";
import { withBase } from "@/lib/paths";

/** Service catalog: image cards with price hints. */
export default function Services() {
  return (
    <section id="servicii" className="bg-paper py-24 text-ink md:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Servicii"
            title="De la sticlă spartă la placa de bază."
            intro="Orice s-a întâmplat cu telefonul tău, îl primim la diagnostic gratuit și îți spunem exact ce are — apoi îl reparăm cu piese verificate."
          />
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 4) * 0.07} className="h-full">
              <SpotlightCard className="h-full rounded-3xl">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-ink/20 hover:shadow-[0_24px_48px_-16px_rgba(10,10,11,0.18)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                  <Image
                    src={withBase(service.image)}
                    alt={service.alt}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-medium leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">
                    {service.description}
                  </p>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-sm font-semibold">
                      de la {service.priceFrom} lei
                    </span>
                    <ArrowUpRight
                      className="size-5 text-ink/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                </article>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
