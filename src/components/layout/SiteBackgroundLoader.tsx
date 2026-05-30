"use client";

import dynamic from "next/dynamic";

export const SiteBackground = dynamic(
  () =>
    import("@/components/layout/SiteBackground").then((m) => m.SiteBackground),
  { ssr: false }
);
