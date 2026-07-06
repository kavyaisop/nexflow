"use client";

import { memo } from "react";
import { AutoCarousel } from "@/components/motion/carousel";
import { SectionHeader, SectionShell } from "@/components/ui/section-shell";
import { techStack } from "@/lib/site-data";
import { accentClasses } from "@/lib/colors";
import { cn } from "@/lib/utils";

function TechShowcaseInner() {
  return (
    <SectionShell index={1} accent="sky" className="!py-8 md:!py-12">
      <SectionHeader
        label="Technology"
        title="Modern stack. Production discipline."
        description="Tools chosen for speed, clarity, and long-term ownership."
        accent="sky"
      />
      <AutoCarousel duration={32} className="py-1">
        {techStack.map((tech, i) => {
          const keys = Object.keys(accentClasses) as (keyof typeof accentClasses)[];
          const c = accentClasses[keys[i % keys.length]];
          return (
            <span
              key={tech}
              className={cn(
                "inline-flex shrink-0 rounded-full border bg-white/85 px-4 py-2 text-sm font-medium shadow-soft backdrop-blur-sm transition hover:-translate-y-0.5 sm:px-5 sm:py-2.5",
                c.border,
                c.text
              )}
            >
              {tech}
            </span>
          );
        })}
      </AutoCarousel>
    </SectionShell>
  );
}

export const TechShowcase = memo(TechShowcaseInner);
