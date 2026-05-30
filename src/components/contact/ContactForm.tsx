"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle,
  Code2,
  Link2,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Name is required";
  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address";
  }
  if (!values.subject.trim()) errors.subject = "Subject is required";
  if (!values.message.trim()) {
    errors.message = "Message is required";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters";
  }
  return errors;
}

const quickLinks = [
  { href: "/projects", label: "View Projects" },
  { href: "/resume", label: "Download Resume" },
  {
    href: `https://medium.com/@${SITE_CONFIG.mediumUsername}`,
    label: "Read the Blog",
    external: true,
  },
];

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const linkedIn = SOCIAL_LINKS.find((s) => s.icon === "linkedin");
  const github = SOCIAL_LINKS.find((s) => s.icon === "github");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validate(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setSending(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          botcheck: honeypot,
        }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to send message.");
      }

      setSubmitted(true);
      setForm(initialForm);
      setHoneypot("");
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="glow-card rounded-2xl lg:col-span-3"
        >
          <div className="glow-card-shimmer rounded-2xl" aria-hidden />
          <div className="glow-card-inner rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-muted text-accent">
                <MessageSquare size={22} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Send a Message
                </h2>
                <p className="text-sm text-muted">
                  I typically respond within 24–48 hours.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              <input
                type="text"
                name="botcheck"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
              />

              {submitError && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                >
                  {submitError}
                </p>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    className="field-input"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="field-input"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-foreground">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  className="field-input"
                  placeholder="What's this about?"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="field-input resize-y min-h-[140px]"
                  placeholder="Tell me about your project, role, or question..."
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              <Button type="submit" variant="primary" disabled={sending}>
                <Send size={16} />
                {sending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col gap-6 lg:col-span-2"
        >
          <div className="contact-panel relative overflow-hidden rounded-2xl border border-border-subtle p-6 sm:p-8">
            <div className="page-hero-glow pointer-events-none absolute inset-0" aria-hidden />
            <div className="relative z-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-muted text-gold-light">
                <Sparkles size={24} />
              </div>
              <h2 className="mt-4 text-xl font-semibold text-foreground">
                Let&apos;s build something with data
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Open to collaborations, consulting, full-time roles, and interesting
                data problems. Reach out via form or directly.
              </p>

              <ul className="mt-8 space-y-4">
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="group flex items-center gap-3 rounded-lg border border-transparent p-2 transition-colors hover:border-border hover:bg-card/50"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-muted text-accent">
                      <Mail size={18} />
                    </span>
                    <span className="text-sm text-muted group-hover:text-foreground">
                      {SITE_CONFIG.email}
                    </span>
                  </a>
                </li>
                <li className="flex items-center gap-3 rounded-lg p-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-muted text-accent">
                    <MapPin size={18} />
                  </span>
                  <span className="text-sm text-muted">{SITE_CONFIG.location}</span>
                </li>
                {linkedIn && (
                  <li>
                    <a
                      href={linkedIn.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-lg border border-transparent p-2 transition-colors hover:border-border hover:bg-card/50"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-muted text-accent">
                        <Link2 size={18} />
                      </span>
                      <span className="text-sm text-muted group-hover:text-foreground">
                        LinkedIn Profile
                      </span>
                    </a>
                  </li>
                )}
                {github && (
                  <li>
                    <a
                      href={github.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-lg border border-transparent p-2 transition-colors hover:border-border hover:bg-card/50"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-muted text-accent">
                        <Code2 size={18} />
                      </span>
                      <span className="text-sm text-muted group-hover:text-foreground">
                        GitHub Profile
                      </span>
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card/50 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
                  >
                    <span className="h-1 w-1 rounded-full bg-gold" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      {submitted && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          className="fixed bottom-4 left-4 right-4 z-50 flex items-center gap-3 rounded-xl border border-gold-border bg-card px-4 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.45)] sm:left-auto sm:right-6 sm:max-w-sm sm:px-5"
        >
          <CheckCircle className="text-[var(--data-ml)]" size={22} />
          <div>
            <p className="text-sm font-medium text-foreground">Message sent!</p>
            <p className="text-xs text-muted">Thanks — I&apos;ll reply soon.</p>
          </div>
        </motion.div>
      )}
    </>
  );
}
