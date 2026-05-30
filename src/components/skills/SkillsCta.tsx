"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function SkillsCta() {
  return (
    <ScrollReveal delay={0.12}>
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-border-subtle bg-card/30 px-6 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="text-sm font-semibold text-foreground">
            See these skills in action
          </p>
          <p className="mt-1 text-sm text-muted">
            End-to-end projects on Databricks, Alteryx, GenAI, and more.
          </p>
        </div>
        <Button href="/projects" variant="primary">
          View Projects
          <ArrowRight size={16} />
        </Button>
      </div>
    </ScrollReveal>
  );
}
