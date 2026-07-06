import { PageShell } from "@/components/site-shell";

export default function PrivacyPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-3xl px-4 pb-16 pt-32 sm:px-6 lg:px-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.38em] text-cyan">Privacy Policy</p>
        <h1 className="font-display mt-6 text-4xl font-bold tracking-tight md:text-5xl">
          How NexFlow handles information and project data.
        </h1>
        <div className="mt-10 space-y-6 text-sm leading-8 text-muted">
          <p>NexFlow collects information you submit through contact forms to respond to requests and operate the website.</p>
          <p>
            We may store project-related communication, usage analytics, and technical logs to improve security, performance, and
            delivery quality.
          </p>
          <p>
            We do not sell personal information. Any third-party integrations used for scheduling or analytics should be reviewed
            before launch.
          </p>
          <p>If you have questions about this policy, contact hello@nexflow.dev.</p>
        </div>
      </section>
    </PageShell>
  );
}
