// KivuStack website v3 generator — data-driven multi-page static site.
// Usage: node scripts/generate-site.cjs
// Regenerates: index.html, apps/, products/<slug>/, about/, contact/, privacy/,
// 404.html, sitemap.xml, assets/css/site.css, assets/js/site.js
// App facts (titles, downloads, ratings, updates) verified on Google Play 2026-12-09.
// Media (assets/apps/<slug>/) downloaded separately via scripts/fetch-store-media.cjs.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const BASE = 'https://kivustack.pages.dev';
const TODAY = '2026-12-09';
const COMPANY = {
  name: 'KivuStack Ltd', legal: 'KIVUSOFT LTD',
  email: 'kivustack@prymetech.space', support: 'ndatimanah@gmail.com',
  phone: '+250 788 762 976', whatsapp: 'https://wa.me/250788762976',
  address: 'Kimonyi, Musezero, Kivumu, Musanze, Rwanda',
  github: 'https://github.com/hervecoder/KivuStack',
  linkedin: 'https://www.linkedin.com/company/kivustack',
  playDev: 'https://play.google.com/store/apps/dev?id=9218212070994413108',
};
const APPS = [
  { slug:'perime', name:'Amategeko yumuhanda Perime App', short:'Perime App', pkg:'com.perime.perimeapp', cat:'Education', downloads:'1K+', floor:1000, rating:'4.4', reviews:62, content:'Rated for 3+', updated:'Dec 5, 2026', support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/', live:true, flagship:true,
    tagline:'Learn Rwanda’s road rules and prepare for the driving licence exam.',
    desc:['Perime App is KivuStack’s flagship learning product: a complete study companion for Rwanda’s road rules examination, built to help candidates understand the rules — not just memorize answers. Lessons, practice exams, mistake review and progress tracking work together in one focused app.','Whether you are preparing for the provisional licence (permis de conduire) or refreshing rules you learned earlier, Perime turns small moments on your phone into steady exam readiness.'],
    features:['Structured lessons on road rules and safe driving','Practice exams that mirror the real examination format','Review every mistake and revisit weak topics','Track scores and progress over time','Extensive question bank for the provisional exam','Independent educational app — not a government service'],
    safety:'Declared on Google Play: the app may collect account-related data (including location and personal info types) to provide accounts and sync progress. Data is encrypted in transit, and account deletion is available in-app (Profile → delete account).' },
  { slug:'radio', name:'Rwanda Radio: FM Live Stations', short:'Rwanda Radio', pkg:'com.kivustack.radio', cat:'Music & Audio', downloads:'100+', floor:100, rating:null, reviews:null, content:'Rated for 3+', updated:'Dec 8, 2026', support:'kivustack@prymetech.space', privacy:'https://perime.ndatimanah.workers.dev/radiofm', live:true,
    tagline:'Listen live to Rwandan FM and online radio — news, music, sport, talk and gospel.',
    desc:['Rwanda Radio is the simple way to listen to live Rwandan radio on Android. Stream stations from Kigali and across Rwanda — whether you are at home or abroad, stay connected to home with trusted broadcasters in one lightweight app.','The station directory is bundled with the app and hand-checked, so browsing works offline; playback connects directly to each broadcaster’s stream when you press play.'],
    features:['Live Rwanda FM and online radio streams','Curated stations from Kigali and other regions','Real FM frequencies when broadcasters publish them','Search by station name, city, genre or category','Favorites and recently tuned stations','Sleep timer and built-in equalizer; clean dark interface'],
    safety:'Declared on Google Play: no data shared with third parties; the app may collect app info & performance data. Favorites, recents (custom stations, equalizer and settings) stay on your device.' },
  { slug:'menya', name:'Menya Icyongereza App', short:'Menya Icyongereza', pkg:'com.kivustack.igaicyongereza', cat:'Education', downloads:'100+', floor:100, rating:null, reviews:null, content:'Rated for 3+', updated:'Dec 5, 2026', support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/menyaicyongereza', live:true,
    tagline:'Learn English from Kinyarwanda — a step-by-step course with exams, certificates and an offline dictionary.',
    desc:['Menya Icyongereza teaches English through Kinyarwanda: every word, grammar point and dialogue is explained in the language learners already think in. Stages, units and lessons unlock as you progress, so learning feels structured like a game.','Start free, learn offline, and build a daily habit with goals, streaks and XP — no account required to begin.'],
    features:['Structured course: stages, units, lessons, reviews and exams','Bilingual teaching with Kinyarwanda explanations and audio','Stage exams and a completion certificate','Tombora flashcards with smart repetition','Offline Kinyarwanda–English dictionary and translator','Daily goals, streaks, XP and progress tracking'],
    safety:'Declared on Google Play: no data shared with third parties; the app may collect app info & performance data. Learning progress stays on your device.' },
  { slug:'indirimbozimana', name:'Indirimbo zo mu Gitabo Zose', short:'Indirimbo', pkg:'com.kivustack.indirimbozomugitabo', cat:'Entertainment', downloads:'10K+', floor:10000, rating:'4.4', reviews:89, content:'Rated for 3+', updated:'Nov 30, 2026', support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/indirimbozimana', live:true, badge:'#5 Top Free Entertainment on Google Play',
    tagline:'Hymns from Gushimisha Imana and Agakiza — find, read and sing anywhere, without flipping pages.',
    desc:['Indirimbo zo mu Gitabo Zose brings the beloved hymn books Gushimisha Imana and Agakiza to your phone or tablet. Search by hymn number or title and read the words clearly — in church, in meetings, or in your personal worship time at home.','Made for Christians, worship leaders, choirs and everyone who loves praise and worship: find the hymn you need in seconds and keep singing without searching through a paper book.'],
    features:['Gushimisha Imana hymns for worship and praise','Agakiza hymns for meetings and Christian life','Search instantly by hymn number or title','Comfortable reading with adjustable text size','Fast opening — made for use during services','For worship leaders, choirs and personal devotion'],
    safety:'Declared on Google Play: no data shared with third parties; the app may collect app info & performance data.' },
  { slug:'cheatcodes', name:'Cheat Codes for 6 (VI) + All', short:'GTA Cheat Codes', pkg:'com.kivustack.cheatcodes', cat:'Entertainment', downloads:'100+', floor:100, rating:null, reviews:null, content:'Mature 17+', updated:'Nov 20, 2026', support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/cheatcodes', privacyTerms:'https://perime.ndatimanah.workers.dev/cheatcodesterms', live:true,
    tagline:'An offline cheat-code reference for classic GTA games — search, pin favorites and track secrets.',
    desc:['Cheat Codes for 6 (VI) + All is an unofficial fan guide and offline reference for classic single-player cheat codes (story mode only). Browse verified codes across seven released games, from GTA V and the HD generation back to the top-down retro classics.','An unofficial fan guide — not affiliated with Rockstar Games. The VI section is clearly marked as predictions until real codes are verified.'],
    features:['327 codes across 7 released games (V, IV, San Andreas, Vice City, III, 2, 1)','PC, PlayStation, Xbox and phone-dial code entries','Search, filters, favorites, pinning and adjustable text size','Secret checklists: side missions, hidden packages, world secrets','VI section clearly marked as predictions','100% offline — the full database works without data'],
    safety:'Declared on Google Play: no data shared with third parties; no data collected. All data stays on your device.' },
  { slug:'currency-converter', name:'Currency Converter & Rates', short:'Currency Converter', pkg:'com.kivustack.currencyconverter', cat:'Finance', downloads:'5+', floor:5, rating:null, reviews:null, content:'Rated for 3+', updated:'Dec 6, 2026', support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/currencyconvert', live:true,
    tagline:'Convert 150+ currencies and track gold, metals and crypto — live online, or offline without a connection.',
    desc:['Currency Converter & Rates turns your phone into a pocket forex desk: convert 150+ world currencies, follow live gold and precious-metal prices, and check Bitcoin, Ethereum and Tether against fiat — with historical charts in the same app.','Built for everyday money moments: travel budgets, international shopping, online payments and quick market checks, with an offline calculator when signal is weak.'],
    features:['Convert 150+ currencies at real-time rates','Live gold, silver, platinum and palladium prices','Track BTC, ETH and USDT against 150+ fiat currencies','Offline calculator — no connection needed','Historical currency, metal and price charts','Custom price alerts and favorite pairs'],
    safety:'Declared on Google Play: no data shared with third parties; the app may collect app info & performance data. Conversions, favorites and alerts stay on your device; rate requests go only to public rate providers.' },
  { slug:'focus', name:'Study: Focus App Blocker Timer', short:'Focus', pkg:'com.kivustack.focus', cat:'Productivity', downloads:'100+', floor:100, rating:null, reviews:null, content:'Rated for 3+', updated:'Oct 21, 2026', support:'ndatimanah@gmail.com', privacy:'https://focus-block-privacy.ndatimanah.workers.dev/', live:true,
    tagline:'A Pomodoro focus timer with strict app blocking, schedules and screen-time limits that hold the line.',
    desc:['Study combines a Pomodoro-style study timer with strict app blocking, smart schedules and daily, weekly and monthly usage limits. Pick the apps that steal your attention — Instagram, TikTok, YouTube, games — then start a session and the app holds the line while you study, work or rest.','Lightweight (under 2 MB), private by design: no accounts, no ads, no analytics. Your sessions and settings never leave your phone.'],
    features:['Focus timer: 15/25/45/60 minutes, custom up to 8 hours','Strict mode with deliberate emergency exit only','App blocker with a calm blocking screen','Recurring schedules (incl. overnight) with live countdown','Per-app daily, weekly and monthly limits + dashboard','Daily goals, streaks, stats and session history'],
    safety:'Declared on Google Play: no data shared with third parties; no data collected. Study uses Android’s AccessibilityService API only to detect which app you selected has opened, so it can show the blocking screen — it never reads screen content, messages or input.' },
  { slug:'bulk-image-compressor', name:'Bulk Image Compressor MB to KB', short:'Bulk Image Compressor', pkg:'com.kivustack.bulkimagecompressor', cat:'Tools', downloads:'10+', floor:10, rating:null, reviews:null, content:'Rated for 3+', updated:'Oct 12, 2026', support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/bulkimagecompressor', live:true,
    tagline:'Shrink photos from MB to KB in seconds, right on your phone — exact target sizes, 100% offline.',
    desc:['Camera photos eat megabytes and uploads fail the moment a file passes a size limit. Bulk Image Compressor shrinks single photos and whole batches to an exact target size — 100 KB, 500 KB, 1 MB — tuning quality automatically to land at or below it.','Every byte is processed on your device: no accounts, no uploads, no waiting on servers. Originals stay untouched; every export is saved as a new file.'],
    features:['Batch compression — up to 10 photos at once','Precision targets from 20 KB to 5 MB','JPG, PNG and WebP with before/after sizes shown','Resize by pixels with locked aspect ratio','Crop, rotate and flip before exporting','100% offline — pictures never leave your device'],
    safety:'Declared on Google Play: no data shared with third parties; no data collected. Compression happens entirely on your device.' },
  { slug:'amazina', name:'Amazina y’Abana', short:'Amazina y’Abana', pkg:'com.kivustack.amazinayabana', cat:'Coming soon', downloads:null, floor:0, rating:null, reviews:null, content:null, updated:null, support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/amazinayabana', live:false,
    tagline:'Well-loved Kinyarwanda children’s songs in one place — in development, coming soon to Google Play.',
    desc:['Amazina y’Abana (popular songs for children) is in development at KivuStack. The app will bring a curated collection of beloved Kinyarwanda children’s songs together for listening and singing along at home and in class.','It is not published on Google Play yet. Join the waitlist by email and we will announce the launch — the privacy policy is already live below.'],
    features:['Planned: a curated collection of Kinyarwanda children’s songs','Planned: a simple, child-friendly listening experience','Planned: sing-along favourites for home and classroom','Now available: the app’s privacy policy (link below)'],
    safety:'Privacy policy published in advance: https://perime.ndatimanah.workers.dev/amazinayabana. The app has not launched yet; final data practices will be confirmed at release.' },
];
const liveApps = APPS.filter((a) => a.live);
const floorSum = liveApps.reduce((s, a) => s + a.floor, 0);
const floorText = (Math.floor(floorSum / 1000) * 1000).toLocaleString('en-US') + '+';
const playUrl = (a) => 'https://play.google.com/store/apps/details?id=' + a.pkg;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ico = (id) => '<svg class="ico" aria-hidden="true"><use href="#' + id + '"></use></svg>';
function shotsFor(slug) {
  const dir = path.join(ROOT, 'assets', 'apps', slug);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => /^shot-\d+\.webp$/.test(f)).sort((a, b) => parseInt(a.slice(5)) - parseInt(b.slice(5)));
}
function sprite() {
  let block = '<svg class="sprite" aria-hidden="true" style="display:none"></svg>';
  try {
    const idx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const m = idx.match(/<svg class="sprite"[\s\S]*?<\/svg>/);
    if (m) block = m[0];
  } catch (e) {}
  const extras = {
    'i-mail': '<symbol id="i-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></symbol>',
    'i-phone': '<symbol id="i-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 1.9z"/></symbol>',
    'i-pin': '<symbol id="i-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></symbol>',
    'i-star': '<symbol id="i-star" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1z"/></symbol>',
    'i-grid': '<symbol id="i-grid" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></symbol>',
    'i-book': '<symbol id="i-book" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></symbol>',
    'i-music': '<symbol id="i-music" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></symbol>',
  };
  let out = block;
  for (const id of Object.keys(extras)) {
    if (!out.includes('id="' + id + '"')) out = out.replace(/<\/svg>\s*$/, extras[id] + '</svg>');
  }
  return out;
}
const SPRITE = sprite();
function head(prefix, title, desc, canonical, ld, ogImage) {
  const ogImg = ogImage || (BASE + '/assets/images/og-image.svg');
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
    + '<title>' + esc(title) + '</title>\n<meta name="description" content="' + esc(desc) + '">\n'
    + '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">\n'
    + '<link rel="canonical" href="' + BASE + canonical + '">\n<meta name="theme-color" content="#0b1020">\n'
    + '<link rel="icon" type="image/svg+xml" href="' + prefix + 'assets/images/favicon.svg">\n'
    + '<meta property="og:type" content="website">\n<meta property="og:site_name" content="KivuStack Ltd">\n'
    + '<meta property="og:title" content="' + esc(title) + '">\n<meta property="og:description" content="' + esc(desc) + '">\n'
    + '<meta property="og:url" content="' + BASE + canonical + '">\n<meta property="og:image" content="' + ogImg + '">\n'
    + '<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="' + esc(title) + '">\n<meta name="twitter:description" content="' + esc(desc) + '">\n<meta name="twitter:image" content="' + ogImg + '">\n'
    + '<link rel="preload" href="' + prefix + 'assets/fonts/source-sans-3-latin.woff2" as="font" type="font/woff2" crossorigin>\n'
    + '<script>document.documentElement.classList.add("js")</script>\n'
    + '<link rel="stylesheet" href="' + prefix + 'assets/css/site.css">\n'
    + (ld ? (Array.isArray(ld) ? ld : [ld]).map(function (x) { return '<script type="application/ld+json">' + JSON.stringify(x) + '</script>\n'; }).join('') : '')
    + '</head>\n<body>\n' + SPRITE + '\n'
    + '<a class="skip-link" href="#main">Skip to content</a>\n'
    + '<div class="progress" aria-hidden="true"><span id="progressBar"></span></div>\n';
}
function header(prefix, active) {
  const item = (href, label, key) => '<a href="' + prefix + href + '"' + (active === key ? ' class="active" aria-current="page"' : '') + '>' + label + '</a>';
  const dropItems = APPS.map((a) => '<a class="drop-item" href="' + prefix + 'products/' + a.slug + '/" role="menuitem"><img src="' + prefix + 'assets/apps/' + a.slug + '/icon.webp" alt="" width="34" height="34" loading="lazy"><span><strong>' + esc(a.short) + '</strong><small>' + esc(a.live ? a.cat : 'Coming soon') + '</small></span></a>').join('');
  const chev = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return '<header class="site-head" id="siteHead"><div class="wrap head-in">'
    + '<a class="brand" href="' + prefix + 'index.html" aria-label="KivuStack Ltd home"><img src="' + prefix + 'assets/images/kivustack-logo.svg" alt="KivuStack Ltd" width="148" height="36"></a>'
    + '<button class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="mainNav" aria-label="Open navigation"><span></span><span></span><span></span></button>'
    + '<nav class="main-nav" id="mainNav" aria-label="Primary">'
    + item('index.html', 'Home', 'home')
    + '<div class="nav-item has-drop" id="appsDropItem"><button type="button" class="nav-drop-btn' + (active === 'apps' ? ' active' : '') + '" id="appsDropBtn" aria-haspopup="true" aria-expanded="false">Apps ' + chev + '</button>'
    + '<div class="drop-menu" id="appsDropMenu" role="menu" aria-label="All apps">' + dropItems + '<a class="drop-all" href="' + prefix + 'apps/" role="menuitem">View all apps ' + ico('i-arrow-right') + '</a></div></div>'
    + item('about/', 'About', 'about') + item('contact/', 'Contact', 'contact') + item('privacy/', 'Privacy', 'privacy')
    + '</nav>'
    + '<div class="head-actions">'
    + '<a class="head-icon" href="' + COMPANY.github + '" target="_blank" rel="noopener" aria-label="KivuStack on GitHub">' + ico('i-github') + '</a>'
    + '<a class="head-icon" href="' + COMPANY.linkedin + '" target="_blank" rel="noopener" aria-label="KivuStack Ltd on LinkedIn">' + ico('i-linkedin') + '</a>'
    + '<a class="btn btn-primary btn-head" href="' + COMPANY.playDev + '" target="_blank" rel="noopener">Google Play ' + ico('i-external') + '</a>'
    + '</div>'
    + '</div></header>\n<main id="main">\n';
}
function footer(prefix) {
  const appLinks = liveApps.map((a) => '<li><a href="' + prefix + 'products/' + a.slug + '/">' + esc(a.short) + '</a></li>').join('');
  return '</main>\n<footer class="site-foot"><div class="wrap foot-grid">'
    + '<div class="foot-brand"><a class="brand brand-dark" href="' + prefix + 'index.html"><img src="' + prefix + 'assets/images/kivustack-logo-dark.svg" alt="KivuStack Ltd" width="148" height="36"></a>'
    + '<p>KivuStack Ltd builds useful, reliable and accessible software — mobile apps, web platforms and digital products made in Rwanda, for everyday use everywhere.</p>'
    + '<p class="foot-legal">KivuStack Ltd<br>Legal Entity: ' + COMPANY.legal + '<br>' + COMPANY.address + '</p></div>'
    + '<nav class="foot-col" aria-label="Explore"><h4>Explore</h4><ul><li><a href="' + prefix + 'index.html">Home</a></li><li><a href="' + prefix + 'apps/">All apps</a></li><li><a href="' + prefix + 'about/">About KivuStack</a></li><li><a href="' + prefix + 'contact/">Contact</a></li><li><a href="' + prefix + 'privacy/">Privacy policies</a></li></ul></nav>'
    + '<nav class="foot-col" aria-label="Featured apps"><h4>Featured apps</h4><ul>' + appLinks + '</ul></nav>'
    + '<div class="foot-col"><h4>Contact</h4><ul class="foot-contact">'
    + '<li>' + ico('i-mail') + '<a href="mailto:' + COMPANY.email + '">' + COMPANY.email + '</a></li>'
    + '<li>' + ico('i-mail') + '<a href="mailto:' + COMPANY.support + '">' + COMPANY.support + '</a></li>'
    + '<li>' + ico('i-phone') + '<a href="tel:+250788762976">' + COMPANY.phone + '</a></li>'
    + '<li>' + ico('i-pin') + '<span>' + COMPANY.address + '</span></li></ul>'
    + '<p class="foot-social"><a href="' + COMPANY.github + '" target="_blank" rel="noopener" aria-label="GitHub">' + ico('i-github') + '</a><a href="' + COMPANY.linkedin + '" target="_blank" rel="noopener" aria-label="LinkedIn">' + ico('i-linkedin') + '</a><a href="' + COMPANY.playDev + '" target="_blank" rel="noopener" aria-label="Google Play developer page">' + ico('i-external') + '</a></p></div>'
    + '</div><div class="wrap foot-bottom"><p>© 2026 KivuStack Ltd (Legal Entity: ' + COMPANY.legal + ') — Building useful, reliable, and accessible technology.</p>'
    + '<p><a href="' + COMPANY.github + '/blob/main/LICENSE" target="_blank" rel="noopener">License</a> · <a href="' + COMPANY.github + '/blob/main/SECURITY.md" target="_blank" rel="noopener">Security</a> · <a href="' + prefix + 'sitemap.xml">Sitemap</a></p></div></footer>\n'
    + '<script src="' + prefix + 'assets/js/site.js" defer></script>\n</body>\n</html>\n';
}
function playBtn(a) {
  if (!a.live) return '<span class="btn btn-ghost btn-disabled" aria-disabled="true">Coming soon on Google Play</span>';
  return '<a class="play-btn" href="' + playUrl(a) + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3.5v17c0 .8.9 1.3 1.6.9l12.8-8.5c.6-.4.6-1.4 0-1.8L5.6 2.6C4.9 2.2 4 2.7 4 3.5z" fill="currentColor"/></svg><span><small>Get it on</small><strong>Google Play</strong></span></a>';
}
function metaLine(a) {
  const bits = [];
  if (a.rating) bits.push('<span class="rate-star">' + ico('i-star') + a.rating + '</span>');
  if (a.downloads) bits.push(a.downloads + ' downloads');
  bits.push(esc(a.cat));
  return '<p class="card-meta">' + bits.join(' · ') + '</p>';
}
function appCard(a, prefix) {
  return '<article class="app-card rv" data-cat="' + esc(a.cat) + '"><div class="app-card-top"><img src="' + prefix + 'assets/apps/' + a.slug + '/icon.webp" alt="' + esc(a.name) + ' icon" width="64" height="64" loading="lazy">'
    + (a.live ? '<span class="chip chip-live">On Google Play</span>' : '<span class="chip chip-soon">Coming soon</span>') + '</div>'
    + '<h3><a href="' + prefix + 'products/' + a.slug + '/">' + esc(a.short) + '</a></h3>'
    + metaLine(a)
    + '<p class="card-tag">' + esc(a.tagline) + '</p>'
    + '<p class="card-link"><a href="' + prefix + 'products/' + a.slug + '/">View app ' + ico('i-arrow-right') + '</a></p></article>';
}
function crumbs(prefix, label) {
  return '<p class="crumbs"><a href="' + prefix + 'index.html">Home</a> <span aria-hidden="true">/</span> <a href="' + prefix + 'apps/">Apps</a> <span aria-hidden="true">/</span> <span aria-current="page">' + esc(label) + '</span></p>';
}
function homePage() {
  const p = '';
  const tiles = liveApps.map((a) => '<a class="hero-app rv" href="' + p + 'products/' + a.slug + '/"><img src="' + p + 'assets/apps/' + a.slug + '/icon.webp" alt="" width="72" height="72" loading="lazy"><span>' + esc(a.short) + '</span></a>').join('');
  const feat = APPS.find((a) => a.slug === 'perime');
  const featShots = shotsFor('perime').slice(0, 3).map((f, i) => '<img src="' + p + 'assets/apps/perime/' + f + '" alt="Perime App screenshot ' + (i + 1) + '" loading="lazy" width="300" height="169">').join('');
  const ld = [{ '@context': 'https://schema.org', '@type': 'Organization', name: 'KivuStack Ltd', legalName: COMPANY.legal, url: BASE + '/', email: COMPANY.email, telephone: '+250788762976', address: { '@type': 'PostalAddress', streetAddress: 'Kimonyi, Musezero, Kivumu', addressLocality: 'Musanze', addressCountry: 'RW' }, sameAs: [COMPANY.github, COMPANY.linkedin, COMPANY.playDev] }, { '@context': 'https://schema.org', '@type': 'WebSite', name: 'KivuStack Ltd', url: BASE + '/', inLanguage: 'en', publisher: { '@type': 'Organization', name: 'KivuStack Ltd' } }];
  return head(p, 'KivuStack Ltd — Software & Digital Products', 'KivuStack Ltd builds useful, reliable and accessible Android apps and digital products from Rwanda — Perime, Rwanda Radio, Menya Icyongereza, Indirimbo, Currency Converter, Focus and more. Now on Google Play.', '/', ld)
    + header(p, 'home')
    + '<section class="hero"><div class="ribbon" aria-hidden="true"></div><div class="wrap hero-grid">'
    + '<div class="hero-copy"><p class="eyebrow rv">KivuStack Ltd — Software & Technology Company</p>'
    + '<h1 class="rv">Practical software for <span class="accent-word">real-world problems.</span></h1>'
    + '<p class="lead rv">We design and build useful, reliable and accessible digital products — mobile apps people open every day, made with care in Rwanda and published on Google Play.</p>'
    + '<p class="hero-cta rv"><a class="btn btn-primary" href="' + p + 'apps/">Explore our apps ' + ico('i-arrow-right') + '</a><a class="btn btn-ghost-light" href="' + p + 'about/">About KivuStack</a></p>'
    + '<p class="hero-note rv"><span class="dot-live" aria-hidden="true"></span> Eight apps live on Google Play today — explore the portfolio below.</p></div>'
    + '<div class="hero-apps rv" aria-label="KivuStack apps">' + tiles + '</div>'
    + '</div></section>'
    + '<section class="stats" aria-label="KivuStack in numbers"><div class="wrap stats-grid">'
    + '<div class="stat rv"><strong>' + liveApps.length + '</strong><span>apps live on Google Play</span></div>'
    + '<div class="stat rv"><strong>' + floorText + '</strong><span>downloads across our apps*</span></div>'
    + '<div class="stat rv"><strong>4.4 ★</strong><span>top-rated apps · 151 reviews</span></div>'
    + '<div class="stat rv"><strong>' + APPS.length + '</strong><span>products presented here</span></div>'
    + '</div><p class="wrap stats-note">*Combined lower bounds from public Google Play download buckets, December 2026.</p></section>'
    + '<section class="section"><div class="wrap"><div class="sec-head rv"><p class="kicker">Flagship product</p><h2>Perime App — learn the road rules, pass the exam.</h2><p>Our flagship product helps Rwandans prepare for the driving licence examination with structured lessons, practice exams and mistake review.</p></div>'
    + '<div class="feat-grid"><div class="feat-copy rv"><img class="feat-icon" src="' + p + 'assets/apps/perime/icon.webp" alt="Perime App icon" width="84" height="84">'
    + '<p class="card-meta"><span class="rate-star">' + ico('i-star') + '4.4</span> · 62 reviews · 1K+ downloads · Education</p>'
    + '<p>Perime App — Amategeko y’Umuhanda — teaches road rules and safe driving in an easy, clear format: study lessons, take practice exams, review every mistake and track your progress toward the provisional licence exam.</p>'
    + '<p class="btn-row">' + playBtn(feat) + '<a class="btn btn-ghost" href="' + p + 'products/perime/">Discover Perime ' + ico('i-arrow-right') + '</a></p>'
    + '<p class="small-note">An independent educational app — not a government service.</p></div>'
    + '<div class="feat-shots rv">' + featShots + '</div></div></div></section>'
    + '<section class="section alt"><div class="wrap"><div class="sec-head rv"><p class="kicker">Our apps</p><h2>Built for everyday life in Rwanda — and beyond.</h2><p>Eight live apps on Google Play, each focused on one job and done properly: learning, music, money, focus and more.</p></div>'
    + '<div class="cards">' + liveApps.map((a) => appCard(a, p)).join('') + appCard(APPS.find((x) => !x.live), p) + '</div>'
    + '<p class="center-link rv"><a class="btn btn-ghost" href="' + p + 'apps/">Browse all apps ' + ico('i-arrow-right') + '</a></p></div></section>'
    + '<section class="section"><div class="wrap"><div class="sec-head rv"><p class="kicker">What we build</p><h2>General-purpose technology, scoped by real requirements.</h2></div><div class="build-grid">'
    + [['i-grid', 'Software applications', 'Purpose-built applications for specific use cases, with attention to the workflows that matter.'], ['i-link', 'Web platforms', 'Accessible, performant web experiences that are fast, maintainable and easy to use.'], ['i-book', 'Mobile applications', 'Reliable Android products for everyday use — stable, testable and respectful of the device.'], ['i-compass', 'Digital products', 'Tools and services that simplify work and communication for individuals and teams.'], ['i-refresh', 'Automation & technology', 'Systems that reduce manual effort, improve reliability and keep operations predictable.'], ['i-terminal', 'Scoped by requirements', 'We choose the right tool for each product and document the decision in its repository.']]
      .map((b) => '<article class="build-card rv"><span class="ico-chip">' + ico(b[0]) + '</span><h3>' + b[1] + '</h3><p>' + b[2] + '</p></article>').join('')
    + '</div></div></section>'
    + '<section class="section dark"><div class="wrap"><div class="sec-head rv"><p class="kicker light">How we work</p><h2>Usefulness over complexity, every time.</h2><p>We focus on what matters and ship iteratively — clear value, consistent behaviour, and technology that stays approachable.</p></div>'
    + '<div class="build-grid">' + [['i-target', 'User-focused engineering', 'Build for real needs, not complexity.'], ['i-leaf', 'Simplicity', 'Prefer clear solutions over clever ones.'], ['i-check', 'Reliability', 'Ship stable, testable and maintainable software.'], ['i-lock', 'Privacy & security', 'Collect little, protect what we hold, and say so plainly.'], ['i-refresh', 'Continuous improvement', 'Iterate based on feedback and evidence.'], ['i-users', 'Open collaboration', 'Share and work in the open where it adds value.']].map((b) => '<article class="build-card dark-card rv"><span class="ico-chip">' + ico(b[0]) + '</span><h3>' + b[1] + '</h3><p>' + b[2] + '</p></article>').join('') + '</div>'
    + '<div class="leader rv"><span class="leader-ava" aria-hidden="true">HN</span><div><h3>Herve NDATIMANA</h3><p>Chief Executive Officer & Software Developer — KivuStack Ltd</p><p class="leader-links"><a href="' + COMPANY.github + '" target="_blank" rel="noopener">GitHub ' + ico('i-external') + '</a> · <a href="' + COMPANY.linkedin + '" target="_blank" rel="noopener">LinkedIn ' + ico('i-external') + '</a></p></div></div>'
    + '</div></section>'
    + '<section class="cta-band"><div class="wrap cta-in rv"><div><h2>Questions, partnerships, or support?</h2><p>Reach the team at ' + COMPANY.email + ' — or find each app’s support email on its product page.</p></div><p class="btn-row"><a class="btn btn-primary" href="' + p + 'contact/">Contact us ' + ico('i-arrow-right') + '</a><a class="btn btn-ghost-light" href="' + COMPANY.playDev + '" target="_blank" rel="noopener">Our Google Play page ' + ico('i-external') + '</a></p></div></section>'
    + footer(p);
}
function appsPage() {
  const p = '../';
  const cats = ['All', ...new Set(APPS.map((a) => a.cat).filter((c) => c !== 'Coming soon'))];
  return head(p, 'Apps — KivuStack Ltd', 'Browse all KivuStack Ltd apps: Perime, Rwanda Radio, Menya Icyongereza, Indirimbo, GTA Cheat Codes, Currency Converter, Focus, Bulk Image Compressor — live on Google Play, plus Amazina y’Abana coming soon.', '/apps/')
    + header(p, 'apps')
    + '<section class="page-hero"><div class="wrap">' + crumbs(p, 'Apps') + '<p class="eyebrow">Our apps</p><h1>Every app, one focused job.</h1><p class="lead">Eight KivuStack apps are live on Google Play today — verified December 2026 — plus one more on its way. Pick a category or open any app to see screenshots, features and privacy details.</p></div></section>'
    + '<section class="section"><div class="wrap"><div class="filter-bar rv" role="group" aria-label="Filter apps by category">'
    + cats.map((c, i) => '<button type="button" class="fchip' + (i === 0 ? ' on' : '') + '" data-filter="' + esc(c) + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' + esc(c) + '</button>').join('')
    + '</div><div class="cards" id="appsGrid">' + APPS.map((a) => appCard(a, p)).join('') + '</div>'
    + '<p class="note-line rv">All store information on this site — titles, downloads, ratings and update dates — is taken from the live Google Play listings. <a href="' + COMPANY.playDev + '" target="_blank" rel="noopener">Visit our Google Play developer page ' + ico('i-external') + '</a></p>'
    + '</div></section>' + footer(p);
}
function appPage(a) {
  const p = '../../';
  const shots = shotsFor(a.slug);
  const shotUrls = shots.map((f) => BASE + '/assets/apps/' + a.slug + '/' + f);
  const publisherOrg = { '@type': 'Organization', name: 'KivuStack Ltd', legalName: COMPANY.legal, url: BASE + '/', sameAs: [COMPANY.playDev, COMPANY.github, COMPANY.linkedin] };
  const ld = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: a.name, alternateName: a.short !== a.name ? a.short : undefined, description: a.tagline, applicationCategory: a.live ? a.cat : 'MobileApplication', operatingSystem: 'Android', inLanguage: 'en', offers: a.live ? { '@type': 'Offer', price: '0', priceCurrency: 'USD' } : undefined, installUrl: a.live ? playUrl(a) : undefined, screenshot: shotUrls.length ? shotUrls : undefined, publisher: publisherOrg, author: publisherOrg };
  if (a.rating) ld.aggregateRating = { '@type': 'AggregateRating', ratingValue: a.rating, ratingCount: String(a.reviews) };
  const crumbsLd = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' }, { '@type': 'ListItem', position: 2, name: 'Apps', item: BASE + '/apps/' }, { '@type': 'ListItem', position: 3, name: a.short, item: BASE + '/products/' + a.slug + '/' }] };
  const facts = [];
  const addF = (k, v) => { if (v) facts.push('<div><dt>' + k + '</dt><dd>' + v + '</dd></div>'); };
  addF('Package ID', '<code>' + a.pkg + '</code>');
  addF('Category', esc(a.cat));
  addF('Downloads', a.downloads ? esc(a.downloads) + ' on Google Play' : 'Not published yet');
  addF('Rating', a.rating ? esc(a.rating) + ' ★ · ' + a.reviews + ' reviews' : 'Not yet rated');
  addF('Content rating', a.content ? esc(a.content) : '—');
  addF('Updated', a.updated ? esc(a.updated) : 'In development');
  addF('Support email', '<a href="mailto:' + a.support + '">' + a.support + '</a>');
  addF('Privacy policy', '<a href="' + a.privacy + '" target="_blank" rel="noopener">Open policy ' + ico('i-external') + '</a>' + (a.privacyTerms ? '<br><a href="' + a.privacyTerms + '" target="_blank" rel="noopener">Terms of Service</a>' : ''));
  const related = liveApps.filter((x) => x.slug !== a.slug).slice(0, 3);
  const gallery = shots.length ? '<section class="section alt"><div class="wrap"><div class="sec-head rv"><p class="kicker">Screenshots</p><h2>Inside the app</h2></div>'
    + '<div class="shots-head"><span class="shots-count">' + shots.length + ' screenshots from Google Play</span><span class="shots-nav"><button type="button" class="icon-btn" data-gallery-prev aria-label="Previous screenshots">' + ico('i-arrow-left') + '</button><button type="button" class="icon-btn" data-gallery-next aria-label="Next screenshots">' + ico('i-arrow-right') + '</button></span></div>'
    + '<div class="shots rv" id="shotsRow">' + shots.map((f, i) => '<img class="shot" src="' + p + 'assets/apps/' + a.slug + '/' + f + '" alt="' + esc(a.name) + ' app screenshot ' + (i + 1) + ' of ' + shots.length + ' from Google Play" loading="lazy" width="480" height="270">').join('') + '</div></div></section>' : '';
  return head(p, a.name + ' — KivuStack Ltd', a.tagline + ' By KivuStack Ltd (Legal Entity: ' + COMPANY.legal + ').', '/products/' + a.slug + '/', [ld, crumbsLd], BASE + '/assets/apps/' + a.slug + '/icon.webp')
    + header(p, 'apps')
    + '<section class="page-hero"><div class="wrap">' + crumbs(p, a.short)
    + '<div class="app-hero"><img class="app-hero-icon rv" src="' + p + 'assets/apps/' + a.slug + '/icon.webp" alt="' + esc(a.name) + ' icon" width="112" height="112">'
    + '<div class="rv"><p class="hero-app-badges">' + (a.badge ? '<span class="chip">' + esc(a.badge) + '</span>' : '') + (a.flagship ? '<span class="chip">Flagship product</span>' : '') + (a.live ? '' : '<span class="chip chip-soon">Coming soon</span>') + '</p>'
    + '<h1>' + esc(a.name) + '</h1><p class="lead">' + esc(a.tagline) + '</p>'
    + '<p class="card-meta">' + (a.rating ? '<span class="rate-star">' + ico('i-star') + a.rating + '</span> · ' : '') + (a.downloads ? esc(a.downloads) + ' downloads · ' : '') + esc(a.cat) + (a.content ? ' · ' + esc(a.content) : '') + '</p>'
    + '<p class="btn-row">' + playBtn(a) + '<a class="btn btn-ghost-light" href="' + a.privacy + '" target="_blank" rel="noopener">Privacy policy ' + ico('i-external') + '</a></p></div></div></div></section>'
    + gallery
    + '<section class="section"><div class="wrap two-col"><div class="main-col">'
    + '<div class="sec-head rv"><p class="kicker">About</p><h2>What it does</h2></div>'
    + a.desc.map((d) => '<p class="body-copy rv">' + esc(d) + '</p>').join('')
    + '<h2 class="sub-h rv">' + (a.live ? 'Key features' : 'What is coming') + '</h2><ul class="check-list">'
    + a.features.map((f) => '<li class="rv">' + ico('i-check') + '<span>' + esc(f) + '</span></li>').join('') + '</ul>'
    + '<div class="panel rv"><h3>Data & privacy</h3><p>' + esc(a.safety) + '</p><p class="btn-row"><a class="btn btn-ghost" href="' + a.privacy + '" target="_blank" rel="noopener">Read the privacy policy ' + ico('i-external') + '</a>' + (a.privacyTerms ? '<a class="btn btn-ghost" href="' + a.privacyTerms + '" target="_blank" rel="noopener">Terms of Service ' + ico('i-external') + '</a>' : '') + '</p></div>'
    + '</div><aside class="side-col"><div class="panel facts rv"><h3>App facts</h3><dl class="facts-list">' + facts.join('') + '</dl></div>'
    + '<div class="panel rv"><h3>Support</h3><p>Questions about ' + esc(a.short) + '?</p><p><a href="mailto:' + a.support + '">' + a.support + '</a></p><p class="small-note">General company contact: <a href="mailto:' + COMPANY.email + '">' + COMPANY.email + '</a></p></div>'
    + '</aside></div></section>'
    + '<section class="section alt"><div class="wrap"><div class="sec-head rv"><p class="kicker">Keep exploring</p><h2>More from KivuStack</h2></div><div class="cards">' + related.map((x) => appCard(x, p)).join('') + '</div></div></section>'
    + footer(p);
}
function aboutPage() {
  const p = '../';
  return head(p, 'About — KivuStack Ltd', 'KivuStack Ltd (Legal Entity: KIVUSOFT LTD) is a Rwandan software company building useful, reliable and accessible Android apps and digital products, led by Herve NDATIMANA.', '/about/')
    + header(p, 'about')
    + '<section class="page-hero"><div class="wrap">' + crumbs(p, 'About') + '<p class="eyebrow">About KivuStack</p><h1>A software company focused on practical digital products.</h1><p class="lead">KivuStack Ltd designs and develops software that is useful, reliable and accessible — applications and platforms intended to serve real needs, with clarity and performance at the core.</p></div></section>'
    + '<section class="section"><div class="wrap two-col"><div class="main-col">'
    + '<div class="sec-head rv"><p class="kicker">Who we are</p><h2>We build for usefulness, not complexity.</h2></div>'
    + '<p class="body-copy rv">KivuStack Ltd is a software and technology company based in Musanze, Rwanda (Legal Entity: ' + COMPANY.legal + '). Our work spans mobile applications, web platforms, automation and emerging technology — each initiative scoped by real requirements and shipped iteratively.</p>'
    + '<p class="body-copy rv">Today that portfolio includes eight apps live on Google Play — from exam preparation and hymn books to radio, language learning, currency tools, focus management and image compression — each one focused on a single everyday job and built to be respectful of the device it runs on.</p>'
    + '<h2 class="sub-h rv">Mission</h2><p class="body-copy rv">To build useful technology that solves real-world problems and creates lasting value for the people and organizations we serve.</p>'
    + '<h2 class="sub-h rv">Vision</h2><p class="body-copy rv">To become a trusted technology company recognised for practical innovation, dependable products, and sustainable impact — maintainable and secure by design.</p>'
    + '<h2 class="sub-h rv">How we choose technology</h2><p class="body-copy rv">No single fixed stack is assumed for all KivuStack products. The correct stack is decided per product and documented where that product lives — maintainability first, safe defaults, and clear documentation. On the web, this very site is a hand-built static site: self-hosted fonts, no tracking, no external requests beyond the pages you visit.</p>'
    + '</div><aside class="side-col"><div class="panel facts rv"><h3>Company facts</h3><dl class="facts-list">'
    + '<div><dt>Company</dt><dd>KivuStack Ltd</dd></div><div><dt>Legal entity</dt><dd>' + COMPANY.legal + '</dd></div>'
    + '<div><dt>Location</dt><dd>' + COMPANY.address + '</dd></div>'
    + '<div><dt>Email</dt><dd><a href="mailto:' + COMPANY.email + '">' + COMPANY.email + '</a></dd></div>'
    + '<div><dt>Support</dt><dd><a href="mailto:' + COMPANY.support + '">' + COMPANY.support + '</a></dd></div>'
    + '<div><dt>Phone / WhatsApp</dt><dd><a href="https://wa.me/250788762976">' + COMPANY.phone + '</a></dd></div>'
    + '<div><dt>Google Play</dt><dd><a href="' + COMPANY.playDev + '" target="_blank" rel="noopener">Developer page ' + ico('i-external') + '</a></dd></div>'
    + '</dl></div>'
    + '<div class="panel leader-panel rv"><span class="leader-ava" aria-hidden="true">HN</span><h3>Herve NDATIMANA</h3><p>Chief Executive Officer & Software Developer</p><p class="small-note">Leads KivuStack Ltd’s design, development and publishing of practical software and digital products.</p><p class="leader-links"><a href="' + COMPANY.github + '" target="_blank" rel="noopener">GitHub ' + ico('i-external') + '</a> · <a href="' + COMPANY.linkedin + '" target="_blank" rel="noopener">LinkedIn ' + ico('i-external') + '</a></p></div>'
    + '</aside></div></section>'
    + '<section class="section alt"><div class="wrap"><div class="sec-head rv"><p class="kicker">Principles</p><h2>How we define, build, and operate.</h2></div><div class="build-grid">'
    + [['i-target', 'User-focused engineering', 'Build for real needs, not complexity.'], ['i-leaf', 'Simplicity', 'Prefer clear solutions over clever ones.'], ['i-check', 'Reliability', 'Ship stable, testable, and maintainable software.'], ['i-lock', 'Security', 'Handle data and access with care.'], ['i-refresh', 'Continuous improvement', 'Iterate based on feedback and evidence.'], ['i-users', 'Open collaboration', 'Share and work in the open where it adds value.']].map((b) => '<article class="build-card rv"><span class="ico-chip">' + ico(b[0]) + '</span><h3>' + b[1] + '</h3><p>' + b[2] + '</p></article>').join('')
    + '</div></div></section>' + footer(p);
}
function contactPage() {
  const p = '../';
  const card = (icon, title, lines, action) => '<article class="contact-card rv"><span class="ico-chip">' + ico(icon) + '</span><h3>' + title + '</h3>' + lines + (action || '') + '</article>';
  return head(p, 'Contact — KivuStack Ltd', 'Contact KivuStack Ltd (Legal Entity: KIVUSOFT LTD): email kivustack@prymetech.space, support ndatimanah@gmail.com, WhatsApp +250 788 762 976, Musanze Rwanda. Per-app support emails on each product page.', '/contact/')
    + header(p, 'contact')
    + '<section class="page-hero"><div class="wrap">' + crumbs(p, 'Contact') + '<p class="eyebrow">Contact</p><h1>Get in touch.</h1><p class="lead">For app support, business enquiries or anything else — reach us through the official channels below. Each app page also lists its own support email.</p></div></section>'
    + '<section class="section"><div class="wrap"><div class="contact-grid">'
    + card('i-mail', 'General email', '<p><a href="mailto:' + COMPANY.email + '">' + COMPANY.email + '</a></p><p class="small-note">Company enquiries and partnerships.</p>', '<p class="btn-row"><a class="btn btn-ghost" href="mailto:' + COMPANY.email + '">Write to us ' + ico('i-arrow-right') + '</a><button type="button" class="btn btn-ghost" data-copy="' + COMPANY.email + '">Copy address</button></p>')
    + card('i-mail', 'App support', '<p><a href="mailto:' + COMPANY.support + '">' + COMPANY.support + '</a></p><p class="small-note">Support for Perime, Menya, Indirimbo, Currency Converter, Focus and Bulk Image Compressor. Rwanda Radio support: <a href="mailto:' + COMPANY.email + '">' + COMPANY.email + '</a>.</p>', '<p class="btn-row"><a class="btn btn-ghost" href="mailto:' + COMPANY.support + '?subject=App%20support">Write to support ' + ico('i-arrow-right') + '</a><button type="button" class="btn btn-ghost" data-copy="' + COMPANY.support + '">Copy address</button></p>')
    + card('i-phone', 'Phone & WhatsApp', '<p><a href="https://wa.me/250788762976">' + COMPANY.phone + '</a></p><p class="small-note">WhatsApp messages welcome.</p>', '<p class="btn-row"><a class="btn btn-ghost" href="https://wa.me/250788762976" target="_blank" rel="noopener">Open WhatsApp ' + ico('i-external') + '</a></p>')
    + card('i-pin', 'Visit / write to us', '<p>KivuStack Ltd<br>Legal Entity: ' + COMPANY.legal + '<br>' + COMPANY.address + '</p>', '<p class="btn-row"><a class="btn btn-ghost" href="' + COMPANY.playDev + '" target="_blank" rel="noopener">Google Play developer page ' + ico('i-external') + '</a></p>')
    + card('i-github', 'GitHub', '<p><a href="' + COMPANY.github + '" target="_blank" rel="noopener">github.com/hervecoder/KivuStack</a></p><p class="small-note">The company hub: public, documented and versioned.</p>', '<p class="btn-row"><a class="btn btn-ghost" href="' + COMPANY.github + '" target="_blank" rel="noopener">Open GitHub ' + ico('i-external') + '</a></p>')
    + card('i-linkedin', 'LinkedIn', '<p><a href="' + COMPANY.linkedin + '" target="_blank" rel="noopener">linkedin.com/company/kivustack</a></p><p class="small-note">Company announcements and updates.</p>', '<p class="btn-row"><a class="btn btn-ghost" href="' + COMPANY.linkedin + '" target="_blank" rel="noopener">Open LinkedIn ' + ico('i-external') + '</a></p>')
    + '</div><div class="panel rv contact-note"><h3>Before you write</h3><p>Please include the app name and your phone model in support emails. For account or data questions in Perime App, use the in-app account options — and never share passwords or sensitive personal information by email or in public issues.</p><p class="btn-row"><a class="btn btn-primary" href="' + p + 'apps/">Browse our apps ' + ico('i-arrow-right') + '</a><a class="btn btn-ghost" href="' + p + 'privacy/">Privacy policies</a></p></div></div></section>' + footer(p);
}
function privacyPage() {
  const p = '../';
  const rows = APPS.map((a) => '<div class="link-row rv"><img src="' + p + 'assets/apps/' + a.slug + '/icon.webp" alt="" width="44" height="44" loading="lazy"><div class="link-row-main"><strong>' + esc(a.name) + '</strong><span><code>' + a.pkg + '</code> · ' + (a.live ? 'Live on Google Play' : 'Coming soon') + '</span></div><span class="link-row-actions"><a href="' + a.privacy + '" target="_blank" rel="noopener">Privacy policy ' + ico('i-external') + '</a>' + (a.live ? ' <a href="' + playUrl(a) + '" target="_blank" rel="noopener">Play listing ' + ico('i-external') + '</a>' : '') + '</span></div>').join('');
  return head(p, 'Privacy Policies — KivuStack Ltd', 'Privacy policy links for every KivuStack Ltd app: Perime, Rwanda Radio, Menya Icyongereza, Indirimbo zo mu Gitabo Zose, GTA Cheat Codes, Currency Converter, Focus, Bulk Image Compressor and Amazina y’Abana.', '/privacy/')
    + header(p, 'privacy')
    + '<section class="page-hero"><div class="wrap">' + crumbs(p, 'Privacy') + '<p class="eyebrow">Privacy</p><h1>Privacy policies, one link per app.</h1><p class="lead">Every KivuStack app publishes its own privacy policy. These pages are hosted by KivuStack and linked from each app’s Google Play listing and from inside the app where applicable.</p></div></section>'
    + '<section class="section"><div class="wrap"><div class="link-rows">' + rows + '</div>'
    + '<div class="panel rv"><h3>Company privacy contact</h3><p>KivuStack Ltd (Legal Entity: ' + COMPANY.legal + ') — <a href="mailto:' + COMPANY.email + '">' + COMPANY.email + '</a> · <a href="mailto:' + COMPANY.support + '">' + COMPANY.support + '</a> · ' + COMPANY.address + '.</p><p class="small-note">Perime App’s policy is served at the root of our policy host; Focus’s policy is served by its own dedicated page. All other apps are served on the same policy host, one path per app.</p></div>'
    + '</div></section>' + footer(p);
}
function notFoundPage() {
  const p = '';
  return head(p, 'Page not found — KivuStack Ltd', 'The page you requested could not be found on kivustack.pages.dev.', '/404.html')
    + header(p, '')
    + '<section class="section notfound"><div class="wrap center-col"><p class="kicker">404</p><h1>That page took a wrong turn.</h1><p class="lead">The address you opened does not exist on kivustack.pages.dev.</p><p class="btn-row center"><a class="btn btn-primary" href="' + p + 'index.html">Back to home</a><a class="btn btn-ghost" href="' + p + 'apps/">Browse apps</a></p></div></section>'
    + footer(p);
}
const CSS = `
@font-face{font-family:"Source Sans 3";src:url("../fonts/source-sans-3-latin.woff2") format("woff2");font-weight:200 900;font-style:normal;font-display:swap}
@font-face{font-family:"Source Code Pro";src:url("../fonts/source-code-pro-latin.woff2") format("woff2");font-weight:200 900;font-style:normal;font-display:swap}
:root{--navy:#0b1020;--navy2:#111a33;--ink:#061b31;--body:#425a75;--muted:#64748d;--accent:#2563eb;--accent-d:#1d4ed8;--accent-soft:#eff6ff;--border:#dbe4f0;--card:#ffffff;--alt:#f6f9fc;--ease-out:cubic-bezier(.22,.61,.36,1);--ease-glide:cubic-bezier(.16,1,.3,1);--ease-spring:cubic-bezier(.34,1.56,.64,1);--shadow:rgba(50,50,93,.25) 0 30px 45px -30px,rgba(0,0,0,.08) 0 18px 36px -18px;--shadow-sm:rgba(50,50,93,.18) 0 12px 24px -14px,rgba(0,0,0,.06) 0 6px 14px -8px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:"Source Sans 3",system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:16px;line-height:1.6;color:var(--body);background:#fff;-webkit-font-smoothing:antialiased}
h1,h2,h3{color:var(--ink);font-weight:300;letter-spacing:-.02em;line-height:1.18;margin:0 0 12px}
h1{font-size:clamp(36px,5.2vw,60px)}
h2{font-size:clamp(27px,3.4vw,38px)}
h3{font-size:20px;font-weight:400;letter-spacing:-.01em}
p{margin:0 0 14px}
a{color:var(--accent);text-decoration:none}
a:hover{color:var(--accent-d)}
img{max-width:100%}
code{font-family:"Source Code Pro",ui-monospace,Menlo,Consolas,monospace;font-size:.86em;background:var(--accent-soft);border:1px solid #dbeafe;padding:1px 6px;border-radius:4px;color:var(--ink);word-break:break-all}
:focus-visible{outline:3px solid #93c5fd;outline-offset:2px;border-radius:4px}
.ico{width:18px;height:18px;vertical-align:-3px;flex:none}
.sprite{position:absolute;width:0;height:0;overflow:hidden}
.skip-link{position:absolute;left:-9999px;top:0;background:var(--navy);color:#fff;padding:10px 16px;z-index:200;border-radius:0 0 6px 0}
.skip-link:focus{left:0;color:#fff}
.progress{position:fixed;top:0;left:0;right:0;height:3px;z-index:120;background:transparent}
.progress span{display:block;height:100%;width:0;background:linear-gradient(90deg,#1e40af,#2563eb,#0ea5e9,#6366f1)}
.wrap{max-width:1180px;margin:0 auto;padding:0 24px}
.js .rv{opacity:0;transform:translateY(18px);transition:opacity .7s var(--ease-glide),transform .7s var(--ease-glide)}
.js .rv.in{opacity:1;transform:none}
.site-head{position:sticky;top:0;z-index:110;background:rgba(255,255,255,.92);backdrop-filter:blur(12px);border-bottom:1px solid var(--border);transition:box-shadow .24s var(--ease-out)}
.site-head.scrolled{box-shadow:var(--shadow-sm)}
.head-in{display:flex;align-items:center;gap:26px;min-height:68px;transition:min-height .24s var(--ease-out)}
.site-head.scrolled .head-in{min-height:56px}
.brand{display:inline-flex;align-items:center;flex:none}
.brand img{display:block;height:36px;width:auto;transition:height .24s var(--ease-out)}
.site-head.scrolled .brand img{height:30px}
.main-nav{margin-left:auto;display:flex;align-items:center;gap:2px}
.main-nav a{display:inline-flex;align-items:center;gap:6px;padding:9px 12px;border-radius:6px;color:var(--ink);font-weight:400;font-size:15px;transition:transform .14s var(--ease-spring),color .14s var(--ease-out),background .14s var(--ease-out)}
.main-nav a:hover{color:var(--accent);transform:scale(.98)}
.main-nav a.active{color:var(--accent);box-shadow:inset 0 -2px 0 var(--accent)}
.main-nav .ico{width:16px;height:16px}
.nav-drop-btn{font-family:inherit;background:none;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:5px;padding:9px 12px;border-radius:6px;color:var(--ink);font-weight:400;font-size:15px;transition:transform .14s var(--ease-spring),color .14s var(--ease-out)}
.nav-drop-btn:hover{color:var(--accent)}
.nav-drop-btn:active{transform:scale(.97)}
.nav-drop-btn.active{color:var(--accent);box-shadow:inset 0 -2px 0 var(--accent)}
.nav-drop-btn .chev{width:15px;height:15px;transition:transform .22s var(--ease-spring)}
.has-drop.open .chev{transform:rotate(180deg)}
.nav-item.has-drop{position:relative}
.drop-menu{position:absolute;top:calc(100% + 10px);left:50%;transform:translate(-50%,6px);width:332px;max-height:min(72vh,540px);overflow:auto;background:#fff;border:1px solid var(--border);border-radius:8px;box-shadow:var(--shadow);padding:10px;opacity:0;visibility:hidden;transition:opacity .18s var(--ease-out),transform .22s var(--ease-glide),visibility .18s;z-index:130}
.has-drop.open .drop-menu{opacity:1;visibility:visible;transform:translate(-50%,0)}
.drop-menu a{display:flex;align-items:center;gap:11px;padding:8px 10px;border-radius:6px;color:var(--ink)}
.drop-menu a:hover{background:var(--accent-soft);transform:none}
.drop-item img{width:34px;height:34px;border-radius:8px;flex:none}
.drop-item strong{display:block;font-size:14.5px;font-weight:600;line-height:1.25}
.drop-item small{display:block;color:var(--muted);font-size:12px;line-height:1.3}
.drop-all{justify-content:space-between;border-top:1px solid #eef2f7;margin-top:6px;padding-top:12px;font-weight:600;color:var(--accent-d)}
.head-actions{display:flex;align-items:center;gap:8px;flex:none;margin-left:6px}
.head-icon{width:38px;height:38px;border-radius:6px;border:1px solid var(--border);display:inline-flex;align-items:center;justify-content:center;color:var(--ink);background:#fff;transition:transform .16s var(--ease-spring),border-color .16s var(--ease-out),color .16s var(--ease-out)}
.head-icon:hover{border-color:var(--accent);color:var(--accent)}
.head-icon:active{transform:scale(.94)}
.head-icon .ico{width:17px;height:17px}
.btn-head{padding:9px 15px;font-size:14.5px;border-radius:6px;white-space:nowrap}
.nav-toggle{display:none;margin-left:auto;background:none;border:1px solid var(--border);border-radius:6px;width:42px;height:40px;cursor:pointer;padding:9px}
.nav-toggle span{display:block;height:2px;background:var(--ink);margin:4px 0;border-radius:2px}
.main-nav.open{display:flex}
.hero{background:radial-gradient(1100px 520px at 85% -10%,#1d3a78 0%,transparent 55%),radial-gradient(800px 480px at -10% 110%,#173a6b 0%,transparent 50%),linear-gradient(120deg,var(--navy) 0%,var(--navy2) 100%);color:#c7d5ea;padding:76px 0 84px;overflow:hidden}
.ribbon{height:10px;background:linear-gradient(90deg,#1e40af,#2563eb,#0ea5e9,#6366f1);transform:rotate(-1.2deg) scaleX(1.02);opacity:.9;margin:-56px 0 44px}
.hero h1{color:#fff}
.hero .lead{color:#b9cbe6;font-size:19px;font-weight:300;max-width:560px}
.accent-word{color:#7db1ff}
.eyebrow{font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin:0 0 14px}
.hero .eyebrow{color:#8ab4ff}
.hero-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:56px;align-items:center}
.hero-cta{display:flex;gap:12px;flex-wrap:wrap;margin:26px 0 14px}
.hero-note{color:#8fa6c8;font-size:14px;display:flex;align-items:center;gap:8px}
.dot-live{width:9px;height:9px;border-radius:50%;background:#34d399;box-shadow:0 0 0 4px rgba(52,211,153,.18);animation:pulse 2.4s infinite}
@keyframes pulse{0%,100%{box-shadow:0 0 0 3px rgba(52,211,153,.20)}50%{box-shadow:0 0 0 7px rgba(52,211,153,.05)}}
.hero-apps{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.hero-app{display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 8px 12px;border-radius:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:#dbe7fa;font-size:12.5px;text-align:center;transition:transform .24s var(--ease-spring),background .24s var(--ease-out),border-color .24s var(--ease-out)}
.hero-app:hover{background:rgba(255,255,255,.11);border-color:rgba(147,197,253,.5);transform:scale(1.04);color:#fff}
.hero-app img{width:64px;height:64px;border-radius:14px;box-shadow:0 10px 20px -10px rgba(0,0,0,.55)}
.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:4px;font-weight:400;font-size:15.5px;border:1px solid transparent;cursor:pointer;transition:transform .16s var(--ease-spring),background .16s var(--ease-out),border-color .16s var(--ease-out),color .16s var(--ease-out)}
.btn:active{transform:scale(.965)}
.btn-primary{background:var(--accent);color:#fff}
.btn-primary:hover{background:var(--accent-d);color:#fff}
.btn-ghost{background:#fff;color:var(--accent);border-color:#bfdbfe}
.btn-ghost:hover{border-color:var(--accent);color:var(--accent-d)}
.btn-ghost-light{background:transparent;color:#fff;border-color:rgba(255,255,255,.45)}
.btn-ghost-light:hover{border-color:#fff;color:#fff}
.btn-ghost-light .ico{color:#fff}
.btn-disabled{opacity:.55;cursor:default;pointer-events:none}
.btn-row{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin:18px 0 0}
.play-btn{display:inline-flex;align-items:center;gap:11px;background:#0b0d12;color:#fff;padding:9px 18px 9px 14px;border-radius:6px;border:1px solid #262b36;transition:transform .16s var(--ease-spring),background .16s var(--ease-out)}
.play-btn:hover{background:#1c2431;color:#fff}
.play-btn:active{transform:scale(.965)}
.play-btn svg{width:22px;height:22px;color:#fff}
.play-btn small{display:block;font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:#aebacd;line-height:1.15}
.play-btn strong{display:block;font-size:16.5px;line-height:1.15;font-weight:600}
.stats{border-bottom:1px solid var(--border);padding:34px 0 8px}
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.stat strong{display:block;font-size:32px;font-weight:300;color:var(--ink);letter-spacing:-.02em}
.stat span{color:var(--muted);font-size:14px}
.stats-note{font-size:12.5px;color:var(--muted);margin:14px 0 22px}
.section{padding:72px 0}
.section.alt{background:var(--alt)}
.section.dark{background:linear-gradient(120deg,var(--navy),var(--navy2));color:#b9cbe6}
.section.dark h2,.section.dark h3{color:#fff}
.section.dark .kicker{color:#8ab4ff}
.sec-head{max-width:720px;margin-bottom:34px}
.kicker{font-size:12.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin:0 0 10px}
.kicker.light{color:#8ab4ff}
.sec-head p{font-size:17px;font-weight:300}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.app-card{background:var(--card);border:1px solid var(--border);border-radius:8px;padding:22px;box-shadow:var(--shadow-sm);transition:border-color .24s var(--ease-out),box-shadow .24s var(--ease-out)}
.app-card:hover{border-color:#93c5fd;box-shadow:var(--shadow)}
.app-card h3{font-size:21px;margin:14px 0 4px}
.app-card h3 a{color:var(--ink)}
.app-card h3 a:hover{color:var(--accent)}
.app-card-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.app-card-top img{width:64px;height:64px;border-radius:14px;box-shadow:0 8px 16px -8px rgba(6,27,49,.4)}
.chip{display:inline-block;font-size:12px;font-weight:600;letter-spacing:.02em;background:var(--accent-soft);color:var(--accent-d);border:1px solid #bfdbfe;border-radius:4px;padding:3px 9px}
.chip-live{background:#ecfdf5;color:#047857;border-color:#a7f3d0}
.chip-soon{background:#fff7ed;color:#c2410c;border-color:#fed7aa}
.card-meta{color:var(--muted);font-size:13.5px;margin:0 0 8px;display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.rate-star{display:inline-flex;align-items:center;gap:3px;color:var(--ink);font-weight:600}
.rate-star .ico{width:14px;height:14px;color:#f59e0b}
.card-tag{font-size:15px;min-height:66px}
.card-link{margin:10px 0 0;font-size:15px}
.card-link a{display:inline-flex;gap:6px;align-items:center}
.card-link .ico{width:15px;height:15px;transition:transform .18s var(--ease-spring)}
.card-link a:hover .ico{transform:translateX(3px)}
.center-link{text-align:center;margin-top:30px}
.note-line{margin-top:26px;font-size:14.5px;color:var(--muted)}
.feat-grid{display:grid;grid-template-columns:1fr 1.1fr;gap:44px;align-items:center}
.feat-icon{border-radius:18px;box-shadow:var(--shadow)}
.feat-copy p{font-size:16.5px}
.feat-shots{display:grid;grid-template-columns:1fr;gap:14px}
.feat-shots img{width:100%;height:auto;border-radius:8px;border:1px solid var(--border);box-shadow:var(--shadow-sm)}
.small-note{font-size:13.5px;color:var(--muted)}
.build-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.build-card{background:#fff;border:1px solid var(--border);border-radius:8px;padding:24px;transition:border-color .24s var(--ease-out),box-shadow .24s var(--ease-out)}
.build-card:hover{border-color:#93c5fd;box-shadow:var(--shadow-sm)}
.build-card p{margin:0;font-size:15px}
.dark-card{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.14)}
.dark-card p{color:#a9bedd}
.ico-chip{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:5px;background:var(--accent-soft);border:1px solid #bfdbfe;color:var(--accent-d);margin-bottom:14px;transition:transform .22s var(--ease-spring)}
.build-card:hover .ico-chip{transform:scale(1.07) rotate(-3deg)}
.leader{display:flex;gap:20px;align-items:center;margin-top:44px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.14);border-radius:8px;padding:24px;flex-wrap:wrap}
.leader-ava{width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#2563eb,#0ea5e9);color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:600;letter-spacing:.03em;flex:none}
.leader h3{margin:0 0 2px}
.leader p{margin:0;color:#a9bedd}
.leader-links{margin-top:8px}
.leader-links a{color:#8ab4ff}
.cta-band{background:linear-gradient(90deg,#1e40af,#2563eb 55%,#0ea5e9);color:#dbeafe;padding:52px 0}
.cta-band h2{color:#fff}
.cta-band p{color:#dbeafe}
.cta-in{display:flex;justify-content:space-between;gap:28px;align-items:center;flex-wrap:wrap}
.cta-in .btn-row{margin:0}
.page-hero{background:radial-gradient(900px 420px at 90% -20%,#1d3a78 0%,transparent 55%),linear-gradient(120deg,var(--navy),var(--navy2));color:#b9cbe6;padding:44px 0 52px}
.page-hero h1{color:#fff;max-width:820px}
.page-hero .lead{color:#b9cbe6;font-size:18.5px;font-weight:300;max-width:760px}
.crumbs{font-size:13.5px;color:#7d94b8;margin:0 0 22px}
.crumbs a{color:#9db9e8}
.crumbs a:hover{color:#fff}
.eyebrow{font-size:12.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#8ab4ff;margin:0 0 10px}
.filter-bar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:26px}
.fchip{font-family:inherit;font-size:14px;padding:7px 14px;border-radius:999px;border:1px solid var(--border);background:#fff;color:var(--ink);cursor:pointer;transition:all .18s var(--ease-out)}
.fchip:hover{border-color:var(--accent)}
.fchip.on{background:var(--accent);border-color:var(--accent);color:#fff}
.app-hero{display:flex;gap:26px;align-items:flex-start;margin-top:8px;flex-wrap:wrap}
.app-hero-icon{width:112px;height:112px;border-radius:24px;box-shadow:0 18px 32px -12px rgba(0,0,0,.55);flex:none}
.hero-app-badges{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px}
.app-hero .card-meta{color:#9db9e8;font-size:14.5px}
.app-hero .rate-star{color:#fff}
.shots-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px}
.shots-count{color:var(--muted);font-size:14px}
.shots-nav{display:inline-flex;gap:8px}
.icon-btn{width:40px;height:40px;border-radius:6px;border:1px solid var(--border);background:#fff;color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:transform .16s var(--ease-spring),border-color .16s var(--ease-out)}
.icon-btn:hover{border-color:var(--accent);color:var(--accent)}
.icon-btn:active{transform:scale(.94)}
.shots{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 14px;scrollbar-width:thin}
.shot{scroll-snap-align:start;width:min(340px,82vw);height:auto;border-radius:8px;border:1px solid var(--border);box-shadow:var(--shadow-sm);flex:none;background:#fff}
.two-col{display:grid;grid-template-columns:1.7fr 1fr;gap:44px;align-items:start}
.body-copy{font-size:17px;font-weight:300;max-width:68ch}
.sub-h{margin-top:34px}
.check-list{list-style:none;margin:0 0 8px;padding:0}
.check-list li{display:flex;gap:11px;align-items:flex-start;padding:9px 0;border-bottom:1px solid #eef2f7;font-size:16px}
.check-list .ico{color:var(--accent);margin-top:3px;width:19px;height:19px}
.panel{background:#fff;border:1px solid var(--border);border-radius:8px;padding:24px;box-shadow:var(--shadow-sm);margin-top:26px}
.panel h3{margin-bottom:10px}
.side-col .panel{margin-top:0;margin-bottom:22px}
.facts-list{margin:0}
.facts-list>div{display:grid;grid-template-columns:118px 1fr;gap:12px;padding:9px 0;border-bottom:1px solid #eef2f7}
.facts-list>div:last-child{border-bottom:none}
.facts-list dt{color:var(--muted);font-size:13px;font-weight:600;letter-spacing:.03em;text-transform:uppercase;padding-top:2px}
.facts-list dd{margin:0;color:var(--ink);font-size:15px}
.leader-panel{text-align:left}
.leader-panel .leader-ava{margin-bottom:12px}
.contact-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.contact-card{background:#fff;border:1px solid var(--border);border-radius:8px;padding:24px;box-shadow:var(--shadow-sm)}
.contact-card h3{margin-bottom:8px}
.contact-card p{font-size:15px}
.contact-note{margin-top:28px}
.link-rows{display:flex;flex-direction:column;gap:12px;margin-bottom:28px}
.link-row{display:flex;align-items:center;gap:16px;background:#fff;border:1px solid var(--border);border-radius:8px;padding:14px 18px;flex-wrap:wrap}
.link-row img{width:44px;height:44px;border-radius:10px;flex:none}
.link-row-main{display:flex;flex-direction:column;min-width:220px;flex:1}
.link-row-main strong{color:var(--ink);font-weight:600}
.link-row-main span{color:var(--muted);font-size:13.5px}
.link-row-actions{display:inline-flex;gap:16px;flex-wrap:wrap;font-size:14.5px}
.site-foot{background:var(--navy);color:#9db4d4;padding:64px 0 0;margin-top:0}
.foot-grid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1.3fr;gap:36px;padding-bottom:44px}
.foot-brand p{font-size:14.5px;max-width:36ch}
.foot-legal{color:#7d94b8;font-size:13px}
.foot-col h4{color:#fff;font-weight:600;font-size:15px;margin:0 0 14px;letter-spacing:.02em}
.foot-col ul{list-style:none;margin:0;padding:0;font-size:14.5px}
.foot-col li{margin:0 0 9px;display:flex;gap:8px;align-items:flex-start}
.foot-col a{color:#b9cbe6}
.foot-col a:hover{color:#fff}
.foot-contact .ico{width:16px;height:16px;margin-top:3px;color:#7db1ff}
.foot-social{display:flex;gap:10px;margin-top:16px}
.foot-social a{width:38px;height:38px;border-radius:6px;border:1px solid rgba(255,255,255,.2);display:inline-flex;align-items:center;justify-content:center;color:#dbeafe}
.foot-social a:hover{border-color:#7db1ff;color:#fff}
.foot-social .ico{width:17px;height:17px}
.foot-bottom{border-top:1px solid rgba(255,255,255,.12);padding:22px 0;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;font-size:13.5px;color:#7d94b8}
.foot-bottom a{color:#9db9e8}
.center-col{text-align:center;max-width:680px;margin-left:auto;margin-right:auto}
.center-col .btn-row{justify-content:center}
.notfound{padding:96px 0}
@media (max-width:1000px){.cards{grid-template-columns:repeat(2,1fr)}.build-grid{grid-template-columns:repeat(2,1fr)}.contact-grid{grid-template-columns:repeat(2,1fr)}.foot-grid{grid-template-columns:1fr 1fr}.hero-grid{grid-template-columns:1fr}.hero-apps{max-width:520px}.feat-grid{grid-template-columns:1fr}.two-col{grid-template-columns:1fr}}
@media (max-width:720px){.main-nav{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:stretch;background:#fff;border-bottom:1px solid var(--border);padding:12px 20px 18px;box-shadow:var(--shadow-sm);max-height:calc(100vh - 60px);overflow:auto}.main-nav.open{display:flex}.main-nav a,.nav-drop-btn{padding:11px 4px;width:100%;justify-content:space-between;text-align:left}.nav-toggle{display:block}.head-in{position:relative}.nav-item.has-drop{position:static}.drop-menu{position:static;transform:none;width:auto;max-height:none;box-shadow:none;border:none;border-top:1px solid #eef2f7;border-radius:0;padding:4px 0 4px 12px;display:none;opacity:1;visibility:visible}.has-drop.open .drop-menu{display:block}.drop-all{border-top:none}.head-actions{margin-left:0}.head-actions .head-icon{display:none}.btn-head{padding:8px 12px;font-size:13.5px}.cards{grid-template-columns:1fr}.build-grid{grid-template-columns:1fr}.contact-grid{grid-template-columns:1fr}.stats-grid{grid-template-columns:repeat(2,1fr)}.hero-apps{grid-template-columns:repeat(4,1fr)}.foot-grid{grid-template-columns:1fr}.section{padding:52px 0}.facts-list>div{grid-template-columns:1fr;gap:2px}.link-row-main{min-width:0}}
@media (max-width:480px){.hero-apps{grid-template-columns:repeat(2,1fr)}.app-hero-icon{width:88px;height:88px;border-radius:20px}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.js .rv{opacity:1;transform:none}html{scroll-behavior:auto}}
`;
const JS = `(function(){
"use strict";
var head=document.getElementById("siteHead");
var bar=document.getElementById("progressBar");
function onScroll(){
  var y=window.scrollY||0;
  if(head) head.classList.toggle("scrolled",y>8);
  if(bar){var h=document.documentElement.scrollHeight-window.innerHeight;bar.style.width=(h>0?(y/h*100):0)+"%";}
}
var tick=false;
window.addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(function(){onScroll();tick=false;});}},{passive:true});
onScroll();
var tog=document.getElementById("navToggle");
var nav=document.getElementById("mainNav");
if(tog&&nav){tog.addEventListener("click",function(){var open=nav.classList.toggle("open");tog.setAttribute("aria-expanded",open?"true":"false");tog.setAttribute("aria-label",open?"Close navigation":"Open navigation");});nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("open");tog.setAttribute("aria-expanded","false");}});}
var revs=document.querySelectorAll(".rv");
if("IntersectionObserver" in window&&revs.length){
  var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){var el=en.target;var sibs=Array.prototype.filter.call(el.parentNode?el.parentNode.children:[],function(c){return c.classList&&c.classList.contains("rv");});var idx=sibs.indexOf(el);el.style.transitionDelay=(Math.min(Math.max(idx,0),12)*70)+"ms";el.classList.add("in");io.unobserve(el);}});},{threshold:.1,rootMargin:"0px 0px -6% 0px"});
  revs.forEach(function(el){io.observe(el);});
}else{revs.forEach(function(el){el.classList.add("in");});}
var dropItem=document.getElementById("appsDropItem");
var dropBtn=document.getElementById("appsDropBtn");
if(dropItem&&dropBtn){
  var setDrop=function(open){dropItem.classList.toggle("open",open);dropBtn.setAttribute("aria-expanded",open?"true":"false");};
  dropBtn.addEventListener("click",function(e){e.stopPropagation();setDrop(!dropItem.classList.contains("open"));});
  if(window.matchMedia("(hover:hover)").matches){
    dropItem.addEventListener("mouseenter",function(){setDrop(true);});
    dropItem.addEventListener("mouseleave",function(){setDrop(false);});
  }
  document.addEventListener("click",function(e){if(!dropItem.contains(e.target))setDrop(false);});
  dropItem.addEventListener("keydown",function(e){if(e.key==="Escape"){setDrop(false);dropBtn.focus();}});
}
document.querySelectorAll(".fchip").forEach(function(btn){
  btn.addEventListener("click",function(){
    document.querySelectorAll(".fchip").forEach(function(b){b.classList.remove("on");b.setAttribute("aria-pressed","false");});
    btn.classList.add("on");btn.setAttribute("aria-pressed","true");
    var f=btn.getAttribute("data-filter");
    document.querySelectorAll("#appsGrid .app-card").forEach(function(card){
      var show=(f==="All"||card.getAttribute("data-cat")===f);
      card.style.display=show?"":"none";
      if(show){card.classList.add("in");}
    });
  });
});
var row=document.getElementById("shotsRow");
if(row){
  var prev=document.querySelector("[data-gallery-prev]");
  var next=document.querySelector("[data-gallery-next]");
  var step=function(dir){row.scrollBy({left:dir*Math.min(row.clientWidth*.85,380),behavior:"smooth"});};
  if(prev)prev.addEventListener("click",function(){step(-1);});
  if(next)next.addEventListener("click",function(){step(1);});
}
document.querySelectorAll("[data-copy]").forEach(function(btn){
  btn.addEventListener("click",function(){
    var val=btn.getAttribute("data-copy");
    var done=function(){var old=btn.textContent;btn.textContent="Copied";setTimeout(function(){btn.textContent=old;},1600);};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(val).then(done,function(){done();});}
    else{var ta=document.createElement("textarea");ta.value=val;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(e){}document.body.removeChild(ta);done();}
  });
});
})();
`;
function writeFile(rel, content) {
  const dest = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, content);
  console.log('wrote', rel, '(' + content.length + ' chars)');
}
function main() {
  writeFile('assets/css/site.css', CSS);
  writeFile('assets/js/site.js', JS);
  writeFile('index.html', homePage());
  writeFile('apps/index.html', appsPage());
  for (const a of APPS) writeFile('products/' + a.slug + '/index.html', appPage(a));
  writeFile('about/index.html', aboutPage());
  writeFile('contact/index.html', contactPage());
  writeFile('privacy/index.html', privacyPage());
  writeFile('404.html', notFoundPage());
  const urls = [[BASE + '/', '1.0'], [BASE + '/apps/', '0.9']].concat(APPS.map((a) => [BASE + '/products/' + a.slug + '/', '0.8'])).concat([[BASE + '/about/', '0.7'], [BASE + '/contact/', '0.7'], [BASE + '/privacy/', '0.6']]);
  const sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map((u) => '  <url><loc>' + u[0] + '</loc><lastmod>' + TODAY + '</lastmod><priority>' + u[1] + '</priority></url>').join('\n') + '\n</urlset>\n';
  writeFile('sitemap.xml', sm);
}
main();
