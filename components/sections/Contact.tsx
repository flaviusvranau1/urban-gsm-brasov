import { MapPin, MessageCircle, Clock } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/content/site";

/** Contact split: shop info + click-to-call on the left, embedded map on the right. */
export default function Contact() {
  return (
    <section id="contact" className="bg-paper py-24 text-ink md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact"
          title="Treci pe la noi. Suntem pe Jupiter 1."
          intro="Fără programare, fără drumuri degeaba — ne găsești ușor, iar diagnosticul e gratuit."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col gap-10 rounded-3xl bg-ink p-8 text-paper md:p-12">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                  Sună-ne — răspundem rapid
                </p>
                <a
                  href={site.phone.href}
                  className="mt-3 inline-block font-display text-4xl font-medium tracking-tight transition-colors hover:text-volt md:text-5xl"
                >
                  {site.phone.display}
                </a>
                <div className="mt-6">
                  <a
                    href={site.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_28px_rgba(204,255,0,0.3)]"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Scrie-ne pe WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-volt" aria-hidden="true" />
                <div>
                  <p className="font-medium">{site.address.full}</p>
                  <a
                    href={site.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm text-white/60 underline decoration-volt/60 decoration-2 underline-offset-4 transition-colors hover:text-paper"
                  >
                    Deschide în Google Maps
                  </a>
                </div>
              </div>

              <div className="mt-auto">
                <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/50">
                  <Clock className="size-4" aria-hidden="true" />
                  Program
                </p>
                {/* TODO: confirm real opening hours with the client. */}
                <dl className="mt-4 divide-y divide-white/10 border-t border-white/10">
                  {site.hours.map((row) => (
                    <div key={row.days} className="flex items-center justify-between py-3">
                      <dt className="text-sm text-white/70">{row.days}</dt>
                      <dd
                        className={`text-sm font-medium ${
                          row.value === "Închis" ? "text-white/40" : "text-paper"
                        }`}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="h-full">
            <div className="relative h-full min-h-[420px] overflow-hidden rounded-3xl border border-ink/10 bg-white">
              <iframe
                src={site.mapsEmbedSrc}
                title="Hartă — Urban GSM Brașov, Strada Jupiter 1"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
