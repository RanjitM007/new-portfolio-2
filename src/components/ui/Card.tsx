import { type ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-border bg-card p-6 ${
        hover
          ? "transition-all duration-300 hover:border-border-subtle hover:bg-card-hover hover:shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
