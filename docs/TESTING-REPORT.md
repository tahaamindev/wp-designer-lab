# Testing report (20 December 2026)

All tests ran locally in headless Chromium against the site served under the `/wp-designer-lab/` sub-path. Nothing below was run against the live GitHub Pages deployment or real FormSubmit delivery.

## Automated results
| Check | Result |
|---|---|
| Horizontal overflow / console errors / CSP violations, 12 pages x 10 widths (320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920) | None found |
| Internal links, anchors, image and srcset files, sitemap URLs | 0 broken |
| Titles and meta descriptions | All unique; titles 32-60 characters, descriptions 121-159 |
| One H1 per page; every image has alt text | Yes |
| JSON-LD blocks | All parse as valid JSON (Person, ProfessionalService, WebSite, WebPage/AboutPage/CollectionPage/ContactPage, BreadcrumbList, Service, ItemList, FAQPage) |
| Lighthouse, home page, mobile and desktop | Performance 100, Accessibility 100, Best Practices 100, SEO 100. Mobile LCP 1.1 s, CLS 0, TBT 10 ms |
| Lighthouse, pricing and contact | 100 / 100 / 100 / 100 (an early contact-page contrast issue on the WhatsApp button and a label mismatch were fixed) |

Lighthouse was run on localhost with its default throttling. Real-world scores on GitHub Pages will differ somewhat; re-run PageSpeed Insights after deployment.

## Functional tests (scripted)
- Mobile menu opens, closes with Escape, traps focus, links close it.
- WhatsApp widget opens, closes by button, outside click and Escape; link opens `wa.me/923155845842` with the prefilled message.
- FAQ accordion opens (native `details/summary`).
- Contact form: required-field and email validation, inline errors, focus on first error, `?type=consultation` preselects "Book a Consultation" and shows a banner, success state with a mocked FormSubmit response, error state with WhatsApp/email fallback when the request fails, honeypot sends no request, fast-submit and cooldown protections.
- Custom-domain script `tools/set-site-url.py` rewrote all absolute URLs in a test copy.

## Not verified (requires owner action or live access)
- **Real email delivery**: needs the one-time FormSubmit activation (see MAINTENANCE.md) and a live submission.
- Live-site comparison: the deployed GitHub Pages version was not reachable from the build environment; the supplied ZIP was used as the source.
- The four reference websites and uzailearning.com could not be fetched, so the UZAI Learning card is a designed placeholder, not a screenshot, and no UZAI features are described.
- Google Search Console, GA4, indexing status and real-device testing.
- Visual review covered the home page (desktop and mobile), services, pricing, contact, a case study, FAQ and the mobile menu; other pages were verified structurally by the automated checks.
