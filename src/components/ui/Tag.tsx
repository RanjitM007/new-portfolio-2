interface TagProps {
  label: string;
  className?: string;
}

export function Tag({ label, className = "" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-border-subtle bg-accent-muted px-2.5 py-1 text-xs font-medium text-accent ${className}`}
    >
      {label}
    </span>
  );
}
