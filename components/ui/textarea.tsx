import { cn } from "@/lib/utils";
import * as React from "react";

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-36 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-text placeholder:text-text/35 outline-none transition focus:border-cyan focus:ring-4 focus:ring-cyan/10",
        className
      )}
      {...props}
    />
  );
}
