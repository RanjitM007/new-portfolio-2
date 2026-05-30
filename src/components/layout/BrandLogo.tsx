import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";

interface BrandLogoProps {
  onClick?: () => void;
  className?: string;
}

export function BrandLogo({ onClick, className = "" }: BrandLogoProps) {
  const shortName = SITE_CONFIG.name.split(" ")[0];

  return (
    <Link
      href="/"
      onClick={onClick}
      className={`group flex min-w-0 shrink items-center gap-2 sm:gap-2.5 ${className}`}
      aria-label={`${SITE_CONFIG.name} — Home`}
    >
      <span className="brand-logo-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold tracking-tight text-slate-950 transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9 sm:text-sm">
        RM
      </span>
      <span className="min-w-0 truncate text-xs font-semibold tracking-tight text-foreground sm:text-sm">
        {shortName}
        <span className="text-accent">.</span>
      </span>
    </Link>
  );
}
