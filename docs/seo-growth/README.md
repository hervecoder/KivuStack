# SEO & Growth — KivuStack Website

Owner-operated growth system for `kivustack.pages.dev`. The site is generated
data-first by `scripts/generate-site.cjs`: app facts live in `APPS`, SEO fields
(audience, connectivity, keywords, how-to steps, FAQs) live in `SEO`, and
articles live in `GUIDES`. A new product = one `APPS` entry + media files in
`assets/apps/<slug>/` (refresh with `scripts/fetch-store-media.cjs`) +
optionally one `GUIDES` entry. Everything else (pages, schema, sitemap,
header dropdown, footer links) regenerates automatically.

## Keyword map (verified from Google Play + live web research, 2026-12-09)

No search volumes are invented here — phrases are taken from real Play listing
language and live search-result titles. Re-check quarterly in Google Search
Console (Performance report) and replace guesses with measured queries.

| App | Primary query intent | Secondary | Long-tail / guide intent |
|---|---|---|---|
| Perime | amategeko y'umuhanda (road rules) practice | ikizamini cya provisoire ibibazo n'ibisubizo; permis de conduire Rwanda | how to prepare for the provisional driving exam |
| Rwanda Radio | Rwanda radio live FM online | Kigali stations + frequencies (100.7, 102.3…) | listen to Rwanda FM live on Android |
| Menya Icyongereza | learn English from Kinyarwanda | English lessons in Kinyarwanda; offline dictionary | daily learning routine for beginners |
| Indirimbo | Gushimisha Imana hymns | Agakiza hymns; hymn by number | find a hymn quickly during worship |
| GTA Cheat Codes | GTA 5 cheats PS5/PS4/Xbox/PC phone | classic GTA codes by platform | enter GTA cheats safely (story mode) |
| Currency Converter | currency converter 150+ live rates | gold price per gram / troy ounce; BTC ETH USDT | exchange rates & troy ounce explained |
| Focus | focus timer app blocker strict mode | Pomodoro; block TikTok/Instagram studying | Pomodoro technique guide |
| Bulk Compressor | compress image MB to KB exact size | 100KB/500KB/1MB targets; batch offline | shrink photo to exact KB for uploads |
| Amazina (soon) | amazina agezweho yabana | children's Kinyarwanda songs | — (guide after launch) |

## Technical SEO status

- Unique `<title>`/description/canonical per page; `robots index,follow`.
- `SoftwareApplication` JSON-LD per app (publisher, screenshots, installUrl;
  ratings only where Google Play itself shows them), `FAQPage` matching the
  visible FAQ, `BreadcrumbList`, `BlogPosting` per guide, `Organization` +
  `WebSite` on the home page.
- `sitemap.xml` (all pages + guides, regenerated), `robots.txt` allows all
  and references the sitemap, Google site-verification file deployed.
- Internal linking: header Apps mega-menu, related apps, app↔guide panels,
  footer lists every live app on every page.
- Images: real Play icons/screenshots, `loading=lazy`, real width/height
  attributes parsed from WebP headers (no layout shift), descriptive alt text.
- Security/cache headers via `_headers` (nosniff, referrer policy, frame deny,
  permissions policy; asset caching). No `_redirects` needed: every v2 URL is
  preserved, nothing is obsolete.
- Language: site is English only (owner decision). No `hreflang` is emitted
  because there are no translated pages — emitting it without alternates
  would be incorrect. `og:locale` is `en_RW`. Add translations only with
  reviewed content and matching `hreflang` pairs later.
- Performance: static HTML, self-hosted fonts, ~25 KB CSS/JS total, lazy
  media. Field Core Web Vitals are **not measured** (no GSC/CrUX data yet) —
  do not claim passes until Search Console reports them.

## Measurement setup (owner action — needs your GA4 ID)

Analytics is **implemented but inert**: `assets/js/site.js` loads nothing and
sends nothing until a real measurement ID is configured.

1. Create a GA4 property (analytics.google.com) for `kivustack.pages.dev`.
2. Copy its Measurement ID (`G-XXXXXXXXXX`) into the generator: the JS string
   in `scripts/generate-site.cjs` (`var GA_ID="";` → `var GA_ID="G-...";`).
3. Run `node scripts/generate-site.cjs`, commit, push. The `gtag.js` loader,
   pageview config, and event delegation activate automatically.
4. Events already wired: `google_play_click` (with `app` + `link_url`) on every
   Play button. Internal links are not tracked as custom events (pageviews
   cover them). UTM parameters (`utm_source/medium/campaign/content/term`)
   are captured into session storage and appended to outbound Play links on
   click; canonical URLs never carry parameters.
5. Never add a fabricated or another property's ID. Without an ID the site
   makes zero analytics requests — which keeps the current privacy statements
   accurate.

## Google Search Console checklist (owner action)

The repo already contains a Google verification file (`google*.html`, deployed
by both build pipelines), so the property may already be verified.

1. Open Search Console → select the `kivustack.pages.dev` property (create a
   URL-prefix property and verify by HTML file if it does not exist yet).
2. Sitemaps → submit `sitemap.xml`.
3. URL Inspection → Request Indexing for: `/`, `/apps/`, `/about/`,
   `/contact/`, `/privacy/`, `/guides/`, each `/guides/<slug>/`, and each
   `/products/<slug>/` (14 core pages + 8 guides = 22 URLs).
4. After 1–2 weeks, use Performance data (queries, CTR, positions) to refine
   titles/descriptions in `SEO`/`GUIDES` — evidence first, no invented volumes.
5. Optional: add the same property to Bing Webmaster Tools (import from GSC).

Indexing and ranking take time and cannot be guaranteed by any implementation;
this setup makes every page eligible, crawlable, and structured for rich
results. The Play listings (already ranking for app names) remain the primary
discovery channel while website pages build long-tail visibility.
