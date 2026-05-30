"use client";

import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/PageHero";
import {
  CAREER_START_LABEL,
  formatExperienceYearsDetailed,
  formatExperienceYearsLabel,
} from "@/lib/career";
import { EXPERIENCE } from "@/lib/experience-data";

const stats = [
  {
    value: formatExperienceYearsLabel(),
    label: "Years Experience",
    sub: formatExperienceYearsDetailed(),
    accent: "sky" as const,
  },
  {
    value: String(EXPERIENCE.length),
    label: "Roles",
    sub: CAREER_START_LABEL,
    accent: "gold" as const,
  },
  { value: "Bengaluru", label: "Based In", sub: "Full-time", accent: "green" as const },
];

const accentClass = {
  sky: "text-accent",
  gold: "text-gold-light",
  green: "text-[var(--data-ml)]",
};

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.35 },
  },
};

const pill = {
  hidden: { opacity: 0, y: 20, scale: 0.92 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 120, damping: 14 },
  },
};

export function ExperienceHero() {
  return (
    <PageHero
      eyebrow="Career"
      title="Professional Journey"
      subtitle={`Bain & Company, TCS, and Indium — ${formatExperienceYearsDetailed()} of full-time experience since 18 Oct 2021 (internship excluded).`}
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="w-full"
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={pill}
              whileHover={{ y: -4, scale: 1.03 }}
              className="stat-pill flex flex-col items-center rounded-xl border border-border bg-card/60 px-5 py-4 backdrop-blur-sm sm:px-6"
            >
              <motion.span
                className={`text-2xl font-bold sm:text-3xl ${accentClass[stat.accent]}`}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 12,
                  delay: 0.5,
                }}
              >
                {stat.value}
              </motion.span>
              <span className="mt-1 text-center text-xs font-medium uppercase tracking-wider text-muted">
                {stat.label}
              </span>
              {stat.sub ? (
                <span className="mt-0.5 text-center text-[10px] text-muted-foreground">
                  {stat.sub}
                </span>
              ) : null}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </PageHero>
  );
}
