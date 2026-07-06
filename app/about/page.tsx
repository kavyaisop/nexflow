"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { TextReveal } from "@/components/motion/text-reveal";
import { PageShell } from "@/components/site-shell";
import { PageContainer } from "@/components/ui/page-container";
import { Button } from "@/components/ui/button";
import { accentClasses } from "@/lib/colors";
import { aboutValues, leadership } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const storyBeats = [
  {
    year: "Origin",
    title: "The gap between strategy and shipped software.",
    copy: "NexFlow was born from a simple observation: the most ambitious teams were drowning in fragmented vendors, generic interfaces, and AI bolted on as an afterthought.",
    accent: "cyan" as const
  },
  {
    year: "Today",
    title: "A product studio with the soul of a billion-dollar company.",
    copy: "We engineer AI agents, enterprise platforms, and cinematic experiences — with the rigor of a product organization and the imagination of an award-winning design team.",
    accent: "purple" as const
  },
  {
    year: "Tomorrow",
    title: "Building the intelligence layer for every industry.",
    copy: "Our mission is to move businesses into the future through software that feels inevitable, calm, and unmistakably premium.",
    accent: "emerald" as const
  }
];

export default function AboutPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95]);
  const beatsRef = useRef(null);
  const beatsInView = useInView(beatsRef, { once: true, margin: "-10%" });

  return (
    <PageShell>
      <section ref={heroRef} className="page-hero-pad flex min-h-[min(100dvh,900px)] items-center pb-12 sm:pb-16">
        <PageContainer>
          <motion.div style={{ opacity, scale }} className="max-w-5xl">
            <TextReveal as="p" className="section-label text-cyan">
              About NexFlow
            </TextReveal>
            <TextReveal as="h1" delay={0.1} className="heading-hero mt-4 sm:mt-6">
              We don&apos;t build websites. We build digital identities.
            </TextReveal>
            <TextReveal delay={0.2} className="prose-width body-lg mt-4 sm:mt-6">
              Engineering Intelligent Software — for teams who refuse to look like everyone else.
            </TextReveal>
          </motion.div>
        </PageContainer>
      </section>

      <section ref={beatsRef} className="section-pad border-y border-line">
        <PageContainer className="space-y-12 sm:space-y-16 lg:space-y-24">
          {storyBeats.map((beat, i) => {
            const ac = accentClasses[beat.accent];
            return (
              <motion.div
                key={beat.year}
                initial={{ opacity: 0, y: 24 }}
                animate={beatsInView ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: i * 0.15 }}
                className={cn("grid gap-6 sm:gap-8 lg:grid-cols-2 lg:items-center", i % 2 === 1 && "lg:[direction:rtl]")}
              >
                <div className={cn("min-w-0", i % 2 === 1 && "lg:[direction:ltr]")}>
                  <span className={cn("font-display text-5xl font-extrabold leading-none tracking-tighter opacity-[0.08] sm:text-7xl lg:text-8xl", ac.text)}>
                    {beat.year}
                  </span>
                  <h2 className="font-display -mt-4 text-2xl font-bold tracking-tight sm:-mt-6 sm:text-3xl md:text-4xl">{beat.title}</h2>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-text-secondary sm:mt-4 sm:text-base">{beat.copy}</p>
                </div>
                <div className={cn("aspect-[4/3] min-h-[12rem] rounded-2xl border sm:rounded-3xl", ac.border, ac.bg, i % 2 === 1 && "lg:[direction:ltr]")} />
              </motion.div>
            );
          })}
        </PageContainer>
      </section>

      <section className="section-pad">
        <PageContainer>
          <TextReveal as="h2" className="heading-section">
            What we stand for
          </TextReveal>
          <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4">
            {aboutValues.map((value, i) => {
              const keys = ["cyan", "teal", "purple", "amber"] as const;
              const ac = accentClasses[keys[i]];
              return (
                <div key={value.title} className={cn("glass-panel rounded-2xl border p-5 sm:p-6 md:p-8", ac.border)}>
                  <span className={cn("section-label font-bold", ac.text)}>{value.title}</span>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">{value.copy}</p>
                </div>
              );
            })}
          </div>
        </PageContainer>
      </section>

      <section className="section-pad border-t border-line">
        <PageContainer>
          <TextReveal as="h2" className="heading-section">
            Leadership
          </TextReveal>
          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
            {leadership.map((person, i) => (
              <div key={person.title} className="glass-panel rounded-2xl border border-line p-5 sm:p-6">
                <div className="caption font-mono">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="font-display mt-2 text-lg font-bold sm:text-xl">{person.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{person.copy}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center sm:mt-16">
            <Button asChild size="lg" className="w-full xs:w-auto">
              <Link href="/contact">Work with us</Link>
            </Button>
          </div>
        </PageContainer>
      </section>
    </PageShell>
  );
}
