"use client";

import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { TextReveal } from "@/components/motion/text-reveal";
import { PageShell } from "@/components/site-shell";
import { PageContainer } from "@/components/ui/page-container";
import { Button } from "@/components/ui/button";
import { careerRoles } from "@/lib/site-data";

const perks = [
  "Remote-first, async-friendly culture",
  "Premium tools and hardware budget",
  "Conference and learning stipend",
  "Equity participation",
  "Flexible hours across time zones",
  "Design-led engineering environment"
];

export default function CareersPage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <PageShell>
      <section className="page-hero-pad relative flex min-h-[min(80dvh,720px)] items-center overflow-hidden pb-10 sm:pb-12">
        <PageContainer className="relative">
          <TextReveal as="p" className="section-label text-cyan">
            Careers
          </TextReveal>
          <TextReveal as="h1" delay={0.08} className="heading-hero mt-4 max-w-4xl">
            Build the future with us.
          </TextReveal>
          <TextReveal delay={0.15} className="prose-width body-lg mt-4 sm:mt-6">
            Join a team that treats every pixel, every animation, and every line of code as an act of craft.
          </TextReveal>
        </PageContainer>
      </section>

      <section ref={ref} className="section-pad border-y border-line">
        <PageContainer>
          <TextReveal as="h2" className="heading-section">
            Open roles
          </TextReveal>
          <div className="mt-8 space-y-3 sm:mt-10">
            {careerRoles.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, x: -16 }}
                animate={inView ? { opacity: 1, x: 0 } : undefined}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  href="/contact"
                  className="group flex flex-col gap-3 rounded-2xl border border-line bg-white/75 p-4 transition hover:border-cyan/30 hover:shadow-soft sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5 md:rounded-3xl"
                >
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold transition group-hover:text-cyan sm:text-xl md:text-2xl">{role.title}</h3>
                    <div className="caption mt-2 flex flex-wrap gap-x-2 gap-y-1">
                      <span>{role.team}</span>
                      <span aria-hidden="true">·</span>
                      <span>{role.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{role.type}</span>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-cyan sm:opacity-80 sm:transition group-hover:sm:opacity-100">
                    Apply →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="section-pad">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="min-w-0">
              <TextReveal as="h2" className="heading-section">
                Why NexFlow
              </TextReveal>
              <TextReveal delay={0.1} className="prose-width body-lg mt-3 sm:mt-4">
                We hire people who care about the intersection of design, engineering, and intelligence — and who want their work to be seen.
              </TextReveal>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2 sm:gap-3">
              {perks.map((perk) => (
                <li key={perk} className="glass-panel rounded-xl border border-line px-4 py-3 text-sm text-text-secondary">
                  {perk}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-12 text-center sm:mt-16">
            <Button asChild size="lg" className="w-full xs:w-auto">
              <Link href="/contact">Apply now</Link>
            </Button>
          </div>
        </PageContainer>
      </section>
    </PageShell>
  );
}
