import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/Primitives';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How WDA Web Programs handles browser-local storage and protects your privacy.',
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="Effective date: December 22, 2026. WDA Web Programs is designed around local-first browser execution."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
        accent="green"
      />

      <section className="py-10">
        <article className="wda-container max-w-3xl space-y-8 text-[0.95rem] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          <section>
            <h2 className="font-editorial text-2xl font-bold" style={{ color: 'var(--ink)' }}>
              1. Local-First Execution
            </h2>
            <p className="mt-2">
              In this release of WDA Web Programs, interactive applications run entirely inside
              your web browser. Text entered into utilities such as the Word Counter, JSON
              Formatter, Base64 Encoder, To-Do List, and Calculators is processed locally and is
              not transmitted to external servers.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-2xl font-bold" style={{ color: 'var(--ink)' }}>
              2. Browser Storage (localStorage)
            </h2>
            <p className="mt-2">
              Certain programs save preferences or user data using your browser&apos;s{' '}
              <code>localStorage</code> so your setup persists across reloads on the same device:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Light or dark theme selection (<code>wda-theme</code>)</li>
              <li>Digital Clock display preferences</li>
              <li>World Clock selected cities</li>
              <li>Pomodoro Timer session count and durations</li>
              <li>Personal To-Do List tasks</li>
              <li>Tic-Tac-Toe local scoreboard</li>
            </ul>
            <p className="mt-2">
              Data stored in <code>localStorage</code> is <strong>not</strong> synchronized across
              devices. You can clear it at any time through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-2xl font-bold" style={{ color: 'var(--ink)' }}>
              3. Sensitive Information
            </h2>
            <p className="mt-2">
              Please avoid storing passwords, financial credentials, or sensitive personal records
              inside local-first browser utilities.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-2xl font-bold" style={{ color: 'var(--ink)' }}>
              4. Future Backend Services
            </h2>
            <p className="mt-2">
              If optional accounts, cloud synchronization, or analytics are introduced in future
              releases of WDA Web Programs, this policy will be updated clearly before those
              features launch.
            </p>
          </section>
        </article>
      </section>
    </div>
  );
}
