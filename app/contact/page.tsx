"use client";

import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import { FormEvent, useState } from "react";
import { PageShell } from "@/components/site-shell";
import { PageContainer } from "@/components/ui/page-container";
import { MultiColorBg } from "@/components/ui/multi-color-bg";
import { Button } from "@/components/ui/button";
import { heroMesh } from "@/lib/backgrounds";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { officeInfo, socialLinksDetailed } from "@/lib/site-data";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageShell primaryCta={{ label: "Send inquiry", href: "#contact-form" }}>
      <section className="relative overflow-hidden pb-10 sm:pb-12">
        <MultiColorBg mesh={heroMesh} className="-z-[1]" />
        <PageContainer className="relative z-[1] page-hero-pad pb-0">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-12">
            <div className="min-w-0 lg:sticky lg:top-28">
              <p className="section-label text-blue">Contact</p>
              <h1 className="heading-section mt-4 text-text">Start a project with NexFlow.</h1>
              <p className="prose-width body-lg mt-4">
                Tell us what you&apos;re building, who it&apos;s for, and when you need to ship. We reply within two business days with next steps — not a generic pitch deck.
              </p>

              <ul className="mt-10 space-y-3">
                {[
                  { icon: Mail, label: "Email", value: officeInfo.email, href: `mailto:${officeInfo.email}` },
                  { icon: Phone, label: "Phone", value: officeInfo.phone, href: `tel:${officeInfo.phone.replace(/\s/g, "")}` },
                  { icon: CalendarDays, label: "Schedule", value: officeInfo.calendly, href: `https://${officeInfo.calendly}` },
                  { icon: MapPin, label: "Office", value: officeInfo.address, href: undefined }
                ].map((item) => {
                  const Icon = item.icon;
                  const inner = (
                    <>
                      <Icon className="h-4 w-4 shrink-0 text-blue" aria-hidden="true" />
                      <div>
                        <div className="caption">{item.label}</div>
                        <div className="text-sm text-text">{item.value}</div>
                      </div>
                    </>
                  );
                  return (
                    <li key={item.label}>
                      {item.href ? (
                        <a href={item.href} className="flex items-start gap-3 rounded-xl border border-line bg-surface p-4 transition hover:border-blue/25">
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-start gap-3 rounded-xl border border-line bg-surface p-4">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {socialLinksDetailed.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="touch-target rounded-xl border border-line px-3 py-2 text-sm text-text-secondary hover:border-blue/25 hover:text-blue"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div id="contact-form" className="glass-panel min-w-0 rounded-2xl p-5 sm:p-6 md:p-8">
              <h2 className="font-display text-xl font-bold text-text">Project inquiry</h2>
              <p className="caption mt-2">One primary action — share enough context for a useful reply.</p>
              <form className="mt-6 space-y-4" onSubmit={onSubmit}>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="caption mb-2 block">Full name</label>
                    <Input id="name" name="name" required autoComplete="name" placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="company" className="caption mb-2 block">Company</label>
                    <Input id="company" name="company" required autoComplete="organization" placeholder="Company name" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="caption mb-2 block">Work email</label>
                  <Input id="email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label htmlFor="type" className="caption mb-2 block">Project type</label>
                    <Select id="type" name="type" defaultValue="" required>
                      <option value="" disabled>Select type</option>
                      <option value="ai">AI product or agents</option>
                      <option value="saas">SaaS platform</option>
                      <option value="enterprise">Enterprise internal tool</option>
                      <option value="mobile">Mobile application</option>
                    </Select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="caption mb-2 block">Budget range</label>
                    <Select id="budget" name="budget" defaultValue="">
                      <option value="">Optional</option>
                      <option value="50-100">$50K – $100K</option>
                      <option value="100-250">$100K – $250K</option>
                      <option value="250+">$250K+</option>
                    </Select>
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="caption mb-2 block">What should we know?</label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Users, workflow, integrations, timeline, and success metrics."
                  />
                </div>
              <Button type="submit" variant="gradient" className="w-full">
                Send inquiry
              </Button>
                {submitted ? (
                  <div className="rounded-xl border border-emerald/30 bg-emerald/10 p-4 text-sm text-text" role="status">
                    Thank you — we&apos;ll respond within 48 hours.
                  </div>
                ) : null}
              </form>
            </div>
          </div>
        </PageContainer>
      </section>
    </PageShell>
  );
}
