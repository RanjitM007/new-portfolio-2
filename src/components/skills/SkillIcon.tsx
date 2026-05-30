"use client";

import { useMemo, useState } from "react";
import {
  BarChart3,
  Brain,
  Database,
  Layers,
  Sparkles,
  Workflow,
} from "lucide-react";
import { getSkillLogo, getSkillLogoSources, type SkillLogoConfig } from "@/lib/skill-logos";

const LUCIDE_MAP = {
  brain: Brain,
  layers: Layers,
  chart: BarChart3,
  sparkles: Sparkles,
  workflow: Workflow,
  database: Database,
} as const;

interface SkillIconProps {
  skill: string;
  size?: number;
  className?: string;
}

function LucideFallback({
  icon,
  size,
}: {
  icon: SkillLogoConfig & { type: "lucide" };
  size: number;
}) {
  const Icon = LUCIDE_MAP[icon.icon];
  return (
    <Icon
      size={size * 0.55}
      className="text-accent"
      strokeWidth={1.75}
      aria-hidden
    />
  );
}

export function SkillIcon({ skill, size = 40, className = "" }: SkillIconProps) {
  const config = useMemo(() => getSkillLogo(skill), [skill]);
  const sources = useMemo(() => getSkillLogoSources(skill), [skill]);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [allFailed, setAllFailed] = useState(false);

  const src = sources[sourceIndex];

  return (
    <span
      className={`skill-icon-box flex shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm ${className}`}
      style={{ width: size, height: size }}
      title={skill}
    >
      {config.type === "lucide" ? (
        <LucideFallback icon={config} size={size} />
      ) : allFailed || !src ? (
        <span className="text-xs font-bold text-slate-700" aria-hidden>
          {skill.charAt(0)}
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={`${skill}-${sourceIndex}-${src}`}
          src={src}
          alt={`${skill} logo`}
          width={size * 0.58}
          height={size * 0.58}
          className="h-auto max-h-full w-auto max-w-full object-contain"
          loading="lazy"
          onError={() => {
            if (sourceIndex < sources.length - 1) {
              setSourceIndex((i) => i + 1);
            } else {
              setAllFailed(true);
            }
          }}
        />
      )}
    </span>
  );
}
