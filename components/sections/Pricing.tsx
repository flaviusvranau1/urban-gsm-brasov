"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { pricingTabs, pricingNote } from "@/content/pricing";
import { site } from "@/content/site";

/** Price table with accessible brand tabs. */
export default function Pricing() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onTablistKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const count = pricingTabs.length;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (active + 1) % count;
    else if (e.key === "ArrowLeft") next = (active - 1 + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  const tab = pricingTabs[active];

  return (
    <section id="preturi" className="bg-paper py-24 text-ink md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Prețuri"
          title="Prețuri corecte, fără poezii."
          intro="Orientativ, pentru cele mai frecvente reparații. Prețul final îl afli mereu înainte să începem — după diagnosticul gratuit."
        />

        <Reveal delay={0.1}>
          <div
            role="tablist"
            aria-label="Prețuri pe branduri"
            onKeyDown={onTablistKeyDown}
            className="mt-12 inline-flex flex-wrap gap-1 rounded-full border border-ink/10 bg-white p-1.5"
          >
            {pricingTabs.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={active === i}
                aria-controls={`panel-${t.id}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                  active === i ? "text-paper" : "text-ink/60 hover:text-ink"
                }`}
              >
                {active === i && (
                  <motion.span
                    layoutId="pricing-tab-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ duration: 0.4, ease: [0.21, 0.6, 0.35, 1] }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <motion.div
            key={tab.id}
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.21, 0.6, 0.35, 1] }}
            className="mt-6 overflow-hidden rounded-3xl border border-ink/10 bg-white"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <thead>
                  <tr className="border-b border-ink/10 text-xs uppercase tracking-[0.18em] text-ink/40">
                    <th scope="col" className="px-6 py-5 font-medium">Model</th>
                    <th scope="col" className="px-6 py-5 font-medium">Display</th>
                    <th scope="col" className="px-6 py-5 font-medium">Baterie</th>
                    <th scope="col" className="px-6 py-5 font-medium">Mufă încărcare</th>
                  </tr>
                </thead>
                <tbody>
                  {tab.rows.map((row) => (
                    <tr
                      key={row.model}
                      className="border-b border-ink/5 transition-colors last:border-0 hover:bg-paper"
                    >
                      <th scope="row" className="px-6 py-4 font-medium">
                        {row.model}
                      </th>
                      <td className="px-6 py-4 tabular-nums text-ink/70">{row.display} lei</td>
                      <td className="px-6 py-4 tabular-nums text-ink/70">{row.battery} lei</td>
                      <td className="px-6 py-4 tabular-nums text-ink/70">{row.chargingPort} lei</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ink/50">
            {pricingNote} Nu îți găsești modelul?{" "}
            <a
              href={site.phone.href}
              className="font-medium text-ink underline decoration-volt decoration-2 underline-offset-4 transition-colors hover:text-ink/70"
            >
              Sună-ne la {site.phone.display}
            </a>{" "}
            și primești oferta pe loc.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
