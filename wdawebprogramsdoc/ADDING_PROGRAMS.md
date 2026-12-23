# How to Add a New Web Program

WDA Web Programs is built around a centralized registry and per-program dynamic imports so adding a new application requires no structural changes to pages, navigation, search, or sitemaps.

## 1. Build the Program Component

Create a self-contained client component inside `src/components/programs/`:

- Use `.tsx` for TypeScript programs (preferred default).
- Use `.jsx` for JavaScript programs where practical (~25% of the codebase).
- Keep the component modular: put reusable helpers in `src/lib/utils/`.
- Follow local-first storage via `readStorage` / `writeStorage` from `@/lib/utils/storage`.
- Never use `eval()` or `new Function()` on user input.
- Ensure keyboard navigation, visible focus states, accessible labels, and responsive layouts.

Example: `src/components/programs/MyNewTool.tsx`

## 2. Register Metadata in the Program Registry

Open `src/lib/registry/programs.ts` and add a new entry to `PROGRAMS`:

```ts
{
  id: 'prog-my-new-tool',
  name: 'My New Tool',
  slug: 'my-new-tool',
  description: 'Concise description of what the program does.',
  categorySlug: 'other-utilities',
  iconName: 'wrench', // Must exist in src/lib/utils/icons.tsx
  featured: false,
  popular: false,
  status: 'active', // Only use 'active' once the tool actually works!
  createdAt: '2026-12-22',
  updatedAt: '2026-12-22',
  keywords: ['keyword1', 'keyword2'],
  tags: ['Utility', 'Local-First'],
  route: '/programs/my-new-tool',
  version: '1.0.0',
  instructions: ['Step 1...', 'Step 2...'],
}
```

## 3. Connect the Lazy-Loaded Import

Open `src/components/programs/ProgramLoader.tsx` and add the dynamic import to `PROGRAM_COMPONENTS`:

```ts
'my-new-tool': dynamic(() => import('./MyNewTool'), {
  loading: () => <ProgramLoadingFallback />,
}),
```

## 4. What Updates Automatically

Once registered, the new program automatically appears in:

- `/programs` directory, search, category filter, and sorting
- `/categories/[slug]` page and category counts
- `/programs/[slug]` static route, SEO metadata, and related programs
- Global search modal (`Cmd/Ctrl + K`)
- `sitemap.xml`
- Homepage Featured / Popular / Recently Added sections (based on flags and `createdAt`)

## 5. Adding a New Category

Append a `Category` object to `CATEGORIES` in `src/lib/registry/categories.ts`. If you use a new Lucide icon name, add it to `IconName` in `src/lib/types/index.ts` and `ICON_MAP` in `src/lib/utils/icons.tsx`.
