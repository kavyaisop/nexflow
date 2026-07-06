"use client";

import { useScrollProgress } from "@/lib/hooks/use-scroll";

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[110] h-1 origin-left bg-gradient-to-r from-blue via-purple to-cyan transition-transform duration-150 will-change-transform"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  );
}
