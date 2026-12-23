import Link from 'next/link';
import { ArrowRight, Layers, ShieldCheck, Zap } from 'lucide-react';
import { BRAND, ECOSYSTEM_PLATFORMS } from '@/lib/constants/brand';
import {
  getCatalogSummary,
  getCategoriesWithCounts,
  getCategoryBySlug,
  getFeaturedPrograms,
  getPopularPrograms,
  getRecentlyAddedPrograms,
} from '@/lib/registry';
import { CategoryCard } from '@/components/ui/CategoryCard';
import { HeroSearchForm } from '@/components/ui/HeroSearchForm';
import { ProgramCard } from '@/components/ui/ProgramCard';
import { SectionHeader } from '@/components/ui/Primitives';

export default function HomePage() {
  const featured = getFeaturedPrograms(6);
  const popular = getPopularPrograms(6);
  const recent = getRecentlyAddedPrograms(6);
  const categories = getCategoriesWithCounts();
  const summary = getCatalogSummary();

  return (
    <div>
      {/* SECTION 1: HERO */}
      <section
        className="wda-workbench-grid border-b py-14 sm:py-20"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
      >
        <div className="wda-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-2 rounded border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em]"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <span className="inline-flex gap-0.5" aria-hidden="true">
                    <span className="h-2.5 w-1 rounded-xs" style={{ backgroundColor: 'var(--wda-green)' }} />
                    <span className="h-2.5 w-1 rounded-xs" style={{ backgroundColor: 'var(--wda-brown)' }} />
                    <span className="h-2.5 w-1 rounded-xs" style={{ backgroundColor: 'var(--wda-blue)' }} />
                  </span>
                  WDA Ecosystem · Platform 05
                </span>
                <span className="wda-demo-pill">Local-First Release</span>
              </div>

              <h1
                className="font-editorial text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.35rem] lg:leading-[1.09]"
                style={{ color: 'var(--ink)' }}
              >
                {BRAND.tagline}
              </h1>

              <p
                className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {BRAND.subtitle}
              </p>

              <div className="mt-7">
                <HeroSearchForm />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link href="/programs" className="wda-btn-secondary">
                  Explore Programs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/programs?status=active"
                  className="text-sm font-semibold hover:underline"
                  style={{ color: 'var(--wda-blue-text)' }}
                >
                  Jump to {summary.activePrograms} active programs →
                </Link>
              </div>
            </div>

            {/* Catalog Snapshot Panel (real registry counts only) */}
            <div className="lg:col-span-4">
              <div
                className="wda-card space-y-4 p-6"
                style={{ backgroundColor: 'var(--surface)' }}
              >
                <p
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  Registry Snapshot
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <div
                    className="rounded-md border p-3.5"
                    style={{ backgroundColor: 'var(--wda-green-soft)', borderColor: 'var(--border)' }}
                  >
                    <p className="font-mono text-2xl font-bold tabular-nums" style={{ color: 'var(--wda-green-text)' }}>
                      {summary.activePrograms}
                    </p>
                    <p className="text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
                      Active programs
                    </p>
                  </div>
                  <div
                    className="rounded-md border p-3.5"
                    style={{ backgroundColor: 'var(--wda-blue-soft)', borderColor: 'var(--border)' }}
                  >
                    <p className="font-mono text-2xl font-bold tabular-nums" style={{ color: 'var(--wda-blue-text)' }}>
                      {summary.totalCategories}
                    </p>
                    <p className="text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
                      Categories
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5 border-t pt-4 text-xs leading-relaxed" style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}>
                  <li className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--wda-green)' }} aria-hidden="true" />
                    <span>Runs locally in the browser with no account required.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--wda-blue)' }} aria-hidden="true" />
                    <span>Each program is code-split and lazily loaded on demand.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Layers className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--wda-brown)' }} aria-hidden="true" />
                    <span>
                      {summary.totalPrograms} total catalog entries ({summary.comingSoonPrograms} coming soon, {summary.plannedPrograms} planned).
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FEATURED PROGRAMS */}
      <section className="py-12 sm:py-14">
        <div className="wda-container">
          <SectionHeader
            eyebrow="Featured"
            title="Featured Programs"
            description="Ready-to-use interactive tools you can launch immediately right in your browser."
            accent="blue"
            action={
              <Link
                href="/programs?status=active"
                className="inline-flex items-center gap-1 text-sm font-semibold hover:underline"
                style={{ color: 'var(--wda-blue-text)' }}
              >
                All active programs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((program) => (
              <ProgramCard
                key={program.id}
                program={program}
                category={getCategoryBySlug(program.categorySlug)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: BROWSE CATEGORIES */}
      <section
        className="border-y py-12 sm:py-14"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
      >
        <div className="wda-container">
          <SectionHeader
            eyebrow="Taxonomy"
            title="Browse Categories"
            description="A scalable category system designed to organize hundreds of independent web applications."
            accent="green"
            action={
              <Link
                href="/categories"
                className="inline-flex items-center gap-1 text-sm font-semibold hover:underline"
                style={{ color: 'var(--wda-green-text)' }}
              >
                View all categories
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: POPULAR PROGRAMS */}
      <section className="py-12 sm:py-14">
        <div className="wda-container">
          <SectionHeader
            eyebrow="Curated Selection"
            title="Popular Everyday Tools"
            description="Frequently needed utilities for timing, math, writing, JSON formatting, and quick breaks."
            accent="brown"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((program) => (
              <ProgramCard
                key={program.id}
                program={program}
                category={getCategoryBySlug(program.categorySlug)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: RECENTLY ADDED */}
      <section
        className="border-y py-12 sm:py-14"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
      >
        <div className="wda-container">
          <SectionHeader
            eyebrow="Catalog Updates"
            title="Recently Added to the Registry"
            description="Latest active applications and newly registered entries scheduled for upcoming releases."
            accent="blue"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((program) => (
              <ProgramCard
                key={program.id}
                program={program}
                category={getCategoryBySlug(program.categorySlug)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: EXPLORE ALL PROGRAMS & WDA ECOSYSTEM */}
      <section className="py-12 sm:py-14">
        <div className="wda-container space-y-12">
          <div
            className="wda-card flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-10"
            style={{ backgroundColor: 'var(--surface)' }}
          >
            <div className="max-w-2xl">
              <p
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em]"
                style={{ color: 'var(--wda-blue-text)' }}
              >
                Full Directory
              </p>
              <h2 className="mt-1 font-editorial text-2xl font-bold sm:text-3xl" style={{ color: 'var(--ink)' }}>
                Explore the complete programs directory
              </h2>
              <p className="mt-2 text-sm leading-relaxed sm:text-[0.95rem]" style={{ color: 'var(--ink-secondary)' }}>
                Search by keyword, filter by category or publication status, and sort alphabetically
                or by newest additions.
              </p>
            </div>
            <Link href="/programs" className="wda-btn-primary shrink-0">
              Open Directory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div>
            <SectionHeader
              eyebrow="WDA Project"
              title="Part of the Wider WDA Ecosystem"
              description="WDA Web Programs is the fifth platform within the World Data Analysis Project."
              accent="green"
            />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {ECOSYSTEM_PLATFORMS.map((platform) => (
                <div
                  key={platform.name}
                  className="wda-card flex flex-col p-4"
                  style={{
                    backgroundColor: platform.current ? 'var(--wda-blue-soft)' : 'var(--surface)',
                    borderColor: platform.current ? 'var(--wda-blue)' : 'var(--border)',
                  }}
                >
                  <span className="font-mono text-[11px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    {platform.index} · {platform.role}
                  </span>
                  <h3 className="mt-1.5 text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                    {platform.name}
                  </h3>
                  <p className="mt-1 flex-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {platform.description}
                  </p>
                  <div className="mt-3 text-xs font-semibold">
                    {platform.current ? (
                      <span style={{ color: 'var(--wda-blue-text)' }}>Current platform</span>
                    ) : (
                      <a
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                        style={{ color: 'var(--wda-blue-text)' }}
                      >
                        Visit platform ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
