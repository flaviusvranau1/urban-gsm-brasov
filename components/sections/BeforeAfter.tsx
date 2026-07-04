import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import CompareSlider from "@/components/ui/CompareSlider";
import { beforeAfterItems } from "@/content/beforeAfter";
import { withBase } from "@/lib/paths";

/** Interactive before/after proof section. */
export default function BeforeAfter() {
  return (
    <section id="inainte-dupa" className="bg-paper py-24 text-ink md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Dovada"
          title="Vezi diferența cu ochii tăi."
          intro="Trage de mâner ca să compari telefonul înainte și după reparație. Exact așa arată munca noastră, zi de zi."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {beforeAfterItems.map((item, i) => (
            <Reveal key={item.slug} delay={i * 0.1}>
              <CompareSlider
                before={withBase(item.before)}
                after={withBase(item.after)}
                alt={item.alt}
              />
              <div className="mt-5 flex items-center justify-between">
                <h3 className="font-display text-xl font-medium tracking-tight">{item.title}</h3>
                <span className="rounded-full border border-ink/10 bg-white px-4 py-1.5 text-xs font-medium text-ink/60">
                  {item.meta}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
