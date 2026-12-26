# DESIGN SYSTEM SPECIFICATION
## Muthu Pandi — Editorial Light & Deep Slate Portfolio

**Version:** 1.0 (Pre-Phase 1 Blueprint)
**Status:** Awaiting approval before Phase 1 scaffolding

---

## 1. Design Benchmark Synthesis (Synthesize — Do Not Clone)

| Reference | Principle Extracted | How We Apply It Uniquely |
| --- | --- | --- |
| `masterPortfolio` | Single config-driven `portfolio.ts`, "What I Do" blocks, timelines, coding profiles | Strict typed `src/data/portfolio.ts` driving every section, clean numbered focus cards, 4-card coding profiles row |
| `richard-ryan` | Editorial visual rhythm, calm negative space, confident typography | Generous vertical pacing, hairline dividers, asymmetrical hero layout with crisp focal hierarchy |
| `drew-hays` | Framed hero portrait, disciplined CTA hierarchy | Subtle rounded-editorial portrait frame with layered offset hairline border + monogram/geometric fallback if `profile.jpg` is absent |
| `tonmoysu.netlify.app` | Categorized CSE technical stack without visual noise | Clean 2×2 skill taxonomy matrix with semantic icon headers and neutral pills — **zero fake % bars** |
| `Hannah-Personal-Portfolio` | Signature wordmark & crisp active-state navigation | `Muthu Pandi.` wordmark with cobalt trailing period accent + active section pill/underline synced via IntersectionObserver |

### Aesthetic North Star: **Editorial Craft & Technical Precision**
- Crisp, daylight-ready **Light Mode** as the refined editorial default (respecting system preference on first visit if unset, with persistent Light/Dark toggle).
- Calm, rich **Deep Slate Dark Mode** (`#0B1120` — never harsh `#000000`).
- **Signature Accent:** Refined **Cobalt** (`#1D4ED8` light / `#60A5FA` dark) paired with restrained **Emerald** strictly for live availability & positive feedback (copy toast, active learner dot), plus a singular **Warm Amber** accent reserved exclusively for the VCET HackElite 2K25 2nd Place distinction.
- **Explicit Anti-Patterns (Banned):**
  - Generic black + purple/cyan neon glows or blurry aurora blobs everywhere
  - Fake progress bars or arbitrary skill percentages (e.g., "React: 90%")
  - Floating 3D gimmick clutter or looping distracting animations
  - Wall-of-text paragraphs or cramped mobile cards

---

## 2. Color Tokens (WCAG 2.1 AA Verified)

All colors are defined as CSS custom properties in `src/app/globals.css` and bridged to Tailwind utility tokens.

### 2.1 Light Mode (`:root`)
| Token | Hex | Usage | Verified Contrast |
| --- | --- | --- | --- |
| `--bg` | `#F8F9FB` | Page canvas (soft alabaster-slate) | Base |
| `--surface` | `#FFFFFF` | Elevated cards, navbar drawer, modals | — |
| `--surface-subtle` | `#F1F4F8` | Skill chips, fallback frames, icon boxes | — |
| `--border` | `#E2E7EE` | Hairline card & section dividers | Decorative |
| `--border-strong` | `#CBD5E1` | Interactive input/button resting borders | Decorative / focus ring base |
| `--text-primary` | `#0F172A` | Headings, wordmark, primary labels | **17.0:1** on `--bg` / **17.8:1** on `--surface` ✅ |
| `--text-secondary` | `#475569` | Body copy, descriptions, nav links | **7.2:1** on `--bg` / **7.6:1** on `--surface` ✅ |
| `--text-muted` | `#5B6B82` | Metadata, dates, subtle captions, `Cmd+K` | **5.1:1** on `--bg` / **5.4:1** on `--surface` ✅ |
| `--accent` | `#1D4ED8` | Cobalt links, trailing dot, active indicator | **6.3:1** on `--bg` / **6.7:1** on `--surface` ✅ |
| `--accent-hover` | `#1E40AF` | Hover state for links & primary CTA | **8.6:1** on `--surface` ✅ |
| `--accent-fg` | `#FFFFFF` | Text on `--accent` solid buttons | **6.7:1** on `#1D4ED8` ✅ |
| `--accent-soft` | `#EFF6FF` | Active nav pill, featured tag fill | Pairs with `#1E40AF` (**8.0:1** ✅) |
| `--status` | `#047857` | Availability text, success toast text | **5.3:1** on `#ECFDF5` ✅ |
| `--status-soft` | `#ECFDF5` | Availability badge background | — |
| `--status-dot` | `#10B981` | Decorative status indicator dot | Paired with text |
| `--award` | `#B45309` | VCET HackElite 2nd Place badge text | **4.8:1** on `#FFFBEB` ✅ |
| `--award-soft` | `#FFFBEB` | Award spotlight pill background | — |
| `--danger` | `#B91C1C` | Inline form validation errors | **6.4:1** on `--surface` ✅ |

### 2.2 Dark Mode (`.dark`)
| Token | Hex | Usage | Verified Contrast |
| --- | --- | --- | --- |
| `--bg` | `#0B1120` | Deep slate-navy canvas | Base |
| `--surface` | `#111A2E` | Card surfaces, modal background | — |
| `--surface-subtle` | `#18233C` | Chips, inset previews, hover surfaces | — |
| `--border` | `#22304C` | Hairline dividers | Decorative |
| `--border-strong` | `#334569` | Input/button borders | — |
| `--text-primary` | `#F1F5F9` | Headings, wordmark | **16.5:1** on `--bg` / **14.9:1** on `--surface` ✅ |
| `--text-secondary` | `#CBD5E1` | Body copy, descriptions | **12.2:1** on `--bg` / **11.0:1** on `--surface` ✅ |
| `--text-muted` | `#94A3B8` | Metadata, dates, subtle captions | **6.6:1** on `--bg` / **6.0:1** on `--surface` ✅ |
| `--accent` | `#60A5FA` | Brightened cobalt links, active spy, dot | **7.2:1** on `--bg` / **6.5:1** on `--surface` ✅ |
| `--accent-hover` | `#93C5FD` | Link hover state | **9.8:1** on `--bg` ✅ |
| `--accent-solid` | `#2563EB` | Primary CTA button fill | Pairs with `#FFFFFF` (**5.1:1** ✅) |
| `--accent-soft` | `#172554` | Active pill / subtle highlight fill | Pairs with `#93C5FD` (**7.1:1** ✅) |
| `--status` | `#34D399` | Availability text & success states | **9.8:1** on `--bg` / **5.6:1** on `#064E3B` ✅ |
| `--status-soft` | `#064E3B` | Availability badge background | — |
| `--status-dot` | `#34D399` | Decorative availability dot | Paired with text |
| `--award` | `#FBBF24` | VCET HackElite 2nd Place badge text | **9.4:1** on `#29200C` ✅ |
| `--award-soft` | `#29200C` | Award spotlight pill background | — |
| `--danger` | `#FCA5A5` | Inline form validation errors | **8.9:1** on `--surface` ✅ |

---

## 3. Typography System (`next/font/google`)

A distinctive 3-voice pairing combining expressive editorial personality, crisp UI readability, and developer precision — all self-hosted automatically by `next/font/google` with zero external runtime blocking and `display: "swap"`.

| Role | Font Family | Weights | CSS Variable | Usage |
| --- | --- | --- | --- | --- |
| **Display & Wordmark** | `Bricolage Grotesque` | `500`, `600`, `700` | `--font-display` | `Muthu Pandi.`, Hero H1, Section H2, Case Study Titles |
| **Body & UI Sans** | `Inter` | `400`, `500`, `600` | `--font-sans` | Bio, card descriptions, buttons, form inputs, navigation |
| **Technical Mono** | `JetBrains Mono` | `400`, `500` | `--font-mono` | Section index (`01 / ABOUT`), dates, `Cmd+K` hints, stack tags, metrics (`91%`, `83%`), keyboard shortcuts |

### Type Scale (Responsive `clamp`)
| Token | Size | Line Height | Tracking | Example |
| --- | --- | --- | --- | --- |
| `display-hero` | `clamp(2.5rem, 5.2vw, 4.25rem)` | `1.06` | `-0.03em` | Hero Name / Headline |
| `heading-section` | `clamp(1.75rem, 3vw, 2.375rem)` | `1.15` | `-0.025em` | Section Headings (`Selected Work`) |
| `heading-card` | `1.25rem` (20px) | `1.3` | `-0.015em` | Project & Focus Titles |
| `wordmark` | `1.1875rem` (19px) | `1` | `-0.025em` | `Muthu Pandi.` |
| `body-lg` | `1.0625rem` (17px) | `1.65` | `0` | Hero tagline, lead paragraphs |
| `body` | `0.9375rem` (15px) | `1.65` | `0` | Bio, card copy, form text |
| `label-mono` | `0.75rem` (12px) | `1.2` | `0.06em` | `01 / ABOUT`, dates, uppercase eyebrow |
| `chip` | `0.8125rem` (13px) | `1.2` | `0` | Skill chips, status pills |

---

## 4. Layout, Grid, Spacing & Surface Rules

- **Max Content Width:** `max-w-6xl` (`1152px`) centered with responsive horizontal padding (`px-5 sm:px-8 lg:px-10`).
- **Editorial Reading Column (Case studies & Bio):** `max-w-[68ch]` for effortless scannability.
- **Section Vertical Rhythm:** `py-20 md:py-28` separated by subtle `1px` `--border` hairline rules (with generous whitespace above/below).
- **Sticky Navbar Height:** `64px` (`h-16`) with translucent backdrop (`bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--border)]`) once scrolled (`scrollY > 12`).
- **Scroll Anchor Offset:** `scroll-mt-20` on every `<section id="...">` so sticky nav never overlaps headings.
- **Border Radius Scale:**
  - Cards & Portrait Frame: `16px` (`rounded-2xl`)
  - Image Inset / Preview Window: `12px` (`rounded-xl`)
  - Buttons & Inputs: `10px` (`rounded-lg`)
  - Pills / Badges / Chips: `9999px` (`rounded-full`)
- **Elevation Philosophy:** Flat-first editorial craft. Primary depth comes from hairline borders (`1px solid var(--border)`) and surface contrast (`--surface` over `--bg`). Subtle shadow only on hover lift, floating toasts, Command Palette modal, and scrolled navbar.

### Responsive Breakpoints
- **Mobile (`< 640px`):** Single column; Hero stacks text above portrait (or compact framed badge portrait above CTAs with tight fit); sticky nav collapses to wordmark + theme toggle + menu button; horizontal scroll-free layout guaranteed (`overflow-x: clip`).
- **Tablet (`640px – 1023px`):** 2-column grids for Focus Areas, Skills, Projects, Coding Profiles, Services.
- **Desktop (`≥ 1024px`):** Asymmetric 12-col Hero (`lg:col-span-7` copy / `lg:col-span-5` framed portrait), 2-col or 3-col balanced showcase grids, full desktop navbar with inline links & `Cmd+K` pill.

---

## 5. Signature Component Blueprints

### 5.1 Sticky Navbar & Active Spy
- Left: `Muthu Pandi.` (`font-display font-bold` with trailing `.` in `--accent`).
- Center (desktop): `About`, `Skills`, `Projects`, `Achievements`, `Contact` — crisp active pill (`--accent-soft` + `--accent` text) tracked via IntersectionObserver.
- Right: `⌘K` / `Ctrl+K` quick-search button (compact on tablet, labeled pill on desktop), Light/Dark toggle (rotating sun/moon with `aria-label`), Mobile drawer button (`< lg`).
- Top edge: `2px` cobalt scroll progress bar (`transform: scaleX(progress)` from `origin-left`).

### 5.2 Framed Hero Portrait (Replaceable Photo + Fallback)
- Container: `aspect-[4/5]` (max width `340px`), `rounded-2xl`, crisp `1px` `--border-strong` frame + subtle decorative offset hairline back-plate (`translate-x-2.5 translate-y-2.5`, `--border`).
- Real image: `/images/profile.jpg` via `next/image` with `object-cover object-top` and priority loading.
- Graceful fallback (if image fails to load or is absent): Renders an intentional editorial portrait card — subtle dot-grid background, bold `MP` geometric monogram in `--font-display`, location micro-label (`MADURAI · IN`), and cobalt accent rule. Never shows a broken image icon.
- Optional compact caption strip underneath inside or beneath frame: `Madurai, TN · Open to Work`.

### 5.3 Section Header Pattern
- Consistent editorial cadence across sections:
  - Eyebrow: `01 / ABOUT` (`font-mono text-xs tracking-widest uppercase text-[var(--accent)]`)
  - Title: Section H2 (`font-display`)
  - Optional concise 1-line subtitle (`text-[var(--text-secondary)] max-w-2xl`)

### 5.4 Project Cards & Graceful Media/Link Fallbacks
- Clean editorial card with 16:10 preview container at top:
  - If project image exists: clean `next/image` screenshot with subtle hover `scale-[1.03]`.
  - If project image is missing: intentional, unique **UI wireframe/emblem fallback** per project (WeatherHub → weather telemetry card motif; HRMS Pro → KPI & Kanban bar motif; ChoozCareer → connected roadmap nodes motif) using pure CSS/SVG + theme tokens so the portfolio looks finished on Day 1!
- Body: Category eyebrow, Title, 1–2 line summary, top stack pills (for `TODO` stacks: subtle neutral badge `"Stack updating"`), and footer actions:
  - Primary link: `Read Case Study →` (`/projects/[slug]`)
  - Optional `liveUrl` / `repoUrl` icon buttons: rendered active ONLY if URL is non-empty; otherwise shows a single quiet disabled pill `Links coming soon` with tooltip/accessible text — **zero `#` links**.

### 5.5 Achievements Spotlight (VCET HackElite 2K25)
- Full-width featured bento card with warm amber accent pill (`2nd Place · National Level`), event title, IEEE-sponsored 24-hour hardware hackathon description, organizer & location (`Velalar College of Engineering and Technology, Erode`), and date (`08–09 Aug 2025`), paired side-by-side with compact cards for **HackPora 2K25** and **State & District Hackathons**.
- Immediately below: 4-column **Coding & Engineering Profiles** grid (GitHub, LeetCode, HackerRank, CodeChef) with crisp Lucide/simple monochrome brand marks, subtle handle display, and external link arrow.

### 5.6 Life Skills & Experiences (3 Dedicated Cards)
- Balanced 3-column grid: **NCC (`Certificate 'A' · Grade 'A'`)**, **NSS Volunteer**, **Table Tennis (`IPAA`)** — each with an understated icon badge, title, credential/year metadata in mono, and verified summary (zero sensitive numbers).

### 5.7 Privacy-Friendly Contact Interactions
- **Email Copy Button:** Displays `muthupandi212008mp@gmail.com`; click copies to clipboard and triggers a clean bottom-right emerald toast (`"Email copied to clipboard"`).
- **Phone Reveal Button:** Initial default UI displays `"Reveal Phone Number"` with phone/eye-off icon — raw number is hidden until explicitly clicked. Once revealed, shows `+91 9677939363` alongside a one-click Copy button and a Hide toggle.
- **Contact Form:** Minimal hairline-bordered fields (`Name`, `Email`, `Inquiry Type: Job Opportunity / Freelance Project / Collaboration`, `Message`), clear inline validation, submit state, and graceful `mailto:` fallback (pre-filling subject & body cleanly) with a visible hint that a free-tier email endpoint can be connected later.

### 5.8 Command Palette (`Cmd/Ctrl + K`)
- Centered glass-free solid elevated modal (`--surface`, `1px solid var(--border-strong)`, soft backdrop dim).
- Live filter input auto-focused on open; groups: **Navigate**, **Projects**, **Actions** (`Toggle Theme`, `Copy Email`, `Reveal Phone`), **Profiles** (`GitHub`, `LinkedIn`, `LeetCode`, `HackerRank`, `CodeChef`).
- Full keyboard navigation (`↑`, `↓`, `Enter`, `Esc`) and visible hint footer.

---

## 6. Motion & Micro-Interaction Language (Motion / Framer Motion)

All motion is wrapped in `<MotionConfig reducedMotion="user">` and strictly animates **GPU-composited properties only** (`transform`, `opacity`, `clip-path`).

| Interaction | Curve / Spring | Duration | Details |
| --- | --- | --- | --- |
| **Hero Entrance** | `[0.22, 1, 0.36, 1]` (editorial ease-out) | `0.45s` + `0.06s` stagger | Subtle `y: 14 → 0` + `opacity: 0 → 1` (renders visible quickly; never stalls LCP) |
| **Scroll Reveals** | `[0.22, 1, 0.36, 1]` | `0.40s` | `viewport={{ once: true, amount: "some" }}`, slight `y: 16 → 0` |
| **Active Nav Indicator** | `layoutId="nav-active-pill"` spring (`stiffness: 420, damping: 34`) | ~0.25s | Smooth gliding pill between active sections |
| **Project Filter Tabs** | `layoutId="project-filter"` spring | ~0.25s | Tactile sliding tab highlight + `AnimatePresence` fade/scale |
| **Card Hover** | CSS transition `transform` + `border-color` | `200ms` | Subtle `translateY(-2px)` + border shift to `--border-strong` |
| **Scroll Progress Bar** | `useScroll` + `useSpring` | Instant tracking | `scaleX` only on `transform-origin: left` |
| **Modal / Drawer / Toast** | Ease-out enter, fast exit | `180–220ms` | Fade + gentle `scale: 0.97 → 1` |

**Reduced Motion Policy:** Under `prefers-reduced-motion: reduce`, all vertical offsets, layout springs, and continuous scroll animations collapse to instant or simple opacity fades (`<= 150ms`).

---

## 7. Image Assets & Art Direction

| Asset Path | Expected Ratio | Subject / Guideline | Missing-File Fallback |
| --- | --- | --- | --- |
| `public/images/profile.jpg` | `4:5` (e.g., `800×1000`) | Clean headshot/half-portrait, soft natural light, neutral backdrop | `MP` editorial monogram + dot-grid card |
| `public/images/projects/weatherhub-1.jpg` | `16:10` (e.g., `1200×750`) | Crisp WeatherHub desktop dashboard screenshot | Coded Weather telemetry motif card |
| `public/images/projects/hrms-1.jpg` | `16:10` (e.g., `1200×750`) | Clean HRMS Pro analytics / Kanban screenshot | Coded KPI & Kanban motif card |
| `public/images/projects/choozcareer-1.jpg` | `16:10` (e.g., `1200×750`) | ChoozCareer roadmaps / carousel screenshot | Coded Roadmap nodes motif card |

> All project images are rendered via a dedicated `<SafeImage />` client wrapper that swaps seamlessly to the styled fallback slot on `onError`, so missing placeholder files during development or initial deployment **never** cause broken image icons or console noise.

---

## 8. Accessibility Verification Checklist

- [ ] Color contrast ≥ 4.5:1 for all body/caption text and ≥ 3:1 for large headings/UI controls in both Light and Dark themes.
- [ ] Visible cobalt focus ring (`outline: 2px solid var(--accent); outline-offset: 2px`) on every focusable control via `:focus-visible`.
- [ ] Skip-to-main-content link rendered as first tabbable element (`#main-content`).
- [ ] Proper heading hierarchy: single `<h1>` per page, sequential `<h2>` → `<h3>`.
- [ ] Keyboard-only traversal works through navbar, theme toggle, filters, phone reveal, email copy, contact form, mobile drawer, and `Cmd/Ctrl + K` palette.
- [ ] Focus trapped inside open Command Palette / Mobile Drawer and restored to trigger button on close.
- [ ] External links include `target="_blank" rel="noopener noreferrer"` and clear screen-reader context where needed.
- [ ] All toast notifications use `role="status"` and `aria-live="polite"`.
- [ ] Phone number never exposed visually before user click.
