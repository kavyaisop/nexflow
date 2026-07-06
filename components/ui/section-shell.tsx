import type { ReactNode } from "react";
import { MultiColorBg } from "@/components/ui/multi-color-bg";
import { accentClasses, type PaletteKey } from "@/lib/colors";
import { sectionMeshes } from "@/lib/backgrounds";
import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  index?: number;
  accent?: PaletteKey;
  children: ReactNode;
  className?: string;
  diagonal?: boolean;
};

export function SectionShell({ id, index = 0, accent = "blue", children, className, diagonal }: SectionShellProps) {
  const mesh = sectionMeshes[index % sectionMeshes.length];

  return (
    <section id={id} className={cn("section-pad relative overflow-hidden", className)}>
      <MultiColorBg mesh={mesh} className="-z-[1]" />
      {diagonal && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/30 to-transparent"
        />
      )}
      <div className="container-narrow relative">{children}</div>
    </section>
  );
}

export function SectionHeader({
  label,
  title,
  description,
  accent = "blue",
  className
}: {
  label: string;
  title: string;
  description?: string;
  accent?: PaletteKey;
  className?: string;
}) {
  const ac = accentClasses[accent];
  return (
    <header className={cn("mb-5 md:mb-7", className)}>
      <span className={cn("section-label font-semibold", ac.text)}>{label}</span>
      <h2 className="heading-section mt-1.5 max-w-none text-text">{title}</h2>
      {description ? <p className="prose-width body-lg mt-2">{description}</p> : null}
    </header>
  );
}

export function GlassIsland({ children, className, accent = "blue" }: { children: ReactNode; className?: string; accent?: PaletteKey }) {
  const ac = accentClasses[accent];
  return (
    <div
      className={cn(
        "glass-panel rounded-2xl border p-4 transition duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:p-5 md:p-6",
        ac.border,
        ac.glow,
        className
      )}
    >
      {children}
    </div>
  );
}

export function SectionDivider({ accent = "blue" }: { accent?: PaletteKey }) {
  const ac = accentClasses[accent];
  return (
    <div className="relative py-3" aria-hidden="true">
      <div className="mx-auto h-px max-w-md bg-gradient-to-r from-transparent via-slate-300/60 to-transparent" />
      <div className={cn("absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-sm bg-gradient-to-br", ac.gradient)} />
    </div>
  );
}
