"use client";

import { memo } from "react";
import { useReducedMotion } from "framer-motion";
import { paper } from "@/lib/backgrounds";

function AmbientUniverseInner() {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0" style={{ backgroundColor: paper }} />

      {!reduceMotion && (
        <>
          <div
            className="absolute"
            style={{ left: "20%", top: "15%", width: "55vw", height: "55vw", transform: "translate(-50%, -50%)" }}
          >
            <div
              className="animate-aurora-drift h-full w-full rounded-full blur-[120px]"
              style={{ background: "radial-gradient(ellipse, rgba(196,181,253,0.12) 0%, transparent 70%)" }}
            />
          </div>
          <div
            className="absolute"
            style={{ left: "80%", top: "60%", width: "50vw", height: "50vw", transform: "translate(-50%, -50%)" }}
          >
            <div
              className="animate-aurora-drift h-full w-full rounded-full blur-[120px]"
              style={{
                background: "radial-gradient(ellipse, rgba(186,230,253,0.1) 0%, transparent 70%)",
                animationDelay: "8s"
              }}
            />
          </div>
        </>
      )}

      <div className="art-grain absolute inset-0 opacity-60" />
    </div>
  );
}

export const AmbientUniverse = memo(AmbientUniverseInner);
