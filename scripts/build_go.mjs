// Builds /go/: the link page for social bios and the on-screen link in our Shorts ("worldofchips.com/go").
// Mobile-first, one column, big buttons. noindex and not in sitemap.xml (validate_site.py checks this).
// Bio links per platform should carry UTM tags, e.g. https://worldofchips.com/go/?utm_source=tiktok&utm_medium=social&utm_campaign=bio
// Facts below were checked on the merchants' own sites on the dates given; re-check before changing copy.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAKU_URL, PAKU_REL, DAEBAK_LINK, DAEBAK_REL, UNIVERSAL_YUMS_AWIN, AWIN_REL } from './affiliate_tags.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const UPDATED = '14 December 2026';
const DAEBAK_URL = DAEBAK_LINK.replace('https://daebak.co?', 'https://daebak.co/products/snackfever?');

// Google tag + affiliate_click listener: copied from the homepage so tracking stays identical.
const home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const gtag = home.slice(home.indexOf('<!-- Google tag (gtag.js) -->'), home.indexOf('</script>', home.indexOf("gtag('config'")) + 9);
if (!gtag.includes('affiliate_click')) throw new Error('could not copy the Google tag block from index.html');

// region: 'us' = shown first to visitors in American time zones; 'world' = shown first elsewhere.
const BOXES = [
  { id: 'paku', region: 'us', flag: '🇯🇵', name: 'Paku: Japanese & Taiwanese snack box', where: 'Ships to US addresses only',
    lines: ['<strong>$29.99</strong>, one-time, no subscription. Let Paku pick (Mystery Box) or pick every snack yourself.',
      'Code <strong>WORLD20</strong>: 20% off orders of $29.99 or more, once per customer.',
      '<!-- paku-nye-2027 -->',
      'Last days: the Paku Mystery Box is $29.99 until Sun 3 Jan, and code WORLD20 takes 20% off.',
      '<!-- /paku-nye-2027 -->',
      'From our videos: Koikeya Suppa-Mucho <em>Plum</em> chips ($3.99) and Doritos <em>Garlic Shrimp</em> from Taiwan ($2.35) are in Paku’s shop.'],
    url: PAKU_URL, rel: PAKU_REL, aff: 'paku', btn: 'Shop Paku with WORLD20', checked: 'gopaku.com, checked 14 Dec 2026' },
  { id: 'universal-yums', region: 'us', flag: '🌍', name: 'Universal Yums: a new country every month', where: 'US and Canada',
    lines: ['Yum Box: 5–7 snacks from <strong>$19</strong> a box. Bigger boxes: 10–12 snacks from $27, 15–18 from $41.',
      'Free shipping on every box in the contiguous US.'],
    url: UNIVERSAL_YUMS_AWIN, rel: AWIN_REL, aff: 'universal-yums', btn: 'See Universal Yums', checked: 'universalyums.com, checked 14 Dec 2026' },
  { id: 'daebak', region: 'world', flag: '🇰🇷', name: 'Daebak SnackFever: Korean snacks from Seoul', where: 'Ships to 100+ countries',
    lines: ['8+ Korean convenience-store snacks for <strong>$40</strong> (one box), or 10% off each box on the seasonal plan.',
      'Past boxes had Honey Butter Chips and Pepero. VAT and customs duties are included in the shipping price.'],
    url: DAEBAK_URL, rel: DAEBAK_REL, aff: 'daebak', btn: 'Get the Daebak box', checked: 'daebak.co, checked 11 Dec 2026' },
];

const LINKS = [
  ['/super-bowl-chips/', '🏈 Super Bowl chip calculator', 'How many to buy, plus a chip bracket to play'],
  ['/pringles-flavors-around-the-world/', '🗺️ Pringles flavours map', 'Takoyaki, masala tadka, meat pie: tap a country'],
  ['/pringles-index/', '💰 Pringles Index', 'What a can costs in 30 countries'],
  ['/which-chip-are-you/', '🧭 Quiz: Which country’s chip are you?', 'Five questions, ten countries'],
  ['/spiciest-chips/', '🌶️ Spice Ladder', 'The hottest chips you can buy, ranked'],
  ['/snack-boxes/', '📦 Snack boxes compared', 'Bokksu, TokyoTreat, Daebak, Universal Yums and more'],
  ['/smoky-bacon-crisps-ban/', '🥓 Smoky bacon crisps', 'Are they being banned in the UK?'],
  ['/chips/', '🔎 Chip database', 'Look up a chip by brand or country'],
];
const LANGS = [['/nl/', 'Nederlands'], ['/de/', 'Deutsch'], ['/sv/', 'Svenska'], ['/fr/', 'Français'], ['/es/', 'Español']];

const box = (b) => `      <section class="go-box" data-region="${b.region}" id="${b.id}">
        <h2>${b.flag} ${b.name}</h2>
        <p class="go-where">${b.where}</p>
${b.lines.map((l) => `        <p>${l}</p>`).join('\n')}
        <a class="go-btn" href="${b.url}" target="_blank" rel="${b.rel}" data-affiliate="${b.aff}">${b.btn} &#8594;</a>
        <p class="go-src">${b.checked}</p>
      </section>`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
${gtag}
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Links from our videos | World of Chips</title>
<meta name="description" content="The snack boxes and chip guides from World of Chips videos on TikTok, Instagram and YouTube, in one place.">
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="https://worldofchips.com/go/">
<meta property="og:title" content="Links from our videos | World of Chips">
<meta property="og:image" content="https://worldofchips.com/assets/og/snack-boxes.png">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="stylesheet" href="/assets/site.css">
<style>
body{background:var(--cream,#FBF6EC)}
.go{max-width:560px;margin:0 auto;padding:1.2rem 1rem 3rem}
.go-head{display:flex;align-items:center;gap:.6rem;justify-content:center;margin:.4rem 0 1rem;text-decoration:none;color:inherit}
.go-head img{border-radius:50%}
.go-head span{font-family:'Playfair Display',Georgia,serif;font-weight:900;font-size:1.35rem;color:var(--brown,#3D2B0F)}
.go h1{font-family:'Playfair Display',Georgia,serif;font-size:1.6rem;text-align:center;margin:.2rem 0 .3rem;color:var(--brown,#3D2B0F)}
.go-intro{text-align:center;color:var(--muted,#7A6A52);margin:0 0 1.2rem;font-size:.95rem}
.go-box{background:#fff;border:2px solid var(--gold,#E8A838);border-radius:16px;padding:1rem 1.1rem 1.1rem;margin:0 0 1rem;box-shadow:0 6px 18px rgba(232,168,56,.16)}
.go-box h2{font-size:1.15rem;margin:0 0 .15rem;font-family:'Playfair Display',Georgia,serif;color:var(--brown,#3D2B0F)}
.go-box p{margin:.35rem 0;font-size:.95rem;line-height:1.45}
.go-where{color:var(--gold-dark,#B07A1A);font-weight:600;font-size:.85rem !important}
.go-btn{display:flex;justify-content:center;align-items:center;min-height:54px;margin:.7rem 0 .3rem;border-radius:999px;background:var(--gold,#E8A838);color:#2A1C08;font-weight:700;font-size:1.05rem;text-decoration:none;box-shadow:0 4px 12px rgba(196,138,32,.35)}
.go-src{font-size:.75rem !important;color:var(--muted,#7A6A52);text-align:center}
.go-h2{font-family:'Playfair Display',Georgia,serif;font-size:1.2rem;margin:1.6rem 0 .6rem;text-align:center;color:var(--brown,#3D2B0F)}
.go-links{list-style:none;padding:0;margin:0;display:grid;gap:.55rem}
.go-links a{display:block;background:#fff;border:1px solid #E9DCC2;border-radius:12px;padding:.75rem .9rem;text-decoration:none;color:inherit}
.go-links strong{display:block;color:var(--brown,#3D2B0F)}
.go-links span{font-size:.85rem;color:var(--muted,#7A6A52)}
.go-langs{text-align:center;font-size:.9rem;margin-top:1.2rem}
.go-langs a{margin:0 .35rem;color:var(--gold-dark,#B07A1A)}
.go-disc{font-size:.75rem;color:var(--muted,#7A6A52);text-align:center;margin-top:1.4rem}
</style>
</head>
<body>
<main class="go">
  <a class="go-head" href="/"><img src="/assets/logo-mark-96.png" alt="" width="40" height="40"><span>World of Chips</span></a>
  <h1>Links from our videos</h1>
  <p class="go-intro">Snack boxes and chip guides from our TikTok, Instagram and YouTube videos. Prices in US dollars.</p>
  <div id="go-boxes">
${BOXES.map(box).join('\n')}
  </div>
  <h2 class="go-h2">Chip guides</h2>
  <ul class="go-links">
${LINKS.map(([u, t, s]) => `    <li><a href="${u}"><strong>${t}</strong><span>${s}</span></a></li>`).join('\n')}
  </ul>
  <p class="go-langs">Also in: ${LANGS.map(([u, t]) => `<a href="${u}">${t}</a>`).join(' · ')}</p>
  <p class="go-disc">Snack-box buttons are affiliate links: World of Chips may earn a commission if you buy, at no extra cost to you. Page updated ${UPDATED}.</p>
</main>
<script>
/* Outside American time zones, show the box that ships worldwide first. */
try {
  var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  if (!/^America\\//.test(tz)) {
    var wrap = document.getElementById('go-boxes');
    [].slice.call(wrap.querySelectorAll('[data-region="world"]')).reverse().forEach(function (el) { wrap.insertBefore(el, wrap.firstChild); });
  }
} catch (e) {}
</script>
</body>
</html>
`;

fs.mkdirSync(path.join(ROOT, 'go'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'go', 'index.html'), html);
console.log('wrote go/index.html');
