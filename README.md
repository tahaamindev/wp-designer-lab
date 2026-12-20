# WP DESIGNER LAB website

Static HTML, CSS and JavaScript site for WP DESIGNER LAB (Umar Farooq, Islamabad, Pakistan).
No build step, no backend, GitHub Pages compatible. Live: https://tahaamindev.github.io/wp-designer-lab/

## Structure
| Path | Purpose |
|---|---|
| `index.html`, `about.html`, `services.html`, `work.html`, `pricing.html`, `faq.html`, `contact.html` | The seven main pages |
| `case-study-*.html` | Case studies: Top Lawyers, United City School System, Falcon Grammar School |
| `privacy-policy.html`, `terms-of-service.html`, `404.html` | Legal pages and error page (404 is `noindex`) |
| `css/style.css` | Whole design system (tokens at the top as CSS variables) |
| `js/config.js` | **All editable settings**: contact details, form endpoint, GA4 ID, booking URL, prices |
| `js/main.js` | Navigation, WhatsApp widget, form, analytics, reveal effects |
| `images/projects/` | Responsive WebP + JPEG project screenshots |
| `images/brand/`, `favicon.*`, `icon-*.png` | Logo and icon set derived from the original shield logo |
| `images/source/` | Original, untouched source art and screenshots (not used by pages) |
| `tools/` | Optional helper scripts (`set-site-url.py`, `optimize-images.py`, `_headers.example`) |
| `docs/` | Deployment, maintenance and testing documents |

## Quick start
Open any `.html` file in a browser, or run `python3 -m http.server` in this folder. Edit files, commit, push: GitHub Pages deploys automatically.

## Documents
- [docs/MAINTENANCE.md](docs/MAINTENANCE.md): how to change content, prices, screenshots, analytics, booking link
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): GitHub Pages, custom-domain migration, hosting limits, Search Console
- [docs/TESTING-REPORT.md](docs/TESTING-REPORT.md): what was tested and the measured results
