"use client";

import Link from "next/link";
import { memo } from "react";
import { SectionHeader, SectionShell } from "@/components/ui/section-shell";
import { accentClasses, caseStudyColors } from "@/lib/colors";
import { caseStudies } from "@/lib/site-data";
import { cn } from "@/lib/utils";

function CaseStudiesCinemaInner() {
  return (
    <SectionShell index={5} accent="rose" id="case-studies">
      <SectionHeader
        label="Case studies"
        title="Recent work with measurable outcomes."
        accent="rose"
      />
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
        {caseStudies.map((study, i) => {
          const ac = accentClasses[caseStudyColors[i % caseStudyColors.length]];
          return (
            <Link
              key={study.title}
              href="/contact"
              className={cn(
                "group flex flex-col rounded-2xl border bg-white/80 p-4 transition hover:-translate-y-1 hover:shadow-lift sm:p-5",
                ac.border,
                ac.glow
              )}
            >
              <p className={cn("caption font-semibold", ac.text)}>{study.sector}</p>
              <h3 className="font-display mt-1.5 text-lg font-bold text-text sm:text-xl">{study.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">{study.summary}</p>
              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-3">
                {study.metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="caption">{m.label}</dt>
                    <dd className={cn("font-display text-xl font-bold", ac.text)}>{m.value}</dd>
                  </div>
                ))}
              </dl>
            </Link>
          );
        })}
      </div>
    </SectionShell>
  );
}

export const CaseStudiesCinema = memo(CaseStudiesCinemaInner);
