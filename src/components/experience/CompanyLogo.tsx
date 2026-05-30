"use client";

import { useMemo, useState } from "react";
import { Building2 } from "lucide-react";
import {
  EMBEDDED_LOGO_IDS,
  type EmbeddedLogoId,
} from "@/components/experience/CompanyLogoMarks";

interface CompanyLogoProps {
  id?: string;
  domain: string;
  company: string;
  logoSources?: readonly string[];
  size?: number;
  className?: string;
}

function buildLogoSources(domain: string, extra?: readonly string[]): string[] {
  const defaults = [
    `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
    `https://logo.clearbit.com/${domain}`,
  ];
  return [...new Set([...(extra ?? []), ...defaults])];
}

export function CompanyLogo({
  id,
  domain,
  company,
  logoSources,
  size = 52,
  className = "",
}: CompanyLogoProps) {
  const Embedded =
    id && id in EMBEDDED_LOGO_IDS
      ? EMBEDDED_LOGO_IDS[id as EmbeddedLogoId]
      : null;

  const sources = useMemo(
    () => buildLogoSources(domain, logoSources),
    [domain, logoSources]
  );
  const [sourceIndex, setSourceIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  const wrapperClass = `shrink-0 overflow-hidden rounded-xl border border-border-subtle bg-white shadow-sm ${className}`;

  if (Embedded) {
    return (
      <div className={wrapperClass} style={{ width: size, height: size }} title={company}>
        <Embedded size={size} />
      </div>
    );
  }

  if (id === "bain") {
    return (
      <div
        className={`${wrapperClass} flex max-w-full items-center justify-center px-2 py-2 sm:px-3`}
        style={{
          width: Math.min(Math.round(size * 1.85), 160),
          height: size,
        }}
        title={company}
      >
        {/* Official wordmark from bain.com */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/bain.svg"
          alt={`${company} logo`}
          width={size * 1.5}
          height={size * 0.35}
          className="h-auto w-full max-h-[70%] object-contain object-left"
        />
      </div>
    );
  }

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl border border-border bg-surface text-accent ${wrapperClass}`}
        style={{ width: size, height: size }}
        title={company}
      >
        <Building2 size={size * 0.45} />
      </div>
    );
  }

  const src = sources[sourceIndex];

  return (
    <div
      className={`relative ${wrapperClass} p-1.5`}
      style={{ width: size, height: size }}
      title={company}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`${company} logo`}
        width={size - 8}
        height={size - 8}
        className="h-full w-full object-contain"
        onError={() => {
          if (sourceIndex < sources.length - 1) {
            setSourceIndex((i) => i + 1);
          } else {
            setFailed(true);
          }
        }}
      />
    </div>
  );
}
