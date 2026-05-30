"use client";

import {
  DataNetworkCanvas,
  FloatingDataLabels,
  MiniChartBars,
} from "@/components/layout/DataVisuals";

export function SiteBackground() {
  return (
    <div
      className="site-bg fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-background" />

      <div className="data-grid" />
      <div className="axis-lines" />

      <DataNetworkCanvas />

      <MiniChartBars />
      <FloatingDataLabels />

      <div className="data-glow data-glow-blue" />
      <div className="data-glow data-glow-green" />
      <div className="data-glow data-glow-gold" />

      <div className="data-stream" />

      {/* Light center shield — animations visible, text still readable */}
      <div className="text-safe-zone" />
    </div>
  );
}
