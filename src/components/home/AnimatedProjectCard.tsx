"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Tag } from "@/components/ui/Tag";

interface AnimatedProjectCardProps {
  title: string;
  description: string;
  category: string;
  tags: readonly string[];
  index: number;
}

export function AnimatedProjectCard({
  title,
  description,
  category,
  tags,
  index,
}: AnimatedProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -6 }}
      className="group relative h-full"
    >
      {/* Animated gradient border */}
      <div className="absolute -inset-px rounded-xl border-shimmer opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute -inset-px rounded-xl border-shimmer opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors duration-300 group-hover:border-transparent group-hover:bg-card-hover">
        <div className="flex items-start justify-between gap-3">
          <span className="text-xs font-medium uppercase tracking-wider text-accent">
            {category}
          </span>
          <motion.span
            className="text-muted transition-colors group-hover:text-accent"
            initial={false}
            whileHover={{ rotate: 45, scale: 1.1 }}
          >
            <ArrowUpRight size={18} />
          </motion.span>
        </div>

        <h3 className="mt-2 text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
          {title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
