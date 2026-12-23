import type { Metadata } from 'next';
import Link from 'next/link';
import { Code2, Layers, ShieldCheck, Smartphone } from 'lucide-react';
import { BRAND, ECOSYSTEM_PLATFORMS } from '@/lib/constants/brand';
import { PageHeader, SectionHeader } from '@/components/ui/Primitives';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about WDA Web Programs, the fifth platform within the World Data Analysis Project (WDA) ecosystem.',
};

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: 'Local-First Privacy',
    desc: 'Interactive utilities run directly in your browser. Saved lists, timezones, and scores remain in your device’s localStorage until optional cloud sync exists.',
  },
  {
    icon: Layers,
    title: 'Scalable Registry Architecture',
    desc: 'Every category and program is registered in one structured source of truth, making it straightforward to expand toward hundreds of applications.',
  },
  {
    icon: Code2,
    title: 'Modular Code Splitting',
    desc: 'Each active program is loaded dynamically on demand so visiting one tool never forces your browser to download unrelated apps.',
  },
  {
    icon: Smartphone,
    title: 'Responsive & Accessible',
    desc: 'Built mobile-first with keyboard support, visible focus indicators, reduced-motion respect, and high-contrast light and dark themes.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Platform 05 · WDA Project"
        title="About WDA Web Programs"
        description="A practical, browser-based software platform designed to host everyday interactive utilities, calculators, productivity tools, and classic games."
        breadcrumbs={[{ label: 'About' }]}
        accent="green"
      />

      <section className="py-12">
        <div className="wda-container space-y-12">
          <div className="max-w-3xl space-y-4 text-[0.98rem] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            <p>
              <strong>{BRAND.name}</strong> is the fifth platform of the{' '}
              <strong>{BRAND.parentName} ({BRAND.acronym})</strong> ecosystem. While its sibling
              sites focus on global data journalism, reusable visualizations, financial analysis,
              and AI research, WDA Web Programs focuses on fast, dependable, interactive
              applications you can open and use immediately in any modern browser.
            </p>
            <p>
              Every application adheres to the WDA visual identity — built around our three
              signature colors representing <strong>vegetation (green)</strong>,{' '}
              <strong>land and soil (brown)</strong>, and <strong>water bodies and sky (blue)</strong>.
              At the same time, each tool keeps its own neutral, task-focused workspace so utility
              and clarity always come first.
            </p>
          </div>

          <div>
            <SectionHeader eyebrow="Engineering" title="Core Design Principles" accent="blue" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="wda-card p-6">
                    <span
                      className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-md border"
                      style={{
                        backgroundColor: 'var(--wda-blue-soft)',
                        borderColor: 'var(--border)',
                        color: 'var(--wda-blue-text)',
                      }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <SectionHeader eyebrow="Ecosystem" title="The Five WDA Platforms" accent="brown" />
            <div className="overflow-x-auto rounded-lg border" style={{ borderColor: 'var(--border)' }}>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr
                    className="border-b text-xs uppercase tracking-wider"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    <th className="px-4 py-3 font-semibold">#</th>
                    <th className="px-4 py-3 font-semibold">Platform</th>
                    <th className="px-4 py-3 font-semibold">Role</th>
                    <th className="px-4 py-3 font-semibold">Focus</th>
                  </tr>
                </thead>
                <tbody>
                  {ECOSYSTEM_PLATFORMS.map((platform) => (
                    <tr
                      key={platform.name}
                      className="border-b last:border-b-0"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: platform.current ? 'var(--wda-blue-soft)' : 'var(--surface)',
                      }}
                    >
                      <td className="px-4 py-3 font-mono font-semibold" style={{ color: 'var(--ink-muted)' }}>
                        {platform.index}
                      </td>
                      <td className="px-4 py-3 font-semibold" style={{ color: 'var(--ink)' }}>
                        {platform.name}
                      </td>
                      <td className="px-4 py-3 text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
                        {platform.role}
                      </td>
                      <td className="px-4 py-3" style={{ color: 'var(--ink-secondary)' }}>
                        {platform.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/programs" className="wda-btn-primary">
              Explore Programs
            </Link>
            <Link href="/contact" className="wda-btn-secondary">
              Contact &amp; Suggestions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
