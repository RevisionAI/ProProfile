# Portfolio Conversion & Analytics Enhancement - Brownfield PRD

**Project:** Edward Hinson Portfolio V3 - Phase 2 Enhancement
**Version:** 1.0
**Date:** November 18, 2025
**Author:** John (Product Manager)
**Status:** Draft - Ready for Development

---

## 1. Intro Project Analysis and Context

### Analysis Source

✅ **IDE-based fresh analysis** + **Business Analyst project brief** at `docs/brief.md`

### Existing Project Overview

#### Current Project State

Edward Hinson's personal portfolio website is a sophisticated React-based Single Page Application showcasing AI transformation expertise through live demonstrations and comprehensive content.

**Current Capabilities:**
- **Dual AI Interfaces:**
  - Text-based chatbot powered by Google Gemini 1.5 Flash
  - Speech-to-speech voice agent using Google Live API (Gemini 2.0 Flash Live)
- **7 Main Routes:** Home, Experience, Education, Skills, Portfolio, Contact, Case Study (dynamic)
- **Visual Features:** Spline 3D visualization, custom cursor, gradient animations
- **Content:** 20+ years professional experience, 50+ AI projects, comprehensive resume data
- **Tech Stack:** React 18.3.1, TypeScript 5.5.3, Vite 5.4.2, Tailwind CSS 3.4.1
- **Current Integrations:** Google AI APIs, Formspree (contact form), Spline

**Primary Purpose:**
Professional portfolio and resume showcase for AI transformation consultant, demonstrating technical sophistication through interactive AI features.

### Available Documentation Analysis

**Document-project analysis:** Not previously run
**Business Analyst brief:** ✅ Available at `docs/brief.md` (comprehensive market analysis, user research, MVP scope)

**Available Documentation:**
- ✅ Tech Stack Documentation (via code analysis)
- ✅ Source Tree/Architecture (analyzed by Business Analyst)
- ⚠️ Coding Standards (partial - TypeScript strict mode, ESLint configured)
- ✅ API Documentation (Google AI integrations documented in `liveapi.md`, `realtime.md`)
- ❌ External API Documentation (minimal beyond voice migration docs)
- ❌ UX/UI Guidelines (no formal documentation)
- ❌ Technical Debt Documentation (none identified)
- ✅ Other: Project brief with market research, competitive analysis, user personas

### Enhancement Scope Definition

**Enhancement Type:**
- ✅ **New Feature Addition** (ROI calculator, lead magnets, email capture, analytics)
- ✅ **Major Feature Modification** (enhanced case studies, strategic CTAs)
- ✅ **Integration with New Systems** (GA4, email service, lead magnet delivery)
- ✅ **Performance/Scalability Improvements** (optimization for <2.5s load time)
- ⚠️ **UI/UX Overhaul** (partial - new components, maintained design system)

**Enhancement Description:**

Transform the portfolio from a passive technical showcase into an active lead generation and qualification system by adding conversion mechanisms (ROI calculator, lead magnets, strategic CTAs), email capture and nurture infrastructure, analytics tracking, performance optimization, and SEO enhancements—all while maintaining existing AI features and visual sophistication.

**Impact Assessment:**
- ✅ **Moderate Impact** (some existing code changes)
- New components and routes will be added
- Existing components will receive CTA injections and analytics tracking
- No breaking changes to core AI features or routing
- Additive architecture approach minimizes risk

### Goals and Background Context

**Goals:**
- Increase qualified lead volume by 200% within 6 months
- Achieve 15-20% email capture rate from site visitors
- Establish measurable conversion funnel with 5-8% visitor-to-lead conversion
- Reduce bounce rate from estimated 70-85% to <50%
- Build foundation for content marketing and SEO authority
- Maintain existing technical sophistication and AI differentiation
- Enable data-driven optimization through comprehensive analytics

**Background Context:**

The current portfolio successfully demonstrates Edward's technical expertise through cutting-edge AI implementations (speech-to-speech voice, text chat, 3D visualization) and comprehensive content documentation. However, it functions primarily as a resume rather than a sales tool, lacking conversion mechanisms beyond a single contact form.

The target market—enterprise technology leaders and business unit decision-makers—requires both technical credibility validation AND clear business value articulation. They conduct asynchronous research, seek ROI evidence, and need efficient qualification mechanisms before committing time to discovery calls.

This enhancement addresses the gap between technical demonstration and business conversion by adding strategic lead capture points, interactive value-delivery tools (ROI calculator), enhanced storytelling (case studies with metrics), and measurement infrastructure (GA4) to optimize the funnel. The investment leverages the already-solid technical foundation to maximize conversion ROI without requiring architectural rewrites.

### Change Log

| Change | Date | Version | Description | Author |
|--------|------|---------|-------------|--------|
| Initial PRD Creation | 2025-11-18 | 1.0 | Brownfield enhancement PRD for Phase 2 conversion optimization | John (PM) |

---

## 2. Requirements

### Functional Requirements

**FR1:** The portfolio SHALL implement an interactive ROI Calculator accessible via dedicated route (`/roi-calculator`) and embedded on the homepage, allowing visitors to input company size, current automation level, and target use cases to receive estimated FTE savings, cost reduction, and implementation timeline.

**FR2:** The ROI Calculator SHALL capture user email addresses before displaying full results and SHALL trigger automated PDF report delivery via email service integration.

**FR3:** The portfolio SHALL display enhanced case studies in narrative format (Challenge → Solution → Implementation → Results) with quantified outcomes, client testimonials, technology stack details, and architecture highlights for minimum 3 flagship projects.

**FR4:** The portfolio SHALL provide a downloadable "AI Readiness Assessment" guide (15-20 page PDF) as a gated lead magnet requiring email capture with automated delivery.

**FR5:** The portfolio SHALL implement strategic context-aware CTAs throughout the experience including: homepage hero CTA, section-specific CTAs (e.g., "Calculate Your AI ROI" on Portfolio page), sticky footer CTA bar on mobile, and exit-intent popup.

**FR6:** The portfolio SHALL integrate email capture forms in header, footer, and dedicated homepage section with newsletter signup and automated 3-email welcome sequence.

**FR7:** The portfolio SHALL integrate Google Analytics 4 with custom event tracking for: CTA clicks, tool usage (ROI calculator, voice agent, chatbot), form submissions, downloads, page views, and user flow analysis.

**FR8:** The portfolio SHALL implement comprehensive SEO optimization including meta tags (title, description, Open Graph, Twitter Cards) for all pages, Schema.org markup (Person, Organization, Service, Article), XML sitemap, and robots.txt.

**FR9:** The portfolio SHALL maintain all existing functionality including dual AI interfaces (voice agent + text chatbot), 3D visualization, navigation, and content pages without regression.

**FR10:** The portfolio SHALL provide conversion funnel tracking from Landing → Engagement → Lead Capture → Contact with measurable KPIs accessible via GA4.

### Non-Functional Requirements

**NFR1:** The portfolio SHALL achieve Largest Contentful Paint (LCP) <2.5s, First Input Delay (FID) <100ms, and Cumulative Layout Shift (CLS) <0.1 across all major pages.

**NFR2:** The portfolio SHALL achieve Lighthouse Performance score >90 on desktop and mobile.

**NFR3:** The portfolio SHALL implement image optimization (WebP format, lazy loading, responsive images) and code splitting/lazy loading for routes and components.

**NFR4:** The portfolio SHALL maintain mobile responsiveness across all new features with breakpoint testing on iOS Safari 14+, Chrome Android 90+, and modern desktop browsers (Chrome 90+, Safari 14+, Firefox 88+, Edge 90+).

**NFR5:** The portfolio SHALL implement client-side and server-side form validation for all input fields to prevent invalid submissions and security vulnerabilities.

**NFR6:** The portfolio SHALL protect API keys via environment variables and NEVER expose sensitive credentials in client-side code.

**NFR7:** The portfolio SHALL implement GDPR compliance mechanisms including cookie consent banner, privacy policy updates, and explicit email opt-in language.

**NFR8:** The portfolio SHALL maintain page weight <2MB total per page through optimization techniques.

**NFR9:** The portfolio SHALL implement error handling and user feedback for all form submissions, email delivery, and API integrations.

**NFR10:** The portfolio SHALL maintain cross-browser compatibility verified across Chrome, Safari, Firefox, and Edge with zero critical bugs.

### Compatibility Requirements

**CR1: Existing API Compatibility** - All existing Google AI API integrations (Gemini 1.5 Flash for text chat, Gemini 2.0 Flash Live for voice agent) SHALL remain functional without modification to core logic; new analytics events may be added non-invasively.

**CR2: Database Schema Compatibility** - N/A (no database currently exists; new email service integration will use external API without local schema requirements).

**CR3: UI/UX Consistency** - All new components SHALL adhere to existing design system including Tailwind CSS utility classes, gradient color schemes (black background with yellow/orange accents), typography patterns, animation styles, and responsive breakpoints to ensure visual cohesion.

**CR4: Integration Compatibility** - New integrations (GA4, email service, form backend) SHALL operate independently without interfering with existing Formspree contact form, Google AI APIs, or Spline 3D visualization; environment variable namespace SHALL prevent conflicts.

---

## 3. User Interface Enhancement Goals

### Integration with Existing UI

**Design System Adherence:**

All new UI components will maintain the existing visual language established in the current portfolio:

- **Color Palette:** Black (#000000) backgrounds with gradient accent overlays using yellow/orange tones (`from-yellow-400 via-orange-500 to-red-600` patterns)
- **Typography:** Existing sans-serif font stack with gradient text effects on headings (`bg-gradient-to-r bg-clip-text text-transparent`)
- **Component Architecture:** Follow existing pattern of page-level components in `src/pages/` and reusable components in `src/components/`
- **Tailwind Utilities:** Continue using Tailwind CSS 3.4.1 utility classes for all styling (no CSS modules or styled-components)
- **Animation Patterns:** Maintain consistency with existing transitions (hover states, fade-ins, smooth scrolling)
- **Spacing & Layout:** Follow established spacing scale (padding, margins) and responsive grid patterns
- **Interactive Elements:** Buttons, forms, and links should match existing hover/focus states and accessibility patterns (ARIA labels, focus visible)

**Component Library Consistency:**

New components will follow the architectural patterns seen in existing components like `VoiceAgentChat.tsx` and `Footer.tsx`:
- TypeScript with explicit typing
- Functional components with hooks
- Clear separation of concerns (UI, logic, state)
- Props interfaces defined at component level
- Error boundary patterns for resilience

### Modified/New Screens and Views

**New Routes:**
1. **`/roi-calculator`** - Dedicated ROI Calculator page with multi-step form
2. **`/resources`** - Resources hub for lead magnets, blog posts (future), downloads
3. **`/newsletter`** - Newsletter archive and signup page (optional, may be embedded only)

**Modified Routes:**
1. **`/` (HomePage)** - Add:
   - Newsletter signup section
   - Strategic CTA placements (hero CTA, section CTAs)
   - Exit-intent popup component
   - Embedded ROI calculator teaser

2. **`/portfolio` (PortfolioPage)** - Add:
   - Context-aware CTA ("Calculate Your AI ROI")
   - Enhanced filtering/sorting controls
   - Link to detailed case studies

3. **`/case-study/:id` (CaseStudyPage)** - Enhance:
   - Narrative structure sections (Challenge, Solution, Implementation, Results)
   - Metrics visualization components
   - Testimonial cards
   - Technology stack badges
   - Related case studies recommendations
   - Strategic CTA at end

4. **`/contact` (ContactPage)** - Enhance:
   - Multi-CTA options (Book Call, Download Guide, Subscribe)
   - Lead source tracking integration
   - Thank you state with next steps

**New Components:**
1. **`ROICalculator.tsx`** - Multi-step calculator with form, results display, email capture
2. **`LeadMagnetDownload.tsx`** - Gated download component with email form
3. **`NewsletterSignup.tsx`** - Reusable newsletter form (header, footer, inline variants)
4. **`CTAButton.tsx`** - Reusable CTA component with analytics tracking
5. **`ExitIntentPopup.tsx`** - Modal for exit-intent lead capture
6. **`StickyFooterCTA.tsx`** - Mobile sticky CTA bar
7. **`CaseStudyEnhanced.tsx`** - Enhanced case study layout component
8. **`MetricsCard.tsx`** - Reusable component for displaying quantified outcomes
9. **`TestimonialCard.tsx`** - Client testimonial display component
10. **`CookieConsent.tsx`** - GDPR cookie consent banner

**Modified Components:**
1. **`App.tsx`** - Add new routes, GA4 integration, cookie consent
2. **`Footer.tsx`** - Add newsletter signup, enhance links
3. **`VoiceAgentChat.tsx`** - Add analytics event tracking (non-invasive)

### UI Consistency Requirements

**UCR1:** All new form inputs SHALL use consistent styling with the existing Formspree contact form including border styles, focus states, placeholder colors, and error state presentation.

**UCR2:** All new CTA buttons SHALL maintain the existing gradient button style with hover animations and shall include consistent sizing (primary, secondary, tertiary variants).

**UCR3:** All new text content SHALL follow the existing heading hierarchy (h1, h2, h3) with gradient text effects applied consistently to match homepage and section headings.

**UCR4:** All new components SHALL implement responsive breakpoints matching existing patterns (sm: 640px, md: 768px, lg: 1024px) with mobile-first approach.

**UCR5:** All new interactive elements SHALL include accessibility attributes (ARIA labels, roles, keyboard navigation) consistent with existing implementation (skip links, screen reader text).

**UCR6:** All new modals/popups SHALL use consistent overlay styling (backdrop blur, dark overlay with transparency) and animation patterns (fade-in, slide-up).

**UCR7:** All new card components (case studies, testimonials, metrics) SHALL use consistent shadow, border-radius, and hover elevation effects matching existing portfolio cards.

**UCR8:** All analytics tracking SHALL be implemented non-invasively without visible UI changes to existing components (event listeners added, no DOM restructuring).

---

## 4. Technical Constraints and Integration Requirements

### Existing Technology Stack

**Languages:**
- TypeScript 5.5.3 (strict mode enabled)
- JavaScript (ES2020 target)
- CSS (via Tailwind utilities)

**Frameworks:**
- React 18.3.1 (with React DOM 18.3.1)
- React Router DOM 7.1.1 (client-side routing)
- Vite 5.4.2 (build tool and dev server)
- Tailwind CSS 3.4.1 (styling framework)
- PostCSS 8.4.35 with Autoprefixer 10.4.18

**Key Libraries:**
- @google/genai ^1.4.0 (Google Live API - speech-to-speech)
- @google/generative-ai ^0.24.1 (Google Generative AI - text chat)
- @splinetool/react-spline ^4.0.0 (3D visualization)
- lucide-react ^0.344.0 (icon library)

**Database:**
- None (stateless client-side application)

**Infrastructure:**
- Hosting: Likely Vercel or Netlify (Vite-optimized)
- CDN: Built-in with hosting provider
- Environment Variables: Via Vite (`import.meta.env`)
- Current integrations: Formspree (contact form), Google AI APIs

**External Dependencies:**
- Google AI APIs (Gemini models)
- Formspree API (form backend)
- Spline (3D scene hosting)

**Version Constraints:**
- Node.js: Modern LTS (likely 18+ based on package.json)
- Package manager: npm (based on package-lock.json presence)

### Integration Approach

**Database Integration Strategy:**
N/A - No database required. Email captures will be sent directly to email service API (Mailchimp/ConvertKit/SendGrid). Lead data stored in email service platform, not locally.

**API Integration Strategy:**

*Email Service Integration:*
- Select provider: Mailchimp, ConvertKit, or SendGrid
- Client-side API calls via serverless function proxy (Vercel/Netlify functions) to protect API keys
- Endpoints: `/api/subscribe` (newsletter), `/api/lead-magnet` (gated download with email)
- Welcome sequence triggered via email service automation (3-email drip)

*Google Analytics 4 Integration:*
- Client-side Google tag (`gtag.js`) loaded via script tag in `index.html`
- Custom event tracking via `gtag('event', ...)` calls
- Events: `cta_click`, `roi_calculator_start`, `roi_calculator_complete`, `lead_magnet_download`, `newsletter_signup`, `voice_agent_start`, `chatbot_interaction`
- Conversion funnel configuration in GA4 dashboard (not code-level)

*Form Backend Integration:*
- Continue using Formspree for contact form (no changes)
- Add new Formspree endpoints or migrate to custom serverless functions if email service offers form handling
- All form submissions validated client-side (React Hook Form) and server-side (Formspree/serverless function)

*Lead Magnet Delivery:*
- Option 1: Email service API sends automated email with PDF attachment link
- Option 2: Serverless function generates signed URL for PDF download from `/public/downloads/` and emails link
- PDF stored in `/public/downloads/ai-readiness-assessment.pdf`

**Frontend Integration Strategy:**

- New components integrated into existing React app structure (`src/components/`, `src/pages/`)
- New routes added to `App.tsx` router configuration
- Analytics utility module created (`src/lib/analytics.ts`) with typed helper functions for GA4 events
- Email service utility module created (`src/lib/email.ts`) for API calls
- Form validation utility (`src/lib/validation.ts`) with shared schemas
- Environment variables for API keys: `VITE_GA4_MEASUREMENT_ID`, `VITE_EMAIL_SERVICE_API_KEY`, `VITE_EMAIL_SERVICE_LIST_ID`

**Testing Integration Strategy:**

- Manual testing for MVP (no automated test suite currently exists)
- Lighthouse CI for performance regression testing (can be added to build pipeline)
- Cross-browser testing: BrowserStack or manual testing on Chrome, Safari, Firefox, Edge
- Email delivery testing: Test accounts + email service preview/testing features
- Analytics validation: GA4 DebugView for event verification

### Code Organization and Standards

**File Structure Approach:**

```
src/
├── components/
│   ├── analytics/
│   │   └── CookieConsent.tsx
│   ├── cta/
│   │   ├── CTAButton.tsx
│   │   ├── StickyFooterCTA.tsx
│   │   └── ExitIntentPopup.tsx
│   ├── forms/
│   │   ├── NewsletterSignup.tsx
│   │   └── LeadMagnetDownload.tsx
│   ├── case-study/
│   │   ├── CaseStudyEnhanced.tsx
│   │   ├── MetricsCard.tsx
│   │   └── TestimonialCard.tsx
│   ├── VoiceAgentChat.tsx (existing)
│   └── Footer.tsx (existing - modified)
├── pages/
│   ├── ROICalculatorPage.tsx (new)
│   ├── ResourcesPage.tsx (new)
│   ├── HomePage.tsx (existing - modified)
│   ├── PortfolioPage.tsx (existing - modified)
│   ├── CaseStudyPage.tsx (existing - modified)
│   ├── ContactPage.tsx (existing - modified)
│   └── ... (other existing pages)
├── lib/
│   ├── analytics.ts (GA4 helpers)
│   ├── email.ts (email service API)
│   ├── validation.ts (form schemas)
│   └── utils.ts (general utilities)
├── utils/
│   └── liveApiAgent.ts (existing)
├── assets/
│   └── ... (existing)
├── App.tsx (modified - new routes, GA4 init)
├── main.tsx (existing)
└── index.css (existing)

public/
├── downloads/
│   └── ai-readiness-assessment.pdf
└── ... (existing assets)

api/ (Vercel/Netlify serverless functions)
├── subscribe.ts (newsletter signup)
└── lead-magnet.ts (gated download)
```

**Naming Conventions:**

- Components: PascalCase (e.g., `ROICalculatorPage.tsx`, `CTAButton.tsx`)
- Utilities/libs: camelCase (e.g., `analytics.ts`, `validation.ts`)
- Constants: UPPER_SNAKE_CASE (e.g., `GA4_EVENTS`, `EMAIL_SERVICE_ENDPOINT`)
- React hooks: `use` prefix (e.g., `useAnalytics`, `useEmailCapture`)
- Types/Interfaces: PascalCase with descriptive names (e.g., `ROICalculatorInput`, `NewsletterFormData`)

**Coding Standards:**

- TypeScript strict mode (already enabled in `tsconfig.json`)
- ESLint rules (already configured - React hooks, no unused vars/params)
- Functional components with hooks (existing pattern)
- Props destructuring for readability
- Explicit return types for functions where beneficial
- Error boundaries for new complex components (ROI Calculator)
- Accessibility: ARIA labels, semantic HTML, keyboard navigation
- Comments for complex business logic (ROI calculation formulas)

**Documentation Standards:**

- JSDoc comments for utility functions and complex components
- README updates for new environment variables
- Inline comments for ROI calculator formula assumptions
- API integration documentation in `/docs` (if needed)

### Deployment and Operations

**Build Process Integration:**

- Vite build process remains unchanged (`npm run build`)
- New environment variables added to build-time config
- Build output to `dist/` directory
- Add PDF files to `/public/downloads/` (included in build output)
- Serverless functions deployed automatically by Vercel/Netlify

**Deployment Strategy:**

- **CI/CD:** GitHub integration with Vercel/Netlify auto-deploys on main branch push
- **Environments:**
  - Preview: Automatic preview deployments for all PRs
  - Production: Main branch deploys to production
- **Environment Variables:** Set in hosting platform dashboard (Vercel/Netlify)
- **Rollback:** Git revert + redeploy or hosting platform rollback feature
- **Testing:** Manual QA on preview deployment before merging to main

**Monitoring and Logging:**

- **Performance:** Lighthouse CI + Google PageSpeed Insights
- **Analytics:** Google Analytics 4 dashboard for user behavior and conversions
- **Error Tracking:** Browser console errors (consider Sentry in future)
- **Uptime:** Hosting platform monitoring (Vercel/Netlify built-in)
- **Email Deliverability:** Email service dashboard monitoring (bounce rates, spam complaints)

**Configuration Management:**

- Environment variables managed via hosting platform
- No secrets in git repository
- `.env.example` file documents required variables
- Configuration values:
  - `VITE_GOOGLE_API_KEY` (existing - Google AI)
  - `VITE_FORMSPREE_ENDPOINT` (existing - contact form)
  - `VITE_GA4_MEASUREMENT_ID` (new - analytics)
  - `VITE_EMAIL_SERVICE_API_KEY` (new - Mailchimp/ConvertKit/SendGrid)
  - `VITE_EMAIL_SERVICE_LIST_ID` (new - newsletter list)

### Risk Assessment and Mitigation

**Technical Risks:**

*Risk 1: Third-Party API Rate Limits*
- **Impact:** Email service or GA4 API calls may hit rate limits with traffic spikes
- **Mitigation:** Implement client-side debouncing for analytics events; choose email service with generous free tier; monitor API usage

*Risk 2: Email Deliverability Issues*
- **Impact:** Automated emails (welcome sequence, lead magnet) may land in spam
- **Mitigation:** Use reputable email service; configure SPF/DKIM/DMARC records; test with multiple email providers; monitor delivery rates

*Risk 3: Performance Regression*
- **Impact:** Adding new components/scripts may increase page load time beyond targets
- **Mitigation:** Implement code splitting/lazy loading; use Lighthouse CI to catch regressions; optimize images; CDN for assets

*Risk 4: Browser Compatibility Issues*
- **Impact:** New components may break on specific browsers (Safari, Firefox)
- **Mitigation:** Test on all target browsers; use polyfills if needed; leverage existing Vite browser target config

**Integration Risks:**

*Risk 1: GA4 Tracking Gaps*
- **Impact:** Missing or incorrect event tracking leads to incomplete data
- **Mitigation:** Use GA4 DebugView for validation; comprehensive event list defined upfront; QA checklist for each event

*Risk 2: Email Service API Changes*
- **Impact:** Provider API updates may break integration
- **Mitigation:** Use official SDKs where available; monitor provider changelog; have migration plan to alternative provider

*Risk 3: Environment Variable Exposure*
- **Impact:** API keys accidentally exposed in client code
- **Mitigation:** Serverless function proxy for sensitive calls; code review checklist; never log API keys; use Vite env prefix validation

**Deployment Risks:**

*Risk 1: Zero-Downtime Deployment Failure*
- **Impact:** Broken build or bad merge causes production outage
- **Mitigation:** Preview deployments for all changes; manual QA before merge; atomic deployments via hosting platform; quick rollback capability

*Risk 2: Environment Variable Misconfiguration*
- **Impact:** Missing or incorrect env vars break functionality in production
- **Mitigation:** Document all required variables in `.env.example`; hosting platform validation; test in preview environment first

**Mitigation Strategies Summary:**

1. **Phased Rollout:** Deploy features incrementally (analytics → email → ROI calculator) to isolate issues
2. **Feature Flags:** Consider simple feature flag implementation for risky features (exit-intent popup)
3. **Comprehensive Testing:** Manual QA checklist covering all user flows and integration points
4. **Monitoring:** Set up alerts for critical metrics (email delivery rate, form submission errors, page load time)
5. **Documentation:** Detailed setup guide for environment variables and third-party service configuration
6. **Backup Plans:** Alternative email service documented; can disable features via env vars if needed

---

## 5. Epic and Story Structure

### Epic Approach

**Epic Structure Decision:** **Single Comprehensive Epic** - "Portfolio Conversion & Analytics Enhancement"

**Rationale:**

For this brownfield enhancement, a single epic approach is optimal because:

1. **Unified Goal:** All features serve a single business objective—transforming the portfolio from showcase to lead generation engine
2. **Shared Infrastructure:** Features share common dependencies (GA4 integration, email service, design system components) that would be awkward to split
3. **Sequential Dependencies:** ROI calculator depends on email service; email service depends on analytics; CTAs depend on both—separating into multiple epics creates artificial boundaries
4. **Brownfield Best Practice:** For enhancements to existing projects, a cohesive epic minimizes integration complexity vs. multiple parallel epics that could conflict
5. **Timeline Alignment:** 4-6 week MVP timeline fits a single epic with 12-15 stories better than multiple epics with overhead
6. **Risk Management:** Single epic allows prioritized story sequencing that builds infrastructure first, then features—reduces rework
7. **Story Sizing:** Stories are appropriately sized for AI agent execution within brownfield context (2-6 hours each); no need for epic-level decomposition

---

## 6. Epic Details

# Epic 1: Portfolio Conversion & Analytics Enhancement

**Epic Goal:** Transform Edward Hinson's AI portfolio from a passive technical showcase into an active lead generation and qualification system by implementing conversion mechanisms (ROI calculator, lead magnets, strategic CTAs), email capture infrastructure, comprehensive analytics tracking, performance optimization, and SEO enhancements—while maintaining all existing functionality and visual sophistication.

**Integration Requirements:**
- Maintain 100% backward compatibility with existing AI features (voice agent, text chatbot), 3D visualization, and navigation
- Integrate Google Analytics 4 non-invasively across all existing and new pages
- Integrate email service (Mailchimp/ConvertKit/SendGrid) for newsletter and lead magnet delivery
- Implement serverless functions (Vercel/Netlify) to proxy sensitive API calls
- Ensure all new components adhere to existing Tailwind CSS design system
- Achieve Core Web Vitals targets: LCP <2.5s, FID <100ms, CLS <0.1

---

### Story 1.1: Foundation - Analytics Infrastructure Setup

As a **product owner**,
I want **Google Analytics 4 integrated with custom event tracking across the portfolio**,
so that **I can measure user behavior, conversion funnels, and optimize based on data**.

#### Acceptance Criteria

1. GA4 property created with measurement ID configured in environment variables
2. GA4 tracking script loaded in `index.html` with proper initialization
3. Analytics utility module created at `src/lib/analytics.ts` with TypeScript helper functions
4. Custom events defined and typed: `page_view`, `cta_click`, `roi_calculator_start`, `roi_calculator_complete`, `lead_magnet_download`, `newsletter_signup`, `voice_agent_start`, `chatbot_interaction`, `form_submission`
5. Page view tracking implemented on all existing routes (Home, Experience, Education, Skills, Portfolio, Contact, Case Study)
6. Event tracking validated using GA4 DebugView in development environment
7. Privacy-compliant implementation with cookie consent foundation (banner component created but not yet enforced)
8. Documentation updated with GA4 setup instructions and event catalog

#### Integration Verification

- IV1: **Existing functionality verification** - All existing routes load without errors; no console warnings related to analytics script; page navigation remains smooth
- IV2: **Integration point verification** - GA4 script loads after React mounts; doesn't block initial render; no impact on Lighthouse Performance score (baseline maintained)
- IV3: **Performance impact verification** - Page load time increase <100ms; no CLS impact from async script loading; verified via Lighthouse comparison

---

### Story 1.2: Foundation - Email Service Integration

As a **product owner**,
I want **email service integration with API endpoints for newsletter signup and lead magnet delivery**,
so that **I can capture leads and nurture them through automated sequences**.

#### Acceptance Criteria

1. Email service provider selected (Mailchimp, ConvertKit, or SendGrid) and account configured
2. Newsletter list created in email service platform
3. Welcome email sequence created (3 emails) with content and timing configured in email service dashboard
4. Environment variables added: `VITE_EMAIL_SERVICE_API_KEY`, `VITE_EMAIL_SERVICE_LIST_ID`
5. Serverless function created at `api/subscribe.ts` to handle newsletter signups (proxies API calls to protect keys)
6. Serverless function created at `api/lead-magnet.ts` to handle gated downloads with email capture
7. Email utility module created at `src/lib/email.ts` with TypeScript helper functions for API calls
8. Email delivery tested with multiple email providers (Gmail, Outlook, ProtonMail) to verify deliverability
9. SPF/DKIM records configured for sending domain (if using custom domain for emails)
10. Error handling implemented for API failures (rate limits, network errors, invalid emails)

#### Integration Verification

- IV1: **Existing functionality verification** - Contact form (Formspree) continues working without interference; no namespace conflicts
- IV2: **Integration point verification** - Serverless functions deploy successfully; API endpoints respond with proper CORS headers; error responses are user-friendly
- IV3: **Performance impact verification** - Email API calls don't block UI; loading states displayed during submission; timeout handling prevents hanging requests

---

### Story 1.3: Foundation - Performance Optimization Baseline

As a **user**,
I want **the portfolio to load in under 2.5 seconds on modern devices**,
so that **I have a fast, smooth experience that doesn't waste my time**.

#### Acceptance Criteria

1. Image optimization implemented: All images converted to WebP format with fallbacks; responsive image sizes generated; lazy loading applied to below-fold images
2. Code splitting implemented: Route-based code splitting for all pages; lazy loading for heavy components (Spline, VoiceAgentChat)
3. Vite build optimizations verified: Tree-shaking enabled; minification configured; source maps only in development
4. Asset optimization: CSS purged of unused Tailwind classes; JavaScript bundles analyzed with bundle visualizer; critical CSS inlined if beneficial
5. CDN configuration verified via hosting platform (Vercel/Netlify automatic CDN)
6. Lighthouse audit performed: Performance score >90 on desktop and mobile; Core Web Vitals meet targets (LCP <2.5s, FID <100ms, CLS <0.1)
7. Real-world testing on 3G network simulation: Page usable within 5 seconds on throttled connection
8. Performance budget established and documented for future changes

#### Integration Verification

- IV1: **Existing functionality verification** - All images display correctly across breakpoints; 3D Spline scene loads and renders; voice agent and chatbot initialize properly
- IV2: **Integration point verification** - Lazy-loaded components render on interaction; no flash of unstyled content; smooth transitions
- IV3: **Performance impact verification** - Baseline metrics documented; regression tests pass; bundle size reduction measured and documented

---

### Story 1.4: SEO Foundation - Meta Tags & Schema Markup

As a **search engine crawler**,
I want **comprehensive metadata and structured data on all pages**,
so that **I can properly index the portfolio and display rich results**.

#### Acceptance Criteria

1. Meta tags component created with dynamic title, description, Open Graph, and Twitter Card support
2. Unique meta tags defined for all routes: Home, Experience, Education, Skills, Portfolio, Contact, Case Study (dynamic based on case study ID)
3. Schema.org markup implemented: Person schema (Edward Hinson), Organization schema (Revision AI), Service schema (AI transformation consulting)
4. Article schema added to case study pages with dynamic content
5. XML sitemap generated and placed at `/public/sitemap.xml` with all routes listed
6. Robots.txt created at `/public/robots.txt` with proper crawl directives
7. Semantic HTML audit performed: Heading hierarchy corrected (single h1 per page); proper sectioning elements used
8. Meta tags validated using Google Rich Results Test and Open Graph validator

#### Integration Verification

- IV1: **Existing functionality verification** - No visual changes to pages; meta tags don't interfere with React rendering; no console warnings
- IV2: **Integration point verification** - Meta tags update on route changes; dynamic content renders correctly in social media previews; schema validates without errors
- IV3: **Performance impact verification** - Meta tag updates don't cause layout shifts; schema markup adds <5KB to page weight; no render blocking

---

### Story 1.5: Core Feature - Newsletter Signup Component

As a **visitor**,
I want **to easily subscribe to the newsletter from multiple locations**,
so that **I can stay updated on AI transformation insights without extensive commitment**.

#### Acceptance Criteria

1. NewsletterSignup component created at `src/components/forms/NewsletterSignup.tsx` with variant support (header, footer, inline)
2. Form validation implemented using React Hook Form: Email format validation; duplicate submission prevention; clear error messages
3. Loading states implemented: Button disabled during submission; spinner or loading text displayed; success/error feedback shown
4. Analytics event tracked: `newsletter_signup` event fired on successful submission with source parameter (header/footer/inline)
5. Component integrated into Footer.tsx (existing footer enhanced with newsletter section)
6. Component integrated into HomePage.tsx as dedicated section below trust signals
7. Success message displays after signup with next steps messaging
8. GDPR-compliant language added: Clear opt-in checkbox; link to privacy policy; unsubscribe information mentioned
9. Responsive design verified: Form usable on mobile (large touch targets); proper focus states; keyboard accessible

#### Integration Verification

- IV1: **Existing functionality verification** - Existing footer links and content remain intact; homepage layout not disrupted; no style conflicts
- IV2: **Integration point verification** - Email service API called successfully; welcome sequence triggers; subscriber added to correct list
- IV3: **Performance impact verification** - Component renders without layout shift; form submission doesn't block UI; graceful degradation if API fails

---

### Story 1.6: Core Feature - Lead Magnet Download (AI Readiness Assessment)

As a **prospect evaluating AI transformation**,
I want **to download the AI Readiness Assessment guide in exchange for my email**,
so that **I can assess my organization's readiness and get value before committing to a call**.

#### Acceptance Criteria

1. AI Readiness Assessment PDF created (15-20 pages) with professional design and valuable content (separate content creation task)
2. PDF placed at `/public/downloads/ai-readiness-assessment.pdf`
3. LeadMagnetDownload component created at `src/components/forms/LeadMagnetDownload.tsx` with email capture form
4. Form validation implemented: Email required and validated; name optional; duplicate download handling
5. Serverless function `api/lead-magnet.ts` sends automated email with PDF download link upon submission
6. Analytics event tracked: `lead_magnet_download` event fired with lead magnet type parameter
7. Resources page created at `/pages/ResourcesPage.tsx` showcasing the lead magnet with CTA
8. Lead magnet promoted on homepage, portfolio page, and case study pages with contextual messaging
9. Thank you page or modal displayed after email submission with immediate next steps
10. Email delivery tested: PDF link works; email renders correctly; sent from professional sender name

#### Integration Verification

- IV1: **Existing functionality verification** - No conflicts with existing download mechanisms; router handles new `/resources` route correctly
- IV2: **Integration point verification** - Email delivery reliable; PDF downloads successfully; link expiry handled if implementing signed URLs
- IV3: **Performance impact verification** - PDF file size optimized (<5MB); download doesn't impact page performance; form submission responsive

---

### Story 1.7: Core Feature - ROI Calculator (Part 1: UI & Logic)

As a **CTO evaluating AI transformation ROI**,
I want **to input my company details and receive a personalized ROI estimate**,
so that **I can understand potential value before investing time in discovery calls**.

#### Acceptance Criteria

1. ROICalculatorPage component created at `src/pages/ROICalculatorPage.tsx` with multi-step form or single-page layout
2. Input fields implemented: Company size (dropdown: <50, 50-200, 200-1000, 1000-5000, 5000+); Current automation level (slider: 0-100%); Target use cases (multi-select: document processing, customer service, data analysis, process automation, other)
3. ROI calculation logic implemented with credible assumptions: FTE savings formula; Cost reduction estimates; Implementation timeline; Conservative assumptions documented in code comments
4. Results display designed: Visual presentation of ROI metrics; Breakdown of savings by category; Timeline visualization; Disclaimers about estimate nature
5. Form validation: All required fields validated; sensible default values provided; clear error messaging
6. Mobile-responsive design: Usable on small screens; touch-friendly inputs; proper keyboard behavior
7. Analytics event tracked: `roi_calculator_start` on form load; `roi_calculator_complete` on results display with input parameters logged
8. Route added to App.tsx: `/roi-calculator` accessible via navigation and direct links

#### Integration Verification

- IV1: **Existing functionality verification** - Calculator page doesn't interfere with other routes; navigation menu updated if needed; back button works correctly
- IV2: **Integration point verification** - Form state managed correctly; calculations accurate; results render without errors
- IV3: **Performance impact verification** - Page loads quickly; calculations perform instantly; no blocking operations

---

### Story 1.8: Core Feature - ROI Calculator (Part 2: Email Gate & Lead Capture)

As a **product owner**,
I want **to capture emails from ROI calculator users before showing full results**,
so that **I can follow up with qualified leads and nurture them**.

#### Acceptance Criteria

1. Email gate implemented: After inputs submitted, email capture form displays before full results shown
2. Email validation: Required field; format validation; duplicate submission handling
3. Serverless function integration: Email sent to email service with lead source "ROI Calculator" and input parameters as metadata
4. Results PDF generation: Option to send detailed ROI report as PDF via email (or link to view online)
5. Results display after email submission: Full ROI breakdown shown; Option to download/email report; Strategic CTA displayed ("Book Discovery Call")
6. Analytics event tracked: `roi_calculator_email_capture` event with success/failure status
7. Email automation triggered: Welcome sequence or specialized ROI calculator follow-up sequence initiated
8. Lead scoring metadata: Input parameters (company size, use cases) sent to email service for segmentation
9. User experience optimized: Clear value proposition for email sharing; Option to explore results before emailing (partial results shown?)

#### Integration Verification

- IV1: **Existing functionality verification** - Email service handles new subscriber source; no conflicts with newsletter subscribers
- IV2: **Integration point verification** - Email delivery works; lead metadata captured correctly; segmentation rules apply
- IV3: **Performance impact verification** - Email submission doesn't block results display; graceful error handling if API fails

---

### Story 1.9: Core Feature - Enhanced Case Study Format

As a **decision-maker evaluating AI consultants**,
I want **to read detailed case studies with clear business outcomes and metrics**,
so that **I can validate expertise and understand real-world impact**.

#### Acceptance Criteria

1. CaseStudyEnhanced component created at `src/components/case-study/CaseStudyEnhanced.tsx` with narrative structure sections
2. Narrative sections implemented: Challenge (problem statement), Solution (approach taken), Implementation (technical details), Results (quantified outcomes)
3. MetricsCard component created for displaying quantified outcomes with visual emphasis (% improvement, $ savings, time reduction)
4. TestimonialCard component created for client quotes with attribution or anonymized labels
5. Technology stack badges displayed: Visual representation of tools/frameworks used (AutoGen, CrewAI, Python, etc.)
6. Related case studies section: Recommendations for similar projects based on tags/categories
7. Strategic CTA at end: "Calculate Your AI ROI" or "Download AI Readiness Assessment" based on case study context
8. Minimum 3 flagship case studies converted to new format with real project data
9. CaseStudyPage.tsx updated to use enhanced format for new case studies while maintaining backward compatibility
10. Analytics event tracked: `case_study_view` with case study ID; `case_study_cta_click` with CTA type

#### Integration Verification

- IV1: **Existing functionality verification** - Existing case study routing still works; old format case studies display correctly if not yet migrated
- IV2: **Integration point verification** - Dynamic case study data loads correctly; testimonials render properly; related case studies links work
- IV3: **Performance impact verification** - Enhanced format doesn't slow page load; images optimized; smooth scrolling between sections

---

### Story 1.10: Conversion Feature - Strategic CTA Placements

As a **product owner**,
I want **context-aware CTAs throughout the portfolio to drive specific conversion actions**,
so that **visitors have clear next steps aligned with their current context**.

#### Acceptance Criteria

1. CTAButton component created at `src/components/cta/CTAButton.tsx` with variant support (primary, secondary, tertiary) and analytics tracking built-in
2. Homepage hero CTA added: "Calculate Your AI ROI" button in prominent position above fold
3. Portfolio page CTA added: "Calculate Your AI ROI" after project grid
4. Experience page CTA added: "Download AI Readiness Assessment" after timeline
5. Skills page CTA added: "See How I Can Help Your Team" linking to contact or ROI calculator
6. Case study page CTAs added: Context-specific CTAs at end of each case study
7. StickyFooterCTA component created at `src/components/cta/StickyFooterCTA.tsx` for mobile devices with primary action
8. Mobile sticky CTA appears on scroll (after user scrolls 50% down page) with "Calculate ROI" or "Get Free Guide" action
9. Analytics events tracked: `cta_click` with parameters: location (page + section), cta_text, destination
10. All CTAs use consistent styling per design system; hover states; accessibility (ARIA labels)

#### Integration Verification

- IV1: **Existing functionality verification** - Existing homepage hero content not disrupted; page layouts accommodate new CTAs without breaking; navigation remains accessible
- IV2: **Integration point verification** - CTA links route correctly; analytics fire on click; mobile sticky CTA doesn't cover critical content
- IV3: **Performance impact verification** - CTA components don't cause layout shift; sticky CTA appears smoothly; no performance degradation

---

### Story 1.11: Conversion Feature - Exit-Intent Popup

As a **product owner**,
I want **to capture leads via exit-intent popup offering the lead magnet**,
so that **I can convert visitors who are about to leave without taking action**.

#### Acceptance Criteria

1. ExitIntentPopup component created at `src/components/cta/ExitIntentPopup.tsx` with mouse movement detection
2. Exit intent logic implemented: Triggers when mouse moves toward browser chrome (top of viewport); Only triggers once per session (localStorage flag); Delay of 30 seconds minimum before eligible to trigger
3. Popup content: Headline emphasizing lead magnet value; Email capture form; "No thanks" close option
4. Form validation and submission: Email required; Integrates with lead magnet API endpoint; Success state shows thank you message
5. Analytics events tracked: `exit_intent_shown`, `exit_intent_email_capture`, `exit_intent_dismissed`
6. User experience considerations: Not shown on mobile (too intrusive); Respects user's dismissal (doesn't re-show); Easy to close with keyboard (ESC key)
7. A11y compliance: Focus trapped in modal; ARIA attributes correct; keyboard navigable
8. Design consistency: Matches existing modal/overlay styling; gradient background; smooth fade-in animation

#### Integration Verification

- IV1: **Existing functionality verification** - Popup doesn't interfere with navigation; doesn't trigger on internal link clicks; respects existing modal states
- IV2: **Integration point verification** - Exit detection works reliably; localStorage flag persists; email submission triggers lead magnet delivery
- IV3: **Performance impact verification** - Popup script lightweight; doesn't run continuously (event-based); smooth animation without jank

---

### Story 1.12: Privacy & Compliance - Cookie Consent & GDPR

As a **EU visitor**,
I want **clear information about cookies and data collection with opt-in/opt-out options**,
so that **my privacy preferences are respected and I comply with regulations**.

#### Acceptance Criteria

1. CookieConsent component created at `src/components/analytics/CookieConsent.tsx` with banner display
2. Cookie categories explained: Analytics (GA4), Marketing (email service), Functional (necessary cookies)
3. Opt-in mechanism: GA4 script only loads after consent; Email capture clearly labeled as opt-in; Functional cookies noted as necessary
4. Banner design: Non-intrusive bottom or top banner; Clear "Accept" and "Decline" options; Link to privacy policy; Option to customize preferences
5. Consent persistence: User choice stored in localStorage; Banner doesn't re-show after choice made; Consent can be revoked via settings link in footer
6. Privacy policy page created or updated with cookie information, data handling practices, GDPR rights
7. Email opt-in language: All email forms include explicit consent checkbox or clear language about opting in
8. Analytics blocked until consent: GA4 script load conditional on consent; Alternative privacy-friendly analytics considered for declined users

#### Integration Verification

- IV1: **Existing functionality verification** - Banner doesn't break existing layout; GA4 pauses tracking if declined; site remains functional without analytics
- IV2: **Integration point verification** - Consent choice applies across all pages; localStorage works correctly; privacy policy accessible
- IV3: **Performance impact verification** - Banner loads quickly; doesn't cause layout shift; minimal JavaScript footprint

---

### Story 1.13: Quality Assurance - Cross-Browser & Mobile Testing

As a **user on any modern browser or device**,
I want **consistent functionality and visual presentation**,
so that **I have a reliable experience regardless of my platform**.

#### Acceptance Criteria

1. Cross-browser testing completed: Chrome 90+, Safari 14+, Firefox 88+, Edge 90+ on desktop; iOS Safari 14+, Chrome Android 90+ on mobile
2. Visual regression testing: Screenshots compared across browsers; Layout consistency verified; Gradient effects render correctly; Custom cursor works (or gracefully degrades)
3. Functional testing checklist: All forms submit successfully; ROI calculator calculates correctly; Navigation works; Email capture triggers; Analytics events fire; Popups display correctly; CTAs clickable
4. Mobile-specific testing: Touch targets sized appropriately (min 44x44px); Sticky footer CTA appears; Responsive breakpoints work; No horizontal scroll; Keyboard behavior correct on iOS
5. Accessibility testing: Screen reader testing (NVDA/VoiceOver); Keyboard navigation complete; Focus indicators visible; ARIA labels correct; Color contrast meets WCAG AA
6. Performance testing per browser: Lighthouse scores consistent; Core Web Vitals met; No browser-specific performance issues
7. Bug fixes implemented for any issues discovered
8. Testing documentation: Test cases documented; Results recorded; Known issues logged (if any deferred)

#### Integration Verification

- IV1: **Existing functionality verification** - All pre-existing features work across browsers; Voice agent and chatbot function; 3D Spline scene renders (or degrades gracefully)
- IV2: **Integration point verification** - No browser-specific JavaScript errors; Polyfills working if needed; CSS compatibility verified
- IV3: **Performance impact verification** - Performance consistent across browsers; No memory leaks; Smooth animations on all platforms

---

### Story 1.14: Quality Assurance - Analytics Validation & Tracking Audit

As a **product owner**,
I want **complete confidence that all analytics events are tracking correctly**,
so that **I can trust the data for optimization decisions**.

#### Acceptance Criteria

1. GA4 DebugView validation: All custom events fire correctly; Event parameters captured accurately; User flows track properly
2. Event tracking checklist verified: Each defined event (page_view, cta_click, roi_calculator_start/complete, lead_magnet_download, newsletter_signup, voice_agent_start, chatbot_interaction, form_submission, exit_intent_shown/captured/dismissed) tested manually
3. Conversion funnel configured in GA4: Landing → Engagement → Lead Capture → Contact funnel created; Funnel steps map to events correctly
4. User properties set: If implementing user segmentation (first_visit, lead_status), properties validated
5. Data layer inspection: Events visible in browser console (development mode); Correct event structure; No duplicate events
6. Real-world testing: 5+ test users complete full conversion flows; Data appears in GA4 dashboard within 24 hours; Reports show expected data
7. Privacy compliance verified: IP anonymization enabled; Cookie consent respected (GA4 blocked if declined)
8. Documentation: Event catalog updated with examples; GA4 dashboard guide created for interpreting metrics

#### Integration Verification

- IV1: **Existing functionality verification** - Analytics don't interfere with user experience; No visible tracking indicators unless intended; Performance unaffected
- IV2: **Integration point verification** - Events fire at correct lifecycle moments; Asynchronous tracking doesn't cause race conditions; Error events logged if tracking fails
- IV3: **Performance impact verification** - Analytics calls don't block UI; Network tab shows efficient requests; No memory leaks from event listeners

---

### Story 1.15: Deployment & Launch - Production Release

As a **product owner**,
I want **all Phase 2 enhancements deployed to production with monitoring in place**,
so that **the portfolio is live and generating leads with measurable results**.

#### Acceptance Criteria

1. Environment variables configured in production: All required keys set in Vercel/Netlify dashboard; Production email service list used; Production GA4 property configured
2. Email service production setup: Welcome sequence activated; Lead magnet delivery tested in production; Newsletter list ready; SPF/DKIM verified
3. Content deployed: AI Readiness Assessment PDF uploaded to `/public/downloads/`; 3 enhanced case studies published; All copy finalized
4. Pre-launch checklist completed: All acceptance criteria met for Stories 1.1-1.14; Cross-browser testing passed; Performance targets met; Analytics validated
5. Deployment executed: Code merged to main branch; Production build successful; Preview deployment tested before going live; Production deployment completed
6. Post-launch validation: All pages load correctly in production; Forms submit successfully; Emails deliver; Analytics tracking; No console errors
7. Monitoring setup: GA4 dashboard bookmarked and reviewed daily; Email service deliverability monitored; Hosting platform status checked; Lighthouse CI configured for future PRs
8. Rollback plan documented: Git revert process documented; Hosting platform rollback tested; Critical bugs have hotfix process
9. Stakeholder communication: Launch announcement prepared; Team notified; Documentation updated with production URLs
10. Success metrics baseline: Week 1 data collected; Conversion funnel baseline established; Iteration plan created based on initial data

#### Integration Verification

- IV1: **Existing functionality verification** - 100% existing feature parity; Voice agent works in production; Chatbot functional; All navigation intact; No regressions
- IV2: **Integration point verification** - All third-party integrations live (GA4, email service, Formspree); SSL certificates valid; Domain configuration correct
- IV3: **Performance impact verification** - Production performance meets targets (LCP <2.5s); Lighthouse scores at or above goals; Real-user monitoring shows acceptable metrics

---

## Appendix: Reference Documentation

**Related Documents:**
- Business Brief: `docs/brief.md`
- Core Configuration: `.bmad-core/core-config.yaml`
- Technical Documentation: `liveapi.md`, `VOICE_API_MIGRATION.md`, `TROUBLESHOOTING.md`

**Key Stakeholders:**
- Product Owner: Edward Hinson
- Developer: Edward Hinson
- Content Creator: Edward Hinson

**Success Metrics (from Brief):**
- Lead Conversion Rate: 5-8%
- Email Capture Rate: 15-20%
- Bounce Rate: <50%
- Page Load Time (LCP): <2.5s
- Lighthouse Performance: >90

**Timeline:** 4-6 weeks to MVP launch

---

**END OF PRD**
