"use client";

import Link from "next/link";
import { AutoCarousel, TestimonialCarousel } from "@/components/motion/carousel";
import { GlassIsland, SectionDivider, SectionHeader, SectionShell } from "@/components/ui/section-shell";
import { MultiColorBg } from "@/components/ui/multi-color-bg";
import { Button } from "@/components/ui/button";
import { accentClasses } from "@/lib/colors";
import { heroMesh } from "@/lib/backgrounds";
import {
  aboutValues,
  globalPresence,
  openSourceProjects,
  researchNotes,
  testimonials
} from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function PhilosophyEditorial() {
  return (
    <SectionShell index={0} accent="amber">
      <SectionHeader
        label="Philosophy"
        title="We design systems, not screens."
        description="Product, interface, and engineering move together."
        accent="amber"
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:gap-4">
        {aboutValues.map((value, i) => {
          const keys = ["amber", "teal", "purple", "rose"] as const;
          const ac = accentClasses[keys[i]];
          return (
            <div key={value.title} className={cn("rounded-2xl border bg-white/80 p-4 sm:p-5", ac.border)}>
              <span className={cn("font-display text-sm font-bold", ac.text)}>{value.title}</span>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{value.copy}</p>
            </div>
          );
        })}
      </div>
    </SectionShell>
  );
}

export function OpenResearchBento() {
  return (
    <SectionShell index={1} accent="lavender" id="research">
      <SectionHeader label="Open source & research" title="We share what we learn." accent="lavender" />
      <div className="bento-grid grid-cols-1 md:grid-cols-12">
        {openSourceProjects.map((project, i) => {
          const ac = accentClasses[i === 0 ? "purple" : "cyan"];
          return (
            <article
              key={project.title}
              className={cn(
                "rounded-2xl border bg-white/85 p-4 sm:p-5",
                ac.border,
                i === 0 ? "md:col-span-7 md:row-span-2" : "md:col-span-5"
              )}
            >
              <p className={cn("caption font-semibold", ac.text)}>Open source</p>
              <h3 className="font-display mt-1.5 text-lg font-bold sm:text-xl">{project.title}</h3>
              <p className="mt-2 text-sm text-text-secondary">{project.copy}</p>
            </article>
          );
        })}
        {researchNotes.map((note, i) => {
          const ac = accentClasses[["magenta", "orange", "lime"][i] as keyof typeof accentClasses];
          return (
            <article key={note.title} className={cn("rounded-2xl border bg-white/85 p-4 md:col-span-4", ac.border)}>
              <p className={cn("caption font-semibold", ac.text)}>Research</p>
              <h3 className="font-display mt-1.5 font-bold">{note.title}</h3>
              <p className="mt-1.5 text-sm text-text-secondary">{note.copy}</p>
            </article>
          );
        })}
      </div>
    </SectionShell>
  );
}

export function TestimonialsCinema() {
  const accentKeys = ["coral", "indigo", "emerald"] as const;

  return (
    <SectionShell index={2} accent="coral">
      <SectionHeader label="Clients" title="Trusted by product-led teams." accent="coral" />
      <TestimonialCarousel className="mx-auto max-w-3xl">
        {testimonials.map((item, i) => {
          const ac = accentClasses[accentKeys[i]];
          return (
            <blockquote key={item.name} className={cn("rounded-2xl border bg-white/90 p-5 sm:p-6", ac.border, ac.glow)}>
              <p className="font-display text-lg font-semibold leading-snug text-text sm:text-xl">&ldquo;{item.quote}&rdquo;</p>
              <footer className="caption mt-4">
                <span className={cn("font-semibold", ac.text)}>{item.name}</span> — {item.role}
              </footer>
            </blockquote>
          );
        })}
      </TestimonialCarousel>
    </SectionShell>
  );
}

export function GlobalPresence() {
  return (
    <SectionShell index={3} accent="azure" className="!py-8 md:!py-10">
      <SectionHeader label="Global" title="Remote-first, worldwide." accent="azure" />
      <AutoCarousel duration={36} className="py-1">
        {globalPresence.map((region, i) => {
          const keys = Object.keys(accentClasses).slice(0, 6) as (keyof typeof accentClasses)[];
          const ac = accentClasses[keys[i % keys.length]];
          return (
            <span key={region} className={cn("inline-flex shrink-0 rounded-full border bg-white/85 px-4 py-2 text-sm font-medium backdrop-blur-sm", ac.border, ac.text)}>
              {region}
            </span>
          );
        })}
      </AutoCarousel>
    </SectionShell>
  );
}

export function FinalCta() {
  return (
    <section className="section-pad relative overflow-hidden">
      <MultiColorBg mesh={heroMesh} className="-z-[1]" />
      <div className="container-narrow relative z-[1]">
        <GlassIsland accent="indigo" className="text-center md:text-left">
          <div className="md:flex md:items-center md:justify-between md:gap-6">
            <div>
              <p className="section-label text-indigo">Next step</p>
              <h2 className="heading-section mt-2 text-text">Tell us what you&apos;re building.</h2>
              <p className="caption mt-2 max-w-md">We respond within two business days with scope, team fit, and a clear path forward.</p>
            </div>
            <Button asChild variant="gradient" size="lg" className="mt-4 w-full shrink-0 xs:w-auto md:mt-0">
              <Link href="/contact">Book a discovery call</Link>
            </Button>
          </div>
        </GlassIsland>
      </div>
      <SectionDivider accent="purple" />
    </section>
  );
}
