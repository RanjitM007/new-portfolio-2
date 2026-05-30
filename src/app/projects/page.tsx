import { ArrowRight } from "lucide-react";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatPill } from "@/components/ui/StatPill";
import { formatExperienceYearsLabel } from "@/lib/career";
import { PORTFOLIO_PROJECTS } from "@/lib/projects-data";
import { PYPI_PACKAGES, fetchAllPyPIPackages } from "@/lib/pypi";
import type { ProjectCardData } from "@/components/projects/ProjectCard";

export const metadata = {
  title: "Projects",
  description:
    "Portfolio projects across data engineering, ML, analytics, and PyPI packages.",
};

export default async function ProjectsPage() {
  const pypiPackages = await fetchAllPyPIPackages();

  const portfolioCards: ProjectCardData[] = PORTFOLIO_PROJECTS.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    tags: p.tags,
    category: p.category,
    githubUrl: p.githubUrl,
    liveUrl: p.liveUrl,
  }));

  const pypiCards: ProjectCardData[] = pypiPackages.map((pkg) => ({
    id: `pypi-${pkg.name}`,
    title: pkg.name,
    description: pkg.summary,
    tags: ["Python", "Open Source", "PyPI"],
    category: "Python Packages",
    pypiUrl: pkg.url,
    pipInstall: pkg.name,
    version: pkg.version || undefined,
  }));

  return (
    <div className="min-w-0 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto w-full min-w-0 max-w-7xl space-y-14">
        <ScrollReveal>
          <PageHero
            eyebrow="Portfolio"
            title="Projects & Packages"
            subtitle="Azure Databricks, Alteryx, GenAI, and 21+ PyPI packages — real work from Bain, TCS, Indium, and open-source."
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              <StatPill
                value={String(PORTFOLIO_PROJECTS.length)}
                label="Featured Projects"
                accent="sky"
              />
              <StatPill
                value={String(PYPI_PACKAGES.length)}
                label="PyPI Packages"
                accent="gold"
              />
              <StatPill
                value={formatExperienceYearsLabel()}
                label="Years Building"
                accent="green"
              />
            </div>
          </PageHero>
        </ScrollReveal>

        <ProjectsGrid portfolio={portfolioCards} pypi={pypiCards} />

        <ScrollReveal delay={0.15}>
          <div className="border-t border-border pt-14 text-center">
            <Button href="/experience">
              View My Experience
              <ArrowRight size={16} />
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
