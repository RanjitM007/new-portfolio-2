import { ArrowRight } from "lucide-react";
import { ExperienceHero } from "@/components/experience/ExperienceHero";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "Experience",
  description:
    "Professional journey across data engineering, data science, and analytics.",
};

export default function ExperiencePage() {
  return (
    <div className="min-w-0 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto w-full max-w-4xl min-w-0 space-y-14">
        <ExperienceHero />

        <ExperienceTimeline />

        <ScrollReveal delay={0.15}>
          <div className="border-t border-border pt-14 text-center">
            <Button href="/resume">
              View Full Resume
              <ArrowRight size={16} />
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
