"use client";

import { useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import dynamic from "next/dynamic";
import { useEffect, type ReactNode } from "react";

const AmbientUniverse = dynamic(
  () => import("@/components/effects/ambient-universe").then((m) => m.AmbientUniverse),
  { ssr: false }
);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const lenis = new Lenis({ lerp: 0.14, smoothWheel: true, touchMultiplier: 1 });
    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reduceMotion]);

  return (
    <>
      <AmbientUniverse />
      {children}
    </>
  );
}
