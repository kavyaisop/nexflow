"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, Sparkles, X } from "lucide-react";
import { CommandPalette, SearchTrigger } from "@/components/navigation/command-palette";
import { ScrollProgress } from "@/components/navigation/scroll-progress";
import { Button } from "@/components/ui/button";
import { useScrollDirection } from "@/lib/hooks/use-scroll";
import { accentClasses, serviceColors } from "@/lib/colors";
import { services, siteNav } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const { direction, scrollY } = useScrollDirection();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const hidden = direction === "down" && scrollY > 100 && !open && !servicesOpen && !searchOpen;

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <ScrollProgress />
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[100] px-2 pt-[max(0.5rem,var(--safe-top))] transition-transform duration-300 will-change-transform xs:px-3 sm:px-4 md:px-6",
          hidden ? "-translate-y-full" : "translate-y-0"
        )}
      >
        <div className="glass-nav mx-auto flex w-full max-w-container items-center justify-between gap-1.5 rounded-2xl px-2 py-1.5 sm:gap-3 sm:px-3 sm:py-2 md:px-4">
          <Link href="/" className="touch-target flex min-w-0 shrink items-center gap-1.5 rounded-xl px-1 sm:gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue to-purple text-white sm:h-9 sm:w-9">
              <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </div>
            <span className="font-display truncate text-[11px] font-bold tracking-[0.12em] xs:text-xs sm:text-sm sm:tracking-[0.14em]">NEXFLOW</span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
            {siteNav.map((item) => {
              if (item.label === "Services") {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "touch-target inline-flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium transition",
                        pathname === item.href || servicesOpen
                          ? "bg-gradient-to-r from-blue/10 to-purple/10 text-blue"
                          : "text-text-secondary hover:bg-white/60 hover:text-text"
                      )}
                      aria-expanded={servicesOpen}
                    >
                      Services
                      <ChevronDown className={cn("h-3.5 w-3.5 transition", servicesOpen && "rotate-180")} />
                    </Link>
                    {servicesOpen && (
                      <div className="glass-nav absolute left-0 top-full z-50 mt-1.5 w-[min(480px,90vw)] rounded-2xl p-3 shadow-lift sm:p-4">
                        <p className="caption mb-2 px-1 sm:mb-3">What we build</p>
                        <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-2 sm:gap-1">
                          {services.slice(0, 8).map((s, i) => {
                            const c = accentClasses[serviceColors[i % serviceColors.length]];
                            return (
                              <Link
                                key={s.title}
                                href="/services"
                                className={cn("rounded-xl px-3 py-2 text-sm transition hover:bg-white/80", c.text)}
                              >
                                <span className={cn("mr-2 inline-block h-1.5 w-1.5 rounded-full bg-current opacity-70")} />
                                {s.title}
                              </Link>
                            );
                          })}
                        </div>
                        <Link href="/services" className="mt-2 flex items-center gap-1 px-1 text-sm font-semibold text-indigo sm:mt-3">
                          View all <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                );
              }
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "touch-target rounded-xl px-3 py-2 text-sm font-medium transition",
                    active ? "btn-gradient text-white shadow-color" : "text-text-secondary hover:bg-white/60 hover:text-text"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <SearchTrigger onClick={() => setSearchOpen(true)} />
            <Button asChild variant="gradient" size="sm" className="hidden md:inline-flex">
              <Link href="/contact">Contact</Link>
            </Button>
            <button
              type="button"
              className="touch-target inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-white/70 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[99] bg-white/80 backdrop-blur-xl lg:hidden">
          <nav
            className="flex min-h-dvh flex-col gap-0.5 overflow-y-auto overscroll-contain px-4 pb-[calc(6rem+var(--safe-bottom))] pt-[calc(5rem+var(--safe-top))] xs:px-6"
            aria-label="Mobile"
          >
            {siteNav.map((item, i) => {
              const colors = ["text-blue", "text-purple", "text-teal", "text-amber", "text-rose", "text-indigo"];
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "touch-target rounded-xl px-3 py-3 font-display text-xl font-bold xs:text-2xl",
                    pathname === item.href ? colors[i % colors.length] : "text-text-secondary"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Button asChild variant="gradient" size="lg" className="mt-4">
              <Link href="/contact">Contact us</Link>
            </Button>
          </nav>
        </div>
      )}
    </>
  );
}
