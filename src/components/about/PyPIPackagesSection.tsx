import Link from "next/link";
import { ArrowRight, ExternalLink, Package } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import {
  PYPI_PACKAGES,
  PYPI_PROFILE_URL,
  type PyPIPackageInfo,
} from "@/lib/pypi";

interface PyPIPackagesSectionProps {
  packages: PyPIPackageInfo[];
}

export function PyPIPackagesSection({ packages }: PyPIPackagesSectionProps) {
  return (
    <section className="mt-20 border-t border-border pt-20">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2 text-gold">
            <Package size={20} />
            <span className="text-sm font-medium uppercase tracking-wider">
              Open Source
            </span>
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Python Packages on PyPI
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            {PYPI_PACKAGES.length}+ published packages for data engineering,
            Spark, EDA, and automation — available via{" "}
            <code className="rounded bg-card px-1.5 py-0.5 text-sm text-accent">
              pip install
            </code>
            .
          </p>
        </div>
        <Button href={PYPI_PROFILE_URL} variant="secondary" external className="shrink-0">
          PyPI Profile
          <ExternalLink size={14} />
        </Button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {packages.map((pkg) => (
          <Card key={pkg.name} className="flex flex-col">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-foreground">{pkg.name}</h3>
              {pkg.version && (
                <Tag label={`v${pkg.version}`} className="shrink-0 text-[10px]" />
              )}
            </div>
            <p className="mt-2 flex-1 line-clamp-2 text-sm leading-relaxed text-muted">
              {pkg.summary}
            </p>
            <code className="mt-3 block rounded-lg border border-border bg-surface px-3 py-2 text-xs text-gold-light">
              pip install {pkg.name}
            </code>
            <a
              href={pkg.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
            >
              View on PyPI
              <ExternalLink size={13} />
            </a>
          </Card>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover"
        >
          See all packages on Projects
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
