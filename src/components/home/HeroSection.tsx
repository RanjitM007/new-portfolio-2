"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { HeroBackground } from "@/components/home/HeroBackgroundLoader";
import { HeroPhoto } from "@/components/home/HeroPhoto";
import { ScrollIndicator } from "@/components/home/ScrollIndicator";
import { TypingEffect } from "@/components/home/TypingEffect";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG, TYPING_ROLES } from "@/lib/constants";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen min-w-0 flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-8">
      <HeroBackground />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        {/* Mobile: photo first */}
        <div className="order-1 lg:order-2">
          <HeroPhoto />
        </div>

        {/* Text — left on desktop */}
        <motion.div
          className="order-2 max-w-xl text-center lg:order-1 lg:text-left"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={item} className="lg:flex lg:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-border bg-gold-muted px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-light">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              Available for opportunities
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-8 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {SITE_CONFIG.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 text-xl font-medium sm:text-2xl lg:text-3xl"
          >
            <TypingEffect words={TYPING_ROLES} />
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 text-base text-muted sm:text-lg"
          >
            {SITE_CONFIG.tagline}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button href="/projects">View My Work</Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button href="/resume" variant="secondary">
                <Download size={16} />
                Download CV
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
