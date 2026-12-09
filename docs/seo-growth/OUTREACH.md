# Outreach & Directory Strategy — KivuStack Apps

Reusable per-app outreach plan. **Status column stays blank until work is
actually done** — never mark a submission, review, or backlink as completed
without evidence (live URL + date). Rules for every row: official accounts
only, honest descriptions, no paid links, no spam, no copied competitor text,
no fabricated ratings/reviews/downloads. Official links to use everywhere:
website `https://kivustack.pages.dev/`, app page `/products/<slug>/`, Play
listing, privacy policy URL, support email per app.

## General channels (all live apps)

| Platform | URL / route | Action | Required info | Status |
|---|---|---|---|---|
| Google Play developer page | play.google.com/store/apps/dev?id=9218212070994413108 | Already live — keep website field = kivustack.pages.dev | — | Live (verify) |
| GitHub company hub | github.com/hervecoder/KivuStack | Link website + apps in repo profile/README | — | Live (verify) |
| LinkedIn company page | linkedin.com/company/kivustack | Launch/announcement posts per app with website + Play links | App icon, screenshots | |
| Product Hunt | producthunt.com | Launch post per flagship app (Perime, Radio, Menya first) | Maker account, tagline, screenshots, Play link | |
| AlternativeTo | alternativeto.net | List each app under real alternatives (e.g. Menya vs Duolingo-style apps) | Official URLs only | |
| AppBrain | appbrain.com | Claim/verify developer listing if offered | Play package ID | |
| APKCombo / APKPure | apkcombo.com, apkpure.com | Only submit/claim the **official** listing, watch for impersonators | Package ID, Play URL | |
| F-Droid | f-droid.org | **Not suitable** — apps are closed-source Play builds; do not submit | — | N/A |
| Bing Webmaster + IndexNow | bing.com/toolbox/webmaster | Import GSC property; submit sitemap | — | |

## Per-app community & partnership outreach

| App | Where (Rwanda-first communities) | Offer / post angle | Status |
|---|---|---|---|
| Perime | Driving schools in Musanze/Kigali; RTDA/RNP-adjacent learner groups; YouTube/Facebook/TikTok exam-prep creators | Free practice for students; referral link to website product page | |
| Rwanda Radio | r/Rwanda, Rwandese diaspora Facebook groups, X (Twitter) Rwanda timelines | "Live Rwandan FM in one app" launch post + station-request thread | |
| Menya Icyongereza | English-teaching centres, school parent groups, r/Rwanda | Teacher/student trial announcements; classroom-use stories (real only) | |
| Indirimbo | Church worship teams & choirs (ADEPR/partner churches), gospel WhatsApp/Facebook groups | Worship-team announcement with website guide link | |
| GTA Cheat Codes | r/GTA, r/GTA5, gaming Discord/Reddit communities | Launch post as offline reference; follow community rules, disclose maker | |
| Currency Converter | Forex/gold-trading WhatsApp & Telegram groups (East Africa), finance forums | Price-alert feature demos dated honestly (no live-rate claims in posts) | |
| Focus | r/GetMotivated, r/ADHD, study communities, university student groups | Pomodoro + strict-blocker demo; guide link | |
| Bulk Compressor | r/Android, photo/form-filling communities (jobs, visas, exams) | "Photo to exact KB for forms" demo post | |
| Amazina y'Abana | Parent/teacher groups (after launch only) | Waitlist announcement now; launch post at release | |

## Domain & authority plan (owner decision — not executed)

Current host `kivustack.pages.dev` is a shared `pages.dev` subdomain: usable
now (already cited on Play), but a custom domain is stronger for trust,
branding, and long-term search equity. **Blocked on owner:** purchase/confirm
ownership of a domain (e.g. `kivustack.com` or `.rw` — check availability;
do not assume). Migration steps when ready:

1. Add the custom domain in Cloudflare Pages (Custom domains) — never move
   DNS blindly; keep `kivustack.pages.dev` responding during transition.
2. Add 301 redirects from the `pages.dev` host to the custom domain
   (Cloudflare Bulk Redirects / Pages rules) so existing Play links keep working.
3. Change `BASE` in `scripts/generate-site.cjs` to the custom domain,
   regenerate (canonicals, OG, schema, sitemap update automatically), push.
4. Update the website field on every Play listing + in-app privacy links if
   the policy host ever moves (policy URLs currently stay on the worker host).
5. Add the domain property in Google Search Console, resubmit sitemap,
   and keep the old property monitored for coverage regressions.

Until then: no `hreflang` (single-language site), no fabricated backlinks —
authority grows from the Play listings, the GitHub hub, LinkedIn, and honest
community/partnership links listed above.
