import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
};

/** Standard section header: volt eyebrow + display title + optional intro. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  theme = "light",
  align = "left",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const centered = align === "center";

  return (
    <Reveal className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p
        className={`flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] ${
          centered ? "justify-center" : ""
        } ${isDark ? "text-white/50" : "text-ink/50"}`}
      >
        <span className="inline-block size-1.5 rounded-full bg-volt" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={`mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-5xl lg:text-6xl ${
          isDark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-6 text-base leading-relaxed md:text-lg ${
            isDark ? "text-white/60" : "text-ink/60"
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
