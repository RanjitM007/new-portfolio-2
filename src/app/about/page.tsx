import { ArrowRight, MapPin } from "lucide-react";
import { WhatIDo } from "@/components/about/WhatIDo";
import { CountUp } from "@/components/home/CountUp";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import {
  ABOUT_BIO,
  ABOUT_STATS,
  FUN_FACTS,
  SITE_CONFIG,
} from "@/lib/constants";
export const metadata = {
  title: "About",
  description: `Learn more about ${SITE_CONFIG.name} — Data Engineer, Data Scientist, and Analytics professional.`,
};

export default function AboutPage() {
  return (
    <div className="min-w-0 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto w-full min-w-0 max-w-6xl">
        <ScrollReveal>
          <SectionHeader
            title="About Me"
            subtitle="Data professional passionate about building systems that turn data into decisions."
            align="center"
            className="mx-auto"
          />
        </ScrollReveal>

        <div className="mt-16 flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-16">
          <ScrollReveal className="shrink-0 lg:sticky lg:top-28">
            <ProfilePhoto
              size="md"
              variant="rounded"
              src={SITE_CONFIG.aboutProfileImage}
            />
            <div className="mt-6 flex flex-col items-center gap-2 text-sm text-muted lg:items-center flex-wrap">
              <p className="font-medium text-foreground">{SITE_CONFIG.name}</p>
              <p className="flex items-center gap-1.5">
                <MapPin size={14} className="text-gold" />
                {SITE_CONFIG.location}
              </p>
              <Tag label="Open to Work" />
              <Tag label="Bain & Company · Ex-TCS · Ex-Indium" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15} className="flex-1">
            <div className="space-y-5 text-base leading-relaxed text-muted">
              {ABOUT_BIO.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <section className="mt-20">
          <ScrollReveal>
            <SectionHeader
              title="At a Glance"
              subtitle="Numbers that reflect my journey in data."
              align="center"
              className="mx-auto"
            />
          </ScrollReveal>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {ABOUT_STATS.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.08}>
                <Card className="text-center">
                  <p className="text-3xl font-bold text-accent sm:text-4xl">
                    <CountUp value={stat.value} />
                  </p>
                  <p className="mt-2 text-sm text-muted">{stat.label}</p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="mt-20 border-t border-border pt-20">
          <ScrollReveal>
            <SectionHeader
              title="What I Do"
              subtitle="Three pillars of my data career — engineering, science, and analytics."
            />
          </ScrollReveal>
          <div className="mt-12">
            <WhatIDo />
          </div>
        </section>

        <section className="mt-20 border-t border-border pt-20">
          <ScrollReveal>
            <SectionHeader
              title="Beyond the Data"
              subtitle="A few things about me when I'm not building pipelines."
              align="center"
              className="mx-auto"
            />
          </ScrollReveal>
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FUN_FACTS.map((fact, i) => (
              <ScrollReveal key={fact} delay={i * 0.06}>
                <div className="rounded-xl border border-border bg-card/50 px-5 py-4 text-sm text-muted transition-colors hover:border-gold-border hover:bg-card">
                  {fact}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <ScrollReveal delay={0.1}>
          <div className="mt-20 text-center">
            <Button href="/skills">
              See My Skills
              <ArrowRight size={16} />
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
