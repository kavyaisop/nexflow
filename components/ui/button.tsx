import { cn } from "@/lib/utils";
import * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "gradient" | "gradient-warm" | "gradient-cool";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  asChild = false,
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-blue text-white hover:bg-indigo shadow-color active:scale-[0.98]",
    secondary: "border border-line bg-white/90 text-text hover:border-purple/30 hover:shadow-soft active:scale-[0.98]",
    ghost: "text-text-secondary hover:bg-white/80 hover:text-text",
    gradient: "btn-gradient active:scale-[0.98]",
    "gradient-warm": "btn-gradient-warm shadow-soft active:scale-[0.98]",
    "gradient-cool": "btn-gradient-cool shadow-soft active:scale-[0.98]"
  } as const;

  const sizes = {
    sm: "h-9 px-3.5 text-sm rounded-lg",
    md: "h-10 px-4 text-sm rounded-xl sm:h-11 sm:px-5",
    lg: "h-11 px-5 text-sm rounded-xl sm:h-12 sm:px-6 sm:text-base"
  } as const;

  const base =
    "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/40 disabled:pointer-events-none disabled:opacity-50 touch-manipulation";

  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<{ className?: string }>;
    return React.cloneElement(child, {
      className: cn(base, variants[variant], sizes[size], className, child.props.className)
    } as React.HTMLAttributes<HTMLElement>);
  }

  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
}
