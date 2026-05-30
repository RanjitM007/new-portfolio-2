import { MapPin, Mail } from "lucide-react";
import { Tag } from "@/components/ui/Tag";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import { EXPERIENCE, EDUCATION } from "@/lib/experience-data";
import {
  AWARDS,
  CERTIFICATIONS,
  LANGUAGES,
  RESUME_SUMMARY,
} from "@/lib/profile";
import { SKILL_CATEGORIES } from "@/lib/skills-data";

export function ResumeDocument() {
  const linkedIn = SOCIAL_LINKS.find((s) => s.icon === "linkedin");
  const github = SOCIAL_LINKS.find((s) => s.icon === "github");
  const portfolio = SOCIAL_LINKS.find((s) => s.icon === "portfolio");

  return (
    <article
      id="resume-document"
      className="resume-document resume-document-premium pl-6 pr-8 py-8 sm:pl-8 sm:pr-10 sm:py-10"
    >
      <header className="border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
          Curriculum Vitae · Open to Work
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {SITE_CONFIG.name}
        </h1>
        <p className="mt-1 text-lg font-medium text-accent">{SITE_CONFIG.title}</p>
        <p className="mt-2 text-sm text-muted">Bain & Company · Ex-TCS · Ex-Indium</p>

        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          <li className="flex items-center gap-1.5">
            <Mail size={14} className="text-accent" />
            {SITE_CONFIG.email}
          </li>
          <li className="flex items-center gap-1.5">
            <MapPin size={14} className="text-accent" />
            {SITE_CONFIG.location}
          </li>
          {linkedIn && (
            <li>
              <a href={linkedIn.href} className="text-accent hover:underline">
                LinkedIn
              </a>
            </li>
          )}
          {github && (
            <li>
              <a href={github.href} className="text-accent hover:underline">
                GitHub
              </a>
            </li>
          )}
          {portfolio && (
            <li>
              <a href={portfolio.href} className="text-accent hover:underline">
                Portfolio
              </a>
            </li>
          )}
        </ul>
      </header>

      <section className="mt-8">
        <h2 className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-foreground">
          <span className="h-px flex-1 bg-border" />
          Summary
          <span className="h-px flex-1 bg-border" />
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted">{RESUME_SUMMARY}</p>
      </section>

      <section className="mt-10">
        <h2 className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-foreground">
          <span className="h-px flex-1 bg-border" />
          Experience
          <span className="h-px flex-1 bg-border" />
        </h2>
        <div className="mt-6 space-y-8">
          {EXPERIENCE.map((job) => (
            <div
              key={job.id}
              className="rounded-lg border border-border/80 bg-card/40 p-5"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
                <div>
                  <h3 className="font-semibold text-foreground">{job.title}</h3>
                  <p className="text-sm text-accent">{job.company}</p>
                  <p className="text-xs text-muted">{job.location}</p>
                </div>
                <span className="w-fit rounded-full border border-border bg-surface px-3 py-1 text-xs text-gold-light">
                  {job.period}
                </span>
              </div>
              <ul className="mt-3 space-y-1.5 text-sm text-muted">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-accent">▸</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-foreground">
          <span className="h-px flex-1 bg-border" />
          Education
          <span className="h-px flex-1 bg-border" />
        </h2>
        <div className="mt-6 space-y-3">
          {EDUCATION.map((edu) => (
            <div
              key={edu.university}
              className="rounded-lg border border-border/80 bg-card/40 p-4"
            >
              <p className="font-medium text-foreground">{edu.degree}</p>
              <p className="text-sm text-muted">
                {edu.university} · {edu.year}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-foreground">
          <span className="h-px flex-1 bg-border" />
          Skills
          <span className="h-px flex-1 bg-border" />
        </h2>
        <div className="mt-6 space-y-5">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat.id}>
              <p className="text-sm font-medium text-foreground">{cat.title}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <Tag key={skill} label={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-foreground">
          <span className="h-px flex-1 bg-border" />
          Certifications
          <span className="h-px flex-1 bg-border" />
        </h2>
        <ul className="mt-4 space-y-2 text-sm text-muted">
          {CERTIFICATIONS.map((cert) => (
            <li key={cert} className="flex gap-2">
              <span className="text-gold">•</span>
              {cert}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-foreground">
          <span className="h-px flex-1 bg-border" />
          Awards & Languages
          <span className="h-px flex-1 bg-border" />
        </h2>
        <div className="mt-4 space-y-4">
          <ul className="space-y-2 text-sm text-muted">
            {AWARDS.map((award) => (
              <li key={award} className="flex gap-2">
                <span className="text-accent">★</span>
                {award}
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted">
            <span className="font-medium text-foreground">Languages: </span>
            {LANGUAGES.join(" · ")}
          </p>
        </div>
      </section>
    </article>
  );
}
