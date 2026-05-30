"use client";

import { motion } from "framer-motion";
import { Database, Brain, Sparkles } from "lucide-react";

const pillars = [
  {
    icon: Database,
    title: "Data Engineering",
    desc: "Databricks · PySpark · Alteryx · ADLS",
  },
  {
    icon: Brain,
    title: "Data Science",
    desc: "ML · Deep Learning · NLP",
  },
  {
    icon: Sparkles,
    title: "GenAI & LLMs",
    desc: "Generative AI in data pipelines",
  },
];

export function AboutPillars() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {pillars.map((pillar, i) => (
        <motion.div
          key={pillar.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.12, duration: 0.5 }}
          whileHover={{ y: -4, scale: 1.02 }}
          className="group rounded-xl border border-border bg-card/50 p-5 text-center transition-colors hover:border-accent/40 hover:bg-card"
        >
          <motion.div
            className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-muted text-accent transition-colors group-hover:bg-accent group-hover:text-white"
            whileHover={{ rotate: [0, -8, 8, 0] }}
            transition={{ duration: 0.4 }}
          >
            <pillar.icon size={22} />
          </motion.div>
          <h4 className="text-sm font-semibold text-foreground">{pillar.title}</h4>
          <p className="mt-1 text-xs text-muted">{pillar.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
