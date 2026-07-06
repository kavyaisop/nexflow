"use client";

import { useReducedMotion } from "framer-motion";
import { memo, Children, useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { useIsMobile } from "@/lib/hooks/use-media-query";
import { cn } from "@/lib/utils";

type AutoCarouselProps = {
  children: ReactNode;
  duration?: number;
  className?: string;
  pauseOnHover?: boolean;
};

function AutoCarouselInner({ children, duration = 28, className, pauseOnHover = true }: AutoCarouselProps) {
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const items = Children.toArray(children);

  if (reduceMotion || isMobile) {
    return (
      <div
        className={cn(
          "scrollbar-hide -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 snap-x-mandatory sm:-mx-0 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:px-0 sm:pb-0",
          className
        )}
      >
        {items.map((child, i) => (
          <div key={i} className="shrink-0 snap-start sm:shrink">
            {child}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn("relative overflow-hidden carousel-mask", className)}
      onMouseEnter={pauseOnHover ? () => setPaused(true) : undefined}
      onMouseLeave={pauseOnHover ? () => setPaused(false) : undefined}
    >
      <div
        ref={trackRef}
        className="flex w-max gap-3 sm:gap-4"
        style={{ animation: paused ? "none" : `marquee ${duration}s linear infinite` }}
      >
        <div className="flex shrink-0 gap-3 sm:gap-4">{children}</div>
        <div className="flex shrink-0 gap-3 sm:gap-4" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

export const AutoCarousel = memo(AutoCarouselInner);

type TestimonialCarouselProps = {
  children: ReactNode[];
  className?: string;
};

function TestimonialCarouselInner({ children, className }: TestimonialCarouselProps) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const count = children.length;
  const ref = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(true);
  const touchStartX = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      visibleRef.current = e.isIntersecting;
    }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion || count <= 1) return;
    const id = setInterval(() => {
      if (visibleRef.current) setActive((i) => (i + 1) % count);
    }, 5000);
    return () => clearInterval(id);
  }, [reduceMotion, count]);

  const go = (dir: -1 | 1) => setActive((i) => (i + dir + count) % count);

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) < 40) return;
    go(diff > 0 ? 1 : -1);
  };

  return (
    <div ref={ref} className={cn("relative touch-pan-y", className)}>
      <div
        className="overflow-hidden rounded-2xl"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {children.map((child, i) => (
            <div key={i} className="w-full min-w-0 shrink-0 px-0.5">
              {child}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-2">
        {children.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Testimonial ${i + 1}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "h-2 min-w-[8px] rounded-full transition-all touch-manipulation",
              i === active ? "w-8 bg-gradient-to-r from-coral to-rose" : "w-2 bg-line"
            )}
          />
        ))}
      </div>
    </div>
  );
}

export const TestimonialCarousel = memo(TestimonialCarouselInner);
