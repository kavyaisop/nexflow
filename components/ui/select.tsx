import { cn } from "@/lib/utils";
import * as React from "react";

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { children: React.ReactNode }) {
  return (
    <select
      className={cn(
        "h-12 w-full rounded-xl border border-line bg-surface px-4 text-base text-text outline-none transition focus:border-blue focus:ring-2 focus:ring-blue/15",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
