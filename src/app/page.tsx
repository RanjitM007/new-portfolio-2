import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AboutPillars } from "@/components/home/AboutPillars";
import { CountUp } from "@/components/home/CountUp";
import { FeaturedBlog } from "@/components/home/FeaturedBlog";
import { HeroSection } from "@/components/home/HeroSection";
import { TechMarquee } from "@/components/home/TechMarquee";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HOME_STATS } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <TechMarquee />

      <section className="min-w-0 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full min-w-0 max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3">
          {HOME_STATS.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <Card className="group relative overflow-hidden text-center">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <p className="relative text-4xl font-bold text-accent">
                  <CountUp value={stat.value} />
                </p>
                <p className="relative mt-2 text-sm text-muted">{stat.label}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full min-w-0 max-w-4xl">
          <ScrollReveal>
            <SectionHeader
              title="About Me"
              subtitle="Passionate about building scalable data systems that drive real business impact."
              align="center"
              className="mx-auto"
            />
            <p className="mt-6 text-center text-base leading-relaxed text-muted">
              Data Engineer at Bain & Company — previously TCS and Indium
              Software. With 4+ years across Azure Databricks, PySpark, Alteryx,
              and GenAI, I build end-to-end data platforms that turn raw data
              into business-ready insights.
            </p>
            <AboutPillars />
            <div className="mt-10 text-center">
              <Button href="/about" variant="secondary">
                Learn More About Me
                <ArrowRight size={16} />
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <FeaturedBlog />
    </>
  );
}
