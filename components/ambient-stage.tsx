"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";

export function AmbientStage() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    const onMove = (event: MouseEvent) => {
      root.style.setProperty("--cursor-x", `${event.clientX}px`);
      root.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,214,255,0.12),transparent_26%),radial-gradient(circle_at_top_right,rgba(130,104,255,0.11),transparent_22%),radial-gradient(circle_at_bottom,rgba(16,185,129,0.08),transparent_24%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100%_100%,72px_72px] opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--cursor-x,50%)_var(--cursor-y,20%),rgba(37,214,255,0.18),transparent_18%),radial-gradient(circle_at_var(--cursor-x,50%)_var(--cursor-y,20%),rgba(130,104,255,0.12),transparent_30%)] opacity-90 transition-opacity" />

      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { x: [0, 16, -12, 0], y: [0, -14, 10, 0] }}
        transition={reduceMotion ? undefined : { duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[-8rem] top-[8rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(37,214,255,0.14),transparent_66%)] blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { x: [0, -18, 14, 0], y: [0, 12, -10, 0] }}
        transition={reduceMotion ? undefined : { duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[-10rem] top-[6rem] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(130,104,255,0.14),transparent_64%)] blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: [0, 360] }}
        transition={reduceMotion ? undefined : { duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute inset-x-0 top-[14rem] mx-auto h-[28rem] w-[28rem] rounded-full border border-white/8 opacity-30"
      />
    </div>
  );
}
