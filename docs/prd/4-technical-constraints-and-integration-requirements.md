# 4. Technical Constraints and Integration Requirements

## Existing Technology Stack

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

## Integration Approach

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

## Code Organization and Standards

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

## Deployment and Operations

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

## Risk Assessment and Mitigation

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
