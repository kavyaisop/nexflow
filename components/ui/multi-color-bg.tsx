"use client";

import { memo } from "react";
import type { MeshBackground } from "@/lib/backgrounds";
import { cn } from "@/lib/utils";

type MultiColorBgProps = {
  mesh: MeshBackground;
  className?: string;
  animated?: boolean;
};

/** Scale bloom size down on small screens so backgrounds stay balanced */
function bloomSize(raw: string) {
  if (raw.endsWith("vw")) {
    const vw = parseFloat(raw);
    return `clamp(16rem, ${vw * 0.85}vw, ${vw * 1.05}vw)`;
  }
  return raw;
}

function MultiColorBgInner({ mesh, className, animated = true }: MultiColorBgProps) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute inset-0" style={{ backgroundColor: mesh.canvas }} />
      {mesh.wash ? <div className="absolute inset-0" style={{ background: mesh.wash }} /> : null}

      {mesh.blooms.map((bloom, i) => (
        <div
          key={i}
          className="absolute max-w-[100vw]"
          style={{
            left: bloom.position.split(" ")[0],
            top: bloom.position.split(" ")[1],
            width: bloomSize(bloom.size),
            height: bloomSize(bloom.size),
            transform: "translate(-50%, -50%)"
          }}
        >
          <div
            className={cn(
              "h-full w-full rounded-full blur-[80px] sm:blur-[100px] will-change-transform",
              animated && "animate-aurora-drift"
            )}
            style={{
              background: `radial-gradient(ellipse at center, ${bloom.color} 0%, transparent 72%)`,
              animationDelay: animated ? `${i * 4}s` : undefined
            }}
          />
        </div>
      ))}

      {mesh.sheen ? <div className="absolute inset-0" style={{ background: mesh.sheen }} /> : null}
      {mesh.vignette ? <div className="art-vignette absolute inset-0" /> : null}
      <div className="art-grain absolute inset-0" />
    </div>
  );
}

export const MultiColorBg = memo(MultiColorBgInner);
