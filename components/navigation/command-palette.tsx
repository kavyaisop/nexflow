"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { searchIndex } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function useCommandPalette() {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((v) => !v), []);
  const close = useCallback(() => setOpen(false), []);
  return { open, setOpen, toggle, close };
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 8);
    return searchIndex.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center bg-text/20 p-3 pt-[max(10vh,var(--safe-top))] backdrop-blur-sm sm:p-4 sm:pt-[12vh]">
      <button type="button" className="absolute inset-0" aria-label="Close search" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label="Search" className="glass-nav relative w-full max-w-lg overflow-hidden rounded-2xl shadow-lift">
        <div className="flex items-center gap-2 border-b border-line px-3 sm:gap-3 sm:px-4">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, services…"
            className="h-12 min-w-0 flex-1 bg-transparent text-base text-text outline-none placeholder:text-muted sm:h-14"
            aria-label="Search query"
          />
          <kbd className="hidden rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-muted sm:inline">ESC</kbd>
        </div>
        <ul className="max-h-72 overflow-y-auto p-2">
          {results.length === 0 ? (
            <li className="px-4 py-6 text-center text-sm text-muted">No results for &ldquo;{query}&rdquo;</li>
          ) : (
            results.map((item) => (
              <li key={item.href + item.title}>
                <button
                  type="button"
                  className="flex w-full flex-col gap-0.5 rounded-xl px-4 py-3 text-left transition hover:bg-surface-muted"
                  onClick={() => {
                    router.push(item.href);
                    onClose();
                  }}
                >
                  <span className="text-sm font-medium text-text">{item.title}</span>
                  <span className="caption">{item.group} · {item.description}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export function SearchTrigger({ onClick, className }: { onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open search (Command K)"
      className={cn(
        "touch-target hidden items-center gap-2 rounded-xl border border-line bg-surface/80 px-3 py-2 text-sm text-muted transition hover:border-blue/30 hover:text-text md:inline-flex",
        className
      )}
    >
      <Search className="h-3.5 w-3.5" />
      <span className="hidden lg:inline">Search</span>
      <kbd className="hidden rounded border border-line px-1.5 font-mono text-[10px] lg:inline">⌘K</kbd>
    </button>
  );
}
