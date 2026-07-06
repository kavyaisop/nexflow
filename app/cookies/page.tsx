import { PageShell } from "@/components/site-shell";

export default function CookiesPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-prose px-4 pb-16 pt-32 sm:px-6 lg:px-10">
        <p className="section-label text-blue">Cookie Policy</p>
        <h1 className="heading-section mt-4 text-text">How NexFlow uses cookies</h1>
        <div className="mt-8 space-y-6 text-text-secondary">
          <p>
            We use essential cookies to keep the site secure and functional. Analytics cookies help us understand which pages are
            useful — only if you consent.
          </p>
          <p>
            You can manage preferences in your browser at any time. We do not sell cookie data to third parties.
          </p>
          <p>
            Questions? Email <a href="mailto:hello@nexflow.dev" className="text-blue hover:underline">hello@nexflow.dev</a>.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
