import type { ReactNode } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/navigation/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { cn } from "@/lib/utils";

export function PageShell({ children, className, primaryCta }: { children: ReactNode; className?: string; primaryCta?: { label: string; href: string } }) {
  return (
    <div className={cn("relative min-h-dvh text-text", className)}>
      <SiteHeader />
      <main id="main-content" className="pb-[calc(5.5rem+var(--safe-bottom))] md:pb-0">
        {children}
      </main>
      <SiteFooter />

      {primaryCta && (
        <div className="fixed inset-x-0 bottom-0 z-[90] border-t border-line bg-surface/95 px-3 pb-[max(0.75rem,var(--safe-bottom))] pt-3 backdrop-blur-md md:hidden">
          <Link
            href={primaryCta.href}
            className="flex h-12 w-full items-center justify-center rounded-xl btn-gradient text-base font-semibold text-white shadow-color"
          >
            {primaryCta.label}
          </Link>
        </div>
      )}
    </div>
  );
}
