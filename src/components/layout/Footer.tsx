import Link from 'next/link';
import { BrandLogo } from '@/components/ui/Primitives';
import { BRAND, ECOSYSTEM_PLATFORMS } from '@/lib/constants/brand';
import { getAllCategories } from '@/lib/registry';

export function Footer() {
  const featuredCategories = getAllCategories().slice(0, 6);

  return (
    <footer
      className="mt-16 border-t"
      style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border)' }}
    >
      <div className="wda-container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <BrandLogo />
            <p
              className="mt-3 max-w-sm text-sm leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Platform 05 of the <strong>{BRAND.parentName} ({BRAND.acronym})</strong> ecosystem —
              a growing directory of fast, local-first, interactive web programs designed to run
              directly in your browser.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium">
              <span
                className="inline-flex items-center gap-1.5 rounded border px-2 py-0.5"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--wda-green-text)',
                  backgroundColor: 'var(--wda-green-soft)',
                }}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--wda-green)' }} />
                Green: Vegetation
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded border px-2 py-0.5"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--wda-brown-text)',
                  backgroundColor: 'var(--wda-brown-soft)',
                }}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--wda-brown)' }} />
                Brown: Land &amp; Soil
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded border px-2 py-0.5"
                style={{
                  borderColor: 'var(--border)',
                  color: 'var(--wda-blue-text)',
                  backgroundColor: 'var(--wda-blue-soft)',
                }}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--wda-blue)' }} />
                Blue: Water &amp; Sky
              </span>
            </div>
          </div>

          <div>
            <h4
              className="mb-3 text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--ink)' }}
            >
              Categories
            </h4>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {featuredCategories.map((category) => (
                <li key={category.id}>
                  <Link href={`/categories/${category.slug}`} className="hover:underline">
                    {category.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/categories" className="font-medium hover:underline" style={{ color: 'var(--wda-blue-text)' }}>
                  All categories →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4
              className="mb-3 text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--ink)' }}
            >
              Platform
            </h4>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              <li><Link href="/" className="hover:underline">Home</Link></li>
              <li><Link href="/programs" className="hover:underline">Programs Directory</Link></li>
              <li><Link href="/categories" className="hover:underline">Categories</Link></li>
              <li><Link href="/about" className="hover:underline">About</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact</Link></li>
              <li><Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:underline">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h4
              className="mb-3 text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--ink)' }}
            >
              WDA Ecosystem
            </h4>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
              {ECOSYSTEM_PLATFORMS.map((platform) => (
                <li key={platform.name}>
                  {platform.current ? (
                    <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                      {platform.name} (this site)
                    </span>
                  ) : (
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {platform.name} ↗
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-10 flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
        >
          <p>© 2026 WDA Web Programs — World Data Analysis Project (WDA).</p>
          <p className="max-w-xl sm:text-right">
            Local-first frontend release. User data created inside programs stays in this browser
            unless a future backend sync service is enabled.
          </p>
        </div>
      </div>
      <div className="wda-triad-rule" aria-hidden="true" />
    </footer>
  );
}
