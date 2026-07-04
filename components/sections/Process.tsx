"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import {
  SearchCheck,
  FileCheck2,
  Wrench,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { processSteps, type ProcessStep } from "@/content/process";

const stepIcons: Record<ProcessStep["icon"], LucideIcon> = {
  diagnostic: SearchCheck,
  offer: FileCheck2,
  repair: Wrench,
  warranty: ShieldCheck,
};

/**
 * "How it works" — pinned scroll storytelling on desktop,
 * a simple stacked timeline on mobile / small screens.
 */
export default function Process() {
  return (
    <section id="proces" className="bg-ink text-paper">
      <DesktopProcess />
      <MobileProcess />
    </section>
  );
}

function DesktopProcess() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(processSteps.length - 1, Math.floor(v * processSteps.length));
    setActive(idx);
  });

  /** Jump the page scroll to the segment of the pinned track matching a step. */
  function jumpToStep(i: number) {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const usable = el.offsetHeight - window.innerHeight;
    const target = top + (usable * (i + 0.5)) / processSteps.length;
    if (window.__lenis) window.__lenis.scrollTo(target);
    else window.scrollTo({ top: target, behavior: "smooth" });
  }

  return (
    <div
      ref={trackRef}
      className="relative hidden lg:block"
      style={{ height: `${processSteps.length * 100 + 100}vh` }}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        {/* Ambient volt glow behind the visual panel */}
        <div
          className="pointer-events-none absolute right-[8%] top-1/2 size-[540px] -translate-y-1/2 rounded-full bg-volt/[0.07] blur-[140px]"
          aria-hidden="true"
        />

        <div className="container-x grid w-full grid-cols-2 items-center gap-20">
          <div>
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-white/50">
              <span className="inline-block size-1.5 rounded-full bg-volt" aria-hidden="true" />
              Cum lucrăm
            </p>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[1.05] tracking-tight">
              Patru pași.
              <br />
              Zero surprize.
            </h2>

            <div className="relative mt-12">
              {/* Progress rail */}
              <div className="absolute bottom-3 left-0 top-3 w-px bg-white/10" aria-hidden="true">
                <motion.div
                  className="h-full w-full origin-top bg-volt"
                  style={{ scaleY: scrollYProgress }}
                />
              </div>

              <ol>
                {processSteps.map((step, i) => (
                  <li key={step.index}>
                    <button
                      type="button"
                      onClick={() => jumpToStep(i)}
                      className="group block w-full py-4 pl-10 text-left"
                      aria-current={active === i ? "step" : undefined}
                    >
                      <span
                        className={`font-display text-xs tracking-[0.2em] transition-colors duration-500 ${
                          active === i ? "text-volt" : "text-white/30"
                        }`}
                      >
                        {step.index}
                      </span>
                      <span
                        className={`mt-1 block font-display text-2xl font-medium tracking-tight transition-colors duration-500 ${
                          active === i ? "text-paper" : "text-white/35 group-hover:text-white/60"
                        }`}
                      >
                        {step.title}
                      </span>
                      <span
                        className={`mt-2 block max-w-md text-sm leading-relaxed transition-opacity duration-500 ${
                          active === i ? "text-white/60 opacity-100" : "text-white/40 opacity-40"
                        }`}
                      >
                        {step.description}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Visual panel: crossfading step cards */}
          <div className="relative aspect-square w-full max-w-[520px] justify-self-end">
            <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.03]">
              {processSteps.map((step, i) => {
                const Icon = stepIcons[step.icon];
                return (
                  <motion.div
                    key={step.index}
                    animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 0.94 }}
                    transition={{ duration: 0.5, ease: [0.21, 0.6, 0.35, 1] }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-8"
                    aria-hidden={active !== i}
                  >
                    <span
                      className="select-none font-display text-[11rem] font-semibold leading-none text-transparent"
                      style={{ WebkitTextStroke: "1.5px rgba(250,250,248,0.16)" }}
                      aria-hidden="true"
                    >
                      {step.index}
                    </span>
                    <span className="flex size-20 items-center justify-center rounded-2xl border border-volt/30 bg-volt/10">
                      <Icon className="size-9 text-volt" aria-hidden="true" />
                    </span>
                    <span className="font-display text-xl font-medium tracking-tight text-paper">
                      {step.title}
                    </span>
                  </motion.div>
                );
              })}

              {/* Step dots */}
              <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2" aria-hidden="true">
                {processSteps.map((step, i) => (
                  <span
                    key={step.index}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      active === i ? "w-8 bg-volt" : "w-2 bg-white/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileProcess() {
  return (
    <div className="container-x py-24 lg:hidden">
      <Reveal>
        <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-white/50">
          <span className="inline-block size-1.5 rounded-full bg-volt" aria-hidden="true" />
          Cum lucrăm
        </p>
        <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight">
          Patru pași. Zero surprize.
        </h2>
      </Reveal>

      <ol className="relative mt-12 space-y-10 border-l border-white/10 pl-8">
        {processSteps.map((step, i) => {
          const Icon = stepIcons[step.icon];
          return (
            <li key={step.index}>
              <Reveal delay={i * 0.06}>
                <span
                  className="absolute -left-[5px] mt-1.5 block size-2.5 rounded-full bg-volt"
                  aria-hidden="true"
                />
                <div className="flex items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-volt/30 bg-volt/10">
                    <Icon className="size-5 text-volt" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="font-display text-xs tracking-[0.2em] text-volt">
                      {step.index}
                    </span>
                    <h3 className="font-display text-xl font-medium tracking-tight text-paper">
                      {step.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{step.description}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
