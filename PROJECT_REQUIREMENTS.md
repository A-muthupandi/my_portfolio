# PROJECT REQUIREMENTS DOCUMENT (PRD)
## Muthu Pandi — Personal Developer Portfolio

**Version:** 1.0 (Pre-Phase 1 Blueprint)
**Owner:** Muthu Pandi A (`Muthu Pandi.`)
**Status:** Awaiting approval before Phase 1 scaffolding
**Workspace:** `my_portfolio`

---

## 1. Executive Summary & Product Vision

Build a distinctive, static-first, recruiter- and freelance-client-ready Personal Developer Portfolio for **Muthu Pandi A**, a Diploma CSE graduate (2023–2026, 91%), current Freshworks STS Software Academy learner, national-level hackathon runner-up (VCET HackElite 2K25 — 2nd Place), and aspiring freelance full-stack developer based in Madurai, Tamil Nadu, India.

The portfolio must accomplish two core jobs simultaneously without clutter:
1. **Recruiter Conversion (Fresher Software Developer Roles):** Prove engineering fundamentals, shipped projects, problem-solving consistency (LeetCode / HackerRank / CodeChef / GitHub), structured education, and teamwork/discipline (NCC, NSS, Table Tennis) within a 60-second scan.
2. **Freelance Client Conversion:** Establish trust, present concrete services (Responsive Websites, Full-Stack Web Apps, Dashboards / UI Redesign), showcase interactive UI polish, and make reaching out frictionless.

**Non-Goal / Strict Constraint:** Zero invented metrics, zero fake percentage skill bars, zero fabricated testimonials, zero broken `#` links, zero paid SaaS dependencies, and zero exposed sensitive PII (DOB, Roll Number, NCC Regimental Number).

---

## 2. Target Audience & User Personas

| Persona | Primary Goal | Time Budget | Key Decision Signals |
| --- | --- | --- | --- |
| **Tech Recruiter / HR** | Shortlist fresher candidates quickly | 30–60 sec | Title, availability, Education (91% Diploma, Freshworks STS), Resume download, Location, Contact |
| **Hiring Engineer / Tech Lead** | Assess actual coding & UI craft | 2–5 min | Featured case studies (`/projects/[slug]`), real stack breakdown, GitHub/LeetCode/HackerRank/CodeChef links, VCET HackElite 2K25 |
| **Small Business / Freelance Client** | Decide if Muthu can build their website/app | 1–2 min | Services strip, live polish of portfolio UI, WeatherHub/HRMS/ChoozCareer screenshots & features, fast contact (Email, Copy, Phone reveal, Form) |

---

## 3. Verified Personal Profile Data (Single Source of Truth)

> Every piece of copy rendered in the application MUST trace strictly to the verified facts below. Placeholder/TODO items are explicitly marked and rendered gracefully.

### 3.1 Identity & Contact
- **Brand / Wordmark:** `Muthu Pandi.`
- **Full Name:** Muthu Pandi A
- **Headline Title:** Fresher Software Developer | Aspiring Freelancer
- **Tagline:** "I love building meaningful digital solutions, solving real-world problems, and turning creative ideas into functional software products."
- **Location:** Madurai, Tamil Nadu, India
- **Availability Status:** Open to Fresher Software Developer Roles & Freelance Projects
- **Email:** `muthupandi212008mp@gmail.com`
- **Phone:** `+91 9677939363` *(Privacy rule: hidden by default behind an explicit click-to-reveal button — never rendered as raw visible text in initial page layout)*
- **Profile Image:** `/public/images/profile.jpg` *(replaceable placeholder with graceful styled fallback until supplied)*
- **Resume PDF:** `/public/resume/muthu-pandi-resume.pdf` *(optional `resumeUrl?: string` config slot; renders graceful "Resume Coming Soon" state if file/URL is unset — never a 404 download link)*

### 3.2 Verified External Links
| Platform | URL |
| --- | --- |
| GitHub | `https://github.com/A-muthupandi` |
| LinkedIn | `https://www.linkedin.com/in/muthupandi-anandhan-80aa52348/` |
| LeetCode | `https://leetcode.com/u/muthupandi_212008/` |
| HackerRank | `https://www.hackerrank.com/profile/muthupandi_anan1` |
| CodeChef | `https://www.codechef.com/users/muthupandi2120` |

### 3.3 Short Professional Bio
> I completed my Diploma in Computer Science Engineering at Tamil Nadu Government Polytechnic College, Madurai (2023–2026). Currently, I am a learner at Freshworks STS Software Academy, developing my technical and professional skills. I am passionate about full-stack web development, problem-solving, and building practical software solutions. My goal is to become a skilled software developer while exploring freelance opportunities and real-world projects.

### 3.4 Education & Learning Journey
1. **Freshworks STS Software Academy** — Current Learner (`2026–Present`)
2. **Tamil Nadu Government Polytechnic College, Madurai** — Diploma in Computer Science Engineering (`2023–2026`), **91%**
3. **SSLC** — Tamil Nadu State Board, **83%**

### 3.5 Four Core Technical Focus Areas ("What I Do")
1. **Frontend Development** — HTML, CSS, JavaScript, React, Bootstrap, responsive web design
2. **Full-Stack Development** — Node.js, Express.js, MySQL, REST APIs, dynamic web applications
3. **Problem Solving & Logical Thinking** — Analytical thinking, debugging, coding challenges, real-world problem solving
4. **Product Development & UI/UX** — Understanding user needs, designing interfaces, developing useful software products

### 3.6 Categorized Technical Skills (No Fake Percentage Bars)
- **Frontend:** HTML5, CSS3, JavaScript (ES6+), React, TypeScript, Tailwind CSS, Bootstrap, Responsive Design
- **Backend & Data:** Node.js, Express.js, MySQL, REST APIs, Basic Python
- **Tools & Platforms:** Git, GitHub, VS Code, Vercel
- **Concepts:** DOM Manipulation, API Integration, CRUD Operations, Debugging, Problem Solving

### 3.7 Projects Portfolio
> **Link Handling Policy:** `liveUrl?: string` and `repoUrl?: string` are optional fields in `src/data/portfolio.ts`. When empty (`""` or `undefined`), UI components MUST render a tasteful disabled/muted "Links Coming Soon" pill (or cleanly omit the action button on compact cards) and **never** render `<a href="#">` or dead links.

#### Featured Case-Study Projects (with dedicated `/projects/[slug]` pages)
1. **WeatherHub** — *Real-Time Weather Monitoring System*
   - **Slug:** `weatherhub`
   - **Category:** Frontend / API Integration
   - **Stack:** React, TypeScript, Tailwind CSS, Open-Meteo API
   - **Key Features:** Live weather metrics, voice search, geolocation, Light/Dark/Neon themes, hourly & 7-day forecast with range bars, AQI breakdown (PM2.5, PM10, O3, NO2, SO2, CO), wind compass & Beaufort scale
   - **Image Slot:** `/images/projects/weatherhub-1.jpg` (graceful styled fallback if missing)
   - **Links:** `liveUrl: ""` | `repoUrl: ""`
2. **HRMS Pro** — *Employee Management & HR Dashboard*
   - **Slug:** `hrms-pro`
   - **Category:** Full-Stack / Dashboards
   - **Stack:** `[TODO: confirm exact stack]` *(display neutral "Stack details updating" badge on UI until confirmed rather than exposing raw TODO text to recruiters, while keeping the explicit TODO comment in `src/data/portfolio.ts`)*
   - **Key Features:** Enterprise analytics dashboard & KPIs, employee directory with search/roles/status, attendance check-in with live clock & monthly summary, payroll overview & payslip flow, Kanban task board with create-task modal
   - **Image Slot:** `/images/projects/hrms-1.jpg` (graceful styled fallback if missing)
   - **Links:** `liveUrl: ""` | `repoUrl: ""`
3. **ChoozCareer** — *Career Exploration & Roadmaps*
   - **Slug:** `choozcareer`
   - **Category:** Web App / UI/UX
   - **Stack:** `[TODO: confirm exact stack]` *(same clean display treatment until confirmed; explicit TODO in data config)*
   - **Key Features:** Trending careers carousel, structured career roadmaps (Software Engineering, etc.), Light/Dark toggle, multi-view navigation
   - **Image Slot:** `/images/projects/choozcareer-1.jpg` (graceful styled fallback if missing)
   - **Links:** `liveUrl: ""` | `repoUrl: ""`

#### Additional Projects (Compact Grid)
- **Interactive Web Games (JS, DOM):**
  - Tic Tac Toe
  - Whack-A-Mole
  - Guessing Number Game
- **Utility Apps (JS):**
  - To-Do List App
  - Timer Application

### 3.8 Hackathons & Achievements
- **2nd Place — VCET HackElite 2K25:** IEEE-Sponsored 24-Hour Non-Stop National Level Students' Technical Hackathon (Hardware Edition), Velalar College of Engineering and Technology, Erode (`08–09 Aug 2025`)
- **HackPora 2K25:** Active participant
- **State & District Hackathons:** Tamil Nadu state-level and district-level coding competitions

### 3.9 Life Skills & Experiences (3 Dedicated Cards)
1. **NCC (National Cadet Corps)** — Certificate `'A'` (Grade `'A'`), 2 (TN) Medical Coy NCC, Madurai (Exam 2023, Issued Feb 2024)
2. **NSS Volunteer** — Community service & social welfare activities
3. **Sports — Table Tennis (IPAA)** — Divisional Level Winner (2025–2026) & 2× State-Level Participant (2024–2025, 2025–2026)

### 3.10 Privacy & Redaction Rules (Hard Requirement)
- **NEVER** store, commit, or render: Date of Birth (DOB), College Roll Number, or NCC Regimental Number anywhere in code, metadata, JSON-LD, HTML comments, or assets.
- Phone number (`+91 9677939363`) must be obscured behind an explicit **Reveal Phone** interaction (not printed visibly in default DOM view; copied only on user click or shown after toggle).
- Email address may be displayed cleanly with a **Copy Email** button + toast feedback.

---

## 4. Functional Requirements

### 4.1 Core Sections & Routes
| ID | Route / Section | Must-Have Capabilities |
| --- | --- | --- |
| FR-01 | Sticky Navbar | `Muthu Pandi.` wordmark, section links with IntersectionObserver active spy, Light/Dark theme toggle, `Cmd/Ctrl + K` trigger button, accessible mobile navigation drawer |
| FR-02 | Scroll Progress Bar | Subtle GPU-composited (`scaleX`) top reading/scroll indicator |
| FR-03 | Hero Section | Availability badge, Name, Title, Tagline, framed replaceable portrait with fallback, primary CTA (`View Projects`), secondary CTA (`Hire / Contact`), tertiary CTA (`Resume Download` with safe unavailable state if PDF missing), quick social icon row |
| FR-04 | About & Learning Journey | Short bio + clean vertical timeline (Freshworks STS Software Academy → Diploma CSE 91% → SSLC 83%) |
| FR-05 | What I Do & Tech Stack | 4 Core Focus Area cards + categorized skill chips (Frontend, Backend & Data, Tools & Platforms, Concepts) — zero fake % bars |
| FR-06 | Projects Showcase | Filter controls (`All`, `Featured`, `Games & Utilities` or category tabs), featured cards with graceful image fallback & optional `liveUrl`/`repoUrl` slots, link to case study, compact More Projects grid |
| FR-07 | Case Study Pages (`/projects/[slug]`) | Statically generated detail view for `weatherhub`, `hrms-pro`, `choozcareer`: overview, key features list, stack badges, image preview with fallback, prev/next project navigation, graceful live/repo link slots, back to projects |
| FR-08 | Achievements & Coding Profiles | Elevated spotlight card for VCET HackElite 2K25 (2nd Place) + HackPora 2K25 & State/District cards + 4 coding/profile cards (GitHub, LinkedIn optional row or GitHub + LeetCode + HackerRank + CodeChef as 4-card coding grid) |
| FR-09 | Life Skills & Experiences | 3 dedicated cards: NCC, NSS Volunteer, Table Tennis (IPAA) |
| FR-10 | Freelance Services Strip | 3 crisp offerings: **Responsive Websites**, **Full-Stack Web Apps**, **Dashboards / UI Redesign** + CTA routing to `#contact` |
| FR-11 | Contact & Footer | Copy-email button with toast, click-to-reveal phone button (with optional copy after reveal), LinkedIn, GitHub, Madurai location, client-validated contact form (Name, Email, Subject/Type, Message) with `mailto:` fallback (and optional free-tier endpoint adapter slot such as Web3Forms/Formspree via env var), clean footer with back-to-top link |
| FR-12 | Command Palette (`Cmd/Ctrl + K`) | Accessible modal dialog to jump to sections, open project case studies, toggle theme, copy email, reveal/go to phone section, open verified external profiles; keyboard navigable (`ArrowUp/Down`, `Enter`, `Escape`) |
| FR-13 | System States | Branded `not-found.tsx`, `error.tsx` with reset action, keyboard focus outlines, smooth reduced-motion handling |

### 4.2 SEO, Discoverability & Accessibility
- **FR-14 (SEO):** Next.js Metadata API with page-specific titles/descriptions, OpenGraph & Twitter cards, dynamically or statically generated OG image (`opengraph-image.tsx`), `sitemap.ts`, `robots.ts`, and valid JSON-LD `Person` structured data (strictly excluding phone, DOB, roll number, regimental number).
- **FR-15 (Accessibility — WCAG 2.1 AA):** Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), skip-to-content link, ≥ 4.5:1 contrast for body text (≥ 3:1 large text/UI), `aria-current="true"` on active nav item, focus trap inside Command Palette & Mobile Drawer, keyboard operability, descriptive alt text on real images / `aria-hidden` on decorative SVGs, `prefers-reduced-motion` support.

---

## 5. Non-Functional Requirements

| Category | Target |
| --- | --- |
| **Hosting & Cost** | 100% Free Tier — GitHub + Vercel Hobby (static-first, zero paid add-ons, zero database) |
| **Performance** | Lighthouse targets (desktop & mobile production build): Performance ≥ 95, Accessibility 100, Best Practices ≥ 95, SEO 100 |
| **Core Web Vitals** | LCP < 2.0s, CLS < 0.05, INP < 100ms |
| **Type Safety** | TypeScript `strict: true`, zero `any` leaks, clean ESLint + `next build` |
| **Motion** | GPU-composited properties only (`transform`, `opacity`), subtle durations (150–450ms), full `prefers-reduced-motion` respect |
| **Browser Support** | Latest evergreen Chrome, Edge, Firefox, Safari (desktop & mobile) |
| **Maintainability** | Single config file (`src/data/portfolio.ts`) so updating links, stacks, projects, or images requires editing one file only |

---

## 6. Free-Tier Team & Tooling Workflow

| Tool | Designated Role |
| --- | --- |
| **Antigravity** | Product planning, architecture, phased implementation, browser QA & visual verification |
| **Codex** | Final code review, security/edge-case audit & hard bug resolution only |
| **GitHub Copilot** | Fast autocomplete & small inline edits |
| **GitHub + Vercel Hobby** | Version control, PR/branch history, static-first automated deployment |

---

## 7. Phased Delivery Roadmap

| Phase | Deliverables | Exit Criteria |
| --- | --- | --- |
| **Phase 0 (Current)** | `PROJECT_REQUIREMENTS.md`, `DESIGN_SYSTEM.md`, `ARCHITECTURE.md` | User reviews and approves specs |
| **Phase 1 — Foundation** | Next.js (App Router) + TS strict + Tailwind CSS + Motion setup, fonts, theme tokens, FOUC-free Light/Dark toggle, `src/data/portfolio.ts`, `not-found.tsx`, `error.tsx` | `npm run build` & `tsc --noEmit` green; theme toggle works without flash |
| **Phase 2 — Core Sections** | Sticky Navbar + active spy + mobile drawer, Scroll Progress Bar, Hero (framed photo fallback), About & Timeline, What I Do, Categorized Skills | All above-the-fold & identity sections responsive across 375px–1440px |
| **Phase 3 — Showcase & Credibility** | Projects grid + filter, `/projects/[slug]` case study routes, More Projects compact grid, Achievements spotlight, Coding Profiles, Life Skills cards, Freelance Services strip | Zero dead links; graceful fallbacks for empty URLs & missing images |
| **Phase 4 — Contact & Delight** | Contact section (copy-email toast, click-to-reveal phone, validated form + `mailto:` fallback), Footer, Command Palette (`Cmd/Ctrl + K`), SEO (`sitemap.ts`, `robots.ts`, JSON-LD `Person`, OG image) | Full keyboard nav works; metadata verified in rendered HTML |
| **Phase 5 — QA & Launch Prep** | Antigravity browser QA (Light/Dark, desktop/mobile, reduced motion, console errors), accessibility pass, Lighthouse check, Codex final review checklist, README update for Vercel deployment | Ready to push to GitHub & deploy on Vercel Hobby |

---

## 8. Open Confirmations Before / During Phase 1

These items do **not** block Phase 1 scaffolding, but confirming them will make the final portfolio even stronger:
1. **Exact Tech Stacks:** Please confirm the exact stacks for **HRMS Pro** and **ChoozCareer** whenever ready (currently marked `[TODO: confirm exact stack]` in config).
2. **Profile & Project Images:** Drop `profile.jpg` into `public/images/` and project screenshots into `public/images/projects/` when ready. Until then, tasteful editorial SVG/UI fallbacks render automatically.
3. **Resume PDF:** Drop `muthu-pandi-resume.pdf` into `public/resume/` when ready (or let us know if you want a clean disabled "Coming Soon" button until then).
4. **Contact Form Endpoint (Optional):** Default uses client-side validation + structured `mailto:` handoff (zero signup, 100% free). Optionally, you can later paste a free-tier Web3Forms/Formspree endpoint into an env var for direct in-page submission.
5. **Custom Domain (Optional):** Defaults to `NEXT_PUBLIC_SITE_URL` env var until Vercel assigns a URL.
