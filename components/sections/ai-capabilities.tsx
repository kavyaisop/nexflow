"use client";

import { Bot, Code2, Database, Sparkles } from "lucide-react";
import { memo } from "react";
import { SectionHeader, SectionShell } from "@/components/ui/section-shell";
import { accentClasses, type PaletteKey } from "@/lib/colors";
import { cn } from "@/lib/utils";

const capabilities: { icon: typeof Bot; title: string; copy: string; accent: PaletteKey }[] = [
  { icon: Bot, title: "Multimodal AI", copy: "Agents with guardrails, observability, and human oversight built in.", accent: "purple" },
  { icon: Code2, title: "Product engineering", copy: "Next.js architectures for speed today and maintainability tomorrow.", accent: "blue" },
  { icon: Database, title: "Enterprise core", copy: "Access control, audit trails, and deployment patterns that scale.", accent: "teal" },
  { icon: Sparkles, title: "Experience design", copy: "Interfaces that reduce cognitive load across every breakpoint.", accent: "magenta" }
];

function AiCapabilitiesInner() {
  return (
    <SectionShell index={3} accent="purple">
      <SectionHeader
        label="AI capabilities"
        title="Intelligence that stays understandable."
        description="Model, interaction, and safety layers designed as one system."
        accent="purple"
      />
      <div className="bento-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((item) => {
          const Icon = item.icon;
          const ac = accentClasses[item.accent];
          return (
            <article
              key={item.title}
              className={cn(
                "group rounded-2xl border bg-white/75 p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-5",
                ac.border,
                ac.glow
              )}
            >
              <div className={cn("inline-flex rounded-xl border p-2.5", ac.bg, ac.border, ac.text)}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display mt-3 text-lg font-bold text-text">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{item.copy}</p>
            </article>
          );
        })}
      </div>
    </SectionShell>
  );
}

export const AiCapabilities = memo(AiCapabilitiesInner);
