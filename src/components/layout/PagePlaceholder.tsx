import { SectionHeader } from "@/components/ui/SectionHeader";

interface PagePlaceholderProps {
  title: string;
  description: string;
}

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeader title={title} subtitle={description} align="center" />
      <p className="mt-8 rounded-lg border border-dashed border-border-subtle px-6 py-4 text-sm text-muted">
        This page will be built in an upcoming step.
      </p>
    </section>
  );
}
