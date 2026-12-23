// Download Google Play icons + screenshots for KivuStack apps into assets/apps/<slug>/.
// Usage: node fetch-store-media.cjs [repoRoot]   (default: parent of scripts/)
const fs = require('fs');
const path = require('path');

const APPS = [
  { slug: 'perime', id: 'com.perime.perimeapp' },
  { slug: 'indirimbozimana', id: 'com.kivustack.indirimbozomugitabo' },
  { slug: 'radio', id: 'com.kivustack.radio' },
  { slug: 'menya', id: 'com.kivustack.igaicyongereza' },
  { slug: 'cheatcodes', id: 'com.kivustack.cheatcodes' },
  { slug: 'currency-converter', id: 'com.kivustack.currencyconverter' },
  { slug: 'focus', id: 'com.kivustack.focus' },
  { slug: 'bulk-image-compressor', id: 'com.kivustack.bulkimagecompressor' },
  { slug: 'hymnesetlouanges', id: 'com.kivustack.hymnesetlouanges' },
  { slug: 'expense-tracker', id: 'com.kivustack.money.manager.budget' },
];
const ROOT = process.argv[2] || path.join(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'apps');

async function download(url, dest) {
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (r.status !== 200) throw new Error('http ' + r.status + ' ' + url.slice(0, 90));
  const buf = Buffer.from(await r.arrayBuffer());
  if (buf.length < 1000) throw new Error('too small (' + buf.length + ') ' + url.slice(0, 90));
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
  return buf.length;
}
function baseId(url) {
  let b = url.split('=')[0];
  b = b.replace(/-\d+$/, ''); // bare ids end -0/-1/-2 vs param versions
  return b;
}
async function main() {
  for (const app of APPS) {
    const dir = path.join(OUT, app.slug);
    fs.mkdirSync(dir, { recursive: true });
    const r = await fetch('https://play.google.com/store/apps/details?id=' + app.id, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const html = await r.text();
    const og = (html.match(/property="og:image" content="([^"]+)"/i) || [])[1] || '';
    if (!og) { console.log(app.slug, 'NO og:image'); continue; }
    const iconBase = baseId(og);
    const iconDest = path.join(dir, 'icon.webp');
    if (fs.existsSync(iconDest) && fs.statSync(iconDest).size > 10000) {
      console.log(app.slug, 'icon.webp cached', fs.statSync(iconDest).size);
    } else {
      try {
        const n = await download(iconBase + '=s512-rw', iconDest);
        console.log(app.slug, 'icon.webp', n);
      } catch (e) { console.log(app.slug, 'icon FAIL', e.message); }
    }
    // screenshot groups: ids whose variants include =w526-h296 (Play screenshot thumbs)
    const all = [...html.matchAll(/https:\/\/play-lh\.googleusercontent\.com\/[^"'\s\\]+/g)].map((m) => m[0]);
    const groups = new Map();
    for (const u of all) {
      const b = baseId(u);
      if (!groups.has(b)) groups.set(b, []);
      groups.get(b).push(u);
    }
    const shots = [];
    for (const [b, urls] of groups) {
      if (b === iconBase) continue;
      if (b.includes('_re6mcALPaqotePA0WkgYeOQ6TighHRUS62FRmREPEhyZPdGM3QmRjcSpiMt6Pz1O-WZyvEIy4mtGHj9zw')) continue;
      if (urls.some((u) => u.includes('=w526-h296'))) shots.push({ b, urls });
    }
    console.log(app.slug, 'screenshot groups found:', shots.length);
    let i = 0;
    for (const { b, urls } of shots.slice(0, 6)) {
      i++;
      const dest = path.join(dir, app.slug + '-screenshot-' + i + '.webp');
      try {
        const n = await download(b + '=w480-rw', dest);
        console.log(' ', app.slug, 'shot-' + i + '.webp', n);
      } catch (e1) {
        try {
          const largest = urls.slice().sort((a, b2) => (parseInt((b2.match(/=w(\d+)/) || [])[1] || '0') - parseInt((a.match(/=w(\d+)/) || [])[1] || '0')))[0];
          const n = await download(largest, dest);
          console.log(' ', app.slug, 'shot-' + i + '.webp fallback-original', n);
        } catch (e2) { console.log(' ', app.slug, 'shot-' + i, 'FAIL', e1.message, '|', e2.message); }
      }
    }
  }
  // Amazina: not on Play — copy local launcher icon
  const local = 'D:\\kinyarwnda\\NEW PORTIFOLIO WITH KOTLIN\\POLISHED\\Amazina agezweho yabana\\app\\src\\main\\res\\mipmap-xxxhdpi\\ic_launcher.webp';
  const destDir = path.join(OUT, 'amazina');
  fs.mkdirSync(destDir, { recursive: true });
  if (fs.existsSync(local)) {
    fs.copyFileSync(local, path.join(destDir, 'icon.webp'));
    console.log('amazina icon.webp copied from local project', fs.statSync(path.join(destDir, 'icon.webp')).size);
  } else console.log('amazina local icon NOT FOUND');
}
main().catch((e) => { console.error('FAIL:', e.message); process.exit(1); });
