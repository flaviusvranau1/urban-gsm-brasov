import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { reviews, type Review } from "@/content/reviews";

/**
 * Testimonials as a two-row marquee (CSS-driven, paused on hover,
 * disabled under prefers-reduced-motion).
 * TODO: replace fictional reviews with real Google reviews before launch.
 */
export default function Reviews() {
  const rowOne = reviews.slice(0, 4);
  const rowTwo = reviews.slice(4);

  return (
    <section id="recenzii" className="overflow-hidden bg-ink py-24 text-paper md:py-32">
      <div className="container-x flex flex-wrap items-end justify-between gap-8">
        <SectionHeading
          theme="dark"
          eyebrow="Recenzii"
          title="Ce spun clienții noștri."
        />
        <Reveal delay={0.1}>
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3">
            <Stars rating={5} />
            <span className="text-sm text-white/70">
              <strong className="font-display font-medium text-paper">4,9 din 5</strong> pe Google
            </span>
          </div>
        </Reveal>
      </div>

      {/* Mobile: swipeable snap carousel (the marquee is not touch-friendly). */}
      <div className="mt-12 md:hidden">
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 scrollbar-none">
          {reviews.map((review) => (
            <div key={review.name} className="w-[82vw] max-w-[340px] shrink-0 snap-center">
              <ReviewCard review={review} className="h-full w-full" />
            </div>
          ))}
        </div>
        <p className="container-x mt-4 text-xs text-white/40" aria-hidden="true">
          Glisează pentru mai multe →
        </p>
      </div>

      {/* Desktop: dual marquee */}
      <div className="mt-16 hidden space-y-5 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] md:block">
        <MarqueeRow items={rowOne} />
        <MarqueeRow items={rowTwo} reverse />
      </div>
    </section>
  );
}

function MarqueeRow({ items, reverse = false }: { items: Review[]; reverse?: boolean }) {
  return (
    <div className="group flex overflow-hidden">
      <div
        className={`flex w-max shrink-0 gap-5 pr-5 group-hover:[animation-play-state:paused] ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {items.map((review) => (
          <ReviewCard key={review.name} review={review} />
        ))}
        {/* Duplicate for the seamless -50% translate loop. */}
        <div aria-hidden="true" className="flex shrink-0 gap-5">
          {items.map((review) => (
            <ReviewCard key={`clone-${review.name}`} review={review} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ReviewCard({
  review,
  className = "w-[320px] md:w-[400px]",
}: {
  review: Review;
  className?: string;
}) {
  return (
    <figure className={`shrink-0 rounded-3xl border border-white/10 bg-white/[0.04] p-7 ${className}`}>
      <Stars rating={review.rating} />
      <blockquote className="mt-4 text-sm leading-relaxed text-white/80">
        „{review.text}”
      </blockquote>
      <figcaption className="mt-6 flex items-baseline justify-between gap-4">
        <span className="font-medium text-paper">{review.name}</span>
        <span className="text-xs text-white/40">{review.device}</span>
      </figcaption>
    </figure>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-1" role="img" aria-label={`${rating} din 5 stele`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={`size-4 ${i < rating ? "fill-volt" : "fill-white/15"}`}
          aria-hidden="true"
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}
