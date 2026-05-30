"use client";

import dynamic from "next/dynamic";

export const HeroBackground = dynamic(
  () =>
    import("@/components/home/HeroBackground").then((mod) => mod.HeroBackground),
  {
    ssr: false,
    loading: () => (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
      </div>
    ),
  }
);
