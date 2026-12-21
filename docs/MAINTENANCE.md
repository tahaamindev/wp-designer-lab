# Maintenance and configuration guide

## Settings: `js/config.js`
| Setting | What it does |
|---|---|
| `email`, `phoneDisplay`, `phoneTel`, `whatsappNumber`, `whatsappMessage` | Used by the WhatsApp widget and the form error message. Contact details are also written in the HTML (search "wpdesignerlab@gmail.com" and "5845842") so they work without JavaScript and for search engines. |
| `formEndpoint` | Contact form delivery (FormSubmit). See below. |
| `ga4Id` | Paste a real GA4 Measurement ID (`G-XXXXXXXXXX`). Empty = no analytics code loads at all. |
| `bookingUrl` | Paste a Calendly or Cal.com URL. Every "Book a Consultation" link then opens it instead of the contact form. |
| `prices` | Package and care-plan prices. The HTML holds the same numbers as a fallback for visitors without JavaScript and for search engines, so after changing a price here also search the HTML for the old figure (for example `45,000`) in `index.html`, `pricing.html` and `faq.html`. |

## Contact form (FormSubmit) — one-time activation
1. Deploy the site (or open the live contact page).
2. Submit the form once with real details.
3. FormSubmit emails **wpdesignerlab@gmail.com** an activation message. Click its link once (check Spam).
4. Submit again and confirm the inquiry arrives.

Until step 3 is done, the form shows its honest error message with the WhatsApp and email fallback; it never fakes success.
Optional: after activation FormSubmit lets you use a private random alias instead of your email address. Put the alias URL in `formEndpoint` (`https://formsubmit.co/ajax/<alias>`) and in the `action` attribute of the form in `contact.html`, so your address is no longer in the page source.
Spam protection: hidden honeypot field, minimum fill time, one-minute resend cooldown and server-side FormSubmit filtering.

## Analytics and tracking
With a `ga4Id` set, a consent banner appears and GA4 loads only after the visitor accepts. Events sent: `generate_lead` (form delivered), `whatsapp_click`, `whatsapp_widget_open`, `phone_click`, `email_click`, `cta_click`. Mark `generate_lead` as a conversion in GA4. If you set an ID, also mention it in the Privacy Policy wording if your practice changes.

## Replacing or adding portfolio screenshots
1. Save a new screenshot (about 1440 px wide, 16:9).
2. `python3 tools/optimize-images.py path/to/shot.png toplawyers` (needs `pip install pillow`). Use the slug `toplawyers`, `ucss` or `falcon` to replace, or a new slug for a new project.
3. For extra screenshots on a case study, copy the `<figure>` block inside `.shot-grid` in that case-study page and point it at the new files.
UZAI Learning currently uses a designed preview card because no screenshot was supplied. Add `uzai` images with the script, then swap the `uzai_media` block in `index.html` and `work.html` for a `<picture>` like the other projects.

## Editing content
Each page is plain HTML. The header and footer are repeated in every file, so a navigation change must be made in each page (search for `class="site-header"` and `class="site-footer"`). Colours, fonts, spacing and radii are CSS variables at the top of `css/style.css`.
New pages: copy an existing inner page, change title, description, canonical URL, Open Graph URL, JSON-LD and breadcrumb, then add it to `sitemap.xml`.

## Things only the owner can confirm
- Payment terms, project timelines and the "reply within one working day" wording are reasonable defaults. Adjust them to your real practice (FAQ, Terms, contact form success message).
- Platform for UCSS and Falcon is described as "Website development" because the supplied brief did not state WordPress for them; change it on the case-study pages if they are WordPress.
- Privacy Policy and Terms are practical plain-language drafts. Have them reviewed by a legal professional before relying on them.
- No social profile links are published because none were verified.
