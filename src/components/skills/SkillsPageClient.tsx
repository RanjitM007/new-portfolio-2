"use client";

import { SkillsCta } from "@/components/skills/SkillsCta";
import { SkillsGrid } from "@/components/skills/SkillsGrid";
import { SkillsHero } from "@/components/skills/SkillsHero";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

/** Entire /skills UI — client-only so Lucide icons never cross the server boundary */
export function SkillsPageClient() {
  return (
    <div className="min-w-0 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto w-full min-w-0 max-w-6xl space-y-12">
        <ScrollReveal>
          <SkillsHero />
        </ScrollReveal>

        <SkillsGrid />

        <SkillsCta />
      </div>
    </div>
  );
}
