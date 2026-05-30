"use client";

import { motion } from "framer-motion";
import { PageHero } from "@/components/ui/PageHero";
import { countUniqueSkills } from "@/lib/skill-logos";
import { SKILL_CATEGORIES } from "@/lib/skills-data";

const totalSkills = countUniqueSkills(SKILL_CATEGORIES);
const totalCategories = SKILL_CATEGORIES.length;
const topProficiency = Math.max(...SKILL_CATEGORIES.map((c) => c.proficiency));

const stats = [
  { value: String(totalSkills), label: "Technologies", sub: "Across the stack" },
  { value: String(totalCategories), label: "Domains", sub: "DE · DS · Cloud" },
  { value: `${topProficiency}%`, label: "Core Strength", sub: "Data Engineering" },
];

export function SkillsHero() {
  return (
    <PageHero
      eyebrow="Toolkit"
      title="Skills & Technologies"
      subtitle="Data engineering, machine learning, and cloud platforms — each tool with its real-world logo, organized by how I use them in production."
    >
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
        }}
        className="grid w-full grid-cols-3 gap-2 sm:gap-4"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: {
                opacity: 1,
                y: 0,
                transition: { type: "spring", stiffness: 120, damping: 14 },
              },
            }}
            className="rounded-xl border border-border/80 bg-card/50 px-3 py-3 backdrop-blur-sm sm:px-5 sm:py-4"
          >
            <p className="text-xl font-bold text-accent sm:text-2xl">{stat.value}</p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-muted sm:text-xs">
              {stat.label}
            </p>
            <p className="mt-0.5 hidden text-[10px] text-muted-foreground sm:block">
              {stat.sub}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </PageHero>
  );
}
