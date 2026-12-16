# Quinova IT Solutions: Final SEO and Next.js Audit

Audit date: 16 December 2026  
Scope: local `quinova-nextjs-migration` working tree and a production build served at `http://127.0.0.1:3010`. No DNS, Vercel, Hostinger, SMTP credentials, Search Console, or live production settings were changed.

## A. Executive summary

The migration is functionally a Next.js App Router migration: build and lint pass, all 17 declared public routes are statically generated, initial HTML contains meaningful content and metadata, and an unknown route returns HTTP 404. Safe repository fixes were applied and revalidated. It is ready for a preview deployment once unverified public claims are addressed.

It is **not ready for production**. The `/contact` page now sends to the protected API, but SMTP delivery has not been configured or verified. Business-result claims and testimonials visible on the site are not supported by repository evidence; production redirects, HSTS/CSP, and live-domain verification remain untested.

## B. Migration audit

| Check | Finding | Evidence | Status |
|---|---|---|---|
| Framework | Next.js 16.5.2, React 19.1.1, App Router | `package.json`; `src/app/` | PASS |
| Routing | One optional catch-all App Router page generates 17 public pages; API contact route is dynamic | `src/app/[[...slug]]/page.jsx`; build route output | PASS |
| Rendering | Public paths are SSG (`●`); API contact is dynamic (`ƒ`) | `npm run build` route table | PASS |
| Vite migration | `vite.config.js`, Vite entry files, scripts, and dependencies are absent | `package.json`, repository inventory | PASS |
| Client boundary | `SiteShell` is a top-level client component and imports every page/component | `src/components/SiteShell.jsx` | PARTIAL |
| Build and lint | Both complete successfully with local SWC WASM fallback | `npm run build`; `npm run lint` | PASS |
| Working tree | Migration remains uncommitted, with expected deleted Vite files and new Next files | `git status --short` | PARTIAL |

The `src/legacy-pages` name is intentional: these are current components outside Next's reserved `pages` directory, imported by `SiteShell`. They are not a live Vite/Pages Router application.

## C. Route and initial HTML audit

Evidence command: `node scripts/audit-routes.mjs` against the built server. Every listed page returned populated server HTML, a description, a canonical URL, an H1, and Organization JSON-LD. The H1 text on animated headings is duplicated in raw extraction because decorative and animated spans both contain the word text.

| Route | Mode | Status | Initial HTML / metadata | Status |
|---|---:|---:|---|---|
| `/` | SSG | 200 | title, description, canonical, H1, JSON-LD | PARTIAL: title suffix duplicates |
| `/about` | SSG | 200 | title, description, canonical, H1, JSON-LD | PASS |
| `/services` | SSG | 200 | title, description, canonical, H1, JSON-LD | PASS |
| `/services/website-development` | SSG | 200 | title, description, canonical, H1, JSON-LD | PASS |
| `/services/app-development` | SSG | 200 | title, description, canonical, H1, JSON-LD | PASS |
| `/services/digital-marketing` | SSG | 200 | title, description, canonical, H1, JSON-LD | PASS |
| `/services/social-media-management` | SSG | 200 | title, description, canonical, H1, JSON-LD | PASS |
| `/services/graphic-design` | SSG | 200 | title, description, canonical, H1, JSON-LD | PASS |
| `/services/video-editing` | SSG | 200 | title, description, canonical, H1, JSON-LD | PASS |
| `/services/content-writing` | SSG | 200 | title, description, canonical, H1, JSON-LD | PASS |
| `/services/academic-projects` | SSG | 200 | title, description, canonical, H1, JSON-LD | PARTIAL: not in stated service catalogue |
| `/contact` | SSG | 200 | title, description, canonical, H1, JSON-LD | PASS: API submission implemented; SMTP still unconfigured |
| `/portfolio` | SSG | 200 | title, description, canonical, H1, JSON-LD | PARTIAL: three verified projects only, no case-study routes |
| `/privacy` | SSG | 200 | title, description, canonical, H1, JSON-LD | PASS |
| `/terms` | SSG | 200 | title, description, canonical, H1, JSON-LD | PASS |
| `/refund` | SSG | 200 | title, description, canonical, H1, JSON-LD | PASS |
| `/careers` | SSG | 200 | title, description, canonical, H1, JSON-LD; `noindex,follow` | PASS |
| `/does-not-exist` | static not-found | 404 | genuine HTTP 404 | PASS |

## D. Technical SEO and AI-readiness audit

### Crawlability and HTTP

`/robots.txt`: 200, `text/plain`; allows all and declares the canonical sitemap.  
`/sitemap.xml`: 200, `application/xml`; contains 16 canonical indexable URLs and correctly omits `/careers`.  
`/llms.txt` and `/llms-full.txt`: 200, `text/plain; charset=UTF-8`; each names Quinova, Lucknow, contact details, services, and verified portfolio links.  
`/api/contact`: GET 405 JSON; malformed JSON POST 422 JSON. The handler uses no-store responses.

The local server adds `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy: camera=(), microphone=(), geolocation=()`. HTTP-to-HTTPS, www-to-non-www, trailing-slash redirects, HSTS, Vercel preview behavior, and live DNS cannot be tested locally.

### Metadata and social

Native Next Metadata API supplies title, description, canonical, robots, Open Graph title/description/url/image and Twitter title/description/image in initial HTML. The duplicated title suffix was corrected. The current social image is the available logo asset rather than an approved 1200×630 share image; no deployed social-preview inspection was possible.

### Schema

Initial HTML contains validly parseable Organization, WebSite, and page-specific WebPage JSON-LD with accurate supported locality, contact, logo, and `sameAs` details. It lacks service nodes and breadcrumbs. This is not a syntax failure but limits service/page specificity. No AggregateRating, Review, or fabricated LocalBusiness details were added.

### GEO and AEO

The initial HTML, About, Contact, footer, Organization JSON-LD, and LLM files consistently describe Quinova as a Lucknow digital-services company and provide email/telephone. The portfolio has publicly linked Vendrax, Singh Medicals and Snifora. The site does **not** yet have dedicated crawlable pages for ecommerce, custom software, web applications, UI/UX, website maintenance, or business automation; it instead exposes legacy service categories such as video editing, content writing, and academic projects. FAQ content exists but contains broad service promises and unsupported timings/results.

## E. Content, quality, and local SEO audit

| Page/group | Primary topic | Quality finding | Issue |
|---|---|---|---|
| Home | digital services | Clear CTA and initial content | unsupported expertise/results/testimonials |
| About | company identity | Location and practical company narrative present | generic headings; decorative duplicate H1 text |
| Services | service overview | Detailed visual explanations | actual catalog conflicts with stated priority offerings |
| Individual services | legacy service offerings | Unique H1/meta/visual content | claims/results lack verification; no dedicated pages for priority offerings |
| Portfolio | selected projects | Three verified public project links in dedicated page | no standalone case studies; wider home case-study data needs verification |
| Contact | contact conversion | address locality, phone, email shown | form falsely reports success (critical) |
| Legal pages | policies | unique metadata/H1 | indexable by choice; content must be legally reviewed |

Unsupported claims are visible in `src/const.js`, `src/components/home/WhyChooseUsSection.jsx`, `src/components/home/HeroSection.jsx`, and `src/legacy-pages/contactUs/ContactUs.jsx`: specific sales/traffic/ROI, ratings, testimonials, 24/7 support, satisfaction guarantees, project counts, and a contradictory “1+ years” / “decade” statement. These need written company verification or removal. The Terms and Refund pages correctly disclaim guaranteed results, creating an especially clear conflict.

## F. Performance and accessibility audit

Desktop Chrome headless screenshot at 1440px rendered the home page without a visible desktop layout failure. At 390px, the hero content visibly extends beyond the capture width; manual responsive review is required before launch. The preferred `agent-browser` QA CLI was unavailable and Lighthouse was not installed, so no Lighthouse scores, console log audit, keyboard traversal, back/forward test, or real-user Core Web Vitals are claimed.

Positive accessibility evidence: skip link, visible focus rule, modal `role="dialog"`/`aria-modal`, modal focus utility, reduced-motion CSS, labels in the shared contact form, image alt attributes in portfolio, and semantic H1s. Remaining checks: all custom dropdown keyboard behavior, mobile-menu Escape/focus restoration, contrast across gradients, and the contact page's label associations/status announcements.

Images use HTML `<img>` rather than `next/image`; no width/height metadata or responsive `sizes` is consistently provided. The root client shell also hydrates all public page code, which reduces the server-component/per-route JS benefit of App Router.

## G. Contact form and security audit

The shared `ContactForm`, navbar modal, and training application POST JSON to `/api/contact`. The route validates content type, body size, honeypot, name/email/message, fixed recipient, escaped email HTML, and safe `replyTo`; it returns 503 when SMTP is absent. In-memory rate limiting is not durable across serverless instances and should be replaced with a managed store for production-grade enforcement.

The dedicated `/contact` page now POSTs to `/api/contact`, includes the honeypot, disables controls during submission, and announces the actual server response. A valid local request correctly returns 503 while SMTP variables are absent; no email delivery is claimed.

No secrets were found in inspected source. `npm audit --omit=dev --json` could not contact npm's advisory endpoint in this environment, so dependency-vulnerability status is BLOCKED, not PASS.

## H. Issue tracker

| ID | Issue | Category | Severity | Evidence | Recommended fix | Status |
|---|---|---|---|---|---|---|
| Q-01 | Contact page falsely reports success | Conversion/contact | Critical | Former `ContactUs.jsx:45`; rechecked API returns 503 without SMTP | POST to `/api/contact`, show success/error based on response | Fixed; SMTP verification outstanding |
| Q-02 | Unsupported testimonials, ratings, results and guarantees | Content/trust | High | `const.js:177-948`; home components | Obtain written proof or remove/neutralize claims | Needs owner decision |
| Q-03 | Home title duplicates company suffix | Metadata | Medium | Original fetched `/` title | correct title template | Fixed |
| Q-04 | Social image is a logo, not a share-card asset | Social SEO | Medium | `layout.jsx`; no 1200×630 project asset | add approved 1200×630 social asset | Needs asset |
| Q-05 | Schema lacks service/breadcrumb specificity | Schema/GEO | Medium | `app/layout.jsx`; route `page.jsx` | add only content-matching schema after service strategy is confirmed | Open |
| Q-06 | Sitemap lastmod is generated rather than content-derived | Technical SEO | Low | Original `app/sitemap.js` | omit until reliable source dates exist | Fixed |
| Q-07 | Whole site is client shell | Performance | Medium | `SiteShell.jsx` has `use client` and imports all views | split route components / move static content to Server Components | Long-term |
| Q-08 | Mobile hero likely horizontally overflows | Mobile QA | Medium | 390px local Chrome screenshot | inspect and correct at mobile widths | Needs interactive verification |
| Q-09 | Image optimization not used | Performance | Medium | `<img>` findings in component inventory | migrate eligible local images to `next/image` with sizes/dimensions | Long-term |
| Q-10 | Missing CSP/HSTS and canonical host redirects | Hosting security/SEO | Medium | `next.config.mjs`; local-only test | configure on Vercel/domain after compatibility testing | External task |
| Q-11 | In-memory contact throttling | Security | Medium | `api/contact/route.js` | use a managed rate-limit store for serverless deployment | External architecture task |
| Q-12 | Catalogue mismatch with stated service strategy | On-page/GEO | Medium | `pages` map and `const.js` | confirm actual service catalogue, then create non-thin priority pages | Needs owner decision |

## I. Scorecard

| Category | Status |
|---|---|
| Next.js migration | PASS |
| Initial HTML rendering | PASS |
| Technical SEO | PARTIAL |
| On-page SEO | PARTIAL |
| GEO | PARTIAL |
| AEO | PARTIAL |
| Structured data | PARTIAL |
| AI readiness | PARTIAL |
| Local SEO | PARTIAL |
| Content quality | FAIL |
| Performance | PARTIAL |
| Accessibility | PARTIAL |
| Security | PARTIAL |
| Contact form | PARTIAL |
| Production deployment readiness | BLOCKED |

## J. Final action plan

### Critical fixes

1. Make `/contact` submit through `/api/contact` and verify success/error behavior.
2. Remove or verify all testimonials, ratings, performance outcomes, guarantees and availability claims before public deployment.

### High-priority fixes

1. Add approved social-preview imagery and page/entity schema.
2. Confirm actual service offerings, then align routes, navigation, sitemap, LLM files and page content.
3. Test mobile layout and keyboard/modal interactions in a real browser.

### Medium-priority improvements

1. Move static page content out of the global client shell and use `next/image` for eligible assets.
2. Add dedicated, substantive service/case-study pages only after factual source material is approved.
3. Use a shared production rate-limit store.

### External tasks requiring approval or credentials

1. Configure SMTP variables and complete a real preview email-delivery test.
2. Configure Vercel preview, canonical-domain redirects, HSTS/CSP after compatibility testing, and DNS only after approval.
3. Validate structured data/social cards on deployed URLs, and run Lighthouse/PageSpeed/Search Console checks.
