"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { TextReveal } from "@/components/motion/text-reveal";
import { PageShell } from "@/components/site-shell";
import { PageContainer } from "@/components/ui/page-container";
import { Button } from "@/components/ui/button";
import { processSteps } from "@/lib/site-data";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 60%",
            end: "bottom 40%",
            scrub: 1
          }
        }
      );

      gsap.utils.toArray<HTMLElement>(".process-node").forEach((node) => {
        gsap.fromTo(
          node,
          { opacity: 0.3, x: -20 },
          {
            opacity: 1,
            x: 0,
            scrollTrigger: {
              trigger: node,
              start: "top 75%",
              end: "top 45%",
              scrub: 1
            }
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <PageShell>
      <section className="page-hero-pad pb-8">
        <PageContainer>
          <TextReveal as="p" className="section-label text-cyan">
            Our Process
          </TextReveal>
          <TextReveal as="h1" delay={0.08} className="heading-section mt-4 max-w-4xl">
            A journey through deliberate creation.
          </TextReveal>
          <TextReveal delay={0.15} className="prose-width body-lg mt-4">
            Six phases. Each one designed to keep product decisions, motion, and engineering aligned from first conversation to launch.
          </TextReveal>
        </PageContainer>
      </section>

      <section ref={containerRef} className="relative pb-20 sm:pb-32">
        <PageContainer>
          <div
            ref={lineRef}
            className="absolute bottom-0 left-4 top-0 w-px origin-top bg-gradient-to-b from-cyan via-purple to-transparent md:left-1/2 md:-ml-px"
          />

          <div className="space-y-10 sm:space-y-16 md:space-y-24">
            {processSteps.map((step, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={step.title}
                  className={cn(
                    "process-node relative grid gap-4 pl-12 md:grid-cols-2 md:gap-8 md:pl-0",
                    !isLeft && "md:[direction:rtl]"
                  )}
                >
                  <div className={cn("flex items-start md:justify-end", !isLeft && "md:[direction:ltr]")}>
                    <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-cyan bg-white font-display text-sm font-bold text-cyan sm:h-12 sm:w-12 sm:text-base md:static md:left-auto md:mx-auto md:h-14 md:w-14 md:text-lg">
                      {step.step}
                    </div>
                  </div>
                  <div className={cn("min-w-0 space-y-2 sm:space-y-3", isLeft ? "md:pr-12 md:text-right" : "md:pl-12 md:[direction:ltr]")}>
                    <div className="section-label text-cyan">{step.output}</div>
                    <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">{step.title}</h2>
                    <p className="text-sm leading-relaxed text-text-secondary sm:text-base">{step.copy}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center sm:mt-16">
            <Button asChild size="lg" className="w-full xs:w-auto">
              <Link href="/contact">Start discovery</Link>
            </Button>
          </div>
        </PageContainer>
      </section>
    </PageShell>
  );
}
