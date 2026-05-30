import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "Contact",
  description: "Get in touch for collaborations, opportunities, or data projects.",
};

export default function ContactPage() {
  return (
    <div className="min-w-0 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto w-full min-w-0 max-w-5xl space-y-14">
        <ScrollReveal>
          <PageHero
            eyebrow="Get in Touch"
            title="Let's Connect"
            subtitle="Whether it's a full-time role, freelance project, or technical collaboration — I'd love to hear from you."
            align="center"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <ContactForm />
        </ScrollReveal>
      </div>
    </div>
  );
}
