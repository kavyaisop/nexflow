import { PageShell } from "@/components/site-shell";

export default function TermsPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-3xl px-4 pb-16 pt-32 sm:px-6 lg:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.38em] text-cyan">Terms</p>
        <h1 className="font-display mt-6 text-4xl font-bold tracking-tight md:text-5xl">
          Website and project terms for the NexFlow experience.
        </h1>
        <div className="mt-10 space-y-6 text-sm leading-8 text-muted">
          <p>By using this website, you agree to use it only for lawful purposes and not to interfere with its operation or security.</p>
          <p>
            Any project estimates, timelines, or outcomes described on the site are illustrative unless a separate agreement states
            otherwise.
          </p>
          <p>
            All intellectual property terms, confidentiality obligations, and service commitments should be governed by a signed project
            agreement.
          </p>
          <p>Questions about these terms can be sent to hello@nexflow.dev.</p>
        </div>
      </section>
    </PageShell>
  );
}
