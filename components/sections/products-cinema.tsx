"use client";

import { memo, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { GlassIsland, SectionHeader, SectionShell } from "@/components/ui/section-shell";
import { accentClasses, type PaletteKey } from "@/lib/colors";
import { featuredProducts } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const productAccents: PaletteKey[] = ["cyan", "indigo", "emerald"];

function ProductsCinemaInner() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(true);
  const product = featuredProducts[active];
  const ac = accentClasses[productAccents[active]];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      visibleRef.current = e.isIntersecting;
    }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion || paused) return;
    const id = setInterval(() => {
      if (visibleRef.current) setActive((i) => (i + 1) % featuredProducts.length);
    }, 4500);
    return () => clearInterval(id);
  }, [reduceMotion, paused]);

  return (
    <SectionShell index={4} accent={productAccents[active]}>
      <div ref={sectionRef} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <SectionHeader label="Products" title="Platforms we build & operate." accent={productAccents[active]} />
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
          <div
            className="scrollbar-hide -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 snap-x-mandatory lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
            role="tablist"
          >
            {featuredProducts.map((item, index) => {
              const c = accentClasses[productAccents[index]];
              return (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={active === index}
                  onClick={() => setActive(index)}
                  className={cn(
                    "min-w-[min(100%,16rem)] shrink-0 snap-start rounded-xl border px-4 py-3 text-left transition-all duration-500 sm:min-w-0 sm:py-3.5 lg:w-full",
                    active === index ? cn(c.bg, c.border, "shadow-soft lg:scale-[1.01]") : "border-line bg-white/60 hover:border-blue/20"
                  )}
                >
                  <p className={cn("caption font-semibold", c.text)}>{item.tag}</p>
                  <p className="font-display mt-0.5 text-lg font-bold text-text sm:text-xl">{item.title}</p>
                </button>
              );
            })}
          </div>
          <div className="relative min-h-[220px] xs:min-h-[240px] sm:min-h-[260px]">
            {featuredProducts.map((item, index) => {
              const cardAccent = accentClasses[productAccents[index]];
              const isActive = active === index;
              return (
                <div
                  key={item.title}
                  className={cn(
                    "absolute inset-0 transition-all duration-700 ease-out",
                    isActive
                      ? "z-10 translate-y-0 rotate-0 scale-100 opacity-100"
                      : index === (active - 1 + featuredProducts.length) % featuredProducts.length
                        ? "z-0 -translate-y-4 scale-[0.94] opacity-0 sm:-translate-y-5"
                        : "z-0 translate-y-6 scale-[0.92] opacity-0"
                  )}
                  aria-hidden={!isActive}
                >
                  <GlassIsland accent={productAccents[index]} className="h-full">
                    <p className="body-lg text-sm sm:text-base">{item.copy}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {item.features.map((f) => (
                        <li key={f} className={cn("rounded-full border px-2.5 py-1 text-xs font-medium", cardAccent.bg, cardAccent.border, cardAccent.text)}>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </GlassIsland>
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-4 flex justify-center gap-2 lg:justify-start">
          {featuredProducts.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Product ${i + 1}`}
              onClick={() => setActive(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === active ? cn("w-6 bg-gradient-to-r", ac.gradient) : "w-2 bg-line hover:bg-blue/40"
              )}
            />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

export const ProductsCinema = memo(ProductsCinemaInner);
