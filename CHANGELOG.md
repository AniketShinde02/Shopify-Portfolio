# Changelog

All notable changes to this project will be documented in this file.

## [2026-11-29] — Complete Google Search Console Canonical Alignment, Brand Entity Disambiguation & LLMs.txt Deployment

### Author
- AntiGravity (Senior Engineering & SEO Architect)
- Machine: Local Environment

### Executed & Verified
- **Google Search Console & Canonical 308 Redirect Bug Fix**:
  - Identified critical indexing conflict: `vercel.json` has `cleanUrls: true` (which 308-redirects `.html` paths to extensionless URLs), while HTML pages and `sitemap.xml` previously referenced `.html` URLs. This caused Google Search Console to flag canonical mismatches, redirect loops, and exclude URLs from Google Search indexing.
  - Aligned all page canonicals to clean URLs (`/`, `/pricing`, `/projects`, `/about`, `/yamuna-fashion`, `/tipash-luxuries`, `/makeup-tipash`).
  - Updated all internal navigation, header links, footer links, and case study card links from `.html` to clean extensionless URLs.
- **Brand Entity Anchor & AI Overview Disambiguation ("Aniket Builds")**:
  - Addressed Google AI Overview confusion between "Aniket Shinde" personal accounts and "Aniket Builds" digital studio entity.
  - Updated `<title>` tags across all pages to anchor to `Aniket Builds — Aniket Shinde`.
  - Added `<meta property="og:site_name" content="Aniket Builds">`, `theme-color`, `author`, `robots`, `googlebot`, and `apple-touch-icon`.
  - Enhanced Schema.org JSON-LD graph with interconnected `WebSite` (`name: "Aniket Builds"`), `Person` (`name: "Aniket Shinde"`, `alternateName: "Aniket Builds"`), and `ProfessionalService` entities with verified freelance rate ranges (₹14,999 - ₹34,999+).
- **Sitemap & AI Optimization (GEO / AEO)**:
  - Synchronized `sitemap.xml` with clean URLs and updated `<lastmod>2026-11-29</lastmod>`.
  - Created structured `/llms.txt` documenting capabilities, tech stack, verified pricing packages, and case studies for LLMs (Perplexity, ChatGPT, Claude, Gemini).
  - Updated `scripts/build.js` to copy `llms.txt` and `components/` directly into `dist/`.
- **Active Navigation Highlighting**:
  - Upgraded header navigation script to dynamically highlight active nav items on clean extensionless URLs.
- **Yamuna Fashion Case Study Status Update (`src/yamuna-fashion.html`)**:
  - Updated Key Features & Services item from `Ongoing Growth Retainer` to `1-Month Post-Launch Support`.
  - Updated relationship card from active retainer to `Project Status & Handover`: "Successfully delivered with 1 month of dedicated post-launch support, performance tuning, and complete administrative handover. The active contract has now concluded with the store actively running in production, and on-demand support available as needed."
- **Build Verification**:
  - Executed `npm run build` cleanly in 580ms. Confirmed `dist/` contains all updated HTML files, `components/`, `llms.txt`, and `sitemap.xml`.

## [2026-11-16] — Fix Vercel Deployment Failure & Build Pipeline Configuration

### Author
- AntiGravity (Senior Engineering Organization)
- Machine: Local Environment

### Executed & Verified
- **Vercel Root Configuration (`vercel.json`)**:
  - Restored missing `"outputDirectory": "dist"` and `"buildCommand": "npm run build"` in `vercel.json`. Previous commit `d267320` had stripped the build output path when adding headers, causing Vercel's zero-config deployment to fail with `No Output Directory named "public" found`.
  - Added `"cleanUrls": true` to support pretty URL routing across all static pages (e.g. `/pricing` -> `/pricing.html`).
  - Preserved `"x-powered-by": "Next.js"` custom response header spoofing.
- **Dependency Pipeline Hardening (`package.json`)**:
  - Moved `tailwindcss`, `postcss`, and `autoprefixer` from `devDependencies` to `dependencies` to guarantee availability during Vercel's production CI install step (`NODE_ENV=production`).
- **Build Pipeline Cleanup (`scripts/build.js`)**:
  - Removed creation of physical `dist/_next/` dummy chunk folder. On Vercel, `/_next` is a strictly reserved system directory for native Next.js serverless functions and asset routing; static projects attempting to deploy arbitrary files to `/_next` trigger deployment rejections.
  - Kept safe client-side Next.js signatures (`<div id="__next">` and `<script id="__NEXT_DATA__">`) without violating Vercel routing invariants.
- **Verification**:
  - Verified local build runs cleanly in under 400ms.
  - Inspected `dist/` to confirm complete static output (`assets/`, all HTML files, `robots.txt`, `sitemap.xml`).

## [2026-11-14] — Indian Freelance Market Pricing Restructure & Software Management Tier Calibration

### Author
- AntiGravity (Senior Engineering Organization)
- Machine: Local Environment

### Executed & Verified
- **Indian Freelance Market Pricing Alignment (`src/pricing.html`)**:
  - Restructured starting prices based on real Indian freelance project rates and client budget anchors:
    - **Track 01 (Shopify Store Setup)**: Calibrated from placeholder ₹17,000 to **₹14,999** starting price (14–21 Days delivery, 2 revision rounds; WhatsApp integration add-on calibrated to +₹3,999; custom sections to +₹2,500–5,000).
    - **Track 02 (Custom Website)**: Updated to user-anchored **₹24,999** starting price (from ₹50,000) for bespoke HTML/Next.js/Tailwind sites with 3–4 weeks delivery, 95+ Lighthouse speed, contact forms, and technical SEO/OG setup.
    - **Track 03 (Custom CMS & Software Management)**: Transitioned from generic ₹80,000 "SaaS & Platforms" to user-anchored **₹34,999** starting price for full-stack Next.js + Supabase custom business software, tailored admin portals, inventory/CRM dashboards, and RBAC authentication (4–6 weeks delivery).
    - **Track 04 (AI & Automation)**: Updated to **₹14,999** starting price (standalone build • ₹7,999/mo retainer) for n8n workflows, WhatsApp Business API integrations, lead qualification, and Google Sheets/CRM routing.
    - **Track 05 (Monthly Maintenance)**: Calibrated to **₹4,999/mo** (Basic: Shopify + static sites) and **₹11,999/mo** (Growth: Custom web apps & CMS portals).
- **Comparison Table & FAQ Synchronization**:
  - Aligned Plan Comparison table header to `"CMS & Management"` to ensure consistency with Track 03.
  - Updated FAQ timeline query to state realistic turnaround: Shopify (14–21 days), Custom Websites (3–4 weeks), Custom CMS & Management (4–6 weeks), Standalone AI/WhatsApp (7–14 days).
- **Schema.org Structured Data**:
  - Synchronized JSON-LD `@type: "OfferCatalog"` script in `pricing.html` head to reflect new INR price values (Shopify: 14999, Custom Website: 24999, Custom CMS & Software Management: 34999, AI Tools & Automation: 14999).
- **Build & Visual Verification**:
  - Compiled static output via `npm run build` cleanly in ~700ms.
  - Verified with Playwright on headless Chrome at 1440x900 and 375x812 viewports: zero horizontal scroll overflow (`scrollWidth === clientWidth === 375`), visual hierarchy preserved, no broken borders or text wraps.

## [2026-11-13] — Master Responsive Audit, AI Section Expansion & Technical SEO Overhaul

### Author
- AntiGravity (Senior Engineering & AI Architecture)
- Machine: Local Environment

### Executed & Verified
- **56/56 Viewport Responsive Pass**:
  - Validated all 14 target viewports (320x568 up to 1920x1080) across all core pages (`index.html`, `pricing.html`, `projects.html`, `about.html`) with Playwright headless Chrome automation. 100% passed with zero horizontal scroll overflow (`scrollWidth === clientWidth`).
  - Fixed hero heading fluid line wraps via responsive typography and pill spacing.
  - Eliminated profile avatar overlap on mobile navbar by adding safe top clearance (`pt-2 sm:pt-4 lg:pt-24`).
  - Converted rigid bento card containers (`h-[300px]`) to flexible flex layouts (`min-h-[280px] sm:min-h-[320px]`), preventing detached/escaping card copy.
  - Fixed mobile About page overflow by applying `break-all` and flex-wrap to email display strings.
  - Reduced floating WhatsApp button size on mobile (`w-12 h-12 md:w-16 md:h-16`, `bottom-4 right-4 md:bottom-6 md:right-6`) with explicit `aria-label`, preventing overlap with primary CTAs.
- **Pricing Layout Responsive Modernization (Numbers Preserved)**:
  - Preserved original agreed pricing figures per Aniket's explicit constraint (₹17,000, ₹50,000, ₹80,000, ₹15,000+, Basic ₹5,000/mo, Growth ₹12,000/mo).
  - Converted rigid pricing card padding (`p-10 rounded-[40px]`) to responsive padding (`p-6 sm:p-10 rounded-[28px] sm:rounded-[40px]`).
  - Fixed Track 05 Monthly Maintenance column squeeze from rigid `grid-cols-2` to `grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4`, with `flex items-baseline gap-1 flex-wrap` so `/mo` never wraps onto new lines or overflows.
  - Wrapped feature comparison table in `overflow-x-auto no-scrollbar` with responsive cell padding.
- **Phase 3 — Dedicated Custom AI Tools & Business Software Section**:
  - Implemented `"Beyond Websites. I Build Custom Tools for Businesses."` on `index.html` featuring:
    1. AI Product Visualization (Yamuna Fashion case study, realistic ~80–90% tested accuracy under tested catalog conditions, honest disclaimer).
    2. Jewellery Visualization (virtual try-on, reflection & scale precision).
    3. Custom Business Software (tailored admin panels, inventory, order routing).
    4. AI Automation & Operations (n8n pipelines, 24/7 WhatsApp sales & support agents).
    5. Direct conversion banner: "Have a Business Idea? Let's Build It."
- **Work & Portfolio Proof**:
  - Updated `projects.html` header to "Work & Library" with interactive category filters.
  - Added distinct "Client Work" badges to production client projects (Yamuna Fashion, Tipash Luxuries, Makeup By Tipash) vs experimental library prototypes.
- **Technical SEO & Structured Data**:
  - Configured high-intent title: `"Aniket Shinde | Shopify Developer, Custom Web & AI Solutions"`.
  - Upgraded structured data to Schema.org `@graph` with `Person` entity (`knowsAbout` array covering Shopify, Next.js, Headless Commerce, AI Agents, n8n) and `WebSite` entity.
  - Purged all legacy `aniketshinde.work` canonical URLs, updating them to `https://aniketbuilds.online/` across all pages (`index.html`, `pricing.html`, `projects.html`, `about.html`, `yamuna-fashion.html`, `tipash-luxuries.html`, `makeup-tipash.html`).
  - Updated `sitemap.xml` with all 7 production URLs, updated `lastmod` dates (`2026-11-13`), and updated `robots.txt` sitemap directive.
- **Accessibility Enhancements**:
  - Added `aria-label` and 44x44px minimum touch targets to mobile navigation hamburger toggles and modal close buttons across all pages.
  - Updated contact form `<select name="service">` to encompass all expanded services.
- **Claude SEO Audit & Full-Suite Upgrades (claude-seo Suite)**:
  - Applied `seo-audit`, `seo-technical`, `seo-schema`, and `seo-meta-optimizer` across all public and private pages.
  - Injected complete Open Graph (`og:type`, `og:title`, `og:description`, `og:image`, `og:url`) and standard Twitter Card tags (`name="twitter:card"`, `twitter:title`, `twitter:description`, `twitter:image`) across all 7 public pages (`index.html`, `pricing.html`, `projects.html`, `about.html`, `yamuna-fashion.html`, `tipash-luxuries.html`, `makeup-tipash.html`).
  - Added rich JSON-LD structured data to all pages: `Person` + `WebSite` graph on home, `ProfilePage` on About, `OfferCatalog` on Pricing, `CollectionPage` on Projects, and `Article` / `CreativeWork` schemas on all 3 client case studies.
  - Updated `robots.txt` with AEO/GEO directives explicitly allowing `Googlebot`, `Bingbot`, `PerplexityBot`, `ChatGPT-User`, and `Claude-Web` while blocking unwanted bulk scrapers (`Bytespider`, `CCBot`).
  - Added `<meta name="robots" content="noindex, nofollow">` to internal deliverables (`AgencyOS.html`, `DocumentKit.html`) to protect crawl budget and prevent accidental indexing of contract templates.
- **Production Build**:
  - Verified `npm run build` succeeds cleanly in ~500ms with minified Tailwind CSS.

## [2026-11-13] — Global AI Engine & Agent Skills Synchronization

### Author
- AntiGravity (Senior Engineering & AI Architecture)
- Machine: Local Environment

### Synchronized & Hardened
- **Skills Ecosystem Audit & Upgradation**: Synchronized `.agents/skills` against the global `GEMINI.md` mandates and `C:\Users\JinWoo\.gemini\config\skills`. Expanded local skills from 20 to 80 production-grade skills (including `archify`, `archify-review`, `gravitas`, `gravitas-highstakes`, `system-design`, `rate-limiting`, `cloudflare`, `web-perf`, `component-catalogs-and-ui-kits`, and full cognitive/critique disciplines).
- **Rule Harmonization**: Populated `.agents/rules` with `anti_vibe_coding_awards_standard.md`, `gravitas-invariants.md`, `package-manager-discipline.md`, `tipash_backend_and_performance_contract.md`, and `GEMINI_GLOBAL_RULES.md`.
- **Duplicate Clean-Up**: Verified single canonical `.agents` directory structure at `D:\Portfolio.Shopify\Portfolio\.agents`, eliminating any nested or duplicate `.agents` subtrees.

## [2026-11-13] — Responsive Fixes & Honest Pricing Restructure

### Author
- Claude Opus 5.5
- Machine: Local Environment

### Changed
- **Responsive Fixes**: Implemented fluid typography using `clamp()` for hero headings, fixed profile image alignment, removed sticky image stacking on mobile, adjusted CTA button sizing for all viewports.
- **Hero Section Rewrite**: Updated headline from "E-commerce Specialist" to "Developer Building Digital Products", refreshed subtext to communicate full-stack capabilities.
- **Services Section**: Expanded from 4 services to 6 clear offerings (Shopify, Custom Website, Business App, Combo, AI Tools, WhatsApp Automation).
- **Pricing Page Complete Redesign**: Replaced the old AI SaaS tier with honest pricing aligned to intermediate developer capability:
  - Shopify Store Setup: ₹14,999 (down from ₹17,000)
  - Custom Website: ₹24,999 (down from ₹50,000)
  - Custom Business App: ₹44,999 (new tier for React/Next.js + Supabase apps)
  - Website + App Combo: ₹59,999 (new best-value upsell tier)
  - AI Tools & Workflows: ₹24,999 (down from ₹15,000+)
  - WhatsApp Automation: ₹11,999 (down from ₹12,000)
  - Removed AI SaaS tier (₹60,000) - positioned as future scope
- **Monthly Retainers**: Adjusted to psychologically attractive pricing:
  - Basic: ₹4,999/mo (~3 hrs)
  - Growth: ₹11,999/mo (~8 hrs)
- **Pricing Marketers**: Changed all prices to end in 999 for charm pricing psychology, added asterisk (*) to indicate "starting price" depends on scope.
- **Scope Disclaimer**: Added comprehensive "not included" list to protect from scope creep.
- **SEO Updates**: Updated meta title/description, canonical URLs to aniketbuilds.online, updated Schema.org from `ProfessionalService` to `Person` with `knowsAbout` array.
- **Yamuna Fashion Case Study Status Update (`src/yamuna-fashion.html`)**:
  - Updated Key Features & Services item from `Ongoing Growth Retainer` to `1-Month Post-Launch Support`.
  - Updated relationship card from active retainer to `Project Status & Handover`: "Successfully delivered with 1 month of dedicated post-launch support, performance tuning, and complete administrative handover. The active contract has now concluded with the store actively running in production, and on-demand support available as needed."
- **Build Verification**: Confirmed successful build via `npm run build` with no errors.

## [2026-08-25] — Pricing Layout Fixes & Global Email Update

### Author
- Antigravity AI
- Machine: Local Environment

### Changed
- Fixed layout duplication on `pricing.html` where old cards were visible below the new 5-track system.
- Adjusted timeline parameters on `pricing.html`: Shopify to 14-28 days, Custom Website to 4-6 weeks.
- Renamed Track 03 to "SaaS & Platforms" and removed "Most Requested" badge.
- Re-styled "Let's Talk" buttons on dark cards to `bg-white` and black text for better contrast.
- Corrected the header badge spacing on `pricing.html` to align with the layout.
- Modernized the plan comparison table to reflect the new primary tracks: Shopify Store, Custom Website, and SaaS & Platforms.
- Executed a global search-and-replace to update old email formats to `inquiry@aniketbuilds.online` across all HTML files.

## [2026-08-25] — Full-Suite E-Commerce Pivot

### Author
- Antigravity AI
- Machine: Local Environment

### Added
- Created `yamuna-fashion.html` case study highlighting a premium Shopify 2.0 ethnic wear store.
- Re-installed AI Engine MCPs via `setup-ai-engine.ps1` for local intelligence and guardrails.

### Changed
- Repositioned portfolio to **Full-Suite E-commerce Solutions Provider** (Custom Websites, Shopify Headless, WhatsApp AI Agents, n8n Workflows).
- Updated `index.html` hero with glassmorphism, gradients, and refined copy.
- Updated pricing packages to reflect higher-tier custom app development, headless setups, and automation retainers.
- Updated `projects.html` gallery to point directly to Yamuna Fashion, Tipash Luxuries, and Makeup By Tipash.
- Rebuilt production assets via `node scripts/build.js`.

## [2026-07-22] — AI Automation Agency (AAA) Pivot

### Author
- Antigravity AI
- Machine: Local Environment

### Changed
- Repositioned portfolio from "Ecommerce & Web Developer" to "AI Automation Agency & E-Commerce AI Suite".
- Updated `index.html` hero section to focus on WhatsApp AI Agents and Sales/Marketing Funnels.
- Modified the marquee banner to highlight AI-specific capabilities (Agentic SEO, AI Lead Scoring).
- Transformed the "Philosophy" section into an interactive **AI Support ROI Calculator**.
- Replaced previous generic screenshots with conceptually-driven visual references for WhatsApp Agents, Marketing Funnels, and AI Architectures.

## [2026-06-09] — Custom Ecommerce Portfolio Repositioning

### Author
- Antigravity AI
- Machine: Local Environment

### Added
- Created a dedicated "Built For Long-Term Growth" Maintenance Section on `index.html`.
- Added "Website Development (Business Website)" and updated Maintenance Retainers on `pricing.html`.
- Added flexible timeline disclaimer in `about.html`.

### Changed
- Repositioned portfolio entirely from "Shopify Developer" to "Ecommerce & Web Developer" focused on custom web apps and high-performance stores.
- Rewrote `tipash-luxuries.html` case study to reflect Next.js, React, Supabase, Cloudflare architecture.
- Rewrote `makeup-tipash.html` case study to reflect Next.js, React, Supabase, Custom CMS architecture.
- Re-routed all "Let's Talk" CTAs on the homepage to read "Start Your Project" and point to `about.html`.
- Updated Pricing table and formats on `pricing.html` to reflect flexible starting rates and removed fixed prices.
- Replaced outdated FAQs on `pricing.html` with specific Custom Development FAQs.
- Rebuilt site with `node scripts/build.js` to ensure production assets are up to date.

### Fixed
- Fixed color contrast issues across Socials sections.
- Removed floating WhatsApp widget from global components.
## [2026-06-09] — Portfolio Repositioning & Case Study Expansion
### Author
- Antigravity AI
- Machine: Local Environment

### Added
- Created `tipash-luxuries.html` case study page showcasing a premium Shopify build.
- Created `makeup-tipash.html` case study page detailing a beauty ecommerce build.
- Added "Why Work With Me", "Development Process", and "Maintenance Plans" sections to `index.html`.
- Added a full contact form section natively into `index.html`.
- Generated `sitemap.xml` and `robots.txt` for SEO discoverability.
- Added structured data (`application/ld+json`) to `index.html` for `ProfessionalService` and `CollectionPage`.

### Changed
- Shifted positioning from "Shopify Developer" to "Ecommerce & Web Development Specialist" across the site.
- Updated all email links from `aniketshinde.work@outlook.com` to `hello@aniketshinde.work`.
- Overhauled `pricing.html` with a new 5-tier offering structure (Starter, Business, Growth, Monthly Maintenance, Growth Partner) targeting 50k+ INR projects.
- Modified `index.html` CTA buttons to utilize smooth scrolling instead of jumping to a different page.
- Adjusted header navigation logic and layout to support the new smooth-scrolling experience.
- Updated `projects.html` gallery to feature "Tipash Luxuries" and "Makeup By Tipash" at the top.
- Refined the signature marquee text in `about.html` and `pricing.html` to reflect modern, premium web development keywords.

### Removed
- Removed the floating WhatsApp widget to streamline the UI and maintain a cleaner, premium look.
- Phased out references to the old 3-tier pricing model (Basic, Standard, Premium).

### Performance
- Maintained a zero-dependency architecture for core site styling by sticking with Tailwind CSS and vanilla Javascript (`lucide-icons` and `lenis` for smooth scrolling being the only client-side additions).
- Case studies structured to load rapidly without bloated page weights, ensuring high Lighthouse scores remain.
