# Deployment and custom domain

## Current: GitHub Pages
Repository settings -> Pages -> deploy from the main branch, root folder. The site lives at `https://tahaamindev.github.io/wp-designer-lab/`. All internal links and assets are **relative**, so it works under the `/wp-designer-lab/` sub-path and on any root domain. `.nojekyll` is included so files are served as-is. HTTPS is enforced by GitHub Pages.

Only absolute URLs (canonical, Open Graph, JSON-LD, sitemap, robots, form redirect) contain the site address. They are all updated by one command (below).

## Moving to a custom domain
1. Buy the domain and add the DNS records GitHub documents (A/AAAA records for the apex domain, or a CNAME for `www`).
2. Repository -> Settings -> Pages -> Custom domain; enable **Enforce HTTPS** once the certificate is issued. GitHub creates a `CNAME` file.
3. Run `python3 tools/set-site-url.py https://www.yourdomain.pk/` and commit. This rewrites every canonical, Open Graph, JSON-LD, sitemap and robots URL.
4. In Google Search Console add the new domain property and submit `https://www.yourdomain.pk/sitemap.xml`.
5. Keep the old `github.io` address working: GitHub redirects it to the custom domain automatically.
Note: `robots.txt` is only honoured at a domain root, so it becomes effective after the custom domain is connected. While on the `/wp-designer-lab/` sub-path, search engines will read the sitemap through Search Console instead.

## Search Console and Analytics
- Search Console: add the property, choose HTML-tag or DNS verification (no verification code is included, none was supplied), submit the sitemap, then use URL Inspection on the home page and key pages. Nothing here claims any page is indexed.
- GA4: see `docs/MAINTENANCE.md`.

## Hosting considerations
GitHub Pages is a free static host with platform limits (about 1 GB site size, a soft 100 GB/month bandwidth guideline, and about 10 builds per hour) and no custom HTTP headers. A static site behind a CDN copes well with traffic, but unlimited capacity is not promised. `images/source/` (about 6 MB) can be deleted from the deployed branch if size ever matters.
To move to Cloudflare Pages or Netlify: connect the repo, no build command, output directory = repo root; copy `tools/_headers.example` to `_headers` to add security and caching headers.
