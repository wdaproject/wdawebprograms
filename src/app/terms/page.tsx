import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/Primitives';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms of use and responsible usage guidelines for WDA Web Programs.',
};

export default function TermsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Effective date: December 22, 2026. Guidelines for using WDA Web Programs."
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
        accent="brown"
      />

      <section className="py-10">
        <article className="wda-container max-w-3xl space-y-8 text-[0.95rem] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          <section>
            <h2 className="font-editorial text-2xl font-bold" style={{ color: 'var(--ink)' }}>
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing or using WDA Web Programs, part of the World Data Analysis Project
              (WDA), you agree to use the platform lawfully and in accordance with these terms.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-2xl font-bold" style={{ color: 'var(--ink)' }}>
              2. Provided &ldquo;As Is&rdquo;
            </h2>
            <p className="mt-2">
              All calculators, clocks, timers, converters, developer utilities, and games are
              provided on an &ldquo;as is&rdquo; basis for everyday productivity, education, and
              convenience. Always verify critical calculations independently.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-2xl font-bold" style={{ color: 'var(--ink)' }}>
              3. Responsible Use of Utilities
            </h2>
            <p className="mt-2">
              File and media utilities offered on this platform support only authorized,
              legitimate workflows. WDA Web Programs does not support DRM circumvention, access
              control bypassing, or unauthorized downloading of copyrighted material.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-2xl font-bold" style={{ color: 'var(--ink)' }}>
              4. Local Data Responsibility
            </h2>
            <p className="mt-2">
              Because local-first programs store information in your browser, clearing browser
              storage or switching devices may remove saved tasks, scores, or settings. Back up any
              important text or data you care about.
            </p>
          </section>
        </article>
      </section>
    </div>
  );
}
