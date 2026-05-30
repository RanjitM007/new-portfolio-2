"use client";

import { motion } from "framer-motion";
import { Database, Brain, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";

const pillars = [
  {
    icon: Database,
    title: "Data Engineering",
    description:
      "Azure Databricks, PySpark, ADF, and ADLS — building scalable pipelines, Alteryx ETL automation, and Alteryx-to-Databricks migrations for production workloads.",
  },
  {
    icon: Brain,
    title: "Data Science & ML",
    description:
      "Machine learning, deep learning, and NLP — from experimentation to models that support analytics, forecasting, and intelligent decision-making.",
  },
  {
    icon: Sparkles,
    title: "GenAI & LLMs",
    description:
      "Integrating generative AI and LLM-driven analytics into data pipelines — enhancing processing, insight generation, and business value.",
  },
];

export function WhatIDo() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {pillars.map((pillar, i) => (
        <motion.div
          key={pillar.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
        >
          <Card className="group h-full text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent-muted text-accent transition-colors group-hover:bg-accent group-hover:text-slate-950">
              <pillar.icon size={26} />
            </div>
            <h3 className="text-lg font-semibold text-foreground">{pillar.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {pillar.description}
            </p>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
