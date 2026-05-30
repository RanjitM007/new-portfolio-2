"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Brain,
  Cloud,
  Code2,
  Database,
  type LucideIcon,
} from "lucide-react";
import { SkillIcon } from "@/components/skills/SkillIcon";

import type { SkillCategoryId } from "@/lib/skills-data";

const CATEGORY_META: Record<
  SkillCategoryId,
  { icon: LucideIcon; accent: "sky" | "gold" | "green" | "violet" | "cyan"; wide: boolean }
> = {
  languages: { icon: Code2, accent: "gold", wide: false },
  engineering: { icon: Database, accent: "sky", wide: true },
  science: { icon: Brain, accent: "green", wide: true },
  analytics: { icon: BarChart3, accent: "violet", wide: false },
  cloud: { icon: Cloud, accent: "cyan", wide: true },
};

interface SkillCategoryCardProps {
  categoryId: SkillCategoryId;
  title: string;
  skills: readonly string[];
  proficiency: number;
  index: number;
}

const accentStyles = {
  sky: {
    ring: "from-accent/40 via-sky-400/20 to-transparent",
    bar: "bg-accent",
    text: "text-accent",
    glow: "shadow-[0_0_40px_color-mix(in_srgb,var(--accent)_18%,transparent)]",
  },
  gold: {
    ring: "from-gold/45 via-gold-light/15 to-transparent",
    bar: "bg-gold",
    text: "text-gold-light",
    glow: "shadow-[0_0_40px_color-mix(in_srgb,var(--gold)_20%,transparent)]",
  },
  green: {
    ring: "from-[var(--data-ml)]/40 via-emerald-400/15 to-transparent",
    bar: "bg-[var(--data-ml)]",
    text: "text-[var(--data-ml)]",
    glow: "shadow-[0_0_40px_color-mix(in_srgb,var(--data-ml)_18%,transparent)]",
  },
  violet: {
    ring: "from-violet-400/40 via-violet-400/10 to-transparent",
    bar: "bg-violet-400",
    text: "text-violet-300",
    glow: "shadow-[0_0_40px_rgba(167,139,250,0.15)]",
  },
  cyan: {
    ring: "from-cyan-400/40 via-cyan-400/10 to-transparent",
    bar: "bg-cyan-400",
    text: "text-cyan-300",
    glow: "shadow-[0_0_40px_rgba(34,211,238,0.12)]",
  },
};

export function SkillCategoryCard({
  categoryId,
  title,
  skills,
  proficiency,
  index,
}: SkillCategoryCardProps) {
  const { icon: Icon, accent, wide } = CATEGORY_META[categoryId];
  const style = accentStyles[accent];

  return (
    <motion.article
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        type: "spring",
        stiffness: 80,
        damping: 16,
        delay: index * 0.07,
      }}
      whileHover={{ y: -4 }}
      className={`skill-category-card group relative overflow-hidden rounded-2xl bg-card/40 p-5 backdrop-blur-sm sm:p-6 ${
        wide ? "lg:col-span-2" : ""
      } ${style.glow} transition-shadow duration-500`}
    >
      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${style.ring} opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
        aria-hidden
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-xl bg-surface ${style.text}`}
          >
            <Icon size={22} strokeWidth={1.75} />
          </span>
          <div>
            <h2 className="text-base font-semibold leading-snug text-foreground sm:text-lg">
              {title}
            </h2>
            <p className="mt-0.5 text-xs text-muted">
              {skills.length} tools · {proficiency}% proficiency
            </p>
          </div>
        </div>
        <motion.span
          className={`text-2xl font-bold tabular-nums ${style.text}`}
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + index * 0.05, type: "spring" }}
        >
          {proficiency}
        </motion.span>
      </div>

      <div className="relative z-10 mt-4 h-1 overflow-hidden rounded-full bg-surface">
        <motion.div
          className={`h-full rounded-full ${style.bar}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${proficiency}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <ul
        className={`relative z-10 mt-6 grid gap-3 ${
          wide
            ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
            : "grid-cols-2 sm:grid-cols-3"
        }`}
      >
        {skills.map((skill, i) => (
          <motion.li
            key={skill}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 + i * 0.04 }}
          >
            <motion.div
              className="skill-chip flex flex-col items-center gap-2.5 rounded-xl bg-surface/60 px-2 py-3.5 text-center transition-colors duration-300 hover:bg-card"
              whileHover={{ scale: 1.04, y: -2 }}
            >
              <SkillIcon skill={skill} size={44} />
              <span className="line-clamp-2 text-[11px] font-medium leading-tight text-foreground sm:text-xs">
                {skill}
              </span>
            </motion.div>
          </motion.li>
        ))}
      </ul>
    </motion.article>
  );
}
