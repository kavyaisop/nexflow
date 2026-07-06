import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/site-shell";

export default function NotFound() {
  return (
    <PageShell>
      <section className="mx-auto flex min-h-[70dvh] max-w-5xl items-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div className="text-xs font-semibold uppercase tracking-[0.32em] text-text/45">404</div>
          <h1 className="max-w-2xl text-balance text-5xl font-semibold tracking-[-0.08em] text-text md:text-7xl">
            The surface you were looking for is not here.
          </h1>
          <p className="max-w-xl text-base leading-8 text-text/60 md:text-lg">
            The NexFlow site is focused on a tighter set of experiences. Return to the home surface and continue from there.
          </p>
          <Button asChild size="lg">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back home
            </Link>
          </Button>
        </div>
      </section>
    </PageShell>
  );
}
