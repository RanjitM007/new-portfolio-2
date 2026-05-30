import { type ReactNode } from "react";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  children?: ReactNode;
  className?: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  align = "center",
  children,
  className = "",
}: PageHeroProps) {
  const alignClass =
    align === "center"
      ? "mx-auto text-center items-center"
      : "text-left items-start";

  return (
    <div
      className={`page-hero relative overflow-hidden rounded-2xl border border-border-subtle px-6 py-12 sm:px-10 sm:py-14 ${className}`}
    >
      <div className="page-hero-glow pointer-events-none" aria-hidden />
      <div className={`relative z-10 flex max-w-3xl flex-col ${alignClass}`}>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8 w-full">{children}</div>}
      </div>
    </div>
  );
}
