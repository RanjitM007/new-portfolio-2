"use client";

import { TECH_MARQUEE } from "@/lib/constants";

export function TechMarquee() {
  const items = [...TECH_MARQUEE, ...TECH_MARQUEE];

  return (
    <div className="tech-marquee relative overflow-hidden border-y py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />

      <div className="animate-marquee flex w-max gap-3">
        {items.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="tech-marquee-chip flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium"
          >
            <span className="tech-marquee-dot h-1.5 w-1.5 shrink-0 rounded-full animate-pulse-gold" />
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
