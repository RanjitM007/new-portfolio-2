import { BlogGrid } from "@/components/blog/BlogGrid";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StatPill } from "@/components/ui/StatPill";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata = {
  title: "Blog",
  description:
    "Technical articles on data engineering, ML, and analytics from Medium.",
};

export default function BlogPage() {
  return (
    <div className="min-w-0 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto w-full min-w-0 max-w-7xl space-y-14">
        <ScrollReveal>
          <PageHero
            eyebrow="Writing"
            title="Blog & Insights"
            subtitle="Deep dives on Spark, Databricks, machine learning, and the modern data stack — published on Medium."
          >
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <StatPill value="15+" label="Articles" accent="gold" />
                <StatPill value="Medium" label="Platform" accent="sky" />
              </div>
              <Button
                href={`https://medium.com/@${SITE_CONFIG.mediumUsername}`}
                variant="secondary"
                external
                className="shrink-0"
              >
                Follow @{SITE_CONFIG.mediumUsername}
              </Button>
            </div>
          </PageHero>
        </ScrollReveal>

        <BlogGrid />
      </div>
    </div>
  );
}
