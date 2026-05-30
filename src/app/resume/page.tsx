import { ResumeActions } from "@/components/resume/ResumeActions";
import { ResumeDocument } from "@/components/resume/ResumeDocument";
import { PageHero } from "@/components/ui/PageHero";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "Resume",
  description: "Professional resume — print or download as PDF.",
};

export default function ResumePage() {
  return (
    <div className="resume-page min-w-0 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto w-full min-w-0 max-w-3xl space-y-10">
        <ScrollReveal>
          <PageHero
            eyebrow="Resume"
            title="Professional Summary"
            subtitle="Full career overview — optimized for recruiters, print, and PDF export."
            align="center"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="relative">
            <ResumeActions />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.12}>
          <ResumeDocument />
        </ScrollReveal>
      </div>
    </div>
  );
}
