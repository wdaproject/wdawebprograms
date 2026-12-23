import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/ui/ContactForm';
import { PageHeader } from '@/components/ui/Primitives';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Suggest a new browser-based program, report a bug, or share feedback with the WDA Web Programs team.',
};

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact WDA Web Programs"
        description="Have an idea for a useful browser tool, found a bug, or want to suggest an accessibility improvement? Let us know below."
        breadcrumbs={[{ label: 'Contact' }]}
        accent="brown"
      />

      <section className="py-10">
        <div className="wda-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ContactForm />
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="wda-card p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--ink)' }}>
                What to Share
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                <li>New utility, calculator, or game suggestions</li>
                <li>Browser compatibility or layout issues</li>
                <li>Keyboard navigation or screen-reader feedback</li>
                <li>Ideas for connecting with other WDA platforms</li>
              </ul>
            </div>

            <div className="wda-card p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--ink)' }}>
                Quick Links
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-medium" style={{ color: 'var(--wda-blue-text)' }}>
                <li><Link href="/programs" className="hover:underline">Browse Programs Directory →</Link></li>
                <li><Link href="/about" className="hover:underline">About WDA Web Programs →</Link></li>
                <li><Link href="/privacy-policy" className="hover:underline">Privacy Policy →</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
