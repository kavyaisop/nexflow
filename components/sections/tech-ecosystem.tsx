"use client";

import { memo } from "react";
import { SectionHeader, SectionShell } from "@/components/ui/section-shell";
import { accentClasses } from "@/lib/colors";
import { techStack } from "@/lib/site-data";
import { cn } from "@/lib/utils";

function TechEcosystemInner() {
  return (
    <SectionShell index={7} accent="indigo">
      <SectionHeader
        label="Ecosystem"
        title="Tools we orchestrate."
        description="Connected through design tokens, CI/CD, and observability."
        accent="indigo"
      />
      <div className="relative rounded-2xl border border-indigo/20 bg-white/70 p-4 sm:p-6">
        <div className="flex flex-wrap justify-center gap-2">
          {techStack.map((tech, i) => {
            const keys = Object.keys(accentClasses) as (keyof typeof accentClasses)[];
            const c = accentClasses[keys[i % keys.length]];
            return (
              <button
                key={tech}
                type="button"
                className={cn(
                  "rounded-xl border bg-white px-3 py-2 font-mono text-[10px] transition hover:-translate-y-0.5 hover:shadow-soft sm:text-xs",
                  c.border,
                  c.text
                )}
              >
                {tech}
              </button>
            );
          })}
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo/10 blur-2xl" />
      </div>
    </SectionShell>
  );
}

export const TechEcosystem = memo(TechEcosystemInner);
