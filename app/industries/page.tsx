"use client";

import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";
import { TextReveal } from "@/components/motion/text-reveal";
import { PageShell } from "@/components/site-shell";
import { industries } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export default function IndustriesPage() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const industry = industries[active];
  const Icon = industry.icon;

  return (
    <PageShell>
      <section className="px-4 pb-8 pt-32 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <TextReveal as="p" className="font-mono text-[10px] uppercase tracking-[0.38em] text-cyan">
            Industries
          </TextReveal>
          <TextReveal as="h1" delay={0.08} className="font-display mt-6 max-w-4xl text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">
            Sectors where trust, complexity, and speed converge.
          </TextReveal>
        </div>
      </section>

      <section ref={ref} className="mx-auto max-w-[1400px] px-4 pb-24 sm:px-6 lg:px-10">
        <div className="flex gap-2 overflow-x-auto horizontal-scroll pb-6">
          {industries.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActive(index)}
              className={cn(
                "shrink-0 rounded-full border px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] transition",
                active === index ? "border-cyan bg-cyan/10 text-text" : "border-line text-muted hover:text-text"
              )}
            >
              {item.title}
            </button>
          ))}
        </div>

        <motion.div
          key={industry.title}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          className="grid gap-8 lg:grid-cols-[1fr_1fr]"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-cyan/10 via-bg2 to-violet/10 p-10 md:p-14">
            <Icon className="h-12 w-12 text-cyan" />
            <h2 className="font-display mt-8 text-5xl font-extrabold tracking-tight">{industry.title}</h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-muted">{industry.focus}</p>
            <Link href="/contact" className="mt-8 inline-flex font-mono text-[11px] uppercase tracking-[0.28em] text-cyan hover:text-text">
              Discuss your sector →
            </Link>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[1.5rem] border border-line p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">Challenges</div>
              <ul className="mt-4 space-y-3">
                {industry.challenges.map((c) => (
                  <li key={c} className="text-sm leading-7 text-muted">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.5rem] border border-line bg-emerald/5 p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-emerald">Outcomes</div>
              <ul className="mt-4 space-y-3">
                {industry.outcomes.map((o) => (
                  <li key={o} className="text-sm leading-7 text-text/85">
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </section>
    </PageShell>
  );
}
