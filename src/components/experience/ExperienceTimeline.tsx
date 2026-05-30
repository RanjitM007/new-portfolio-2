"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin } from "lucide-react";
import { CompanyLogo } from "@/components/experience/CompanyLogo";
import { TimelineSideAnimation } from "@/components/experience/TimelineSideAnimation";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import {
  EDUCATION,
  EXPERIENCE,
  type ExperienceEntry,
} from "@/lib/experience-data";

const bulletContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.25 },
  },
};

const bulletItem = {
  hidden: { opacity: 0, x: -14 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const tagContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05, delayChildren: 0.45 },
  },
};

const tagItem = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 200, damping: 16 },
  },
};

function TimelineNode({
  index,
  isEven,
  active,
}: {
  index: number;
  isEven: boolean;
  active: boolean;
}) {
  return (
    <motion.span
      className={`absolute top-6 z-20 left-0 lg:h-4 lg:w-4 ${
        isEven ? "lg:-right-[9px] lg:left-auto" : "lg:-left-[9px]"
      }`}
      animate={{
        scale: active ? 1.25 : 1,
        boxShadow: active
          ? "0 0 20px color-mix(in srgb, var(--accent) 60%, transparent)"
          : "0 0 0px transparent",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <span
        className={`timeline-node relative flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 bg-background lg:h-4 lg:w-4 ${
          active ? "border-gold" : "border-accent"
        }`}
        aria-hidden
      >
        <motion.span
          className="absolute inset-0 rounded-full border border-accent"
          animate={
            active
              ? { scale: [1, 2.5, 1], opacity: [0.7, 0, 0.7] }
              : { scale: [1, 2.2, 1], opacity: [0.55, 0, 0.55] }
          }
          transition={{
            duration: active ? 1.5 : 2.2,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      </span>
    </motion.span>
  );
}

function TimelineItem({
  entry,
  index,
}: {
  entry: ExperienceEntry;
  index: number;
}) {
  const rowRef = useRef<HTMLLIElement>(null);
  const isActive = useInView(rowRef, {
    amount: 0.4,
    margin: "-20% 0px -20% 0px",
  });

  const isEven = index % 2 === 0;
  const oppositeSide = isEven ? "right" : "left";

  return (
    <li
      ref={rowRef}
      className={`relative min-w-0 ${entry.id === "bain" ? "lg:min-h-[420px]" : "lg:min-h-[260px]"}`}
    >
      {/* Opposite-side animation (desktop) — yellow scribble areas */}
      <div
        className={`pointer-events-none absolute inset-y-0 z-0 hidden w-[calc(50%-2.5rem)] lg:block ${
          isEven ? "right-0" : "left-0"
        }`}
        aria-hidden
      >
        <div className="relative h-full w-full">
          <TimelineSideAnimation
            roleId={entry.id}
            active={isActive}
            side={oppositeSide}
            technologies={entry.technologies}
          />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          type: "spring",
          stiffness: 70,
          damping: 16,
          delay: index * 0.08,
        }}
        className={`relative z-10 flex w-full min-w-0 pl-8 lg:w-1/2 lg:pl-0 ${
          isEven ? "lg:ml-0 lg:pr-12" : "lg:ml-auto lg:pl-12"
        }`}
      >
        <motion.div
          className="pointer-events-none absolute top-7 hidden h-px lg:block"
          style={{
            width: "2.75rem",
            background: isActive
              ? "linear-gradient(90deg, var(--gold), var(--accent))"
              : "linear-gradient(90deg, color-mix(in srgb, var(--accent) 60%, transparent), transparent)",
            ...(isEven ? { right: "-2.75rem" } : { left: "-2.75rem" }),
          }}
          animate={{
            scaleX: isActive ? 1.1 : 1,
            opacity: isActive ? 1 : 0.5,
          }}
          aria-hidden
        />

        <TimelineNode index={index} isEven={isEven} active={isActive} />

        <motion.div
          className={`glow-card w-full rounded-xl ${isActive ? "timeline-card-active" : ""}`}
          animate={{
            y: isActive ? -4 : 0,
          }}
          whileHover={{ y: -6, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
        >
          <div className="glow-card-shimmer rounded-xl" aria-hidden />
          <article className="glow-card-inner overflow-hidden rounded-xl text-left">
            <motion.div
              className="h-1 w-full bg-gradient-to-r from-accent via-gold to-[var(--data-ml)]"
              animate={{
                scaleX: isActive ? 1 : 0.85,
                opacity: isActive ? 1 : 0.7,
              }}
              style={{ transformOrigin: isEven ? "right" : "left" }}
            />
            <div className="p-6 sm:p-7">
              <div
                className={`flex flex-col gap-4 sm:flex-row sm:items-start ${
                  isEven ? "lg:flex-row-reverse lg:justify-end" : ""
                }`}
              >
              <motion.div
                animate={isActive ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                <CompanyLogo
                  id={entry.id}
                  domain={entry.logoDomain}
                  company={entry.company}
                  logoSources={entry.logoSources}
                  size={52}
                  className={
                    isActive
                      ? "ring-2 ring-gold-border shadow-[0_0_20px_rgba(212,168,83,0.35)]"
                      : ""
                  }
                />
              </motion.div>
                <div className="flex-1">
                  <div
                    className={`flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between ${
                      isEven ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    <div>
                      <h3
                        className={`text-lg font-semibold transition-colors ${
                          isActive ? "text-accent" : "text-foreground"
                        }`}
                      >
                        {entry.title}
                      </h3>
                      <p className="text-sm font-medium text-accent">
                        {entry.company}
                      </p>
                      <p
                        className={`mt-1 flex items-center gap-1 text-xs text-muted ${
                          isEven ? "lg:justify-end" : ""
                        }`}
                      >
                        <MapPin size={12} className="shrink-0" />
                        {entry.location}
                      </p>
                    </div>
                    <motion.span
                      className={`mt-2 inline-flex w-fit rounded-full border px-3 py-1 text-xs font-medium sm:mt-0 ${
                        isActive
                          ? "border-gold-border bg-gold-muted text-gold-light"
                          : "border-border bg-surface text-gold-light"
                      }`}
                    >
                      {entry.period}
                    </motion.span>
                  </div>

                  <motion.ul
                    className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted"
                    variants={bulletContainer}
                    initial="hidden"
                    animate={isActive ? "show" : "hidden"}
                  >
                    {entry.bullets.map((bullet) => (
                      <motion.li
                        key={bullet}
                        variants={bulletItem}
                        className="flex gap-2.5"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </motion.ul>

                  <motion.div
                    className="mt-5 flex flex-wrap gap-2"
                    variants={tagContainer}
                    initial="hidden"
                    animate={isActive ? "show" : "hidden"}
                  >
                    {entry.technologies.map((tech) => (
                      <motion.div key={tech} variants={tagItem}>
                        <Tag label={tech} />
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>
          </article>
        </motion.div>
      </motion.div>

      <div
        className={`relative mt-6 w-full lg:hidden ${
          entry.id === "bain" ? "min-h-[400px]" : "min-h-[220px]"
        }`}
        aria-hidden
      >
        <TimelineSideAnimation
          roleId={entry.id}
          active={isActive}
          side={oppositeSide}
          technologies={entry.technologies}
        />
      </div>
    </li>
  );
}

function AnimatedTimelineLine() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      className="absolute left-4 top-0 bottom-0 w-px overflow-hidden lg:left-1/2 lg:-translate-x-px"
      aria-hidden
    >
      <motion.div
        className="h-full w-full origin-top bg-gradient-to-b from-accent via-gold/60 to-transparent"
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

export function ExperienceTimeline() {
  return (
    <>
      <div className="relative">
        <AnimatedTimelineLine />
        <ol className="relative space-y-10 lg:space-y-20">
          {EXPERIENCE.map((entry, i) => (
            <TimelineItem key={entry.id} entry={entry} index={i} />
          ))}
        </ol>
      </div>

      <motion.section
        className="mt-24 border-t border-border pt-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeader
            title="Education"
            subtitle="PG Diploma in Data Science & B.Com — foundations for a data career."
            align="center"
            className="mx-auto"
          />
        </motion.div>

        <div className="mt-10 grid gap-4">
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.university}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 14,
                delay: i * 0.12,
              }}
              whileHover={{ y: -4 }}
              className="glow-card rounded-xl"
            >
              <div className="glow-card-shimmer rounded-xl" aria-hidden />
              <div className="glow-card-inner flex gap-5 rounded-xl p-6 sm:p-7">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gold-muted text-gold-light">
                  <GraduationCap size={28} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{edu.university}</p>
                  <p className="mt-2 inline-flex rounded-full border border-gold-border bg-gold-muted px-3 py-0.5 text-xs font-medium text-gold-light">
                    {edu.year}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </>
  );
}
