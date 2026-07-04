"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";

type CompareSliderProps = {
  before: string;
  after: string;
  alt: string;
};

/**
 * Before/after comparison driven by a full-size transparent range input:
 * native drag (mouse + touch) and keyboard support for free.
 */
export default function CompareSlider({ before, after, alt }: CompareSliderProps) {
  const [pos, setPos] = useState(50);

  return (
    <div className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-3xl border border-ink/10 bg-ink has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-volt has-[:focus-visible]:ring-offset-2">
      {/* After — bottom layer */}
      <Image
        src={after}
        alt={alt}
        fill
        className="object-cover"
        sizes="(min-width: 1024px) 50vw, 100vw"
      />

      {/* Before — top layer, clipped to the slider position */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        aria-hidden="true"
      >
        <Image src={before} alt="" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>

      {/* Divider line + handle */}
      <div className="absolute inset-y-0" style={{ left: `${pos}%` }} aria-hidden="true">
        <div className="absolute inset-y-0 -left-px w-0.5 bg-volt" />
        <div className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-volt text-ink shadow-lg shadow-black/30">
          <ChevronsLeftRight className="size-5" />
        </div>
      </div>

      {/* Corner labels */}
      <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-paper backdrop-blur" aria-hidden="true">
        Înainte
      </span>
      <span className="absolute right-4 top-4 rounded-full bg-volt px-3 py-1 text-xs font-semibold text-ink" aria-hidden="true">
        După
      </span>

      {/* Invisible range input on top: handles click, drag, touch and keyboard. */}
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Comparație înainte / după: ${alt}`}
        className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
