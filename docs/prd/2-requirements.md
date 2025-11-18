# 2. Requirements

## Functional Requirements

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

## Non-Functional Requirements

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

## Compatibility Requirements

**CR1: Existing API Compatibility** - All existing Google AI API integrations (Gemini 1.5 Flash for text chat, Gemini 2.0 Flash Live for voice agent) SHALL remain functional without modification to core logic; new analytics events may be added non-invasively.

**CR2: Database Schema Compatibility** - N/A (no database currently exists; new email service integration will use external API without local schema requirements).

**CR3: UI/UX Consistency** - All new components SHALL adhere to existing design system including Tailwind CSS utility classes, gradient color schemes (black background with yellow/orange accents), typography patterns, animation styles, and responsive breakpoints to ensure visual cohesion.

**CR4: Integration Compatibility** - New integrations (GA4, email service, form backend) SHALL operate independently without interfering with existing Formspree contact form, Google AI APIs, or Spline 3D visualization; environment variable namespace SHALL prevent conflicts.

---
