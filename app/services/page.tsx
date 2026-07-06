"use client";

import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";
import { TextReveal } from "@/components/motion/text-reveal";
import { PageShell } from "@/components/site-shell";
import { PageContainer } from "@/components/ui/page-container";
import { Button } from "@/components/ui/button";
import { accentClasses, serviceColors } from "@/lib/colors";
import { services } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export default function ServicesPage() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const service = services[active];
  const Icon = service.icon;
  const ac = accentClasses[serviceColors[active % serviceColors.length]];

  return (
    <PageShell>
      <section className="page-hero-pad pb-10 sm:pb-16">
        <PageContainer>
          <TextReveal as="p" className="section-label text-cyan">
            Capabilities
          </TextReveal>
          <TextReveal as="h1" delay={0.08} className="heading-section mt-4 max-w-4xl">
            Ten immersive disciplines for intelligent software.
          </TextReveal>
        </PageContainer>
      </section>

      <section ref={ref} className="pb-16 sm:pb-24">
        <PageContainer>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-8">
            <div className="scrollbar-hide -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 snap-x-mandatory lg:mx-0 lg:block lg:space-y-2 lg:overflow-visible lg:px-0 lg:pb-0 lg:sticky lg:top-28 lg:self-start">
              {services.map((item, index) => {
                const c = accentClasses[serviceColors[index % serviceColors.length]];
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActive(index)}
                    className={cn(
                      "flex min-w-[min(100%,14rem)] shrink-0 snap-start items-center gap-3 rounded-2xl border px-3 py-3 text-left transition-all duration-300 sm:min-w-[16rem] lg:min-w-0 lg:w-full lg:px-4 lg:py-4",
                      active === index ? cn(c.bg, c.border, "shadow-soft") : "border-line bg-white/70 hover:border-blue/20"
                    )}
                  >
                    <span className="caption shrink-0 font-mono">{String(index + 1).padStart(2, "0")}</span>
                    <span className="font-display text-sm font-semibold leading-snug">{item.title}</span>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              className="min-w-0 space-y-6 sm:space-y-8"
            >
              <div className={cn("glass-panel relative overflow-hidden rounded-2xl border p-5 sm:rounded-3xl sm:p-8 md:p-10", ac.border)}>
                <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                  <div className={cn("flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border sm:h-16 sm:w-16", ac.bg, ac.border, ac.text)}>
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">{service.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">{service.summary}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4">
                {[
                  { label: "Benefits", items: service.benefits },
                  { label: "Process", items: service.process },
                  { label: "Deliverables", items: service.deliverables }
                ].map((block) => (
                  <div key={block.label} className="glass-panel rounded-2xl border border-line p-4 sm:p-5 md:col-span-1">
                    <div className={cn("section-label font-bold", ac.text)}>{block.label}</div>
                    <ul className="mt-3 space-y-2 sm:mt-4">
                      {block.items.map((item) => (
                        <li key={item} className="text-sm leading-relaxed text-text-secondary">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-line bg-white/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted sm:px-3">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="mt-12 text-center sm:mt-16">
            <Button asChild size="lg" className="w-full xs:w-auto">
              <Link href="/contact">Begin with {service.title}</Link>
            </Button>
          </div>
        </PageContainer>
      </section>
    </PageShell>
  );
}
