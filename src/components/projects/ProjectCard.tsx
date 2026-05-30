"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Brain,
  Code2,
  Database,
  ExternalLink,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";

export interface ProjectCardData {
  id: string;
  title: string;
  description: string;
  tags: readonly string[];
  category: string;
  githubUrl?: string;
  liveUrl?: string;
  pypiUrl?: string;
  pipInstall?: string;
  version?: string;
}

interface ProjectCardProps {
  project: ProjectCardData;
  index: number;
}

const categoryMeta: Record<
  string,
  { strip: string; icon: typeof Database; iconBg: string }
> = {
  "Data Engineering": {
    strip: "card-strip-de",
    icon: Database,
    iconBg: "bg-accent-muted text-accent",
  },
  "Machine Learning": {
    strip: "card-strip-ml",
    icon: Brain,
    iconBg: "bg-[color-mix(in_srgb,var(--data-ml)_18%,transparent)] text-[var(--data-ml)]",
  },
  BI: {
    strip: "card-strip-bi",
    icon: BarChart3,
    iconBg: "bg-gold-muted text-gold-light",
  },
  Analytics: {
    strip: "card-strip-analytics",
    icon: BarChart3,
    iconBg: "bg-gold-muted text-gold-light",
  },
  "Python Packages": {
    strip: "card-strip-pypi",
    icon: Package,
    iconBg: "bg-gold-muted text-gold-light",
  },
};

function getMeta(category: string) {
  return (
    categoryMeta[category] ?? {
      strip: "card-strip-de",
      icon: Database,
      iconBg: "bg-accent-muted text-accent",
    }
  );
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const isPyPI = project.category === "Python Packages";
  const meta = getMeta(project.category);
  const Icon = meta.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
      whileHover={{ y: -6 }}
      className="glow-card group h-full rounded-xl"
    >
      <div className="glow-card-shimmer rounded-xl" aria-hidden />
      <article className="glow-card-inner flex h-full flex-col overflow-hidden rounded-xl">
        <div className={`h-1 w-full ${meta.strip}`} aria-hidden />

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${meta.iconBg}`}
              >
                <Icon size={22} />
              </div>
              <div>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${isPyPI ? "text-gold-light" : "text-accent"}`}
                >
                  {project.category}
                </span>
                {project.version && (
                  <p className="text-[10px] text-muted">v{project.version}</p>
                )}
              </div>
            </div>
            <span className="text-muted transition-colors group-hover:text-accent">
              <ArrowUpRight size={18} />
            </span>
          </div>

          <h3 className="mt-4 text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
            {project.title}
          </h3>

          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted line-clamp-4">
            {project.description}
          </p>

          {project.pipInstall && (
            <div className="mt-4 rounded-lg border border-gold-border bg-gold-muted/50 px-3 py-2.5">
              <p className="text-[10px] font-medium uppercase tracking-wider text-gold-light">
                Install
              </p>
              <code className="mt-0.5 block font-mono text-xs text-gold-text">
                pip install {project.pipInstall}
              </code>
            </div>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
            {project.pypiUrl && (
              <Button
                href={project.pypiUrl}
                variant="primary"
                external
                className="!px-3.5 !py-2 text-xs"
              >
                <ExternalLink size={14} />
                PyPI
              </Button>
            )}
            {project.githubUrl && !isPyPI && (
              <Button
                href={project.githubUrl}
                variant="secondary"
                external
                className="!px-3.5 !py-2 text-xs"
              >
                <Code2 size={14} />
                GitHub
              </Button>
            )}
            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                variant="secondary"
                external
                className="!px-3.5 !py-2 text-xs"
              >
                <ExternalLink size={14} />
                Live Demo
              </Button>
            )}
          </div>
        </div>
      </article>
    </motion.div>
  );
}
