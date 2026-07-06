import { cn } from "@/lib/utils";
import * as React from "react";

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-12 w-full rounded-xl border border-line bg-surface px-4 text-base text-text placeholder:text-muted outline-none transition focus:border-blue focus:ring-2 focus:ring-blue/15",
        className
      )}
      {...props}
    />
  );
}
