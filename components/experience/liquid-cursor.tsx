"use client";

import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function LiquidCursor() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.4 });
  const glowX = useSpring(rawX, { stiffness: 80, damping: 20, mass: 0.8 });
  const glowY = useSpring(rawY, { stiffness: 80, damping: 20, mass: 0.8 });

  useEffect(() => {
    if (reduceMotion) return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse) return;

    const onMove = (event: MouseEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
      if (!visible) setVisible(true);
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      setHovering(Boolean(target.closest("a, button, [data-cursor='magnetic'], input, textarea, select, label")));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.body.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.body.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY, reduceMotion, visible]);

  if (reduceMotion) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed z-[9998] hidden md:block"
        style={{ x: glowX, y: glowY, translateX: "-50%", translateY: "-50%" }}
      >
        <div
          className="h-72 w-72 rounded-full opacity-30 blur-3xl transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(circle, rgba(0,229,255,0.18) 0%, rgba(139,92,246,0.1) 40%, transparent 70%)"
          }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed z-[9999] hidden md:block"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{
          scale: hovering ? 2.2 : 1,
          opacity: visible ? 1 : 0
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        <div className="relative h-3 w-3">
          <div className="absolute inset-0 rounded-full border border-cyan/80 bg-cyan/20" />
          <div className="absolute inset-[-6px] rounded-full border border-white/10" />
        </div>
      </motion.div>
    </>
  );
}
