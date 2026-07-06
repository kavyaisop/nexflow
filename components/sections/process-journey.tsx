"use client";

import Link from "next/link";
import { memo } from "react";
import { SectionHeader, SectionShell } from "@/components/ui/section-shell";
import { Button } from "@/components/ui/button";
import { accentClasses } from "@/lib/colors";
import { processSteps } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const stepAccents = ["blue", "purple", "magenta", "teal", "amber", "indigo"] as const;

function ProcessJourneyInner() {
  return (
    <SectionShell index={6} accent="teal" id="process">
      <SectionHeader
        label="Process"
        title="How we work, step by step."
        description="Discovery through launch — always know what happens next."
        accent="teal"
      />
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {processSteps.map((step, index) => {
          const ac = accentClasses[stepAccents[index % stepAccents.length]];
          return (
            <li
              key={step.title}
              className={cn("relative rounded-2xl border bg-white/80 p-4 sm:p-5", ac.border, "hover:shadow-soft transition")}
            >
              <span className={cn("font-mono text-xs font-bold", ac.text)}>Step {step.step}</span>
              <h3 className="font-display mt-1.5 text-lg font-bold text-text">{step.title}</h3>
              <p className={cn("caption mt-0.5 font-medium", ac.text)}>{step.output}</p>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{step.copy}</p>
            </li>
          );
        })}
      </ol>
      <Button asChild variant="gradient" className="mt-5 sm:mt-6">
        <Link href="/process">Full process</Link>
      </Button>
    </SectionShell>
  );
}

export const ProcessJourney = memo(ProcessJourneyInner);
