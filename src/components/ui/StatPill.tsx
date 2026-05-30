interface StatPillProps {
  value: string;
  label: string;
  accent?: "sky" | "gold" | "green";
}

const accentMap = {
  sky: "text-accent",
  gold: "text-gold-light",
  green: "text-[var(--data-ml)]",
};

export function StatPill({ value, label, accent = "sky" }: StatPillProps) {
  return (
    <div className="stat-pill flex flex-col items-center rounded-xl border border-border bg-card/60 px-5 py-4 backdrop-blur-sm sm:px-6">
      <span className={`text-2xl font-bold sm:text-3xl ${accentMap[accent]}`}>
        {value}
      </span>
      <span className="mt-1 text-center text-xs font-medium uppercase tracking-wider text-muted">
        {label}
      </span>
    </div>
  );
}
