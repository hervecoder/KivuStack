// KivuStack website v3 generator — data-driven multi-page static site.
// Usage: node scripts/generate-site.cjs
// Regenerates: index.html, apps/, products/<slug>/, guides/, about/, contact/, privacy/,
// 404.html, sitemap.xml, _headers, assets/css/site.css, assets/js/site.js
// Analytics: set GA_ID in assets/js/site.js output (generator JS string) to a real
// G-XXXXXXXXXX measurement ID to enable gtag; empty = no analytics requests at all.
// App facts (titles, downloads, ratings, updates) verified on Google Play 2026-12-23.
// Media (assets/apps/<slug>/) downloaded separately via scripts/fetch-store-media.cjs.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const BASE = 'https://kivustack.pages.dev';
const TODAY = '2026-12-23';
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
  { slug:'perime', name:'Amategeko yumuhanda Perime App', short:'Perime App', pkg:'com.perime.perimeapp', cat:'Education', downloads:'5K+', floor:5000, rating:'4.4', reviews:62, content:'Rated for 3+', updated:'Dec 12, 2026', support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/', live:true, flagship:true,
    tagline:'Learn Rwanda’s road rules and prepare for the driving licence exam.',
    desc:['Perime App is KivuStack’s flagship learning product: a complete study companion for Rwanda’s road rules examination, built to help candidates understand the rules — not just memorize answers. Lessons, practice exams, mistake review and progress tracking work together in one focused app.','Whether you are preparing for the provisional licence (permis de conduire) or refreshing rules you learned earlier, Perime turns small moments on your phone into steady exam readiness.'],
    features:['Structured lessons on road rules and safe driving','Practice exams that mirror the real examination format','Review every mistake and revisit weak topics','Track scores and progress over time','Extensive question bank for the provisional exam','Independent educational app — not a government service'],
    safety:'Declared on Google Play: the app may collect account-related data (including location and personal info types) to provide accounts and sync progress. Data is encrypted in transit, and account deletion is available in-app (Profile → delete account).' },
  { slug:'radio', name:'Rwanda Radio: FM Live Stations', short:'Rwanda Radio', pkg:'com.kivustack.radio', cat:'Music & Audio', downloads:'100+', floor:100, rating:null, reviews:null, content:'Everyone', updated:'Dec 8, 2026', support:'kivustack@prymetech.space', privacy:'https://perime.ndatimanah.workers.dev/radiofm', live:true,
    tagline:'Listen live to Rwandan FM and online radio — news, music, sport, talk and gospel.',
    desc:['Rwanda Radio is the simple way to listen to live Rwandan radio on Android. Stream stations from Kigali and across Rwanda — whether you are at home or abroad, stay connected to home with trusted broadcasters in one lightweight app.','The station directory is bundled with the app and hand-checked, so browsing works offline; playback connects directly to each broadcaster’s stream when you press play.'],
    features:['Live Rwanda FM and online radio streams','Curated stations from Kigali and other regions','Real FM frequencies when broadcasters publish them','Search by station name, city, genre or category','Favorites and recently tuned stations','Sleep timer and built-in equalizer; clean dark interface'],
    safety:'Declared on Google Play: no data shared with third parties; the app may collect app info & performance data. Favorites, recents (custom stations, equalizer and settings) stay on your device.' },
  { slug:'menya', name:'Menya Icyongereza App', short:'Menya Icyongereza', pkg:'com.kivustack.igaicyongereza', cat:'Education', downloads:'100+', floor:100, rating:null, reviews:null, content:'Everyone 10+', updated:'Dec 5, 2026', support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/menyaicyongereza', live:true,
    tagline:'Learn English from Kinyarwanda — a step-by-step course with exams, certificates and an offline dictionary.',
    desc:['Menya Icyongereza teaches English through Kinyarwanda: every word, grammar point and dialogue is explained in the language learners already think in. Stages, units and lessons unlock as you progress, so learning feels structured like a game.','Start free, learn offline, and build a daily habit with goals, streaks and XP — no account required to begin.'],
    features:['Structured course: stages, units, lessons, reviews and exams','Bilingual teaching with Kinyarwanda explanations and audio','Stage exams and a completion certificate','Tombora flashcards with smart repetition','Offline Kinyarwanda–English dictionary and translator','Daily goals, streaks, XP and progress tracking'],
    safety:'Declared on Google Play: no data shared with third parties; the app may collect app info & performance data. Learning progress stays on your device.' },
  { slug:'indirimbozimana', name:'Indirimbo zo mu Gitabo Zose', short:'Indirimbo', pkg:'com.kivustack.indirimbozomugitabo', cat:'Entertainment', downloads:'10K+', floor:10000, rating:'4.4', reviews:89, content:'Everyone', updated:'Dec 16, 2026', support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/indirimbozimana', live:true, badge:'#5 Top Free Entertainment on Google Play',
    tagline:'Hymns from Gushimisha Imana and Agakiza — find, read and sing anywhere, without flipping pages.',
    desc:['Indirimbo zo mu Gitabo Zose brings the beloved hymn books Gushimisha Imana and Agakiza to your phone or tablet. Search by hymn number or title and read the words clearly — in church, in meetings, or in your personal worship time at home.','Made for Christians, worship leaders, choirs and everyone who loves praise and worship: find the hymn you need in seconds and keep singing without searching through a paper book.'],
    features:['Gushimisha Imana hymns for worship and praise','Agakiza hymns for meetings and Christian life','Search instantly by hymn number or title','Comfortable reading with adjustable text size','Fast opening — made for use during services','For worship leaders, choirs and personal devotion'],
    safety:'Declared on Google Play: no data shared with third parties; the app may collect app info & performance data.' },
  { slug:'cheatcodes', name:'Cheat Codes for 6 (VI) + All', short:'GTA Cheat Codes', pkg:'com.kivustack.cheatcodes', cat:'Entertainment', downloads:'100+', floor:100, rating:null, reviews:null, content:'PEGI 16', updated:'Nov 20, 2026', support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/cheatcodes', privacyTerms:'https://perime.ndatimanah.workers.dev/cheatcodesterms', live:true,
    tagline:'An offline cheat-code reference for classic GTA games — search, pin favorites and track secrets.',
    desc:['Cheat Codes for 6 (VI) + All is an unofficial fan guide and offline reference for classic single-player cheat codes (story mode only). Browse verified codes across seven released games, from GTA V and the HD generation back to the top-down retro classics.','An unofficial fan guide — not affiliated with Rockstar Games. The VI section is clearly marked as predictions until real codes are verified.'],
    features:['327 codes across 7 released games (V, IV, San Andreas, Vice City, III, 2, 1)','PC, PlayStation, Xbox and phone-dial code entries','Search, filters, favorites, pinning and adjustable text size','Secret checklists: side missions, hidden packages, world secrets','VI section clearly marked as predictions','100% offline — the full database works without data'],
    safety:'Declared on Google Play: no data shared with third parties; no data collected. All data stays on your device.' },
  { slug:'currency-converter', name:'Currency Converter & Rates', short:'Currency Converter', pkg:'com.kivustack.currencyconverter', cat:'Finance', downloads:'100+', floor:100, rating:null, reviews:null, content:'Everyone', updated:'Dec 5, 2026', support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/currencyconverter', live:true,
    tagline:'Convert 150+ currencies and track gold, metals and crypto — live online, or offline without a connection.',
    desc:['Currency Converter & Rates turns your phone into a pocket forex desk: convert 150+ world currencies, follow live gold and precious-metal prices, and check Bitcoin, Ethereum and Tether against fiat — with historical charts in the same app.','Built for everyday money moments: travel budgets, international shopping, online payments and quick market checks, with an offline calculator when signal is weak.'],
    features:['Convert 150+ currencies at real-time rates','Live gold, silver, platinum and palladium prices','Track BTC, ETH and USDT against 150+ fiat currencies','Offline calculator — no connection needed','Historical currency, metal and price charts','Custom price alerts and favorite pairs'],
    safety:'Declared on Google Play: no data shared with third parties; the app may collect app info & performance data. Conversions, favorites and alerts stay on your device; rate requests go only to public rate providers.' },
  { slug:'focus', name:'Study: Focus App Blocker Timer', short:'Focus', pkg:'com.kivustack.focus', cat:'Productivity', downloads:'100+', floor:100, rating:null, reviews:null, content:'Everyone', updated:'Dec 22, 2026', support:'ndatimanah@gmail.com', privacy:'https://focus-block-privacy.ndatimanah.workers.dev/privacy', live:true,
    tagline:'A Pomodoro focus timer with strict app blocking, schedules and screen-time limits that hold the line.',
    desc:['Study combines a Pomodoro-style study timer with strict app blocking, smart schedules and daily, weekly and monthly usage limits. Pick the apps that steal your attention — Instagram, TikTok, YouTube, games — then start a session and the app holds the line while you study, work or rest.','Lightweight (under 2 MB), private by design: no accounts, no ads, no analytics. Your sessions and settings never leave your phone.'],
    features:['Focus timer: 15/25/45/60 minutes, custom up to 8 hours','Strict mode with deliberate emergency exit only','App blocker with a calm blocking screen','Recurring schedules (incl. overnight) with live countdown','Per-app daily, weekly and monthly limits + dashboard','Daily goals, streaks, stats and session history'],
    safety:'Declared on Google Play: no data shared with third parties; no data collected. Study uses Android’s AccessibilityService API only to detect which app you selected has opened, so it can show the blocking screen — it never reads screen content, messages or input.' },
  { slug:'bulk-image-compressor', name:'Bulk Image Compressor MB to KB', short:'Bulk Image Compressor', pkg:'com.kivustack.bulkimagecompressor', cat:'Tools', downloads:'50+', floor:50, rating:null, reviews:null, content:'Everyone', updated:'Oct 12, 2026', support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/bulkimagecompressor', live:true,
    tagline:'Shrink photos from MB to KB in seconds, right on your phone — exact target sizes, 100% offline.',
    desc:['Camera photos eat megabytes and uploads fail the moment a file passes a size limit. Bulk Image Compressor shrinks single photos and whole batches to an exact target size — 100 KB, 500 KB, 1 MB — tuning quality automatically to land at or below it.','Every byte is processed on your device: no accounts, no uploads, no waiting on servers. Originals stay untouched; every export is saved as a new file.'],
    features:['Batch compression — up to 10 photos at once','Precision targets from 20 KB to 5 MB','JPG, PNG and WebP with before/after sizes shown','Resize by pixels with locked aspect ratio','Crop, rotate and flip before exporting','100% offline — pictures never leave your device'],
    safety:'Declared on Google Play: no data shared with third parties; no data collected. Compression happens entirely on your device.' },
  { slug:'hymnesetlouanges', name:'Hymnes et Louanges: SDA Hymnal', short:'Hymnes et Louanges', pkg:'com.kivustack.hymnesetlouanges', cat:'Books & Reference', downloads:null, floor:0, rating:null, reviews:null, content:'Rated for 3+', updated:'Dec 22, 2026', support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/hymnesetlouanges', live:true,
    tagline:'Carry all 654 French Seventh-day Adventist hymns in your pocket — offline, with smart search and Stage mode.',
    desc:['Hymnes et Louanges: SDA Hymnal is the complete French Seventh-day Adventist hymnal on your phone: 654 numbered hymns with verses, refrains, final refrains and choruses, arranged in seven booklets for easy browsing.','Built for worship leaders, choirs and French-speaking believers anywhere — France, Belgium, Switzerland, Canada, Haiti and beyond. Everything works offline, with no ads, no account and no permissions.'],
    features:['All 654 hymns in seven booklets (1–100 through 601–654)','Smart search ignores accents and small typos','Stage mode: full-screen teleprompter for worship','Favorites, last-hymn memory and alphabetical sort','Shares hymns as text or a 1080 × 1350 image card','100% offline — no ads, no account, no permissions'],
    safety:'Declared on Google Play: no data shared with third parties; the app may collect app info & performance data. The hymnbook is bundled offline; favorites and settings stay on your device.' },
  { slug:'expense-tracker', name:'Expense Tracker & Budget', short:'Expense Tracker', pkg:'com.kivustack.money.manager.budget', cat:'Finance', downloads:null, floor:0, rating:null, reviews:null, content:'Everyone', updated:'Dec 16, 2026', support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/moneytracker', live:true,
    tagline:'Track spending, plan budgets, manage wallets and loans — private, offline and protected by PIN.',
    desc:['Expense Tracker & Budget is a simple personal-finance app: record income and expenses, set category budgets, keep cash, bank and mobile-money wallets separate, and follow money you lend or borrow.','Everyday tracking works offline, records stay on your device, and a built-in PIN lock helps protect access. Choose from supported currencies, switch light or dark themes, and create a local backup whenever you need one.'],
    features:['Personal finance dashboard: balance, income, expenses and cash flow','Expense and income tracking with categories, search and filters','Category budgets with clear progress indicators','Multiple wallets and transfers between your own accounts','Loans and debt tracker with partial or full repayments','PIN lock, local backup and restore, light and dark themes'],
    safety:'Declared on Google Play: no data shared with third parties; the app may collect app info & performance data. Financial records stay on your device; everyday tracking works offline.' },
  { slug:'amazina', name:'Amazina y’Abana', short:'Amazina y’Abana', pkg:'com.kivustack.amazinayabana', cat:'Coming soon', downloads:null, floor:0, rating:null, reviews:null, content:null, updated:null, support:'ndatimanah@gmail.com', privacy:'https://perime.ndatimanah.workers.dev/amazinayabana', live:false,
    tagline:'Well-loved Kinyarwanda children’s songs in one place — in development, coming soon to Google Play.',
    desc:['Amazina y’Abana (popular songs for children) is in development at KivuStack. The app will bring a curated collection of beloved Kinyarwanda children’s songs together for listening and singing along at home and in class.','It is not published on Google Play yet. Join the waitlist by email and we will announce the launch — the privacy policy is already live below.'],
    features:['Planned: a curated collection of Kinyarwanda children’s songs','Planned: a simple, child-friendly listening experience','Planned: sing-along favourites for home and classroom','Now available: the app’s privacy policy (link below)'],
    safety:'Privacy policy published in advance: https://perime.ndatimanah.workers.dev/amazinayabana. The app has not launched yet; final data practices will be confirmed at release.' },
];
// ---- SEO data per product (verified from Play listings/policies 2026-12-09; keyword research via web search) ----
const SEO = {
  perime: { audience: "Learners preparing for Rwanda's provisional (theory) driving licence exam, driving-school students, and anyone refreshing road rules.", connectivity: 'Account & progress sync (internet)', countries: 'Rwanda', price: 'Free on Google Play',
    keywords: { primary: 'amategeko y’umuhanda — Rwanda road rules practice', secondary: ['ikizamini cya provisoire ibibazo n’ibisubizo (provisional exam questions & answers)', 'permis de conduire Rwanda theory test', 'Rwanda driving licence exam practice'], longtail: ['how to prepare for the Rwanda provisional driving licence exam', 'provisoire ibibazo by’umuhanda practice questions'] },
    howto: ['Study the road-rules lessons topic by topic in the app.', 'Take practice exams to learn the format and timing before the real test.', 'Review every mistake, revisit the related topic, and track your scores improving.'],
    faqs: [['Is Perime App free?', 'Yes — Perime App is free of charge, with lessons, practice exams and progress tracking in the app.'], ['Is Perime an official government app?', 'No. Perime is an independent educational app built by KivuStack Ltd. It is not endorsed by the Rwanda National Police or any government institution; for official licensing information, use the Rwanda National Police and Irembo services.'], ['Does Perime replace a driving school?', 'No. Perime helps you learn the theory and prepare for the provisional (theory) exam. Practical driving lessons and the practical test still happen through accredited driving schools and official test centres.']] },
  radio: { audience: 'Listeners in Rwanda and the diaspora who want live Rwandan FM and online radio on Android.', connectivity: 'Streams need internet · Station directory bundled for offline browsing', countries: 'Rwanda & Uganda station catalogs', price: 'Free on Google Play',
    keywords: { primary: 'Rwanda radio live — listen to Rwandan FM stations online', secondary: ['Radio Rwanda 100.7 FM live', 'Kiss FM 102.3 live stream', 'Kigali FM stations frequencies'], longtail: ['how to listen to Rwanda FM radio live on Android', 'Rwandan radio stations abroad live stream'] },
    howto: ['Open Rwanda Radio and pick a station — or search by name, city, genre or FM frequency.', 'Press play to stream the broadcaster live over mobile data or Wi-Fi.', 'Save favorites and use the sleep timer and equalizer for everyday listening.'],
    faqs: [['Can I listen to Rwandan radio outside Rwanda?', 'Yes. Streams play over the internet, so the app works at home and abroad wherever you have a connection.'], ['Does the station directory work offline?', 'Yes — the Rwanda and Uganda station directories are bundled with the app. Playing a stream itself needs an internet connection.'], ['Is Rwanda Radio free?', 'Yes, free to download on Google Play. Some broadcasters still stream over plain HTTP, which is a property of their stream, explained in the app’s privacy policy.']] },
  menya: { audience: 'Kinyarwanda speakers learning English — students, job seekers and travellers — following a structured path from first words to confident conversation.', connectivity: 'Offline-first learning; offline dictionary & translator', countries: 'Rwanda-first audience', price: 'Free to start on Google Play',
    keywords: { primary: 'learn English from Kinyarwanda (kwiga icyongereza)', secondary: ['English lessons in Kinyarwanda app', 'Kinyarwanda English dictionary offline'], longtail: ['how to learn English speaking from Kinyarwanda for beginners', 'English grammar explained in Kinyarwanda'] },
    howto: ['Follow the staged path: units and lessons unlock as you progress.', 'Revise daily words with Tombora flashcards and smart repetition.', 'Use the offline dictionary/translator and stage exams to test yourself and earn a certificate.'],
    faqs: [['Do I need an account to start?', 'No — you can start free without an account and learn following the staged path.'], ['Can I learn offline?', 'Yes. The dictionary and translator work offline, and the course is designed for daily offline practice.'], ['Is Menya for complete beginners?', 'Yes — it starts from your first words and builds step by step to confident conversation, with every explanation in Kinyarwanda.']] },
  indirimbozimana: { audience: 'Christians, worship leaders, choirs and anyone who loves praise and worship songs in Kinyarwanda.', connectivity: 'Hymn books on your phone', countries: 'Rwanda (Kinyarwanda hymns)', price: 'Free on Google Play',
    keywords: { primary: 'indirimbo zo Gushimisha Imana — hymn book lyrics', secondary: ['indirimbo z’Agakiza hymns', 'Gushimisha hymn by number or title'], longtail: ['how to find a hymn by number during worship', 'Kinyarwanda worship hymns lyrics app'] },
    howto: ['Open the app and search a hymn by its number or title.', 'Read the words comfortably — adjust the text size if you need it bigger.', 'Use it during services, choir practice and personal worship time.'],
    faqs: [['Which hymn books are included?', 'Gushimisha Imana and Indirimbo z’Agakiza — the two hymn collections used widely in Rwandan churches.'], ['Can I search by hymn number?', 'Yes — search by number or by title to find a hymn in seconds instead of flipping through a paper book.'], ['Can I make the words bigger?', 'Yes. Text size adjustment is built in, so words stay readable on your phone during worship.']] },
  cheatcodes: { audience: 'GTA story-mode players on PlayStation, Xbox, PC and phone who want verified cheat codes organized by game and platform.', connectivity: '100% offline database', countries: 'Global (English)', price: 'Free on Google Play',
    keywords: { primary: 'GTA 5 cheats PS5 PS4 Xbox PC phone numbers', secondary: ['GTA San Andreas Vice City cheat codes list', 'GTA cheat codes app offline'], longtail: ['how to enter GTA cheat codes safely in story mode', 'GTA 6 cheat codes — what is confirmed so far'] },
    howto: ['Save your game first in a separate slot, before entering any cheat.', 'Find the code in the app for your game and platform (buttons, PC command, or phone number).', 'Enter it in Story Mode during gameplay and watch for the activation message.'],
    faqs: [['Do cheats work in GTA Online?', 'No. Cheat codes work in Story Mode only — they do nothing in GTA Online.'], ['Will cheats affect my achievements?', 'Activating cheats temporarily disables achievements/trophies for that session. Reload a save made before cheating to turn them back on.'], ['Are the GTA VI codes confirmed?', 'Not yet — the app clearly marks its VI section as predictions until real codes are verified after release.']] },
  'currency-converter': { audience: 'Travellers, shoppers, businesses and anyone converting money, checking gold/metal prices or following crypto in 150+ currencies.', connectivity: 'Live rates online · Offline calculator built in', countries: 'Global — 150+ currencies', price: 'Free on Google Play',
    keywords: { primary: 'currency converter 150+ currencies live exchange rates', secondary: ['gold price per gram today converter', 'BTC ETH USDT to USD calculator', 'USD to EUR GBP INR exchange rate'], longtail: ['how to convert USD to RWF and check gold price per gram', 'mid-market exchange rate explained'] },
    howto: ['Enter an amount and choose the from/to currencies — popular pairs are one tap away.', 'Check gold, silver and crypto values against your currency, online when connected.', 'Use historical charts, favorites and price alerts; keep calculating offline with the built-in calculator.'],
    faqs: [['How many currencies are supported?', 'More than 150 world currencies, plus gold, silver, platinum, palladium and BTC, ETH and USDT prices.'], ['Can I convert without internet?', 'Yes — the built-in calculator works offline. Live rates and fresh metal/crypto prices need a connection.'], ['Are the rates financial advice?', 'No. Rates are mid-market reference figures for information only. Always confirm the rate your bank or provider offers before exchanging money.']] },
  focus: { audience: 'Students revising for exams, professionals doing deep work, and anyone reducing phone distraction — including ADHD brains.', connectivity: 'On-device blocking · No account, no cloud', countries: 'Global', price: 'Free on Google Play',
    keywords: { primary: 'focus timer app blocker Pomodoro strict mode', secondary: ['block Instagram TikTok YouTube while studying', 'screen time limits per app Android'], longtail: ['how to stop scrolling and stay focused while studying', 'Pomodoro technique app with strict app blocking'] },
    howto: ['Pick the distracting apps you want blocked (social, video, games and more).', 'Start a session (15–60 minutes or custom up to 8 hours) or set a schedule/limit.', 'Study with a calm blocking screen if you reach for a blocked app — then review goals and streaks.'],
    faqs: [['Does Study read my screen or messages?', 'No. It uses Android’s AccessibilityService API only to detect which of your selected apps is open, so it can show the blocking screen. It never reads screen content, messages or input.'], ['Do I need an account?', 'No — no accounts and no cloud. Sessions and settings stay on your device.'], ['What is strict mode?', 'Strict mode removes pause/end controls mid-session (with a deliberate emergency exit), so your plan holds when willpower runs out.']] },
  'bulk-image-compressor': { audience: 'Anyone shrinking phone photos for uploads, email, forms and storage — singly or in batches.', connectivity: '100% offline processing', countries: 'Global', price: 'Free on Google Play',
    keywords: { primary: 'compress image MB to KB exact target size', secondary: ['photo resizer to 100KB 500KB 1MB', 'batch image compressor offline Android'], longtail: ['how to reduce a photo to 100 KB for an upload form', 'compress JPG PNG WebP to exact KB size offline'] },
    howto: ['Pick one photo or up to 10 for a batch.', 'Type an exact target size (20 KB–5 MB) — the app tunes quality to land at or below it.', 'Compare before/after sizes, then save or share. Originals stay untouched.'],
    faqs: [['Are my photos uploaded anywhere?', 'No. Every byte is processed on your phone, 100% offline — no accounts, no servers.'], ['Which formats are supported?', 'JPG, PNG and WebP, with before-and-after file sizes shown side by side.'], ['Can I resize and crop too?', 'Yes — set width/height in pixels with the aspect ratio locked, or crop, rotate and flip before exporting.']] },
  hymnesetlouanges: { audience: 'French-speaking Seventh-day Adventist believers, choir directors, Sabbath school teachers and families who sing from Hymnes et Louanges.', connectivity: '100% offline · No permissions, no account', countries: 'France, Belgium, Switzerland, Canada, Haiti and French-speaking churches worldwide', price: 'Free on Google Play',
    keywords: { primary: 'hymnes et louanges 654 cantiques hors ligne', secondary: ['hymnal SDA French hymn book app', 'louange et adoration cantiques adventistes'], longtail: ['how to find a hymn by number in Hymnes et Louanges', 'hymnes et louanges teleprompter mode chant'] },
    howto: ['Browse the seven booklets or search by hymn number, title or a line you remember.', 'Tap a hymn to read it full screen; use Stage mode for large text on a dark screen.', 'Save favorites with the heart and share a hymn as text or an image card.'],
    faqs: [['Does the app work without internet?', 'Yes — all 654 hymns are bundled on your device, so the app works offline with no connection needed.'], ['Is there any charge, ad or account?', 'No — the app is free, has no ads, no account and no tracking, and asks for no permissions.'], ['Which hymns are included?', 'The complete French Hymnes et Louanges: 654 numbered hymns with verses, refrains, final refrains and choruses.']] },
  'expense-tracker': { audience: 'People who want simple daily money tracking — income, expenses, budgets, wallets and loans — without a bank connection or cloud account.', connectivity: 'Offline by default · Local backup and restore', countries: 'Global', price: 'Free on Google Play',
    keywords: { primary: 'expense tracker and budget app offline', secondary: ['budget planner with multiple wallets', 'loans and debt tracker app', 'personal finance app with PIN lock'], longtail: ['how to track daily expenses offline on Android', 'budget app to manage cash bank and mobile money wallets'] },
    howto: ['Record income and expenses with a category, amount, date and note.', 'Create category budgets and follow progress indicators to stay within your plan.', 'Organise cash, bank and mobile-money wallets, track loans, and create a local backup.'],
    faqs: [['Do my financial records leave my phone?', 'No — records are stored locally on your device. Everyday tracking works offline, and no account or cloud sync is needed.'], ['Can I protect the app?', 'Yes — a built-in PIN lock helps protect access to your records.'], ['Can I back up my data?', 'Yes — the app supports a local backup and restore of your records.']] },
  amazina: { audience: 'Children, parents and teachers who enjoy well-loved Kinyarwanda children’s songs.', connectivity: 'Not yet published', countries: 'Rwanda (planned)', price: 'Not yet published',
    keywords: { primary: 'amazina agezweho yabana — Kinyarwanda children’s songs', secondary: ['abana indirimbo z’Abana songs for kids Rwanda'], longtail: ['Kinyarwanda nursery songs app for children'] },
    howto: ['Join the waitlist by email — launch will be announced to subscribers first.', 'When it launches, download Amazina y’Abana from Google Play.', 'Read the privacy policy now: it is already published below.'],
    faqs: [['When will Amazina y’Abana launch?', 'It is in development and not yet on Google Play. Email us to join the waitlist and we will announce the launch.'], ['Is there a privacy policy already?', 'Yes — the Amazina y’Abana privacy policy is already live and linked below, ahead of launch.'], ['What will the app include?', 'A collection of well-loved Kinyarwanda children’s songs in a simple, child-friendly listening experience. Final features will be confirmed at release.']] },
};
// ---- Guides (Stage 5 content platform; one guide per live app, amazina after launch) ----
const GUIDES = [
  { slug: 'rwanda-provisional-driving-exam-preparation', app: 'perime', title: 'How to Prepare for Rwanda’s Provisional Driving Licence Exam', desc: 'A practical, step-by-step plan to pass Rwanda’s provisional (theory) driving test: learn the rules, practise timed exams, review mistakes, and follow the official Irembo process.',
    intro: ['Passing the provisional exam is the first gate on the way to a Rwandan driving licence. The test is computer-based and instant-marked, and it covers the road rules every driver must know before learning to drive on public roads.', 'Preparation works best in cycles: learn a topic, test yourself under time pressure, fix the mistakes, then repeat. That is exactly the loop Perime App is built around.'],
    steps: ['Study the rules by topic first — signs, markings, right of way, speeds, vehicle rules — instead of memorising random questions.', 'Take full practice exams under time pressure so the format and pace of the real test feel familiar.', 'Review every wrong answer immediately and re-study that topic before the next exam.', 'Track your scores across days; when practice exams are consistently passing with margin, book the official test.'],
    tips: ['Official route: apply and pay through Irembo, sit the computer-based provisional test, then learn with an accredited driving school before the practical definitive test.', 'Official information lives with the Rwanda National Police Testing & Licensing Department — always confirm current fees, centres and requirements there.', 'Perime is an independent study app, not a government service. It prepares you for the exam; it does not issue licences.'],
    sources: [['Rwanda National Police — Testing & Licensing', 'https://police.gov.rw/services/testing-and-licencing'], ['Irembo — Rwanda online government services', 'https://irembo.gov.rw']] },
  { slug: 'listen-to-rwanda-fm-radio-live-on-android', app: 'radio', title: 'How to Listen to Rwanda FM Radio Live on Android', desc: 'Listen to live Rwandan FM online on your phone: open Rwanda Radio, pick a station from Kigali or across Rwanda, press play — plus frequencies for the best-known stations.',
    intro: ['Rwandan radio streams live over the internet, so you can listen at home, at work, or abroad. The hard part used to be finding a reliable stream for each station; a dedicated radio app keeps every station one tap away.', 'Rwanda Radio bundles a hand-checked directory of Rwandan stations (and a Uganda catalog) in the app, shows real FM frequencies where broadcasters publish them, and streams directly from each broadcaster when you press play.'],
    steps: ['Open Rwanda Radio and browse stations, or search by name, city, genre or frequency.', 'Press play — the stream connects directly from the broadcaster over mobile data or Wi-Fi.', 'Save your favourites for one-tap access, and use the sleep timer and equalizer for everyday listening.'],
    tips: ['Well-known Kigali frequencies include Radio Rwanda 100.7/104.7 FM, Kiss FM 102.3, Magic FM 90.7, KT Radio 96.7, Flash FM 89.2 and Isango Star 91.5 — use the in-app search to find them instantly.', 'Streaming audio uses mobile data; on Wi-Fi it costs nothing extra. The station directory itself is bundled, so browsing works offline.', 'Christian stations such as Voice of Hope (106.4), Radio Maria Rwanda (97.3) and Umucyo (102.8) are in the directory too.'],
    sources: [['Rwanda Radio stations directory (frequencies & cities)', 'https://rwandaradio.com/stations']] },
  { slug: 'learn-english-from-kinyarwanda-daily-routine', app: 'menya', title: 'Learning English from Kinyarwanda: A Daily Routine That Works', desc: 'Learn English speaking from Kinyarwanda with a staged path, Kinyarwanda explanations, Tombora flashcards and an offline dictionary — a realistic daily routine for beginners.',
    intro: ['Most language apps teach someone’s first language to English speakers. Rwandan learners need the opposite: English taught through Kinyarwanda — grammar (ikibonezamvugo), vocabulary (amagambo) and sentences (interuro) explained in the language you already think in.', 'Consistency beats intensity. Fifteen focused minutes a day — a lesson, a flashcard round and a few looked-up words — compounds into confident speaking within months.'],
    steps: ['Follow the staged path: units and lessons unlock in order, from first words to confident conversation.', 'Revise daily with Tombora flashcards until words stick through smart repetition.', 'Look up every new word in the offline dictionary and save the ones you want to keep.', 'Set a daily goal and protect your streak — small wins, every day.'],
    tips: ['Say each word and sentence out loud: Menya includes native audio for what you learn.', 'Take stage exams seriously — passing unlocks the next level and, at the end of the program, your certificate.', 'Learn in context: greetings, work, travel and everyday conversations first, grammar as you go.'] },
  { slug: 'find-hymns-by-number-gushimisha-agakiza', app: 'indirimbozimana', title: 'How to Find a Hymn by Number During Worship', desc: 'Leading worship with Gushimisha Imana and Agakiza? Find any hymn by number or title in seconds on your phone, read it comfortably, and keep the service moving.',
    intro: ['Worship leaders know the moment: the song is chosen, the band is ready, and someone is still flipping through the paper hymn book. A phone hymn book removes that pause.', 'Indirimbo zo mu Gitabo Zose puts Gushimisha Imana and Agakiza on your phone or tablet — search by number or title, then read the words clearly, even at a distance.'],
    steps: ['Open the app before the service and search the hymn number (or a word from the title).', 'Open the hymn and set the text size comfortable for you and the singers around you.', 'Keep the phone on silent-rotate-free mode and follow the words through the service.'],
    tips: ['Searching by number is fastest when the leader calls “hymn number …” — type the number before you sing.', 'Make the text bigger before rehearsals so everyone can follow from one screen.', 'For personal devotion at home, the same search works — number, title, or a phrase you remember.'],
    sources: [['Bibiliya Yera — Indirimbo archive (Gushimisha & Agakiza lists)', 'https://bibiliya.com/songs']] },
  { slug: 'gta-cheat-codes-safe-use-guide', app: 'cheatcodes', title: 'GTA Cheat Codes: How to Enter Them Safely in Story Mode', desc: 'How GTA cheat codes work on PlayStation, Xbox, PC and phone — enter them in Story Mode only, save first, and know why achievements pause until you reload.',
    intro: ['Cheat codes are a Grand Theft Auto tradition: a quick button sequence, a typed word, or a phone call inside the game unlocks health, weapons, vehicles and more. They work in Story Mode only — GTA Online blocks them entirely.', 'The app companion to this guide, Cheat Codes for 6 (VI) + All, keeps 327 verified codes across seven released games organized by platform, so you are never hunting through tabs mid-game.'],
    steps: ['Save your game first, in a separate slot from your main progress.', 'Enter the code during normal Story Mode gameplay: button combo on PlayStation/Xbox, tilde (~) console word on PC, or a 1-999 phone number in the in-game phone.', 'Watch for the “Cheat Activated” confirmation above the minimap; if you get “Cheat Denied”, you are likely on a mission.'],
    tips: ['Achievements and trophies are temporarily disabled while cheats are active — reload a clean save to turn them back on.', 'Invincibility lasts five minutes per entry, so re-enter it when it wears off; phone cheats do not exist on original PS3/Xbox 360 versions.', 'There is no money cheat in GTA V on any platform, and GTA VI codes are not confirmed yet — the app marks its VI section as predictions until release.'],
    sources: [['GamesRadar+ — All GTA 5 cheats, codes and phone numbers', 'https://www.gamesradar.com/gta-5-cheats'], ['PC Gamer — GTA 5 cheat codes and phone numbers', 'https://www.pcgamer.com/gta-5-cheats']] },
  { slug: 'exchange-rates-and-gold-prices-explained', app: 'currency-converter', title: 'Exchange Rates, Gold Prices and the Troy Ounce — Explained Simply', desc: 'What a mid-market exchange rate means, why gold is priced per troy ounce (31.1035 g), and how to read currency, gold and crypto values without getting misled.',
    intro: ['Every currency converter shows a single “rate”, but that number has a specific meaning: the mid-market rate sits halfway between what banks buy and sell a currency for. It is the fairest reference — and the rate you actually get at a bank, card or kiosk will usually be a little worse, because providers add their margin.', 'Precious metals are quoted the same way worldwide: per troy ounce, which is 31.1035 grams — about 10% heavier than the everyday ounce (28.35 g). Gold priced “per ounce” therefore always means per troy ounce.'],
    steps: ['Convert with a mid-market reference rate, then expect your provider’s real rate to differ slightly.', 'To value gold, convert the troy-ounce price to your currency, then divide by 31.1035 for a per-gram figure.', 'Check crypto (BTC, ETH, USDT) the same way — stablecoins like USDT are designed to stay close to 1 USD, while BTC/ETH move hourly.'],
    tips: ['Currency Converter & Rates tracks 150+ currencies plus gold, silver, platinum, palladium and crypto in one place, with an offline calculator when you have no signal.', 'Rates here are information, not financial advice: confirm live prices with your provider before exchanging money or buying metal.', 'Historical charts matter more than a single glance — a rate that looks “high” today may be normal for the month.'],
    sources: [['GoldPrice.com — Gold Price Converter (troy ounce explained)', 'https://goldprice.com/tools/converter']] },
  { slug: 'pomodoro-technique-focus-timer-guide', app: 'focus', title: 'The Pomodoro Technique: Focus Sessions That Actually Stick', desc: 'How the Pomodoro technique works — 25-minute focused sessions with breaks — and how strict app blocking helps you finish them without reaching for your phone.',
    intro: ['The Pomodoro technique is simple: work with full attention for one timed session (classically 25 minutes), then take a short break. Repeat, and take a longer break after several rounds. The timer does the discipline; you do the work.', 'Where people fail is the phone: one notification check becomes twenty minutes of scrolling. Pairing the timer with app blocking — for example with Study: Focus App Blocker Timer — removes the temptation during the session itself.'],
    steps: ['Choose one task and a session length — 15, 25, 45 or 60 minutes, or a custom length for deep work.', 'Select the apps you will block (social, video, games) and start the session.', 'Work until the timer ends; take your break away from the blocked apps, then repeat.'],
    tips: ['Strict mode removes pause/end controls mid-session (with a deliberate emergency exit) — use it when willpower alone has failed before.', 'Automate with schedules: class hours, deep-work blocks and phone-free evenings can block on their own, with a live countdown.', 'Watch your streaks, completion rate and average session length in stats — small wins made visible keep the habit alive.'] },
  { slug: 'compress-photo-to-exact-kb-size', app: 'bulk-image-compressor', title: 'How to Shrink a Photo to an Exact Size (MB → KB) for Uploads', desc: 'Upload form rejected your photo for being too big? Type the exact KB target — 100 KB, 500 KB, 1 MB — and compress on your phone, offline, JPG/PNG/WebP, in single photos or batches.',
    intro: ['Job applications, school portals, visa forms and email attachments all impose file-size limits, while modern phone cameras produce multi-megabyte photos. Guessing quality settings until a file sneaks under the limit wastes time — and often destroys quality that did not need to be lost.', 'Bulk Image Compressor works the other way: you state the exact target (from 20 KB to 5 MB), and the app tunes quality automatically to land at or below it, showing before-and-after sizes side by side.'],
    steps: ['Pick one photo, or up to 10 photos for a batch.', 'Type the exact target size in KB (common limits: 100 KB, 200 KB, 500 KB, 1 MB).', 'Compare before/after sizes, adjust if needed, then save or share — originals stay untouched.'],
    tips: ['Many forms count 1 MB as 1,024 KB; if a limit is strict, aim a little below it.', 'If quality alone cannot reach a very small target, resize dimensions too — the app’s resizer locks aspect ratio and can crop, rotate and flip.', 'Everything happens on your device: no uploads, no accounts, works with no connection at all.'],
    sources: [['PicsSizer — Image Compressor (target-size method explained)', 'https://www.picssizer.com/image-compressor']] },
];
const liveApps = APPS.filter((a) => a.live);
const floorSum = liveApps.reduce((s, a) => s + a.floor, 0);
const floorText = (Math.floor(floorSum / 1000) * 1000).toLocaleString('en-US') + '+';
const playUrl = (a) => 'https://play.google.com/store/apps/details?id=' + a.pkg;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ico = (id) => '<svg class="ico" aria-hidden="true"><use href="#' + id + '"></use></svg>';
function webpDims(file) {
  try {
    const b = fs.readFileSync(file);
    if (b.length < 30) return { w: 480, h: 270 };
    if (b[0] === 0x89 && b[1] === 0x50) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
    if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length - 9) {
        if (b[i] !== 0xff) { i++; continue; }
        const mk = b[i + 1];
        if (mk === 0xc0 || mk === 0xc1 || mk === 0xc2) return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) };
        i += 2 + b.readUInt16BE(i + 2);
      }
      return { w: 480, h: 270 };
    }
    const tag = b.toString('ascii', 12, 16);
    if (tag === 'VP8X') return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
    if (tag === 'VP8L') return { w: 1 + (((b[22] & 0x3f) << 8) | b[21]), h: 1 + (((b[24] & 0x0f) << 10) | (b[23] << 2) | ((b[22] & 0xc0) >> 6)) };
    if (tag === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
  } catch (e) {}
  return { w: 480, h: 270 };
}
function shotsFor(slug) {
  const dir = path.join(ROOT, 'assets', 'apps', slug);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => /^[a-z0-9-]+-screenshot-\d+\.(webp|png|jpg)$/.test(f)).sort((a, b) => parseInt(a.match(/screenshot-(\d+)/)[1]) - parseInt(b.match(/screenshot-(\d+)/)[1]));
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
function head(prefix, title, desc, canonical, ld, ogImage, ogType) {
  const ogImg = ogImage || (BASE + '/assets/images/og-image.svg');
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
    + '<title>' + esc(title) + '</title>\n<meta name="description" content="' + esc(desc) + '">\n'
    + '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">\n'
    + '<link rel="canonical" href="' + BASE + canonical + '">\n<meta name="theme-color" content="#0b1020">\n'
    + '<link rel="icon" type="image/svg+xml" href="' + prefix + 'assets/images/favicon.svg">\n'
    + '<meta property="og:type" content="' + (ogType || 'website') + '">\n<meta property="og:site_name" content="KivuStack Ltd">\n<meta property="og:locale" content="en_RW">\n'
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
    + '<div class="nav-item has-drop" id="appsDropItem"><a class="nav-drop-btn' + (active === 'apps' ? ' active' : '') + '" id="appsDropBtn" href="' + prefix + 'apps/" aria-haspopup="true" aria-expanded="false">Apps ' + chev + '</a>'
    + '<div class="drop-menu" id="appsDropMenu" role="menu" aria-label="All apps">' + dropItems + '<a class="drop-all" href="' + prefix + 'apps/" role="menuitem">View all apps ' + ico('i-arrow-right') + '</a></div></div>'
    + item('guides/', 'Guides', 'guides') + item('about/', 'About', 'about') + item('contact/', 'Contact', 'contact') + item('privacy/', 'Privacy', 'privacy')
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
    + '<nav class="foot-col" aria-label="Explore"><h4>Explore</h4><ul><li><a href="' + prefix + 'index.html">Home</a></li><li><a href="' + prefix + 'apps/">All apps</a></li><li><a href="' + prefix + 'about/">About KivuStack</a></li><li><a href="' + prefix + 'contact/">Contact</a></li><li><a href="' + prefix + 'guides/">Guides</a></li><li><a href="' + prefix + 'privacy/">Privacy policies</a></li><li><a href="' + prefix + 'terms/">Terms</a></li></ul></nav>'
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
  return '<a class="play-btn" data-track="google_play_click" data-app="' + a.slug + '" href="' + playUrl(a) + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3.5v17c0 .8.9 1.3 1.6.9l12.8-8.5c.6-.4.6-1.4 0-1.8L5.6 2.6C4.9 2.2 4 2.7 4 3.5z" fill="currentColor"/></svg><span><small>Get it on</small><strong>Google Play</strong></span></a>';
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
  const tiles = liveApps.map((a) => '<a class="hero-app rv" href="' + p + 'products/' + a.slug + '/"><img src="' + p + 'assets/apps/' + a.slug + '/icon.webp" alt="" width="72" height="72" loading="eager" fetchpriority="low"><span>' + esc(a.short) + '</span></a>').join('');
  const feat = APPS.find((a) => a.slug === 'perime');
  const featShots = shotsFor('perime').slice(0, 3).map((f, i) => '<img src="' + p + 'assets/apps/perime/' + f + '" alt="Perime App screenshot ' + (i + 1) + '" loading="lazy" width="480" height="1041">').join('');
  const ld = [{ '@context': 'https://schema.org', '@type': 'Organization', name: 'KivuStack Ltd', legalName: COMPANY.legal, url: BASE + '/', email: COMPANY.email, telephone: '+250788762976', address: { '@type': 'PostalAddress', streetAddress: 'Kimonyi, Musezero, Kivumu', addressLocality: 'Musanze', addressCountry: 'RW' }, sameAs: [COMPANY.github, COMPANY.linkedin, COMPANY.playDev] }, { '@context': 'https://schema.org', '@type': 'WebSite', name: 'KivuStack Ltd', url: BASE + '/', inLanguage: 'en', publisher: { '@type': 'Organization', name: 'KivuStack Ltd' } }];
  return head(p, 'KivuStack Ltd — Software & Digital Products', 'KivuStack Ltd builds useful, reliable and accessible Android apps and digital products from Rwanda — Perime, Rwanda Radio, Menya Icyongereza, Indirimbo, Hymnes et Louanges, Expense Tracker, Currency Converter, Focus and more. Now on Google Play.', '/', ld)
    + header(p, 'home')
    + '<section class="hero"><div class="ribbon" aria-hidden="true"></div><div class="wrap hero-grid">'
    + '<div class="hero-copy"><p class="eyebrow rv">KivuStack Ltd — Software & Technology Company</p>'
    + '<h1 class="rv">Practical software for <span class="accent-word">real-world problems.</span></h1>'
    + '<p class="lead rv">We design and build useful, reliable and accessible digital products — mobile apps people open every day, made with care in Rwanda and published on Google Play.</p>'
    + '<p class="hero-cta rv"><a class="btn btn-primary" href="' + p + 'apps/">Explore our apps ' + ico('i-arrow-right') + '</a><a class="btn btn-ghost-light" href="' + p + 'about/">About KivuStack</a></p>'
    + '<p class="hero-note rv"><span class="dot-live" aria-hidden="true"></span> Ten apps live on Google Play today — explore the portfolio below.</p></div>'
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
    + '<p class="card-meta"><span class="rate-star">' + ico('i-star') + '4.4</span> · 62 reviews · 5K+ downloads · Education</p>'
    + '<p>Perime App — Amategeko y’Umuhanda — teaches road rules and safe driving in an easy, clear format: study lessons, take practice exams, review every mistake and track your progress toward the provisional licence exam.</p>'
    + '<p class="btn-row">' + playBtn(feat) + '<a class="btn btn-ghost" href="' + p + 'products/perime/">Discover Perime ' + ico('i-arrow-right') + '</a></p>'
    + '<p class="small-note">An independent educational app — not a government service.</p></div>'
    + '<div class="feat-shots rv">' + featShots + '</div></div></div></section>'
    + '<section class="section alt"><div class="wrap"><div class="sec-head rv"><p class="kicker">Our apps</p><h2>Built for everyday life in Rwanda — and beyond.</h2><p>Ten live apps on Google Play, each focused on one job and done properly: learning, music, money, focus and more.</p></div>'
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
  return head(p, 'Apps — KivuStack Ltd', 'Browse all KivuStack Ltd apps: Perime, Rwanda Radio, Menya Icyongereza, Indirimbo, Hymnes et Louanges, Expense Tracker, GTA Cheat Codes, Currency Converter, Focus, Bulk Image Compressor — live on Google Play, plus Amazina y’Abana coming soon.', '/apps/')
    + header(p, 'apps')
    + '<section class="page-hero"><div class="wrap">' + crumbs(p, 'Apps') + '<p class="eyebrow">Our apps</p><h1>Every app, one focused job.</h1><p class="lead">Ten KivuStack apps are live on Google Play today — verified December 2026 — plus one more on its way. Pick a category or open any app to see screenshots, features and privacy details.</p></div></section>'
    + '<section class="section"><div class="wrap"><div class="filter-bar rv" role="group" aria-label="Filter apps by category">'
    + cats.map((c, i) => '<button type="button" class="fchip' + (i === 0 ? ' on' : '') + '" data-filter="' + esc(c) + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' + esc(c) + '</button>').join('')
    + '</div><div class="cards" id="appsGrid">' + APPS.map((a) => appCard(a, p)).join('') + '</div>'
    + '<p class="note-line rv">All store information on this site — titles, downloads, ratings and update dates — is taken from the live Google Play listings. <a href="' + COMPANY.playDev + '" target="_blank" rel="noopener">Visit our Google Play developer page ' + ico('i-external') + '</a></p>'
    + '</div></section>' + footer(p);
}
const GUIDES_BY_APP = {};
GUIDES.forEach((g) => { GUIDES_BY_APP[g.app] = g; });
function appPage(a) {
  const p = '../../';
  const seo = SEO[a.slug] || {};
  const shots = shotsFor(a.slug);
  const shotUrls = shots.map((f) => BASE + '/assets/apps/' + a.slug + '/' + f);
  const publisherOrg = { '@type': 'Organization', name: 'KivuStack Ltd', legalName: COMPANY.legal, url: BASE + '/', sameAs: [COMPANY.playDev, COMPANY.github, COMPANY.linkedin] };
  const ld = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: a.name, alternateName: a.short !== a.name ? a.short : undefined, description: a.tagline, applicationCategory: a.live ? a.cat : 'MobileApplication', operatingSystem: 'Android', inLanguage: 'en', offers: a.live ? { '@type': 'Offer', price: '0', priceCurrency: 'USD' } : undefined, installUrl: a.live ? playUrl(a) : undefined, image: BASE + '/assets/apps/' + a.slug + '/icon.webp', screenshot: shotUrls.length ? shotUrls : undefined, publisher: publisherOrg, author: publisherOrg };
  if (a.rating) ld.aggregateRating = { '@type': 'AggregateRating', ratingValue: a.rating, ratingCount: String(a.reviews) };
  const crumbsLd = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' }, { '@type': 'ListItem', position: 2, name: 'Apps', item: BASE + '/apps/' }, { '@type': 'ListItem', position: 3, name: a.short, item: BASE + '/products/' + a.slug + '/' }] };
  const faqLd = (seo.faqs && seo.faqs.length) ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: seo.faqs.map((f) => ({ '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } })) } : null;
  const webPageLd = { '@context': 'https://schema.org', '@type': 'WebPage', name: a.name + ' — KivuStack Ltd', url: BASE + '/products/' + a.slug + '/', inLanguage: 'en', isPartOf: { '@type': 'WebSite', name: 'KivuStack Ltd', url: BASE + '/' } };
  const facts = [];
  const addF = (k, v) => { if (v) facts.push('<div><dt>' + k + '</dt><dd>' + v + '</dd></div>'); };
  addF('Package ID', '<code>' + a.pkg + '</code>');
  addF('Category', esc(a.cat));
  addF('Downloads', a.downloads ? esc(a.downloads) + ' on Google Play' : (a.live ? 'New on Google Play' : 'Not published yet'));
  addF('Rating', a.rating ? esc(a.rating) + ' ★ · ' + a.reviews + ' reviews' : 'Not yet rated');
  addF('Content rating', a.content ? esc(a.content) : '—');
  addF('Updated', a.updated ? esc(a.updated) : 'In development');
  const LANG = { perime: 'Kinyarwanda-first content', radio: 'English interface · Kinyarwanda & English broadcasts', menya: 'Kinyarwanda explanations · English learning content', indirimbozimana: 'Kinyarwanda hymns', cheatcodes: 'English', 'currency-converter': 'English', focus: 'English', 'bulk-image-compressor': 'English', hymnesetlouanges: 'French', 'expense-tracker': 'English', amazina: 'Kinyarwanda (planned)' };
  addF('Best for', seo.audience ? esc(seo.audience) : undefined);
  addF('Languages', LANG[a.slug]);
  addF('Available for', seo.countries ? esc(seo.countries) : undefined);
  addF('Connectivity', seo.connectivity ? esc(seo.connectivity) : undefined);
  addF('Price', seo.price ? esc(seo.price) : undefined);
  addF('Platform', a.live ? 'Android (Google Play)' : 'Android (planned)');
  addF('Support email', '<a href="mailto:' + a.support + '">' + a.support + '</a>');
  addF('Privacy policy', '<a href="' + a.privacy + '" target="_blank" rel="noopener">Open policy ' + ico('i-external') + '</a>' + (a.privacyTerms ? '<br><a href="' + a.privacyTerms + '" target="_blank" rel="noopener">Terms of Service</a>' : ''));
  const related = liveApps.filter((x) => x.slug !== a.slug).slice(0, 3);
  const gallery = shots.length ? '<section class="section alt"><div class="wrap"><div class="sec-head rv"><p class="kicker">Screenshots</p><h2>Inside the app</h2></div>'
    + '<div class="shots-head"><span class="shots-count">' + shots.length + ' screenshots from Google Play</span><span class="shots-nav"><button type="button" class="icon-btn" data-gallery-prev aria-label="Previous screenshots">' + ico('i-arrow-left') + '</button><button type="button" class="icon-btn" data-gallery-next aria-label="Next screenshots">' + ico('i-arrow-right') + '</button></span></div>'
    + '<div class="shots rv" id="shotsRow">' + shots.map((f, i) => { const d = webpDims(path.join(ROOT, 'assets', 'apps', a.slug, f)); return '<img class="shot" src="' + p + 'assets/apps/' + a.slug + '/' + f + '" alt="' + esc(a.name) + ' app screenshot ' + (i + 1) + ' of ' + shots.length + ' from Google Play" loading="lazy" sizes="(max-width:720px) 82vw, 340px" width="' + d.w + '" height="' + d.h + '">'; }).join('') + '</div></div></section>' : '';
  return head(p, a.name + ' — KivuStack Ltd', a.tagline + ' By KivuStack Ltd (Legal Entity: ' + COMPANY.legal + ').', '/products/' + a.slug + '/', [ld, crumbsLd, faqLd, webPageLd].filter(Boolean), BASE + '/assets/apps/' + a.slug + '/icon.webp')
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
    + (seo.audience ? '<h2 class="sub-h rv">Who it’s for</h2><p class="body-copy rv">' + esc(seo.audience) + '</p>' : '')
    + (seo.howto ? '<h2 class="sub-h rv">How to use it</h2><ol class="steps-list">' + seo.howto.map((s) => '<li class="rv"><span>' + esc(s) + '</span></li>').join('') + '</ol>' : '')
    + (GUIDES_BY_APP[a.slug] ? '<div class="panel guide-panel rv"><h3>Guide: ' + esc(GUIDES_BY_APP[a.slug].title) + '</h3><p>' + esc(GUIDES_BY_APP[a.slug].desc) + '</p><p class="btn-row"><a class="btn btn-ghost" href="' + p + 'guides/' + GUIDES_BY_APP[a.slug].slug + '/">Read the guide ' + ico('i-arrow-right') + '</a></p></div>' : '')
    + (seo.faqs ? '<h2 class="sub-h rv">Frequently asked questions</h2><div class="faq-list">' + seo.faqs.map((f) => '<details class="faq rv"><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>').join('') + '</div>' : '')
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
    + '<p class="body-copy rv">Today that portfolio includes ten apps live on Google Play — from exam preparation and hymn books to radio, language learning, personal finance, currency tools, focus management and image compression — each one focused on a single everyday job and built to be respectful of the device it runs on.</p>'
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
function guideCard(g, prefix) {
  const a = APPS.find((x) => x.slug === g.app);
  return '<article class="app-card guide-card rv"><div class="app-card-top"><img src="' + prefix + 'assets/apps/' + g.app + '/icon.webp" alt="" width="56" height="56" loading="lazy"><span class="chip">' + esc(a ? a.short : '') + '</span></div><h3><a href="' + prefix + 'guides/' + g.slug + '/">' + esc(g.title) + '</a></h3><p class="card-tag">' + esc(g.desc) + '</p><p class="card-link"><a href="' + prefix + 'guides/' + g.slug + '/">Read guide ' + ico('i-arrow-right') + '</a></p></article>';
}
function guidesPage() {
  const p = '../';
  return head(p, 'Guides — KivuStack Ltd', 'Practical guides from KivuStack Ltd: prepare for Rwanda’s provisional driving exam, listen to FM radio live on Android, learn English from Kinyarwanda, find hymns by number, and more.', '/guides/')
    + header(p, 'guides')
    + '<section class="page-hero"><div class="wrap">' + crumbs(p, 'Guides') + '<p class="eyebrow">KivuStack Guides</p><h1>Practical guides, written from the apps.</h1><p class="lead">Step-by-step help for the things our apps are built for — honest, useful, and linked to the app that does the job.</p></div></section>'
    + '<section class="section"><div class="wrap"><div class="cards">' + GUIDES.map((g) => guideCard(g, p)).join('') + '</div></div></section>' + footer(p);
}
function guidePage(g) {
  const p = '../../';
  const a = APPS.find((x) => x.slug === g.app);
  const author = { '@type': 'Person', name: 'Herve NDATIMANA', jobTitle: 'Chief Executive Officer & Software Developer', worksFor: { '@type': 'Organization', name: 'KivuStack Ltd' } };
  const ld = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: g.title, description: g.desc, inLanguage: 'en', datePublished: '2026-12-09', dateModified: '2026-12-09', author: author, publisher: { '@type': 'Organization', name: 'KivuStack Ltd', legalName: COMPANY.legal, logo: { '@type': 'ImageObject', url: BASE + '/assets/images/kivustack-icon.svg' } }, mainEntityOfPage: BASE + '/guides/' + g.slug + '/', about: a ? { '@type': 'SoftwareApplication', name: a.name } : undefined };
  const crumbsLd = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' }, { '@type': 'ListItem', position: 2, name: 'Guides', item: BASE + '/guides/' }, { '@type': 'ListItem', position: 3, name: g.title, item: BASE + '/guides/' + g.slug + '/' }] };
  const webPageLd = { '@context': 'https://schema.org', '@type': 'WebPage', name: g.title + ' — KivuStack Guides', url: BASE + '/guides/' + g.slug + '/', inLanguage: 'en', isPartOf: { '@type': 'WebSite', name: 'KivuStack Ltd', url: BASE + '/' } };
  const related = GUIDES.filter((x) => x.slug !== g.slug).slice(0, 3);
  return head(p, g.title + ' — KivuStack Guides', g.desc, '/guides/' + g.slug + '/', [ld, crumbsLd, webPageLd], a ? BASE + '/assets/apps/' + a.slug + '/icon.webp' : undefined, 'article')
    + header(p, 'guides')
    + '<section class="page-hero"><div class="wrap"><p class="crumbs"><a href="' + p + 'index.html">Home</a> <span aria-hidden="true">/</span> <a href="' + p + 'guides/">Guides</a> <span aria-hidden="true">/</span> <span aria-current="page">' + esc(a ? a.short : '') + '</span></p>'
    + '<p class="eyebrow">KivuStack Guide</p><h1>' + esc(g.title) + '</h1><p class="lead">' + esc(g.desc) + '</p><p class="guide-meta">Updated December 9, 2026 · By Herve NDATIMANA, CEO & Software Developer, KivuStack Ltd</p></div></section>'
    + '<section class="section"><div class="wrap article-wrap"><article class="article">'
    + g.intro.map((t) => '<p class="body-copy rv">' + esc(t) + '</p>').join('')
    + (a && shotsFor(a.slug).length ? '<figure class="article-figure rv"><img src="' + p + 'assets/apps/' + a.slug + '/' + shotsFor(a.slug)[0] + '" alt="' + esc(a.name) + ' — screenshot from Google Play" loading="lazy"><figcaption>' + esc(a.short) + ' — screenshot from the Google Play listing</figcaption></figure>' : '')
    + '<h2 class="sub-h rv">Step by step</h2><ol class="steps-list">' + g.steps.map((s) => '<li class="rv"><span>' + esc(s) + '</span></li>').join('') + '</ol>'
    + (g.tips ? '<h2 class="sub-h rv">Good to know</h2><ul class="check-list">' + g.tips.map((t) => '<li class="rv">' + ico('i-check') + '<span>' + esc(t) + '</span></li>').join('') + '</ul>' : '')
    + (g.sources ? '<div class="panel rv"><h3>Sources & further reading</h3><ul class="source-list">' + g.sources.map((s) => '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + esc(s[0]) + ' ' + ico('i-external') + '</a></li>').join('') + '</ul></div>' : '')
    + (a ? '<div class="panel app-cta rv"><img src="' + p + 'assets/apps/' + a.slug + '/icon.webp" alt="' + esc(a.name) + ' icon" width="64" height="64"><div><h3>' + esc(a.short) + ' — get the app</h3><p>' + esc(a.tagline) + '</p><p class="btn-row">' + playBtn(a) + '<a class="btn btn-ghost" href="' + p + 'products/' + a.slug + '/">View app page ' + ico('i-arrow-right') + '</a></p></div></div>' : '')
    + '</article></div></section>'
    + '<section class="section alt"><div class="wrap"><div class="sec-head rv"><p class="kicker">Keep reading</p><h2>More KivuStack guides</h2></div><div class="cards">' + related.map((x) => guideCard(x, p)).join('') + '</div></div></section>'
    + footer(p);
}
function termsPage() {
  const p = '../';
  return head(p, 'Terms of Service — KivuStack Ltd', 'Terms for using the KivuStack Ltd website (kivustack.pages.dev): app information accuracy, external Google Play links, intellectual property, and contact details.', '/terms/')
    + header(p, '')
    + '<section class="page-hero"><div class="wrap">' + crumbs(p, 'Terms') + '<p class="eyebrow">Legal</p><h1>Terms of Service — Website</h1><p class="lead">These terms cover kivustack.pages.dev. Each app has its own terms where applicable, linked from its product page and privacy hub.</p></div></section>'
    + '<section class="section"><div class="wrap article-wrap"><article class="article">'
    + '<h2 class="sub-h">1. About this website</h2><p class="body-copy">This website is published by KivuStack Ltd (Legal Entity: ' + COMPANY.legal + '), Kimonyi, Musezero, Kivumu, Musanze, Rwanda, to present the company’s own software products. App pages describe each product’s functionality as published on Google Play at the time of writing.</p>'
    + '<h2 class="sub-h">2. App information & external links</h2><p class="body-copy">Features, availability, pricing and screenshots can change when apps are updated. The authoritative, current information for every app is its Google Play listing — follow the download buttons here to reach it. External links (including Google Play, GitHub and LinkedIn) are provided for convenience; KivuStack Ltd is not responsible for the content of external sites.</p>'
    + '<h2 class="sub-h">3. Intellectual property</h2><p class="body-copy">Website content, branding and design are © 2026 KivuStack Ltd unless otherwise stated. App names, screenshots and icons shown here belong to their respective owners and are used to identify the products listed. Game and product names mentioned in guides (for example GTA) are trademarks of their respective owners; KivuStack guides are unofficial fan resources and are not affiliated with those owners.</p>'
    + '<h2 class="sub-h">4. No warranty</h2><p class="body-copy">This website is provided “as is”, without warranty of any kind. We work to keep information accurate and current, but we do not guarantee that every page is complete or uninterrupted.</p>'
    + '<h2 class="sub-h">5. Changes</h2><p class="body-copy">We may update these terms from time to time. The current version is always published on this page.</p>'
    + '<h2 class="sub-h">6. Contact</h2><p class="body-copy">Developer: KivuStack Ltd (Legal Entity: ' + COMPANY.legal + ')<br>Email: <a href="mailto:' + COMPANY.email + '">' + COMPANY.email + '</a> / <a href="mailto:' + COMPANY.support + '">' + COMPANY.support + '</a><br>WhatsApp: +250 788 762 976</p>'
    + '</article></div></section>' + footer(p);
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
.feat-shots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;align-items:start}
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
.guide-meta{color:#8fa6c8;font-size:14px;margin-top:14px}
.article-wrap{max-width:840px}
.article .body-copy{font-size:17.5px}
.steps-list{margin:0 0 8px;padding:0 0 0 26px}
.steps-list li{font-size:16.5px;padding:7px 0 7px 6px}
.steps-list li::marker{color:var(--accent);font-weight:600}
.faq-list{display:flex;flex-direction:column;gap:10px;margin-bottom:8px}
.faq{background:#fff;border:1px solid var(--border);border-radius:8px;padding:0 18px}
.faq summary{cursor:pointer;color:var(--ink);font-weight:600;font-size:16.5px;padding:14px 0;list-style:none}
.faq summary::-webkit-details-marker{display:none}
.faq p{margin:0 0 14px;font-size:15.5px}
.source-list{margin:0;padding-left:18px}
.source-list li{margin:6px 0}
.guide-panel{background:var(--accent-soft);border-color:#bfdbfe}
.app-cta{display:flex;gap:20px;align-items:flex-start}
.app-cta img{width:64px;height:64px;border-radius:14px;flex:none;box-shadow:var(--shadow-sm)}
.app-cta h3{margin-bottom:4px}
.guide-card .card-tag{min-height:96px}
@media(max-width:640px){.app-cta{flex-direction:column}}
.article-figure{margin:26px 0}
.article-figure img{width:100%;height:auto;border-radius:8px;border:1px solid var(--border);box-shadow:var(--shadow-sm)}
.article-figure figcaption{color:var(--muted);font-size:13.5px;margin-top:8px;text-align:center}
@media (max-width:1000px){.cards{grid-template-columns:repeat(2,1fr)}.build-grid{grid-template-columns:repeat(2,1fr)}.contact-grid{grid-template-columns:repeat(2,1fr)}.foot-grid{grid-template-columns:1fr 1fr}.hero-grid{grid-template-columns:1fr}.hero-apps{max-width:520px}.feat-grid{grid-template-columns:1fr}.feat-shots{max-width:560px}.two-col{grid-template-columns:1fr}}
@media (max-width:720px){.main-nav{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;align-items:stretch;background:#fff;border-bottom:1px solid var(--border);padding:12px 20px 18px;box-shadow:var(--shadow-sm);max-height:calc(100vh - 60px);overflow:auto}.main-nav.open{display:flex}.main-nav a,.nav-drop-btn{padding:11px 4px;width:100%;justify-content:space-between;text-align:left}.nav-toggle{display:block}.head-in{position:relative}.nav-item.has-drop{position:static}.drop-menu{position:static;transform:none;width:auto;max-height:none;box-shadow:none;border:none;border-top:1px solid #eef2f7;border-radius:0;padding:4px 0 4px 12px;display:none;opacity:1;visibility:visible}.has-drop.open .drop-menu{display:block}.drop-all{border-top:none}.head-actions{margin-left:0}.head-actions .head-icon{display:none}.btn-head{padding:8px 12px;font-size:13.5px}.cards{grid-template-columns:1fr}.build-grid{grid-template-columns:1fr}.contact-grid{grid-template-columns:1fr}.stats-grid{grid-template-columns:repeat(2,1fr)}.hero-apps{grid-template-columns:repeat(4,1fr)}.foot-grid{grid-template-columns:1fr}.section{padding:52px 0}.facts-list>div{grid-template-columns:1fr;gap:2px}.link-row-main{min-width:0}}
@media (max-width:560px){.feat-shots{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px}.feat-shots img{flex:0 0 46%;width:46%;scroll-snap-align:start}}
@media (max-width:480px){.hero-apps{grid-template-columns:repeat(2,1fr)}.app-hero-icon{width:88px;height:88px;border-radius:20px}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.js .rv{opacity:1;transform:none}html{scroll-behavior:auto}}
`;
const JS = `(function(){
"use strict";
var GA_ID="";
try{var qs=new URLSearchParams(window.location.search);var utm={};["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(function(k){if(qs.get(k))utm[k]=qs.get(k);});if(Object.keys(utm).length){try{sessionStorage.setItem("ks_utm",JSON.stringify(utm));}catch(e){}}}catch(e){}
if(GA_ID&&/^G-[A-Z0-9]+$/.test(GA_ID)){
  var gs=document.createElement("script");gs.async=true;gs.src="https://www.googletagmanager.com/gtag/js?id="+GA_ID;document.head.appendChild(gs);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};window.gtag("js",new Date());window.gtag("config",GA_ID);
}
function ksTrack(name,params){try{if(window.gtag&&GA_ID){window.gtag("event",name,params||{});}}catch(e){}}
(function(){
  var path=window.location.pathname.replace(/\\/$/,"")||"/";
  var pm=path.match(/^\\/products\\/([a-z0-9-]+)$/);var gm=path.match(/^\\/guides\\/([a-z0-9-]+)$/);
  if(pm){ksTrack("product_page_view",{app:pm[1]});}
  else if(gm){ksTrack("article_view",{article:gm[1]});}
})();
document.addEventListener("click",function(e){
  var t=(e.target.closest&&e.target.closest("[data-track]"))||null;
  if(t){ksTrack(t.getAttribute("data-track"),{app:t.getAttribute("data-app")||undefined,link_url:t.href||undefined});}
  else{
    var a=(e.target.closest&&e.target.closest("a"))||null;
    if(a){
      var href=a.getAttribute("href")||"";
      if(href.indexOf("mailto:")===0){ksTrack("contact_click",{method:"email",link_url:href});}
      else if(href.indexOf("tel:")===0){ksTrack("contact_click",{method:"phone",link_url:href});}
      else if(href.indexOf("wa.me")!==-1){ksTrack("contact_click",{method:"whatsapp",link_url:href});}
      else if(a.hasAttribute("data-lang")){ksTrack("language_selection",{language:a.getAttribute("data-lang")});}
      else if(href.charAt(0)!=="#"&&a.origin===window.location.origin){ksTrack("internal_navigation",{link_url:a.href});}
    }
  }
  var pb=(e.target.closest&&e.target.closest("a.play-btn"))||null;
  if(pb){try{var u=JSON.parse(sessionStorage.getItem("ks_utm")||"{}");var url=new URL(pb.href);Object.keys(u).forEach(function(k){url.searchParams.set(k,u[k]);});pb.href=url.toString();}catch(err){}}
});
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
  var hoverCap=window.matchMedia("(hover:hover)").matches;
  dropBtn.addEventListener("click",function(e){if(!hoverCap){e.preventDefault();e.stopPropagation();setDrop(!dropItem.classList.contains("open"));}});
  dropBtn.addEventListener("focus",function(){if(hoverCap)setDrop(true);});
  if(hoverCap){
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
  writeFile('guides/index.html', guidesPage());
  for (const g of GUIDES) writeFile('guides/' + g.slug + '/index.html', guidePage(g));
  writeFile('about/index.html', aboutPage());
  writeFile('contact/index.html', contactPage());
  writeFile('privacy/index.html', privacyPage());
  writeFile('terms/index.html', termsPage());
  writeFile('404.html', notFoundPage());
  const urls = [[BASE + '/', '1.0'], [BASE + '/apps/', '0.9']].concat(APPS.map((a) => [BASE + '/products/' + a.slug + '/', '0.8'])).concat([[BASE + '/guides/', '0.8']]).concat(GUIDES.map((g) => [BASE + '/guides/' + g.slug + '/', '0.7'])).concat([[BASE + '/about/', '0.7'], [BASE + '/contact/', '0.7'], [BASE + '/privacy/', '0.6'], [BASE + '/terms/', '0.5']]);
  writeFile('_headers', '/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n\n/assets/*\n  Cache-Control: public, max-age=3600, stale-while-revalidate=86400\n');
  const sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map((u) => '  <url><loc>' + u[0] + '</loc><lastmod>' + TODAY + '</lastmod><priority>' + u[1] + '</priority></url>').join('\n') + '\n</urlset>\n';
  writeFile('sitemap.xml', sm);
}
main();
