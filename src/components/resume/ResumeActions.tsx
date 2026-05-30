"use client";

import { Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ResumeActions() {
  return (
    <div className="resume-actions flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
      <Button onClick={() => window.print()} variant="primary">
        <Printer size={16} />
        Print Resume
      </Button>
      <Button
        onClick={() => {
          const link = document.createElement("a");
          link.href = "/resume.pdf";
          link.download = "Ranjit-Maity-Resume.pdf";
          link.click();
        }}
        variant="secondary"
      >
        <Download size={16} />
        Download PDF
      </Button>
      <p className="w-full text-center text-xs text-muted sm:absolute sm:mt-16">
        Place your PDF at{" "}
        <code className="text-gold-light">public/resume.pdf</code> to enable download.
      </p>
    </div>
  );
}
