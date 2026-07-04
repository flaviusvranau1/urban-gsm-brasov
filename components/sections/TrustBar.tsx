import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";
import { stats } from "@/content/site";

/** Animated counters strip, straight after the hero. */
export default function TrustBar() {
  return (
    <section className="border-t border-white/10 bg-ink text-paper" aria-label="Cifre cheie">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:py-20 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08}>
            <div className="flex flex-col gap-3">
              <span className="font-display text-5xl font-medium tracking-tight md:text-6xl">
                <Counter value={stat.value} decimals={stat.decimals} />
                <span className="text-volt">{stat.suffix}</span>
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                {stat.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
