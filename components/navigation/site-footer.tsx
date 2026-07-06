"use client";

import { ArrowUp, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MultiColorBg } from "@/components/ui/multi-color-bg";
import { accentClasses, palette } from "@/lib/colors";
import { footerMesh } from "@/lib/backgrounds";
import {
  companyDescription,
  companyTagline,
  footerColumns,
  footerLinks,
  officeInfo,
  socialLinksDetailed,
  techStack
} from "@/lib/site-data";
import { cn } from "@/lib/utils";

const worldDots = [
  { x: 18, y: 42, label: "SF", color: "blue" },
  { x: 32, y: 35, label: "NY", color: "purple" },
  { x: 48, y: 38, label: "London", color: "cyan" },
  { x: 55, y: 48, label: "Berlin", color: "amber" },
  { x: 72, y: 52, label: "Singapore", color: "teal" },
  { x: 85, y: 45, label: "Sydney", color: "rose" }
] as const;

export function SiteFooter() {
  const [subscribed, setSubscribed] = useState(false);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const onNewsletter = (e: FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="relative mt-8 overflow-hidden border-t border-white/40">
      <MultiColorBg mesh={footerMesh} />

      <div className="container-narrow relative z-10 pt-10 sm:pt-12">
        <div className="relative py-2">
          <div className="h-px bg-gradient-to-r from-transparent via-blue/40 via-purple/40 to-transparent" />
          <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-sm bg-gradient-to-br from-blue to-purple shadow-color" />
        </div>
      </div>

      <div className="container-narrow relative z-10 py-8 sm:py-10 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-10">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue via-indigo to-purple text-white shadow-lift sm:h-16 sm:w-16">
                <Sparkles className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">NEXFLOW</div>
                <div className="caption text-indigo">{companyTagline}</div>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-text-secondary sm:text-base">{companyDescription}</p>
            <div className="space-y-2 text-sm">
              <a href={`mailto:${officeInfo.email}`} className="flex min-w-0 items-center gap-2 break-all text-text-secondary transition hover:text-blue">
                <Mail className="h-4 w-4 text-blue" /> {officeInfo.email}
              </a>
              <a href={`tel:${officeInfo.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-text-secondary transition hover:text-purple">
                <Phone className="h-4 w-4 text-purple" /> {officeInfo.phone}
              </a>
              <p className="flex items-start gap-2 text-text-secondary">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <span>{officeInfo.address}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
            {(
              [
                ["Services", footerColumns.services, "blue"],
                ["Industries", footerColumns.industries, "teal"],
                ["Resources", footerColumns.resources, "purple"],
                ["Company", footerColumns.company, "indigo"],
                ["Technologies", techStack.slice(0, 6).map((t) => ({ label: t, href: "/" as const })), "cyan"]
              ] as const
            ).map(([title, links, accent]) => {
              const ac = accentClasses[accent as keyof typeof accentClasses];
              return (
                <div key={title}>
                  <h3 className={cn("section-label mb-3 font-bold", ac.text)}>{title}</h3>
                  <ul className="space-y-2">
                    {links.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href} className="text-xs text-text-secondary transition hover:text-text sm:text-sm">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-10">
          <div className="glass-panel rounded-2xl border border-blue/15 p-4 sm:p-5">
            <h3 className="font-display text-lg font-bold">Stay in the loop</h3>
            <p className="caption mt-1">Monthly product notes — no noise.</p>
            <form onSubmit={onNewsletter} className="mt-3 flex flex-col gap-2 xs:flex-row">
              <Input type="email" required placeholder="you@company.com" aria-label="Newsletter email" className="flex-1" />
              <Button type="submit" variant="gradient" className="shrink-0">
                Subscribe
              </Button>
            </form>
            {subscribed && (
              <p className="mt-2 text-sm font-medium text-emerald" role="status">
                Welcome to NexFlow.
              </p>
            )}
          </div>

          <div className="glass-panel relative overflow-hidden rounded-2xl border border-purple/15 p-4 sm:p-5">
            <h3 className="font-display text-lg font-bold">Global presence</h3>
            <p className="caption mt-1">{officeInfo.location}</p>
            <svg viewBox="0 0 100 60" className="mt-3 h-28 w-full sm:h-32" aria-hidden="true">
              <defs>
                <linearGradient id="mapGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <ellipse cx="50" cy="30" rx="46" ry="24" fill="url(#mapGrad)" stroke="#6366F1" strokeOpacity="0.3" strokeWidth="0.5" />
              {worldDots.map((dot) => (
                <g key={dot.label}>
                  <circle cx={dot.x} cy={dot.y} r="4" fill={palette[dot.color]} opacity="0.25" />
                  <circle cx={dot.x} cy={dot.y} r="2" fill={palette[dot.color]} />
                </g>
              ))}
            </svg>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {worldDots.map((d) => (
                <span key={d.label} className={cn("caption rounded-full border px-2 py-0.5", accentClasses[d.color].border, accentClasses[d.color].text)}>
                  {d.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 sm:mt-8">
          {socialLinksDetailed.map((s, i) => {
            const colors = ["blue", "purple", "cyan", "rose"] as const;
            const ac = accentClasses[colors[i]];
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "touch-target inline-flex items-center rounded-xl border bg-white/70 px-3 py-2 text-xs font-medium transition hover:-translate-y-0.5 hover:shadow-soft sm:text-sm",
                  ac.border,
                  ac.text
                )}
              >
                {s.label}
              </a>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-line/80 pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <p className="caption order-2 sm:order-1">© {new Date().getFullYear()} NexFlow, Inc.</p>
          <div className="order-3 flex flex-wrap gap-3 sm:order-2">
            {footerLinks.map((item) => (
              <Link key={item.href} href={item.href} className="caption transition hover:text-blue">
                {item.label}
              </Link>
            ))}
          </div>
          <button
            type="button"
            onClick={scrollTop}
            className="btn-gradient touch-target order-1 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-color transition hover:scale-[1.02] sm:order-3 sm:w-auto"
            aria-label="Back to top"
          >
            Back to top <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
