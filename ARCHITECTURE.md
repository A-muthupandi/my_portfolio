# ARCHITECTURE BLUEPRINT
## Muthu Pandi — Personal Developer Portfolio

**Version:** 1.0 (Pre-Phase 1 Blueprint)
**Status:** Awaiting approval before Phase 1 scaffolding

---

## 1. Architectural Principles

1. **Static-First, Zero-Cost Forever:** Optimized for **Vercel Hobby (FREE)** with zero database, zero server-side sessions, zero paid SaaS add-ons, and zero runtime external API dependencies.
2. **Single Source of Truth (`src/data/portfolio.ts`):** Every piece of copy, link, skill, project, achievement, life skill, service, and privacy-safe contact entry lives in one strictly typed TypeScript module. Updating a URL, adding a screenshot, or confirming a project stack takes a single-line edit.
3. **Server Components by Default, Small Client Islands:** Static content renders as zero-JS React Server Components. `'use client'` is isolated to genuinely interactive islands (theme toggle, active-nav spy, mobile drawer, command palette, motion wrappers, project filter, safe-image fallback, phone reveal, copy toast, contact form).
4. **Graceful Degradation by Construction:** Missing images (`profile.jpg`, project screenshots), missing optional URLs (`liveUrl`, `repoUrl`, `resumeUrl`), and unconfirmed project stacks (`[TODO: ...]`) all render intentional, accessible UI states without broken links, 404 images, or ugly developer placeholders.
5. **Strict Privacy-by-Design:** No DOB, Roll Number, or NCC Regimental Number ever enters the repository. Phone number is obscured from default initial rendering behind explicit user click-to-reveal.

---

## 2. Technology Stack

| Layer | Technology | Rationale |
| --- | --- | --- |
| **Framework** | Next.js (App Router, latest stable) | SSG (`generateStaticParams`), Metadata API, `next/font`, `next/image`, `sitemap.ts`, `robots.ts`, native Vercel Hobby optimization |
| **UI Library** | React (latest stable paired with Next.js) | RSC + clean composition |
| **Language** | TypeScript (`strict: true`) | Compile-time safety for `portfolio.ts`, props, routes, and form state |
| **Styling** | Tailwind CSS + CSS Custom Properties (`globals.css`) | Zero-runtime styling, exact Light/Dark token control, consistent spacing |
| **Motion** | Motion (`framer-motion` / `motion`) | GPU-composited reveals, `layoutId` shared element tabs, `<MotionConfig reducedMotion="user">` |
| **Icons** | `lucide-react` (+ compact inline SVG brand marks for GitHub/LeetCode/HackerRank/CodeChef/LinkedIn) | Crisp tree-shakable monochrome icons, consistent stroke weight |
| **Theme Switching** | Lightweight inline pre-hydration script + React context (or `next-themes`) | Zero Flash of Unstyled Content (FOUC) on page load & SSR-safe hydration |
| **Form Validation** | Pure TypeScript validator (or lightweight `zod` if added — zero bloat preferred) | Instant inline errors, free-tier `mailto:` fallback, optional external form endpoint adapter |
| **Deployment** | GitHub + Vercel Hobby (Static-first) | Free CI/CD previews on every branch push |

> **Note on `next/image` on Vercel Hobby:** Works cleanly with local assets inside `/public/images/...`. Because placeholder files may not exist until the user adds them, `<SafeImage />` checks/handles load errors gracefully (and optional build-time `fs.existsSync` helper in a Server Component lets us pass `hasAsset: boolean` so the browser never even fires a wasted 404 request!). That is much cleaner and keeps DevTools console 100% error-free!

---

## 3. Directory & File Structure

```text
my_portfolio/
├── public/
│   ├── images/
│   │   ├── profile.jpg                  # User-replaceable (fallback if absent)
│   │   └── projects/
│   │       ├── weatherhub-1.jpg         # User-replaceable (fallback if absent)
│   │       ├── hrms-1.jpg               # User-replaceable (fallback if absent)
│   │       └── choozcareer-1.jpg        # User-replaceable (fallback if absent)
│   └── resume/
│       └── muthu-pandi-resume.pdf       # Optional user-replaceable PDF
├── src/
│   ├── app/
│   │   ├── layout.tsx                   # Fonts, ThemeProvider, MotionProvider, Metadata, JSON-LD, SkipLink, CommandPalette, Toast
│   │   ├── globals.css                  # Light/Dark CSS tokens, base resets, focus-visible ring, reduced-motion safety
│   │   ├── page.tsx                     # Primary single-page portfolio assembling all sections
│   │   ├── projects/
│   │   │   └── [slug]/
│   │   │       └── page.tsx             # SSG Case Study page (generateStaticParams + generateMetadata)
│   │   ├── not-found.tsx                # Custom branded 404 page
│   │   ├── error.tsx                    # Client error boundary with retry reset
│   │   ├── opengraph-image.tsx          # Dynamic build-time OG image (ImageResponse, zero external assets)
│   │   ├── sitemap.ts                   # Generates sitemap.xml (/ + /projects/[slug])
│   │   └── robots.ts                    # Generates robots.txt pointing to sitemap
│   ├── data/
│   │   └── portfolio.ts                 # SINGLE SOURCE OF TRUTH (strictly typed profile, skills, projects, achievements, services)
│   ├── lib/
│   │   ├── asset-check.ts               # Server-only fs helper to check if optional local images/resume exist (prevents 404 console errors)
│   │   ├── contact.ts                   # Pure validation logic + safe mailto: builder + optional form endpoint adapter
│   │   ├── cn.ts                        # Lightweight className merge helper
│   │   └── site.ts                      # Canonical site URL helper (NEXT_PUBLIC_SITE_URL fallback)
│   ├── types/
│   │   └── portfolio.ts                 # All TypeScript interfaces (Profile, Project, Achievement, SkillGroup, etc.)
│   └── components/
│       ├── layout/
│       │   ├── Navbar.tsx               # Sticky header, wordmark, active section spy, theme toggle, Cmd+K trigger, mobile drawer trigger
│       │   ├── MobileDrawer.tsx         # Accessible slide-over nav drawer with focus trap
│       │   ├── ScrollProgress.tsx       # GPU-composited top progress bar
│       │   └── Footer.tsx               # Clean editorial footer, quick links, copyright, back-to-top
│       ├── providers/
│       │   ├── ThemeProvider.tsx        # Light/Dark context + localStorage sync + system preference
│       │   ├── MotionProvider.tsx       # <MotionConfig reducedMotion="user">
│       │   └── ToastProvider.tsx        # Lightweight accessible toast queue (aria-live="polite")
│       ├── ui/
│       │   ├── SectionHeading.tsx       # Consistent "01 / ABOUT" mono eyebrow + display H2
│       │   ├── Badge.tsx                # Neutral, cobalt, emerald, amber variants
│       │   ├── Button.tsx               # Consistent primary/secondary/ghost/disabled styles
│       │   ├── SafeImage.tsx            # Renders next/image ONLY if asset exists + client onError fallback
│       │   ├── ProjectFallbackArt.tsx   # Unique editorial SVG/CSS motifs for WeatherHub, HRMS Pro, ChoozCareer
│       │   ├── BrandIcons.tsx           # Clean monochrome SVG marks (GitHub, LinkedIn, LeetCode, HackerRank, CodeChef)
│       │   ├── PhoneRevealButton.tsx    # Privacy-friendly click-to-reveal + copy + hide toggle
│       │   ├── CopyEmailButton.tsx      # One-click clipboard copy + toast feedback
│       │   ├── CommandPalette.tsx       # Accessible Cmd/Ctrl+K quick jump & action modal
│       │   └── Reveal.tsx               # Reusable GPU-only scroll reveal wrapper
│       └── sections/
│           ├── Hero.tsx                 # Editorial asymmetric hero, availability pill, framed portrait, CTAs
│           ├── About.tsx                # Bio + Learning Journey vertical timeline
│           ├── FocusAndSkills.tsx       # 4 "What I Do" cards + categorized skills matrix (no % bars)
│           ├── ProjectsShowcase.tsx     # Filterable featured cards + compact More Projects grid
│           ├── Achievements.tsx         # VCET HackElite 2K25 spotlight + other hackathons + 4 coding profiles
│           ├── LifeSkills.tsx           # 3 dedicated cards (NCC, NSS, Table Tennis IPAA)
│           ├── FreelanceServices.tsx    # 3-column services strip with Contact anchor CTA
│           └── Contact.tsx              # Direct contact cards + validated free-tier contact form
├── PROJECT_REQUIREMENTS.md
├── DESIGN_SYSTEM.md
├── ARCHITECTURE.md
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
└── package.json
```

---

## 4. Data Architecture (`src/types/portfolio.ts` & `src/data/portfolio.ts`)

```ts
export interface SocialProfile {
  id: 'github' | 'linkedin' | 'leetcode' | 'hackerrank' | 'codechef';
  label: string;
  handle: string;
  url: string;
  description: string;
  isCodingProfile: boolean;
}

export interface ProjectImage {
  src: string;        // e.g. "/images/projects/weatherhub-1.jpg"
  alt: string;
  caption?: string;
}

export interface FeaturedProject {
  slug: 'weatherhub' | 'hrms-pro' | 'choozcareer';
  title: string;
  subtitle: string;
  category: 'Frontend' | 'Full-Stack' | 'UI/UX';
  summary: string;
  overview: string;
  /** Empty array when stack confirmation is pending (with TODO comment in data file) */
  stack: string[];
  stackPending?: boolean;
  features: string[];
  images: ProjectImage[];
  /** Optional — leave "" when not deployed yet; UI shows clean disabled pill, never "#" */
  liveUrl?: string;
  repoUrl?: string;
  fallbackMotif: 'weather' | 'hrms' | 'career';
  highlights: string[];
}

export interface CompactProjectGroup {
  id: 'games' | 'utilities';
  title: string;
  stackLabel: string;
  items: { name: string; description: string; repoUrl?: string }[];
}
```

### Privacy Guard for Phone Number
- In `src/data/portfolio.ts`, store the verified phone number as segmented/non-trivial config (e.g., `countryCode: '+91'`, `digits: ['96779', '39363']`) assembled **only inside client state after the user clicks "Reveal Phone Number"**.
- Zero raw phone string appears in SSR HTML text, `metadata`, `sitemap.ts`, `opengraph-image.tsx`, or JSON-LD `Person` schema.
- Notice: Zero DOB, Roll Number, or NCC Regimental Number fields exist anywhere in the schema.

### Zero-404 Local Asset Check (`src/lib/asset-check.ts`)
- During Static Generation (build time), `assetExists(publicPath: string): boolean` uses Node's `fs.existsSync(path.join(process.cwd(), 'public', cleanPath))`.
- The boolean result is passed as a prop (`hasProfileImage`, `hasResumePdf`, `hasImage`) to `<Hero />`, `<ProjectsShowcase />`, and `/projects/[slug]`.
- Benefits:
  1. When `/public/images/profile.jpg` isn't added yet, **no HTTP request is fired**, eliminating 404 console noise in browser QA and Lighthouse.
  2. The moment the user drops in the file and rebuilds/pushes, Next.js automatically swaps in the optimized real photo or enables the Resume PDF download button — **zero code edits needed**.

---

## 5. Server vs. Client Component Boundaries

```mermaid
flowchart TD
  Layout["app/layout.tsx (RSC)"] --> Theme["ThemeProvider (Client)"]
  Theme --> Motion["MotionProvider (Client)"]
  Motion --> Toast["ToastProvider (Client)"]
  Toast --> Nav["Navbar + Active Spy (Client)"]
  Toast --> Progress["ScrollProgress (Client)"]
  Toast --> Page["app/page.tsx (RSC)"]
  Toast --> Palette["CommandPalette (Client)"]
  Toast --> Footer["Footer (RSC)"]

  Page --> Hero["Hero (RSC + SafeImage/Reveal Client)"]
  Page --> About["About & Timeline (RSC)"]
  Page --> Skills["Focus & Skills (RSC)"]
  Page --> Projects["ProjectsShowcase (Client filter island)"]
  Page --> Achievements["Achievements & Profiles (RSC)"]
  Page --> Life["LifeSkills (RSC)"]
  Page --> Services["FreelanceServices (RSC)"]
  Page --> Contact["Contact (Client form/reveal island)"]
```

- Keeps hydrated JS minimal while making every interactive affordance instant and responsive.
- `app/projects/[slug]/page.tsx` uses `generateStaticParams()` to pre-render all 3 case studies at build time with `dynamicParams = false` (so unknown slugs hit `not-found.tsx` cleanly).

---

## 6. Contact Form Architecture (100% Free-Tier)

Default **zero-config** strategy:
1. Client-side validation checks:
   - `name`: required, ≥ 2 chars
   - `email`: valid email pattern
   - `inquiryType`: `'Job Opportunity' | 'Freelance Project' | 'Collaboration' | 'General'`
   - `message`: required, ≥ 10 chars
2. **Optional Adapter Hook:** Checks `process.env.NEXT_PUBLIC_CONTACT_ENDPOINT`.
   - **If unset (default):** Opens a clean pre-filled `mailto:muthupandi212008mp@gmail.com?subject=...&body=...` link AND displays an accessible confirmation panel with a one-click **"Copy formatted message"** fallback (in case the user doesn't have a desktop mail client configured).
   - **If configured later (e.g., Web3Forms / Formspree free tier):** Submits JSON via `fetch` with proper loading/success/error states, gracefully falling back to `mailto:` on network error.

No backend API routes required → works seamlessly on static export or Vercel Hobby free tier with zero cold starts or API limits.

---

## 7. Theme Persistence (Zero FOUC)

1. A tiny inline synchronous `<script>` in `<head>` (inside `app/layout.tsx`) reads `localStorage.getItem('mp-theme')` (fallback: `window.matchMedia('(prefers-color-scheme: dark)')`) and sets/removes the `dark` class on `<html>` **before** first paint.
2. `ThemeProvider` syncs React state on mount, persists changes to `localStorage`, and exposes `theme` + `toggleTheme` to both Navbar and Command Palette.
3. `suppressHydrationWarning` on `<html>` prevents React hydration mismatch warnings.

---

## 8. SEO, Metadata & Structured Data

- **`src/lib/site.ts`:** Resolves `SITE_URL` from `process.env.NEXT_PUBLIC_SITE_URL` (with safe fallback `https://muthupandi-portfolio.vercel.app` documented in `.env.example` so the user can swap to their real Vercel URL or custom domain).
- **`app/layout.tsx` Metadata:**
  - `metadataBase`, `title.template` (`%s | Muthu Pandi.`), rich description, keywords, canonical URL, OpenGraph, Twitter `summary_large_image`.
- **JSON-LD (`Person`):** Injected safely via `<script type="application/ld+json">` inside `app/page.tsx`:
  - `name`: `"Muthu Pandi A"`
  - `alternateName`: `"Muthu Pandi."`
  - `jobTitle`: `"Fresher Software Developer"`
  - `url`: `SITE_URL`
  - `address`: Madurai, Tamil Nadu, India
  - `alumniOf`: Tamil Nadu Government Polytechnic College, Madurai
  - `sameAs`: Verified GitHub, LinkedIn, LeetCode, HackerRank, CodeChef URLs
  - *Excluded:* phone number, DOB, roll number, regimental number.
- **`app/opengraph-image.tsx`:** Uses Next.js `ImageResponse` (1200×630) rendering an editorial card with `Muthu Pandi.`, title, Madurai location, and cobalt accent — zero external image dependency.
- **`app/sitemap.ts` & `app/robots.ts`:** Dynamic static routes generated cleanly at build time.

---

## 9. Error Handling, Security & Privacy

| Area | Control |
| --- | --- |
| **404 Routes** | Custom `src/app/not-found.tsx` with navigation back home & projects |
| **Runtime Errors** | `src/app/error.tsx` client boundary with `reset()` button and safe message |
| **External Links** | Strict `target="_blank" rel="noopener noreferrer"` on every external URL |
| **URL Safety** | Helper `isValidHttpUrl(url)` guarantees empty or malformed `liveUrl`/`repoUrl` never become anchors |
| **Email / Mailto** | `encodeURIComponent` on subject/body prevents header/link injection |
| **Secrets & Env** | Zero private keys; only optional public env vars documented in `.env.example` |
| **Privacy Audit** | Pre-release check confirming zero occurrences of DOB, Roll Number, or NCC Regimental Number |

---

## 10. Quality Assurance & Deployment Plan

### Build & Static Checks (Run Every Phase)
1. `npx tsc --noEmit` — zero TypeScript errors (`strict: true`)
2. `npm run lint` — zero ESLint errors/warnings
3. `npm run build` — clean SSG build including `/`, `/projects/weatherhub`, `/projects/hrms-pro`, `/projects/choozcareer`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`

### Antigravity Browser QA Checklist (Phase 5)
- Desktop (`1440×900`, `1280×720`), Tablet (`768×1024`), Mobile (`375×812`) — zero horizontal overflow
- Light & Dark theme toggle persistence across page reload (zero flash)
- Active navbar spy highlights right section during scroll
- Mobile drawer open/close, Escape key, focus trap
- Command Palette (`Ctrl+K` / `Cmd+K`) open, filter, keyboard arrow selection, action execution
- Copy-email toast fires & clipboard updates
- Phone number hidden by default → click reveals → copy works → hide works
- Contact form validates empty/bad inputs → valid submit opens clean `mailto:` / copy message fallback
- Project filter tabs & all 3 `/projects/[slug]` case study routes render with zero 404 images/console errors
- Missing `liveUrl`/`repoUrl` render disabled pills, zero `#` links
- `prefers-reduced-motion` emulation suppresses heavy motion
- Privacy grep confirms zero DOB, Roll Number, or NCC Regimental Number

### Codex Final Review Scope
- Focus Codex specifically on: strict TypeScript edge cases, accessibility focus trap integrity in `CommandPalette` & `MobileDrawer`, `ThemeProvider` hydration edge cases, and security/sanitization of `contact.ts` & JSON-LD serialization.

### Vercel Hobby Deployment
1. Push repository to GitHub (`main` branch).
2. Import repository in Vercel (Hobby plan — Free).
3. Framework auto-detected as **Next.js** (zero custom build overrides needed).
4. Optional env var: `NEXT_PUBLIC_SITE_URL` set to the assigned Vercel production URL (and optional `NEXT_PUBLIC_CONTACT_ENDPOINT`).
5. Future content updates (adding `profile.jpg`, project screenshots, `muthu-pandi-resume.pdf`, confirming HRMS/ChoozCareer stacks, pasting `liveUrl`/`repoUrl`) only require adding files or editing `src/data/portfolio.ts` and pushing to GitHub.
