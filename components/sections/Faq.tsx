"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { faqItems } from "@/content/faq";
import { site } from "@/content/site";

/** Accessible FAQ accordion. */
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="intrebari" className="bg-paper py-24 text-ink md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Întrebări frecvente"
            title="Ai o întrebare? Probabil e aici."
            intro="Iar dacă nu e, un telefon durează 30 de secunde."
          />
          <Reveal delay={0.1}>
            <a
              href={site.phone.href}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              Sună-ne: {site.phone.display}
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {faqItems.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.question}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-trigger-${i}`}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="font-display text-lg font-medium tracking-tight md:text-xl">
                        {item.question}
                      </span>
                      <span
                        className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-volt bg-volt text-ink"
                            : "border-ink/15 text-ink/60"
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={`faq-panel-${i}`}
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.21, 0.6, 0.35, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-12 leading-relaxed text-ink/60">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
