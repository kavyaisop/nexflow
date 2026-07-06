"use client";

import Link from "next/link";
import { memo, useState } from "react";
import { GlassIsland, SectionHeader, SectionShell } from "@/components/ui/section-shell";
import { Button } from "@/components/ui/button";
import { accentClasses, serviceColors } from "@/lib/colors";
import { services } from "@/lib/site-data";
import { cn } from "@/lib/utils";

function ServicesImmersiveInner() {
  const [active, setActive] = useState(0);
  const service = services[active];
  const Icon = service.icon;
  const colorKey = serviceColors[active % serviceColors.length];
  const ac = accentClasses[colorKey];

  return (
    <SectionShell index={2} accent={colorKey} diagonal>
      <SectionHeader
        label="Services"
        title="What we build for your team."
        description="Pick a capability — each discipline has its own color, scope, and delivery model."
        accent={colorKey}
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,240px)_1fr] lg:gap-5 xl:grid-cols-[minmax(0,280px)_1fr]">
        <div
          className="scrollbar-hide -mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 snap-x-mandatory lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          role="tablist"
          aria-label="Services"
        >
          {services.map((item, index) => {
            const c = accentClasses[serviceColors[index % serviceColors.length]];
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={active === index}
                onClick={() => setActive(index)}
                className={cn(
                  "shrink-0 snap-start rounded-xl border px-3 py-2.5 text-left text-xs transition sm:text-sm lg:w-full",
                  active === index ? cn(c.bg, c.border, c.text, "font-semibold shadow-soft") : "border-line bg-white/60 text-text-secondary hover:border-blue/20"
                )}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        <GlassIsland accent={colorKey}>
          <div role="tabpanel" aria-label={service.title}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
              <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border", ac.bg, ac.border, ac.text)}>
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl font-bold text-text sm:text-2xl md:text-3xl">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">{service.summary}</p>
              </div>
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 md:grid-cols-3">
              {service.benefits.map((b) => (
                <li key={b} className={cn("rounded-xl border px-3 py-2 text-xs sm:text-sm", ac.bg, ac.border, "text-text-secondary")}>
                  {b}
                </li>
              ))}
            </ul>
            <Button asChild variant="gradient-cool" className="mt-4">
              <Link href="/services">Full details</Link>
            </Button>
          </div>
        </GlassIsland>
      </div>
    </SectionShell>
  );
}

export const ServicesImmersive = memo(ServicesImmersiveInner);
