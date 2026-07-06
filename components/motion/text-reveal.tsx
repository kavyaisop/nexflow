"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function TextReveal({
  children,
  className,
  delay = 0,
  as: Tag = "div"
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "h1" | "h2" | "h3" | "p" | "span";
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  const reduceMotion = useReducedMotion();
  const Component = Tag;

  return (
    <Component ref={ref} className={cn("overflow-hidden", className)}>
      <motion.span
        className="block"
        initial={reduceMotion ? false : { y: "110%", opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </Component>
  );
}

export function SplitHeadline({ text, className }: { text: string; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  return (
    <h1 ref={ref} className={cn("flex flex-wrap gap-x-[0.28em] gap-y-1", className)} aria-label={text}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={reduceMotion ? false : { y: "100%", rotateX: 40 }}
            animate={inView ? { y: 0, rotateX: 0 } : undefined}
            transition={{ duration: 0.7, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

function AnimatedNumber({ value, active }: { value: number; active: boolean }) {
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (v) => Math.round(v));

  useEffect(() => {
    if (!active) return;
    const controls = animate(motionValue, value, { duration: 1.8, ease: [0.22, 1, 0.36, 1] });
    return controls.stop;
  }, [active, motionValue, value]);

  return <motion.span>{rounded}</motion.span>;
}

export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  return (
    <motion.span ref={ref} className="tabular-nums" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : undefined}>
      {reduceMotion ? (
        <>
          {value}
          {suffix}
        </>
      ) : (
        <>
          <AnimatedNumber value={value} active={inView} />
          {suffix}
        </>
      )}
    </motion.span>
  );
}
