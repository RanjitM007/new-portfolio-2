"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ProjectCard,
  type ProjectCardData,
} from "@/components/projects/ProjectCard";
import { PROJECT_FILTERS, type ProjectFilter } from "@/lib/projects-data";

interface ProjectsGridProps {
  portfolio: ProjectCardData[];
  pypi: ProjectCardData[];
}

export function ProjectsGrid({ portfolio, pypi }: ProjectsGridProps) {
  const [active, setActive] = useState<ProjectFilter>("All");
  const all = useMemo(() => [...portfolio, ...pypi], [portfolio, pypi]);

  const filtered = useMemo(() => {
    if (active === "All") return all;
    if (active === "Python Packages") return pypi;
    return portfolio.filter((p) => p.category === active);
  }, [active, all, portfolio, pypi]);

  const showSplit = active === "All";

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {PROJECT_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              className={`filter-pill ${
                active === filter ? "filter-pill-active" : "filter-pill-inactive"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted">
          Showing{" "}
          <span className="font-medium text-foreground">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "item" : "items"}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {filtered.length === 0 ? (
          <motion.p
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-16 text-center text-muted"
          >
            No projects in this category.
          </motion.p>
        ) : showSplit ? (
          <motion.div
            key="split"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-12 space-y-16"
          >
            <section>
              <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-4">
                <div>
                  <h2 className="text-xl font-semibold text-foreground">
                    Featured Work
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    End-to-end data engineering, ML, and analytics projects
                  </p>
                </div>
                <span className="hidden rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-medium text-accent sm:inline">
                  {portfolio.length} projects
                </span>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {portfolio.map((project, i) => (
                  <ProjectCard key={project.id} project={project} index={i} />
                ))}
              </div>
            </section>

            <section>
              <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-4">
                <div>
                  <h2 className="text-xl font-semibold text-foreground">
                    Open Source on PyPI
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    Python utilities for Spark, EDA, and data workflows
                  </p>
                </div>
                <span className="hidden rounded-full border border-gold-border bg-gold-muted px-3 py-1 text-xs font-medium text-gold-light sm:inline">
                  {pypi.length} packages
                </span>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {pypi.map((project, i) => (
                  <ProjectCard key={project.id} project={project} index={i} />
                ))}
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
