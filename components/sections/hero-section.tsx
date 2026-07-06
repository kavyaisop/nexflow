"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Bot, Cloud, Sparkles, Terminal, Zap } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { GlassIsland } from "@/components/ui/section-shell";
import { MultiColorBg } from "@/components/ui/multi-color-bg";
import { Button } from "@/components/ui/button";
import { heroMesh } from "@/lib/backgrounds";
import { useVisibilityPause } from "@/lib/hooks/use-scroll";
import { liveMetrics } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const NeuralCanvas = dynamic(
  () => import("@/components/effects/neural-canvas").then((m) => m.NeuralCanvas),
  { ssr: false }
);

const floatingBadges = [
  { label: "Next.js", color: "bg-blue/15 text-blue border-blue/25" },
  { label: "OpenAI", color: "bg-emerald/15 text-emerald border-emerald/25" },
  { label: "TypeScript", color: "bg-indigo/15 text-indigo border-indigo/25" }
];

const codeLines = [
  "import { NexFlow } from '@nexflow/core'",
  "const agent = await NexFlow.agent({",
  "  model: 'frontier-v3', guardrails: 'enterprise'",
  "})",
  "await agent.orchestrate(workflow)"
];

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const { ref: canvasWrapRef, visible } = useVisibilityPause();
  const contentRef = useRef<HTMLDivElement>(null);
  const inView = useInView(contentRef, { once: true, margin: "-5%" });

  return (
    <section className="relative overflow-hidden pt-[calc(5rem+var(--safe-top))] pb-10 sm:pt-[calc(6rem+var(--safe-top))] sm:pb-12 md:pb-14 lg:pt-[calc(7.5rem+var(--safe-top))]">
      <MultiColorBg mesh={heroMesh} className="-z-[1]" />

      <div ref={canvasWrapRef} className="pointer-events-none absolute inset-x-0 top-16 h-[min(45vh,380px)] opacity-50 md:top-20 md:h-[min(50vh,420px)]">
        <NeuralCanvas className="h-full w-full" active={visible} />
      </div>

      <div ref={contentRef} className="container-narrow relative">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8 xl:gap-10">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.4 }}
            className="space-y-4 sm:space-y-5"
          >
            <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-blue/20 bg-white/80 px-2.5 py-1.5 shadow-soft xs:gap-2 xs:px-3">
              <Zap className="h-3 w-3 shrink-0 text-amber xs:h-3.5 xs:w-3.5" aria-hidden="true" />
              <span className="section-label truncate text-blue">Engineering Intelligent Software</span>
            </div>

            <h1 className="heading-hero text-balance">
              <span className="text-text">AI products & </span>
              <span className="text-gradient">enterprise software</span>
              <span className="text-text">, built with clarity.</span>
            </h1>

            <p className="prose-width body-lg max-w-xl">
              NexFlow ships AI agents, SaaS platforms, and internal tools — design, engineering, and delivery in one partner.
            </p>

            <div className="flex w-full flex-col gap-2.5 xs:flex-row xs:flex-wrap xs:items-center">
              <Button asChild variant="gradient" size="lg" className="w-full xs:w-auto">
                <Link href="/contact">
                  Start a project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="w-full xs:w-auto">
                <Link href="/services">Explore services</Link>
              </Button>
            </div>

            <dl className="grid grid-cols-3 gap-1.5 border-t border-blue/10 pt-4 xs:gap-2 sm:max-w-md sm:gap-3 sm:pt-5">
              {liveMetrics.map((metric, i) => {
                const colors = ["text-blue", "text-purple", "text-teal"];
                return (
                  <div key={metric.label} className="min-w-0 rounded-xl bg-white/70 px-1.5 py-2 shadow-soft xs:px-2 sm:px-3 sm:py-2.5">
                    <dt className="caption truncate text-[10px] leading-tight xs:text-[11px]">{metric.label}</dt>
                    <dd className={cn("font-display mt-0.5 truncate text-base font-bold xs:text-lg sm:text-xl md:text-2xl", colors[i])}>{metric.value}</dd>
                  </div>
                );
              })}
            </dl>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="relative"
          >
            <GlassIsland accent="cyan" className="relative">
              <div className="mb-3 flex items-center justify-between border-b border-line pb-3">
                <div className="flex items-center gap-2 font-mono text-xs text-muted">
                  <Terminal className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                  nexflow.core
                </div>
                <span className="rounded-full bg-emerald/15 px-2 py-0.5 text-xs font-medium text-emerald">Live</span>
              </div>
              <pre className="overflow-x-auto font-mono text-[11px] leading-5 text-text-secondary sm:text-xs sm:leading-6">
                {codeLines.map((line, i) => (
                  <div key={line} className={i === 3 ? "text-blue" : undefined}>
                    <span className="mr-2 text-lavender">{String(i + 1).padStart(2, "0")}</span>
                    {line}
                  </div>
                ))}
              </pre>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[Bot, Cloud, Sparkles].map((Icon, i) => (
                  <span key={i} className="inline-flex items-center gap-1 rounded-lg bg-indigo/10 px-2 py-1 text-[10px] text-indigo">
                    <Icon className="h-3 w-3" /> Node {i + 1}
                  </span>
                ))}
              </div>
            </GlassIsland>

            {!reduceMotion &&
              floatingBadges.map((badge, i) => (
                <span
                  key={badge.label}
                  className={cn(
                    "animate-float absolute hidden rounded-full border px-2.5 py-1 text-[10px] font-semibold shadow-soft sm:inline-flex",
                    badge.color,
                    i === 0 && "-left-2 top-4",
                    i === 1 && "-right-2 top-1/3",
                    i === 2 && "bottom-4 left-8"
                  )}
                  style={{ animationDelay: `${i * 0.8}s` }}
                >
                  {badge.label}
                </span>
              ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
