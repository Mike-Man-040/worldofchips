#!/usr/bin/env node
// Build the buyer's guide pages of worldofchips.com:
//   /best-japanese-chips/                   best Japanese chips to buy online
//   /where-to-buy-asian-chips-europe/       where to buy Takis, Honey Butter Chip & co. in Europe
//   /best-international-chip-variety-packs/ best international chip variety packs & samplers online
//
// Source of truth: the GUIDES data below. Every fact and price was checked on LAST_CHECKED on the
// page listed in that section's `sources`. Prices are only quoted with that date; re-check and
// update LAST_CHECKED before changing any figure. Amazon product links are tagged amazon.com
// searches unless the ASIN page itself was opened and showed the item in stock (VERIFIED_ASINS).
// Head bits (GA, fonts, MailerLite) and the footer are copied from index.html, like the other pages.
//
// Writes (deterministically, no timestamps):
//   <slug>/index.html for each guide
//   sitemap.xml        one <url> entry per guide (after /snack-boxes/)
//
// Usage:  node scripts/build_guides.mjs           write files
//         node scripts/build_guides.mjs --check   exit 1 if any output is out of date
// build_country_pages.mjs, build_news.mjs and build_snack_boxes.mjs preserve these sitemap entries.

import { DEFAULT_AMAZON_TAG, guideSection, retag, UNIVERSAL_YUMS_AWIN, AWIN_REL, yumsBox, daebakBox, snackBoxLead, DAEBAK_LINK, DAEBAK_REL, PAKU_URL, PAKU_REL, pakuBox, bolBox } from './affiliate_tags.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import morePages from './guides_more.mjs';
import fivePages from './guides_five.mjs';
import { photoFor, photoFigure, ogPhoto, shareRow, PHOTO_CSS_LINK } from './photos.mjs';

process.on('uncaughtException', (e) => { console.error(`build_guides: ${e.message}`); process.exit(1); });

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://worldofchips.com';
const CHECK = process.argv.includes('--check');
const LAST_CHECKED = '2026-10-22';
const LAST_CHECKED_LABEL = '22 October 2026';
const AMAZON_TAG = DEFAULT_AMAZON_TAG; // per-section tags: scripts/affiliate_tags.mjs

// ASIN pages opened on LAST_CHECKED and showing the product in stock on amazon.com.
const VERIFIED_ASINS = {
  B01K9A9V50: 'Haitai Honey Butter Chips, 2.11 oz, pack of 3: $14.50, in stock (2026-10-22; page re-opened 2026-10-26, add-to-cart shown)',
  // Opened (untagged) on 2026-10-26; product title matched and an add-to-cart button was shown.
  // Prices were not recorded (geo-located currency), so the new guides quote no prices.
  B0D14XB2HR: 'Takis Fuego 17 oz Fiesta Size, pack of 2',
  B09FYHFZGS: 'Takis Fuego Potato Chip Crisps, 5.5 oz can',
  B0G44XCDZL: 'Takis Blue Heat Crisps, pack of 3 cans',
  B0D9YF3CC2: 'Pringles Hot Ones Los Calientes Rojo, 5.5 oz can',
  B073BYBQBJ: 'Ruffles Flaming Hot Potato Chips 8.5 oz party bag (2)',
  B0GBYDCTXL: "Chip's Jalapeno Potato Chips, pack of 3",
  B0FBYHGB9L: 'Cape Cod Sweet & Spicy Jalapeno Chips 7.5 oz, pack of 4',
  B00FBGL0CK: 'Broadway Basketeers Towering Food Gift Boxes, 6 boxes',
  B0GGVB8P7F: 'Ultimate Variety Sampler Care Package, 40 count',
  B00E230CKE: 'Frito-Lay Flavor Variety Pack, 50 oz',
  B0HJLYJ4QJ: 'Wise Snacks Grab & Snack 42 Variety Pack, 39 oz',
  B0FBXZDS3Q: 'Takis 18 pc / 1 oz Variety Pack',
  B01L7Z11SQ: 'Red Rock Deli Variety 10 Pack 280 g',
  B004ISJK38: 'Walkers MEGA Monster Munch Pickled Onion 6 Pack',
  B0GFPXTYHH: 'Orion Turtle Chips, Sweet Corn',
  B0BWSKY5FZ: 'ORION Turtle Chip Official Gift Box (Choco, 2 packs)',
  B0H7F3D75L: 'Nongshim Shrimp Crackers Original 14.1 oz, pack of 2',
  B07PZ92784: 'Orion Baked Marine Boy Sharing Box',
  // Product pages confirmed via untagged web search on 2026-11-03: the amazon.com listing title matched the
  // product named on our page. Amazon pages were not fetched by script. No prices quoted for these.
  B0033VAJMW: 'Calbee Potato Chips Seaweed & Salt (Norishio), 60 g (2026-11-03)',
  B00BBVWEI8: 'Calbee Potato Chips Consomme Punch, 60 g (2026-11-03)',
  B00HMX1EZI: 'Koikeya Karamucho Potato Chips Hot Chili, pack of 12 (2026-11-03)',
  B08186549Q: 'Orion Poca Chip Original, 60 g, pack of 5 (2026-11-03)',
  B00T6Q3KEM: 'Walkers Cheese & Onion Crisps Multipack 6 x 25 g (2026-11-03)',
  B09H4HWWHV: 'Glico Pocky 5-flavour variety pack, 10 boxes (2026-11-03)',
  // Christmas gift guide premium picks: listings confirmed via untagged web search on 2026-11-02 and again on 2026-11-03. No prices quoted.
  B0BGMJVGCR: 'Universal Yums International Snack Box, 40 count',
  B07BXBQ38C: 'Snackology Elite World Snack Sampler Box, 30+ snacks',
  B0FR5K8J5W: 'Pop Snax International Mystery Snack Box, 21 count',
  // Already live on the site as country-page shop picks (csm in index.html). Amazon served a captcha on
  // 2026-10-26 so these were NOT re-opened that day; guides using them quote no prices or stock claims.
  B0DG6345BV: 'Takis Variety Pack 18 bags (Mexico shop pick)',
  B009R489PI: 'Takis Fuego 9.9 oz (Mexico shop pick)',
  B0BQZD5QR6: 'Sabritas Chile Limon Mix 30 bags (Mexico shop pick)',
  B083FKKRYY: "Lay's Limon 12.5 oz (Mexico shop pick)",
  B0B8NW4ZLM: 'Walkers Variety Multipack (UK shop pick)',
  B017IQA7R4: 'Walkers Salt & Shake (UK shop pick)',
  B01G2873H6: "Tyrrell's Sea Salt & Cider Vinegar (UK shop pick)",
};

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsonLd = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const stripTags = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/\s+/g, ' ').trim();
function between(src, start, end) {
  const a = src.indexOf(start);
  if (a < 0) throw new Error(`Marker not found: ${start}`);
  const b = src.indexOf(end, a + start.length);
  if (b < 0) throw new Error(`End marker not found after ${start}: ${end}`);
  return { a, b, text: src.slice(a, b) };
}
const amazonSearch = (q) => `https://www.amazon.com/s?k=${q.trim().split(/\s+/).map(encodeURIComponent).join('+')}&tag=${AMAZON_TAG}`;
const amazonDp = (asin) => {
  if (!VERIFIED_ASINS[asin]) throw new Error(`ASIN ${asin} not in VERIFIED_ASINS`);
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
};
const amz = (href, label) => `<a href="${esc(href)}" target="_blank" rel="sponsored nofollow noopener">${label}</a>`;
const ext = (href, label) => `<a href="${esc(href)}" target="_blank" rel="nofollow noopener">${label}</a>`;
const srcLink = (u) => ext(u, esc(u.replace(/^https?:\/\//, '')));
const DISCLOSURE = 'As an Amazon Associate, World of Chips earns from qualifying purchases. Links marked &#8220;on Amazon&#8221; are affiliate links. This doesn&#8217;t affect our editorial content &#8212; we only feature products we genuinely think chip lovers will enjoy.';
const AUTHOR = { '@type': 'Person', '@id': `${SITE}/about/#michael`, name: 'Michael van der Looij', jobTitle: 'Founder', url: `${SITE}/about/`, worksFor: { '@type': 'Organization', name: 'World of Chips', url: `${SITE}/` } };
// Holiday shipping notes checked on each company's own site. Publish a date only when that page states it.
const HOLIDAY_CHECKED = '6 November 2026';
const HOLIDAY_SHIPPING = `
    <section class="cp-section" id="holiday-shipping">
      <h2>Holiday Shipping Cut-offs</h2>
      <p>Order early. A Christmas arrival date is listed below only when that company&#8217;s own site stated it on ${HOLIDAY_CHECKED}. A ship date is not a promise the box arrives by 25 December. Confirm with the seller before you order.</p>
      <details style="border:1px solid var(--light-border);border-radius:12px;padding:.7rem 1rem;margin-top:.8rem;background:var(--paper)">
        <summary style="font-weight:700;color:var(--brown);cursor:pointer">What each seller published (checked ${HOLIDAY_CHECKED})</summary>
        <ul class="sb-list">
          <li><strong>Universal Yums.</strong> ${ext('https://www.universalyums.com/faq', 'Its FAQ')} lists 2026 dates for arrival by 25 December: contiguous US, 17 December (ground) or 18 December (Priority Mail); Alaska, Hawaii, Puerto Rico and US territories, 16 December (ground) or 18 December (Priority Mail). Through 25 November, a new subscription or gift can be set so the first box ships on Friday 4 December. If you miss those dates, a digital gift card can be emailed on a day you choose.</li>
          <li><strong>Bokksu.</strong> ${ext('https://bokksu.com/policies/shipping-policy', 'Its shipping policy')} does not give a Christmas arrival date. Boxes generally arrive within 1&#8211;2 weeks, and Bokksu says it cannot guarantee a date because boxes ship from Japan.</li>
          <li><strong>TokyoTreat and Sakuraco.</strong> ${ext('https://help.tokyotreat.com/hc/en-us/articles/360059108554-When-is-the-cut-off-date', 'The monthly cut-off')} ends on the 15th, Japan Standard Time. That chooses which month&#8217;s box you join. It is not a guaranteed Christmas delivery date. Their ${ext('https://help.tokyotreat.com/hc/en-us/articles/360059099914-Shipping-Information', 'shipping table')} (updated 1 October 2026) puts the US in the 7&#8211;28 day group after dispatch. ${ext('https://help.tokyotreat.com/hc/en-us/articles/360001252007-When-will-my-order-arrive', 'The TokyoTreat arrival article')} says delivery can take longer at Christmas. Sakuraco uses the same help center.</li>
          <li><strong>Daebak.</strong> ${ext('https://daebak.co/pages/faq', 'Its FAQ')} does not list a Christmas cut-off. A first box typically arrives within 15&#8211;20 days of subscribing.</li>
          <li><strong>SnackCrate.</strong> ${ext('https://www.snackcrate.com/help-center/billing-shipping/when-will-my-snackcrate-ship/', 'Its help center')} does not give a Christmas arrival date. Signup shows an estimated ship date for the first crate, and renewals processed on the 1st ship from the featured country by the end of that month. The ${ext('https://candybar.snackcrate.com/snack/original-holiday-crate-2/', 'Original Holiday Crate')} on CandyBar says preorders ship 30 November 2026. That is a ship date for that crate, not a delivery guarantee.</li>
          <li><strong>MexiCrate.</strong> ${ext('https://www.mexicrate.com/policies/shipping-policy', 'Its shipping policy')} does not give a Christmas date. Orders ship within 2 business days, and continental US delivery is often 2&#8211;7 days, sometimes up to 10.</li>
          <li><strong>Japan Candy Store.</strong> ${ext('https://www.japancandystore.com/pages/shipping', 'Its shipping page')} does not give a Christmas date. Orders placed before 2:00 pm Japan time on a weekday ship the same day. Most international deliveries arrive within 1&#8211;2 weeks, and the page says holidays can take longer. ${ext('https://www.japancandybox.com/pages/tracking', 'Japan Candy Box')} says boxes usually arrive within 1&#8211;2 weeks after shipping, and lists no holiday cut-off.</li>
        </ul>
        <p class="sb-muted">Checked ${HOLIDAY_CHECKED}. Confirm every date with the seller.</p>
      </details>
    </section>`;

// ---------- guide data ----------
const GUIDES = [
  {
    slug: 'best-japanese-chips',
    snackLead: true,
    pakuTop: true,
    flag: '🇯🇵',
    crumb: 'Best Japanese Chips',
    h1: 'The Best Japanese Chips to Buy Online (2026 Guide)',
    title: 'Best Japanese Chips to Buy Online (2026) | World of Chips',
    desc: 'The Japanese potato chips worth ordering online: Calbee Usushio, Norishio and Consomm\u00e9 Punch, Koikeya Karamucho and more, with launch dates, what each tastes like and where to buy.',
    introDark: 'The classic bags Japan has been crunching since the 1960s and 70s, which ones to try first, and how to get them delivered without overpaying.',
    intro: 'Japanese chips are thin, light and built around savoury seasonings &#8212; seaweed, consomm&#233;, chilli with an umami backbone &#8212; rather than the vinegar-and-cheese profiles of Europe and the US. Two companies dominate the shelf: <strong>Calbee</strong>, which launched its first potato chip in 1975, and <strong>Koikeya</strong>, which launched its seaweed-salt Norishio chip back in 1962. Below are the bags we think are worth importing, why, and how to buy them sensibly from outside Japan.',
    sections: [
      { id: 'picks', h2: 'Our Picks', items: [
        ['Calbee Potato Chips Usushio (Lightly Salted)', 'Calbee&#8217;s very first potato chip, launched in 1975. Lightly salted and very thin &#8212; the baseline every other Japanese flavour is measured against.', amazonSearch('calbee usushio potato chips')],
        ['Calbee Potato Chips Norishio (Seaweed Salt)', 'Released in 1976 as the first &#8220;different flavour&#8221; in Calbee&#8217;s potato chip line. Aonori seaweed and salt: the most distinctly Japanese of the classics.', 'dp:B0033VAJMW'],
        ['Calbee Consomm&#233; Punch', 'Launched in 1978; &#8220;punch&#8221; was 70s slang for energy. Sold as plain &#8220;Consomm&#233;&#8221; from 1980 to 1992 before the original name returned. A meaty, onion-and-broth flavour with no real Western equivalent.', 'dp:B00BBVWEI8'],
        ['Koikeya Karamucho Hot Chili', 'Koikeya&#8217;s hot-chilli chip, made since 1984. The heat comes layered on a meat-and-vegetable savoury base, so it is spicy but not one-note. Also sold as thin potato sticks.', 'dp:B00HMX1EZI'],
        ['Koikeya Pride Potato Kami-Norishio', 'Koikeya&#8217;s premium line. Kami-Norishio uses three kinds of seaweed plus chilli pepper and sesame oil &#8212; a richer take on the classic norishio.', amazonSearch('koikeya pride potato')],
        ['Calbee Potato Chips Louisiana', 'Calbee&#8217;s 1983 thick, crinkle-cut chip, made for people who wanted a harder chip for dipping. Harder to find abroad than the thin classics.', amazonSearch('calbee louisiana potato chips')],
      ] },
    ],
    extra: `
    <section class="cp-section" id="buying-tips">
      <h2>How to Buy Japanese Chips Online Without Overpaying</h2>
      <ul class="sb-list">
        <li><strong>Check the pack count and weight.</strong> Japanese bags are small (often around 55&#8211;60 g), and import listings range from a single bag to cases of 12, so compare the price per ounce or per 100 g rather than the headline price. On one Consomm&#233; Punch listing, a reviewer complained they expected 12 bags and received one.</li>
        <li><strong>Expect import prices.</strong> When we searched Amazon.com on ${LAST_CHECKED_LABEL}, Koikeya Karamucho Hot Chili 2.01 oz in a pack of 12 was listed at $49.98 &#8212; several times the Japanese shelf price. That&#8217;s normal for imported chips; buy multipacks to spread the shipping cost.</li>
        <li><strong>Check who ships it.</strong> Many listings are third-party importers. Look at the &#8220;ships from / sold by&#8221; line and the best-before date where it is shown.</li>
        <li><strong>In Europe?</strong> Amazon.com links go to the US store. See our <a href="/where-to-buy-asian-chips-europe/">guide to buying Asian chips in Europe</a> for EU-based shops, and note that the EU ended its customs-duty exemption for parcels under &#8364;150 on 1 July 2026.</li>
        <li><strong>Want variety instead?</strong> Compare one-off sampler bundles in our <a href="/best-international-chip-variety-packs/">international chip variety packs guide</a>, or see our <a href="/snack-boxes/">snack box comparison</a> for monthly boxes from Japan.</li>
      </ul>
    </section>`,
    faqs: [
      ['What is the most popular Japanese chip brand?', 'Calbee is Japan&#8217;s best-known potato chip maker; its first potato chip, Usushio (lightly salted), launched in 1975. Koikeya is the other big name and is even older in chips: it launched its Norishio seaweed-salt chip in 1962.'],
      ['What does Consomm&#233; Punch taste like?', 'It is seasoned like a consomm&#233; broth: savoury, meaty and oniony rather than salty-sour. Calbee launched it in 1978 and it sold as plain &#8220;Consomm&#233;&#8221; between 1980 and 1992.'],
      ['Are Karamucho chips very spicy?', 'Karamucho is Koikeya&#8217;s hot-chilli chip, made since 1984. Koikeya describes it as chilli heat mixed with a meat-and-vegetable savoury flavour, so it is noticeably hot but rounder than a pure chilli chip.'],
      ['Why are Japanese chips so expensive on Amazon?', 'Most listings are imported multipacks sold by third-party sellers, so you pay for shipping and handling as well as the chips. Compare price per ounce and buy larger packs to get a better unit price.'],
    ],
    sources: [
      'https://www.calbee.co.jp/en/corporate/history/product.php',
      'https://note.calbee.jp/n/n216c069a4898?hl=en',
      'https://faq.calbee.jp/faq_detail.html?id=1209',
      'https://koike-ya.com/en/',
    ],
    related: [['japan', '🇯🇵 Japan chip guide'], ['south-korea', '🇰🇷 South Korea'], ['best-international-chip-variety-packs', '🌍 International variety packs'], ['snack-boxes', '🍱 Snack boxes compared'], ['where-to-buy-asian-chips-europe', '🇪🇺 Buying in Europe']],
  },
  {
    slug: 'where-to-buy-asian-chips-europe',
    pakuTop: true,
    bol: [{ n: 'Takis', q: 'takis' }, { n: 'Japanese snacks', q: 'japanse snacks' }, { n: 'Korean snacks', q: 'koreaanse snacks' }, { n: 'Pringles', q: 'pringles' }],
    flag: '🇪🇺',
    crumb: 'Where to Buy in Europe',
    h1: 'Where to Buy Takis, Honey Butter Chip and Other Imported Chips in Europe',
    title: 'Buy Takis & Honey Butter Chip in Europe | World of Chips',
    desc: 'Which UK supermarkets stock Takis, which EU online shops sell Haitai Honey Butter Chip and at what price, and how to get Japanese and Korean chips delivered in Europe. Checked October 2026.',
    introDark: 'Real stockists and real prices, checked on the shops&#8217; own pages, for the viral chips Europeans keep asking about.',
    intro: 'Social media made Takis and Korea&#8217;s Honey Butter Chip famous far beyond their home markets, but finding them in a European shop is still hit-and-miss. This guide lists where they are actually sold, what they cost when we checked on ${LAST_CHECKED_LABEL}, and what to know about ordering from abroad. Prices change often, so treat them as a guide and confirm at checkout.',
    sections: [],
    extra: `
    <section class="cp-section" id="takis">
      <h2>Takis in the UK and Europe</h2>
      <p>Takis, the rolled tortilla chips made by Grupo Bimbo&#8217;s Barcel, first reached UK shelves in 2021 with the Fuego flavour. The brand&#8217;s first permanent UK supermarket listing came in February 2024, when Co-op put Fuego and Volcano into 600 stores. Blue Heat (chilli and lime, coloured with E133 Brilliant Blue) followed in 2025 at Co-op and Morrisons Daily, with a larger 180 g bag at Aldi. In July 2026 Takis added 55 g non-pricemarked packs of Fuego, Intense Nacho and Smokin&#8217; BBQ aimed at meal deals and vending.</p>
      <p><strong>Where to find them in the UK</strong> (according to the independent tracker Takis Near Me, updated 26 September 2026):</p>
      <ul class="sb-list">
        <li><strong>Morrisons</strong>: the most widely available, usually Fuego and Blue Heat in the main crisps aisle.</li>
        <li><strong>Co-op</strong>: medium and larger stores; the only confirmed stockist of Volcano.</li>
        <li><strong>Iceland</strong>: the widest in-store range (Fuego, Blue Heat, Intense Nacho, Smokin&#8217; BBQ).</li>
        <li><strong>Farmfoods</strong>: usually the cheapest, around &#163;1.49&#8211;&#163;1.59 a bag.</li>
        <li><strong>Aldi</strong>: as a rotating Specialbuy, not a permanent line.</li>
      </ul>
      <p>Tesco, Sainsbury&#8217;s, Asda and Lidl did not carry Takis as a regular range in 2026. Outside the UK, Takis has a European marketing team, but availability varies by country; Asian and American-food specialist shops and online import stores are the most reliable bet.</p>
      <p class="sb-sources">Sources: ${['https://www.thegrocer.co.uk/news/viral-tiktok-snacking-brand-takis-bags-permanent-co-op-listing/688264.article', 'https://www.thegrocer.co.uk/news/viral-snacking-brand-takis-brings-blue-heat-tortilla-chips-to-the-uk/701561.article', 'https://www.conveniencestore.co.uk/products/three-takis-flavours-are-to-get-new-non-pricemarked-packs/721928.article', 'https://www.takisnearme.co.uk/advice/where-to-buy-takis-in-the-uk', 'https://www.takisnearme.co.uk/advice/do-tesco-sainsburys-asda-lidl-sell-takis'].map(srcLink).join(', ')}</p>
    </section>

    <section class="cp-section" id="honey-butter-chip">
      <h2>Haitai Honey Butter Chip in Europe</h2>
      <p>Haitai&#8217;s Honey Butter Chip, the sweet-and-buttery potato chip that became a Korean craze in 2014, is imported into Europe in its 60 g bag. These EU shops listed it when we checked on ${LAST_CHECKED_LABEL} (prices include VAT, shipping extra):</p>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Shop</th><th scope="col">Based in</th><th scope="col">Price (60 g)</th><th scope="col">Notes</th></tr></thead>
        <tbody>
        <tr><th scope="row">${ext('https://www.nanuko.de/en/p/haitai-honey-butter-chip-60g', 'Nanuko')}</th><td>Germany</td><td>&#8364;2.79</td><td>Delivers across the EU, no minimum order</td></tr>
        <tr><th scope="row">${ext('https://www.aasiamarket.fi/en/product/honey-butter-chips/', 'Aasia Market')}</th><td>Finland</td><td>&#8364;3.20</td><td>Shown in stock at its Oulu and Tampere stores</td></tr>
        <tr><th scope="row">${ext('https://mao-mao.de/en/products/haitai-honigbutter-kartoffelchips-60g', 'MAOMAO')}</th><td>Germany</td><td>&#8364;3.49</td><td>Listed as in stock</td></tr>
        <tr><th scope="row">${ext('https://www.worldofsweets.de/Produkte/Marke+Haitai/', 'World of Sweets')}</th><td>Germany</td><td>&#8364;3.49</td><td>Quoted delivery 2&#8211;4 days</td></tr>
        <tr><th scope="row">${ext('https://phomifood.com/products/haitai-honey-butter-chip-60-g', 'Phomifood')}</th><td>EU warehouse</td><td>&#8364;3.93</td><td>Delivers to 25+ European countries</td></tr>
        </tbody>
      </table>
      </div>
      <p>In the US, the 3-bag pack on Amazon.com (${amz(amazonDp('B01K9A9V50'), 'Haitai Honey Butter Chips on Amazon')}) was $14.50 and in stock on ${LAST_CHECKED_LABEL}.</p>
    </section>

    <section class="cp-section" id="japanese-korean">
      <h2>Japanese and Korean Chips: Other Options</h2>
      <ul class="sb-list">
        <li><strong>Asian supermarkets.</strong> Most large European cities have Asian grocers that carry Calbee, Koikeya, Orion and Nongshim; the German importer Kim&#8217;s Asia Import-Export supplies Honey Butter Chip to shops such as Nanuko.</li>
        <li><strong>Snack boxes.</strong> Bokksu, TokyoTreat, Sakuraco, Daebak and Japan Candy Box all ship to Europe. Our <a href="/snack-boxes/">snack box comparison</a> lists the European shipping prices and which boxes include the most chips.</li>
        <li><strong>Amazon.com</strong> has the widest choice of Japanese chips and multi-country bundles (see our <a href="/best-japanese-chips/">best Japanese chips guide</a> and <a href="/best-international-chip-variety-packs/">international chip variety packs guide</a>), but it is the US store: check at checkout whether an item ships to your country and what import fees apply.</li>
      </ul>
    </section>

    <section class="cp-section" id="customs">
      <h2>Customs and VAT When Ordering From Outside the EU</h2>
      <p>The EU removed its customs-duty exemption for parcels worth under &#8364;150 on 1 July 2026, so orders shipped from the US, Japan or Korea may now be charged duty on delivery as well as VAT. Buying from a shop that ships from inside the EU, like those in the table above, avoids that. The UK, Norway and Switzerland have their own rules.</p>
    </section>`,
    faqs: [
      ['Can you buy Takis in the UK?', 'Yes. According to Takis Near Me (updated September 2026), Morrisons, Co-op, Iceland, Farmfoods and Aldi (as a Specialbuy) stock Takis. Tesco, Sainsbury&#8217;s, Asda and Lidl did not carry them as a regular range in 2026.'],
      ['Where can I buy Honey Butter Chip in Europe?', 'EU online Asian grocers such as Nanuko (&#8364;2.79), Aasia Market (&#8364;3.20), MAOMAO and World of Sweets (&#8364;3.49 each) and Phomifood (&#8364;3.93) listed the 60 g bag when we checked on 22 October 2026. Shipping is extra.'],
      ['Do I pay customs on snacks ordered from the US or Asia?', 'Possibly. The EU dropped its duty exemption for parcels under &#8364;150 on 1 July 2026, so duty and VAT may be due on delivery. Ordering from a shop that ships from within the EU avoids this.'],
    ],
    sources: [],
    related: [['where-to-buy-takis-europe', '🌶️ Takis in Sweden, NL & Germany'], ['where-to-buy-honey-butter-chip-europe', '🍯 Honey Butter Chip in Sweden, NL & Germany'], ['south-korea', '🇰🇷 South Korea chip guide'], ['mexico', '🇲🇽 Mexico'], ['united-kingdom', '🇬🇧 United Kingdom'], ['best-international-chip-variety-packs', '🌍 International variety packs'], ['best-japanese-chips', '🇯🇵 Best Japanese chips'], ['snack-boxes', '🍱 Snack boxes compared']],
  },
  {
    slug: 'where-to-buy-takis-europe',
    checked: '2026-11-03', checkedLabel: '3 November 2026',
    bol: [{ n: 'Takis', q: 'takis' }, { n: 'Takis Fuego', q: 'takis fuego' }, { n: 'Takis Blue Heat', q: 'takis blue heat' }],
    flag: '🌶️',
    crumb: 'Where to Buy Takis',
    h1: 'Where to Buy Takis in Sweden, the Netherlands and Germany',
    title: 'Where to Buy Takis in Sweden, NL & Germany | World of Chips',
    desc: 'Shops that stock Takis in Sweden, the Netherlands and Germany: Albert Heijn, Jumbo and PLUS, REWE and EDEKA, and Swedish online candy shops, with prices checked November 2026.',
    introDark: 'Real stockists, checked on the shops&#8217; own pages and price trackers, for the rolled tortilla chips everyone keeps asking about.',
    intro: 'Takis, the rolled tortilla chips made by Grupo Bimbo&#8217;s Barcel, are now a regular supermarket item in the Netherlands and Germany, while in Sweden you mostly buy them from online candy and snack shops. Below are the shops we found listing Takis when we checked on ${LAST_CHECKED_LABEL}, with the prices they showed. Stock and prices change, so confirm in the shop. For the UK, see our <a href="/where-to-buy-asian-chips-europe/">Europe buying guide</a>.',
    sections: [],
    extra: `
    <section class="cp-section" id="netherlands">
      <h2>🇳🇱 Takis in the Netherlands</h2>
      <p>The big Dutch supermarkets sell Takis in 100 g bags. The Albert Heijn product page names the supplier as Barcel Espa&#241;a and says the bags are made in Spain or the UK.</p>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Shop</th><th scope="col">Type</th><th scope="col">Flavours listed</th><th scope="col">Price (100 g)</th></tr></thead>
        <tbody>
        <tr><th scope="row">${ext('https://www.ah.nl/producten/merk/takis', 'Albert Heijn')}</th><td>Supermarket</td><td>Fuego</td><td>&#8364;2.99</td></tr>
        <tr><th scope="row">${ext('https://www.jumbo.com/producten/takis/', 'Jumbo')}</th><td>Supermarket</td><td>Fuego, Blue Heat, Intense Nacho, Volcano</td><td>&#8364;2.99</td></tr>
        <tr><th scope="row">PLUS</th><td>Supermarket</td><td>Fuego</td><td>&#8364;2.99 (per ingredientenlijst.nl)</td></tr>
        <tr><th scope="row">${ext('https://www.spar.nl/takis-fuego-9232777/', 'SPAR')}</th><td>Supermarket</td><td>Fuego</td><td>&#8364;3.49</td></tr>
        </tbody>
      </table>
      </div>
      <p>Shopping online in the Netherlands or Belgium? The bol.com box above opens a bol.com search for Takis, so check the seller, pack size and price there.</p>
      <p class="sb-sources">Sources: ${['https://www.ah.nl/producten/product/wi579880/takis-fuego', 'https://www.jumbo.com/producten/takis/', 'https://ingredientenlijst.nl/en/product/579880', 'https://www.spar.nl/takis-fuego-9232777/'].map(srcLink).join(', ')}</p>
    </section>

    <section class="cp-section" id="germany">
      <h2>🇩🇪 Takis in Germany</h2>
      <p>In Germany Takis Fuego is sold as &#8220;Takis Fuego Extreme 100g&#8221;. REWE lists it in its online shop, and shoppers on the price tracker Supermarktcheck have reported it at REWE, EDEKA and Globus for &#8364;2.99. The deal tracker Aktionspreis.de gives &#8364;2.99 as the recommended retail price, with promotions as low as &#8364;1.99 in recent months.</p>
      <ul class="sb-list">
        <li><strong>${ext('https://www.rewe.de/shop/p/takis-fuego-extreme-100g/9019559', 'REWE')}</strong>: Takis Fuego Extreme 100 g, in the online shop and in stores.</li>
        <li><strong>EDEKA</strong> and <strong>Globus</strong>: reported at &#8364;2.99 by Supermarktcheck users; range varies by store.</li>
      </ul>
      <p class="sb-sources">Sources: ${['https://www.rewe.de/shop/p/takis-fuego-extreme-100g/9019559', 'https://www.supermarktcheck.de/product/455196-takis-fuego-extreme-100g', 'https://www.aktionspreis.de/sorte/takis-fuego-100g-angebote'].map(srcLink).join(', ')}</p>
    </section>

    <section class="cp-section" id="sweden">
      <h2>🇸🇪 Takis in Sweden</h2>
      <p>We did not find Takis in the online range of the Swedish grocery chain Hemk&#246;p when we checked, so in Sweden the reliable route is online candy and snack shops. These listed Takis on ${LAST_CHECKED_LABEL}:</p>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Shop</th><th scope="col">Type</th><th scope="col">Listed</th><th scope="col">Price</th></tr></thead>
        <tbody>
        <tr><th scope="row">${ext('https://www.cooperscandy.com/takis-fuego-100g-2', 'Coopers Candy')}</th><td>Online candy shop</td><td>Takis Fuego 100 g, shown in stock</td><td>34.93 kr</td></tr>
        <tr><th scope="row">${ext('https://godisjatten.se/product/takis-fuego/', 'Godisj&#228;tten')}</th><td>Candy shop, also online</td><td>Takis Fuego</td><td>39 kr</td></tr>
        <tr><th scope="row">${ext('https://www.delitea.se/takis', 'Delitea')}</th><td>Online food shop</td><td>Fuego 100 g, Blue Heat 130 g, Dragon Sweet Chili 100 g</td><td>39&#8211;46 kr</td></tr>
        </tbody>
      </table>
      </div>
      <p>The price comparison site Prisjakt also lists Takis Fuego 100 g from 39 kr.</p>
      <p class="sb-sources">Sources: ${['https://www.cooperscandy.com/takis-fuego-100g-2', 'https://godisjatten.se/product/takis-fuego/', 'https://www.delitea.se/takis', 'https://www.prisjakt.nu/produkt.php?p=13053750'].map(srcLink).join(', ')}</p>
    </section>

    <section class="cp-section" id="amazon">
      <h2>Takis on Amazon</h2>
      <p>Amazon.com (the US store) has bigger packs and flavours that are hard to find in Europe, such as the ${amz(amazonDp('B0FBXZDS3Q'), '18-bag Takis variety pack')} and ${amz(amazonDp('B09FYHFZGS'), 'Takis Fuego potato chip crisps')}. Check at checkout whether the item ships to your country and what import fees apply; since 1 July 2026 EU parcels from outside the EU may be charged customs duty.</p>
    </section>`,
    faqs: [
      ['Can you buy Takis in the Netherlands?', 'Yes. Albert Heijn, Jumbo and PLUS listed Takis Fuego 100 g at &#8364;2.99 when we checked on 3 November 2026, and Jumbo also listed Blue Heat, Intense Nacho and Volcano. SPAR listed Fuego at &#8364;3.49.'],
      ['Where can I buy Takis in Germany?', 'REWE sells Takis Fuego Extreme 100 g, and price-tracker users have reported it at EDEKA and Globus for &#8364;2.99. Promotions sometimes bring it down to about &#8364;1.99.'],
      ['Are Takis sold in Swedish supermarkets?', 'We did not find them in the online range of Hemk&#246;p when we checked. Online candy shops such as Coopers Candy, Godisj&#228;tten and Delitea listed Takis Fuego for about 35&#8211;43 kr per 100 g bag.'],
    ],
    sources: [],
    related: [['takis-flavours-ranked', '🌶️ Takis flavours ranked by heat'], ['where-to-buy-honey-butter-chip-europe', '🍯 Where to buy Honey Butter Chip'], ['where-to-buy-asian-chips-europe', '🇪🇺 Buying imported chips in Europe'], ['best-mexican-chips-to-buy-online', '🇲🇽 Best Mexican chips'], ['spiciest-chips', '🌶️ Spice ladder'], ['netherlands', '🇳🇱 Netherlands'], ['germany', '🇩🇪 Germany'], ['sweden', '🇸🇪 Sweden'], ['mexico', '🇲🇽 Mexico']],
  },
  {
    slug: 'where-to-buy-honey-butter-chip-europe',
    checked: '2026-11-03', checkedLabel: '3 November 2026',
    bol: [{ n: 'Honey Butter Chip', q: 'honey butter chips' }, { n: 'Korean snacks', q: 'koreaanse snacks' }],
    flag: '🍯',
    crumb: 'Where to Buy Honey Butter Chip',
    h1: 'Where to Buy Honey Butter Chip in Sweden, the Netherlands and Germany',
    title: 'Where to Buy Honey Butter Chip in SE, NL & DE | World of Chips',
    desc: 'Where to buy Haitai Honey Butter Chip in the Netherlands, Germany and Sweden: Asian grocers and online shops such as Tjin&#8217;s Toko, Nanuko, MAOMAO and K-shop, with prices checked November 2026.',
    introDark: 'Asian grocers and online shops that actually list Korea&#8217;s sweet-and-buttery chip, checked on their own pages.',
    intro: 'Haitai&#8217;s Honey Butter Chip, the honey-and-butter potato chip that became a Korean craze in 2014, is not a supermarket item in Sweden, the Netherlands or Germany. You find it at Asian grocers and Korean online shops, usually in the 60 g bag. Below are the shops we found listing it when we checked on ${LAST_CHECKED_LABEL}. Prices include VAT; shipping is extra.',
    sections: [],
    extra: `
    <section class="cp-section" id="netherlands">
      <h2>🇳🇱 Honey Butter Chip in the Netherlands</h2>
      <ul class="sb-list">
        <li><strong>${ext('https://www.tjinstoko.eu/en/haitai-honey-butter-chips-60g.html', 'Tjin&#8217;s Toko')}</strong> (Asian grocery and webshop, Eerste van der Helststraat 64, Amsterdam): Haitai Honey Butter Chips 60 g, &#8364;3.20, shown in stock.</li>
        <li><strong>${ext('https://amazingoriental.com/product/91637/', 'Amazing Oriental')}</strong> (Asian supermarket chain): lists Haitai Honey Butter Chips 60 g in its range; the price is not shown online, so check your local store.</li>
      </ul>
      <p>The Dutch importer Asia Express Food (Kampen) lists the chip in its wholesale range, which is why it turns up at tokos around the country. Shopping online in the Netherlands or Belgium? The bol.com box above opens a bol.com search; we couldn&#8217;t confirm a bol.com listing, so check what&#8217;s there.</p>
      <p class="sb-sources">Sources: ${['https://www.tjinstoko.eu/en/haitai-honey-butter-chips-60g.html', 'https://amazingoriental.com/product/91637/', 'https://order.asiaexpressfood.nl/en/assortiment/sweets-snacks/crisps-crackers/honing-boter-chips-898.html'].map(srcLink).join(', ')}</p>
    </section>

    <section class="cp-section" id="germany">
      <h2>🇩🇪 Honey Butter Chip in Germany</h2>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Shop</th><th scope="col">Type</th><th scope="col">Price (60 g)</th><th scope="col">Notes</th></tr></thead>
        <tbody>
        <tr><th scope="row">${ext('https://www.nanuko.de/en/p/haitai-honey-butter-chip-60g', 'Nanuko')}</th><td>Asian online shop</td><td>&#8364;2.79</td><td>Delivers across the EU, no minimum order</td></tr>
        <tr><th scope="row">${ext('https://k-shop.eu/en/susswaren/12673-haitai-honey-butter-chip-60gbbd-11062023-8801019606540.html', 'K-shop')}</th><td>Korean grocery, store in Frankfurt am Main</td><td>&#8364;2.95</td><td>Ships to Germany and other EU countries</td></tr>
        <tr><th scope="row">${ext('https://mao-mao.de/en/products/haitai-honigbutter-kartoffelchips-60g', 'MAOMAO')}</th><td>Asian online shop</td><td>&#8364;3.49</td><td>Listed as in stock</td></tr>
        <tr><th scope="row">${ext('https://www.worldofsweets.de/Haitai-Honey-Butter-Chip-60g.333554.html', 'World of Sweets')}</th><td>Online sweet shop</td><td>&#8364;3.49</td><td>Quoted delivery 2&#8211;4 days</td></tr>
        <tr><th scope="row">${ext('https://www.y-mart.de/de/kategorie/suesses-knabbereien/haitai-honey-butter-chip.8801019606540-1339699693.html', 'y-mart')}</th><td>Asian online shop</td><td>See site</td><td>Listed in its snacks range</td></tr>
        </tbody>
      </table>
      </div>
      <p class="sb-sources">Sources: the shop pages linked above, checked on ${LAST_CHECKED_LABEL}.</p>
    </section>

    <section class="cp-section" id="sweden">
      <h2>🇸🇪 Honey Butter Chip in Sweden</h2>
      <p>We could not confirm a Swedish shop selling Haitai Honey Butter Chip when we checked. The simplest option is an EU shop that delivers to Sweden, so there is no customs to pay: <strong>${ext('https://www.nanuko.de/en/p/haitai-honey-butter-chip-60g', 'Nanuko')}</strong> (&#8364;2.79, delivers across the EU) or <strong>${ext('https://k-shop.eu/en/susswaren/12673-haitai-honey-butter-chip-60gbbd-11062023-8801019606540.html', 'K-shop')}</strong> (&#8364;2.95, ships to EU countries). Shipping is charged on top, so it pays to order several bags or other Korean snacks at once. Asian supermarkets in Swedish cities may carry it too; ask in store.</p>
    </section>

    <section class="cp-section" id="amazon">
      <h2>Honey Butter Chip on Amazon</h2>
      <p>On Amazon.com (the US store) the ${amz(amazonDp('B01K9A9V50'), 'Haitai Honey Butter Chips 3-pack')} was $14.50 and in stock on 22 October 2026. It ships from the US, so check delivery to your country and import fees at checkout; since 1 July 2026 EU parcels from outside the EU may be charged customs duty.</p>
    </section>`,
    faqs: [
      ['Can you buy Honey Butter Chip in the Netherlands?', 'Yes, at Asian grocers. Tjin&#8217;s Toko in Amsterdam listed the 60 g bag at &#8364;3.20 when we checked on 3 November 2026, and the Amazing Oriental chain lists it in its range.'],
      ['Where can I buy Honey Butter Chip in Germany?', 'Online Asian shops such as Nanuko (&#8364;2.79), K-shop (&#8364;2.95, with a store in Frankfurt), MAOMAO and World of Sweets (&#8364;3.49 each) listed the 60 g bag on 3 November 2026.'],
      ['Is Honey Butter Chip sold in Sweden?', 'We could not confirm a Swedish stockist. German shops such as Nanuko and K-shop deliver to Sweden from inside the EU, so no customs duty applies.'],
    ],
    sources: [],
    related: [['korean-snack-box', '🇰🇷 Korean snack boxes'], ['where-to-buy-takis-europe', '🌶️ Where to buy Takis'], ['best-korean-chips-to-buy-online', '🇰🇷 Best Korean chips'], ['south-korea', '🇰🇷 South Korea'], ['where-to-buy-asian-chips-europe', '🇪🇺 Buying imported chips in Europe'], ['snack-boxes', '🍱 Snack boxes compared'], ['netherlands', '🇳🇱 Netherlands'], ['germany', '🇩🇪 Germany'], ['sweden', '🇸🇪 Sweden']],
  },
  {
    slug: 'best-international-chip-variety-packs',
    snackLead: true,
    flag: '🌍',
    crumb: 'International Chip Variety Packs',
    h1: 'Best Place to Buy International-Flavor Potato Chips Online: Variety Packs & Samplers (2026)',
    title: 'International Chip Variety Packs (2026) | World of Chips',
    desc: 'Where to buy international-flavor potato chips online in 2026: Amazon exotic chip variety packs vs. subscription snack boxes, verified prices, and how to avoid stale or overpriced bundles.',
    introDark: 'How to order exotic Asian Lay&#8217;s, Japanese Calbee, Korean Honey Butter, British Walkers and European paprika chips online &#8212; comparing Amazon sampler packs, snack boxes and specialist grocers.',
    intro: 'Looking for the <strong>best place to buy international-flavor potato chips online</strong>? Whether you want Chinese Lay&#8217;s in Cucumber or Sichuan Hot Pot, Japanese Calbee Norishio, Korean Honey Butter Chips, Mexican Sabritas or German paprika crisps, you have three main routes: <strong>one-off variety packs on Amazon</strong>, <strong>monthly or seasonal snack boxes</strong>, and <strong>regional online grocers</strong>. Below we compare the best international chip variety packs to buy on Amazon right now, break down how they stack up against subscription boxes (with prices checked in October 2026), and share what to check before you order so you don&#8217;t get crushed or short-dated bags.',
    sections: [
      { id: 'picks', h2: 'Best International Chip Variety Packs & Samplers on Amazon', items: [
        ['Exotic Asian Potato Chips Variety Packs (China, Taiwan &amp; Japan Assortments)', 'Third-party sampler bundles that mix regional Lay&#8217;s and Asian chip bags in flavours rarely sold in Western supermarkets &#8212; such as Chinese Lay&#8217;s Cucumber, Spicy Crayfish, Sichuan Hot Pot and Roasted Garlic Oyster alongside Japanese seaweed and broth flavours. Ideal for a tasting night when you want five to ten different international bags in one box.', amazonSearch('exotic asian potato chips variety pack')],
        ['Calbee &amp; Koikeya Japanese Potato Chip Multipacks', 'Multi-bag assortments built around Japan&#8217;s classic thin-cut repertoire: Calbee Usushio (launched 1975), Norishio seaweed salt (1976), Consomm&#233; Punch (1978) and Koikeya Karamucho hot chili (1984). See our <a href="/best-japanese-chips/">full guide to the best Japanese chips</a> for tasting notes on each bag.', amazonSearch('japanese potato chips variety pack calbee koikeya')],
        ['Haitai Honey Butter Chips (3-Pack) &amp; Korean Savory Bundles', 'Haitai&#8217;s sweet-and-salty acacia-honey and gourmet-butter potato chip sparked a nationwide convenience-store shortage in South Korea in August 2014. On ${LAST_CHECKED_LABEL}, the 3-pack of 2.11 oz (60 g) bags was in stock on Amazon.com at $14.50.', amazonDp('B01K9A9V50')],
        ['Sabritas Chile Lim&#243;n Mix &amp; Takis Rolled Tortilla Variety Packs (Mexico)', 'PepsiCo Mexico&#8217;s Sabritas (founded in Mexico City in 1943) and Grupo Bimbo&#8217;s Barcel (creator of Takis in 1999) define Mexican <em>botana</em> snacking. Multi-bag packs let you sample Adobadas, Chile &amp; Lim&#243;n, Habanero and Takis Fuego (launched 2006) without buying full-size cases.', amazonSearch('sabritas variety pack mexican chips')],
        ['Walkers Classic British Crisps Variety Multipack (UK)', 'Founded in Leicester in 1948, Walkers is Britain&#8217;s biggest crisp brand. Variety multipacks bundle the classic UK pub and packed-lunch quartet &#8212; Cheese &amp; Onion (introduced in 1954), Salt &amp; Vinegar (1967), Ready Salted and Prawn Cocktail &#8212; in individual 25 g packets.', amazonSearch('walkers crisps variety pack uk')],
        ['German &amp; European Paprika Chip Bundles (funny-frisch, Lorenz Crunchips &amp; Chio)', 'Paprika is the default chip flavour across Germany, the Netherlands and Central Europe: Germans bought 95.7 million kg of potato chips in 2024 and nearly half were paprika. Multi-packs of funny-frisch Chipsfrisch ungarisch (since 1968), Lorenz Crunchips (1992) and Chio (1962) let you taste Europe&#8217;s smoky-sweet staple at home.', amazonSearch('german paprika potato chips funny frisch chio')],
        ['Universal Yums', 'Universal Yums sends sweet and savory snacks from a different country each month, plus a booklet with trivia and games. It ships to the US and Canada only, with free shipping in the contiguous US.', 'yums:'],
      ] },
    ],
    extra: `
    <section class="cp-section" id="where-to-buy">
      <h2>Best Place to Buy International-Flavor Potato Chips Online: 3 Options Compared</h2>
      <p>Depending on whether you want <em>only</em> potato chips or a broader country tasting box &#8212; and whether you live in North America or Europe &#8212; here is how the three main online buying channels compare (prices checked October 2026):</p>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Buying Channel</th><th scope="col">Typical Price (USD / EUR)</th><th scope="col">Share of Chips</th><th scope="col">Best For</th></tr></thead>
        <tbody>
        <tr>
          <th scope="row">${amz(amazonSearch('international potato chips variety pack'), 'Variety Packs &amp; Multipacks on Amazon')}</th>
          <td>$14.50 (3-pack Haitai Honey Butter) to $49.98 (12-pack Koikeya Karamucho)</td>
          <td><strong>100% chips</strong> (you pick the exact brands &amp; flavours)</td>
          <td>US buyers who only want potato chips, one-off gifts, and Prime-eligible multipacks without a subscription</td>
        </tr>
        <tr>
          <th scope="row"><a href="/snack-boxes/">Subscription &amp; Seasonal Snack Boxes</a></th>
          <td><strong>Universal Yums:</strong> $18&#8211;$47/box (free contiguous US shipping)<br><strong>TokyoTreat:</strong> $32.50&#8211;$37.50 + $16.99 shipping<br><strong>Bokksu:</strong> $32.99&#8211;$39.99 + $13.99 US / $15.99 EU shipping<br><strong>Daebak SnackFever:</strong> $40/$55 seasonal box (+ from $4.99 US / $6.99 EU shipping, duties included)</td>
          <td><strong>1&#8211;4 savory bags per box</strong> alongside candy, cakes, noodles &amp; drinks (Daebak &amp; TokyoTreat pack the most chips)</td>
          <td>Tasting a whole country&#8217;s snack culture, gifting, or getting Japan/Korea exclusives shipped worldwide</td>
        </tr>
        <tr>
          <th scope="row"><a href="/where-to-buy-asian-chips-europe/">Regional Online Grocers (EU &amp; Worldwide)</a></th>
          <td><strong>EU Asian grocers (Nanuko, Aasia Market, MAOMAO, World of Sweets, Phomifood):</strong> &#8364;2.79&#8211;&#8364;3.93 per 60 g Haitai bag + domestic/EU shipping<br><strong>Japan Candy Store:</strong> &#224;-la-carte Tokyo shop (2,900+ items, free shipping over $100)</td>
          <td><strong>100% custom basket</strong> (pick individual bags of Calbee, Koikeya, Haitai, Orion or Takis)</td>
          <td>European shoppers avoiding post-July 2026 non-EU customs duties, or snackers building a custom multi-brand cart</td>
        </tr>
        </tbody>
      </table>
      </div>
      <p>For a full breakdown of every box&#8217;s plan prices, item counts and customs rules, read our <a href="/snack-boxes/">2026 Asian snack box comparison</a>. If you are ordering to the UK or the EU, check our <a href="/where-to-buy-asian-chips-europe/">guide to buying Takis, Honey Butter Chip and Asian chips in Europe</a>.</p>
    </section>

    <section class="cp-section" id="checklist">
      <h2>4 Things to Check Before Buying an Exotic Chip Variety Pack on Amazon</h2>
      <ul class="sb-list">
        <li><strong>1. Compare price per ounce (or 100 g), not just bag count.</strong> International bags are often smaller than standard US supermarket bags: British Walkers multipack bags are typically 25 g (0.88 oz), and Japanese or Korean bags are usually 55&#8211;60 g (around 2 oz). Always verify whether a listing is a single bag, a 3-pack or a 12-pack before clicking buy.</li>
        <li><strong>2. Understand Chinese manufacturing dates vs. best-before dates.</strong> This is the #1 complaint on Amazon reviews for exotic Asian Lay&#8217;s variety packs: bags made in mainland China print the <strong>production date</strong> (manufacture date) on the package seal rather than the expiration date, with a shelf life of 6 to 9 months from that date. Japanese bags (<em>賞味期限</em>) and European bags print the actual <strong>best-before date</strong>.</li>
        <li><strong>3. Factory-sealed brand cases vs. third-party repacked assortments.</strong> A 3-pack of Haitai Honey Butter Chips or a 12-pack of Koikeya Karamucho comes from a single manufacturer, whereas &#8220;10-flavor exotic Asian Lay&#8217;s sampler&#8221; boxes are assembled by third-party importers. For repacked samplers, pick listings that ship in a rigid outer box so the nitrogen-flushed bags don&#8217;t arrive crushed.</li>
        <li><strong>4. Watch out for EU import duties on US/Asia shipments.</strong> On 1 July 2026 the European Union ended its customs-duty exemption for parcels valued under &#8364;150. If you live in the EU, ordering from an EU-based online grocer (or a duty-included box like Daebak SnackFever) avoids surprise customs handling fees on delivery.</li>
      </ul>
    </section>`,
    faqs: [
      ['What is the best place to buy international-flavor potato chips online?', 'If you only want potato chips and want to pick exact flavours (such as Chinese Lay&#8217;s Cucumber, Japanese Calbee Consomm&#233; Punch, Korean Haitai Honey Butter Chip or British Walkers Cheese &amp; Onion), Amazon variety packs and &#224;-la-carte Asian grocers (like Japan Candy Store worldwide, or Nanuko and World of Sweets inside the EU) are the best choice. If you want a curated surprise box of 10&#8211;20 snacks from a country, subscription boxes like TokyoTreat, Daebak SnackFever, Bokksu and Universal Yums lead.'],
      ['Why do Chinese Lay&#8217;s chips in variety packs look expired?', 'Food packaging in mainland China prints the manufacturing date (production date) on the bag rather than the expiration date. Most Chinese Lay&#8217;s potato chips have a shelf life of 6 to 9 months from that printed date. Japanese, Korean, British and EU bags print the best-before date instead.'],
      ['Which snack box has the most international potato chips?', 'Among subscription boxes we checked in October 2026, Daebak&#8217;s Korean SnackFever box ($40 Original / $55 Deluxe per seasonal box, with chips and crackers in every box) and Japan&#8217;s TokyoTreat ($32.50&#8211;$37.50/box, with a dedicated chips and salty treats category among its 12&#8211;15 full-size items) are the strongest picks for chip lovers. Universal Yums ($18&#8211;$47/box, US and Canada only) rotates to a new country each month and includes savoury chips and crackers alongside sweets.'],
      ['How much do imported chips cost on Amazon?', 'Expect to pay roughly $4 to $5 per small 55&#8211;60 g imported bag when buying multipacks on Amazon.com: for example, when we checked on 22 October 2026, a 3-pack of 2.11 oz Haitai Honey Butter Chips was $14.50 ($4.83/bag) and a 12-pack of 2.01 oz Koikeya Karamucho Hot Chili was $49.98 ($4.17/bag), because air/sea freight and importer handling are built into the price.'],
    ],
    sources: [
      'https://www.calbee.co.jp/en/corporate/history/product.php',
      'https://koike-ya.com/en/',
      'https://tokyotreat.com/subscribe',
      'https://www.bokksu.com/products/classic-bokksu',
      'https://daebak.co/products/snackfever',
      'https://www.universalyums.com/join',
      'https://www.japancandystore.com/',
    ],
    related: [['lays-flavours-around-the-world', '🗺️ Lay\'s flavours around the world'], ['chip-gift-baskets', '🎁 Chip gift baskets'], ['snack-boxes', '🍱 Snack boxes compared'], ['best-japanese-chips', '🇯🇵 Best Japanese chips'], ['where-to-buy-asian-chips-europe', '🇪🇺 Buying in Europe'], ['japan', '🇯🇵 Japan'], ['south-korea', '🇰🇷 South Korea'], ['mexico', '🇲🇽 Mexico'], ['france', '🇫🇷 France'], ['netherlands', '🇳🇱 Netherlands']],
  },
  {
    slug: 'spiciest-chips-you-can-buy',
    snackLead: true,
    checked: '2026-10-26', checkedLabel: '26 October 2026',
    flag: '🌶️',
    crumb: 'Spicy Chips to Buy',
    h1: 'Hot Chips to Buy Online: 7 Spicy Picks on Amazon (2026)',
    title: 'Spicy Chips to Buy Online: 7 Hot Picks (2026) | World of Chips',
    desc: 'A shopping list, not a heat ranking: seven spicy chips you can order on Amazon.com, from Takis Fuego and Blue Heat (rated Extreme on the Takis Heat-O-Meter) to Pringles Hot Ones Los Calientes and Cape Cod Sweet & Spicy Jalape\u00f1o.',
    introDark: 'A buying guide: seven hot chips you can actually order online, with the heat claims each maker puts on its own listing.',
    intro: 'Spicy chips are one of the fastest ways to taste how different countries do heat: Mexico&#8217;s chilli-and-lime, American hot-sauce flavours and jalape&#241;o kettle chips. Below are seven spicy chips with Amazon.com product pages that we opened on ${LAST_CHECKED_LABEL} and that showed an add-to-cart button. We don&#8217;t rank them on a Scoville scale, because no maker publishes one for its chips. Instead we quote how each brand describes its own heat. We don&#8217;t quote prices either, because they change often and vary by seller. Want to know which chip is actually hottest? See our <a href="/spiciest-chips/">Chip Spice Ladder</a>, which ranks heat from mild to the discontinued One Chip Challenge.',
    sections: [
      { id: 'picks', h2: 'The Spicy Chips', note: '', items: [
        ['Takis Fuego Rolled Tortilla Chips (17 oz, pack of 2)', 'Barcel&#8217;s best-known flavour. The listing calls it &#8220;zesty and intensely hot chili pepper and lime&#8221;, rated <strong>Extreme</strong> on the Takis Heat-O-Meter. Takis were invented in Mexico; see our <a href="/mexico/">Mexico chip guide</a>.', 'dp:B0D14XB2HR'],
        ['Takis Fuego Potato Crisps (5.5 oz can)', 'The same Fuego chilli-and-lime seasoning on stackable potato crisps in a can rather than rolled tortillas. Also rated <strong>Extreme</strong> on the Heat-O-Meter.', 'dp:B09FYHFZGS'],
        ['Takis Blue Heat Potato Crisps (pack of 3 cans)', 'A hot chilli pepper flavour in a bright blue colour, described as one that &#8220;battles for our hottest snack&#8221;. Rated <strong>Extreme</strong> on the Heat-O-Meter.', 'dp:B0G44XCDZL'],
        ['Pringles x Hot Ones Los Calientes Rojo (5.5 oz can)', 'A collaboration with the Hot Ones interview show, made with the medium-spice jalape&#241;o and habanero flavours of Los Calientes Rojo hot sauce. The listing notes it contains milk and wheat.', 'dp:B0D9YF3CC2'],
        ['Ruffles Flaming Hot Potato Chips (8.5 oz party bag, pack of 2)', 'Ridged Ruffles potato chips in the Flamin&#8217; Hot style. The listing warns buyers to check which pack variation they are choosing.', 'dp:B073BYBQBJ'],
        ['Chip&#8217;s Jalape&#241;o Potato Chips (pack of 3)', 'Barcel&#8217;s Mexican-style potato chips, seasoned with jalape&#241;o and salt. Barcel makes Chip&#8217;s potato chips as well as Takis.', 'dp:B0GBYDCTXL'],
        ['Cape Cod Sweet &amp; Spicy Jalape&#241;o Kettle Chips (7.5 oz, pack of 4)', 'The mildest pick: kettle-cooked potato chips with jalape&#241;o and a sweet touch. The listing says they are gluten-free, with no artificial flavours or preservatives.', 'dp:B0FBYHGB9L'],
      ] },
    ],
    extra: `
    <section class="cp-section" id="compare">
      <h2>Comparison Table</h2>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Chip</th><th scope="col">Type</th><th scope="col">Flavour</th><th scope="col">Heat (maker&#8217;s own claim)</th></tr></thead>
        <tbody>
        <tr><th scope="row">Takis Fuego</th><td>Rolled corn tortilla</td><td>Chilli pepper &amp; lime</td><td>Extreme (Heat-O-Meter)</td></tr>
        <tr><th scope="row">Takis Fuego Crisps</th><td>Stackable potato crisps</td><td>Chilli pepper &amp; lime</td><td>Extreme (Heat-O-Meter)</td></tr>
        <tr><th scope="row">Takis Blue Heat Crisps</th><td>Stackable potato crisps</td><td>Hot chilli pepper</td><td>Extreme (Heat-O-Meter)</td></tr>
        <tr><th scope="row">Pringles x Hot Ones Rojo</th><td>Stackable potato crisps</td><td>Jalape&#241;o &amp; habanero hot sauce</td><td>&#8220;Blazin&#8217; hot&#8221;</td></tr>
        <tr><th scope="row">Ruffles Flaming Hot</th><td>Ridged potato chips</td><td>Flamin&#8217; Hot</td><td>&#8220;Can you handle the heat?&#8221;</td></tr>
        <tr><th scope="row">Chip&#8217;s Jalape&#241;o</th><td>Potato chips</td><td>Jalape&#241;o &amp; salt</td><td>&#8220;Bold, spicy&#8221;</td></tr>
        <tr><th scope="row">Cape Cod Sweet &amp; Spicy</th><td>Kettle-cooked potato chips</td><td>Jalape&#241;o with a sweet touch</td><td>Sweet heat</td></tr>
        </tbody>
      </table>
      </div>
      <p class="sb-muted">Heat descriptions are quoted from each product&#8217;s Amazon listing as of ${'${LAST_CHECKED_LABEL}'}. They are marketing claims, not lab measurements.</p>
    </section>`,
    faqs: [
      ['What are the spiciest Takis?', 'On the Amazon listings we checked, Takis rates both Fuego (chilli pepper and lime) and Blue Heat (hot chilli pepper) as Extreme on its own Heat-O-Meter. The Blue Heat listing describes it as a flavour that battles for the brand&#8217;s hottest snack.'],
      ['Are Takis potato chips?', 'Classic Takis are rolled corn tortilla chips made by Barcel, Grupo Bimbo&#8217;s snack arm. Takis also sells stackable potato crisps in cans, such as Fuego Crisps and Blue Heat Crisps, with the same seasonings.'],
      ['Is there a Scoville rating for spicy chips?', 'Not for the chips in this guide. None of the makers publishes a Scoville figure for these chips, so we quote each brand&#8217;s own heat description instead of inventing a ranking.'],
      ['What is a milder spicy chip to start with?', 'Cape Cod Sweet &amp; Spicy Jalape&#241;o pairs jalape&#241;o with a sweet touch on kettle-cooked chips. Pringles x Hot Ones Rojo uses medium-spice jalape&#241;o and habanero hot-sauce flavours.'],
    ],
    sources: [],
    related: [['takis-flavours-ranked', '🌶️ Takis flavours ranked by heat'], ['spiciest-chips', '🌶️ Spice ladder: ranked by heat'], ['mexico', '🇲🇽 Mexico chip guide'], ['united-states', '🇺🇸 United States'], ['japan', '🇯🇵 Japan (Karamucho)'], ['best-chip-gift-boxes', '🎁 Chip gift boxes'], ['best-international-chip-variety-packs', '🌍 International variety packs']],
  },
  {
    slug: 'best-chip-gift-boxes',
    bol: [{ n: 'Snack gift boxes', q: 'snack cadeaupakket' }, { n: 'Chips multipacks', q: 'chips multipack' }, { n: 'Takis', q: 'takis' }],
    yumsTop: true,
    checked: '2026-10-27', checkedLabel: '27 October 2026',
    flag: '🎁',
    crumb: 'Chip Gift Boxes',
    h1: 'The Best Chip Gift Boxes and Snack Variety Packs to Send This Christmas (2026)',
    title: 'Best Chip Gift Boxes for Christmas 2026 | World of Chips',
    desc: 'Christmas and holiday chip gift boxes and variety packs on Amazon.com: Broadway Basketeers gift tower, 40-count care package, Frito-Lay and Wise variety packs, Takis 18-bag mix, Australian Red Rock Deli and British Monster Munch.',
    introDark: 'Ready-to-gift snack towers, big variety packs and imported multipacks for chip lovers, for Christmas, birthdays and care packages.',
    nlTop: true,
    top: `
    <section class="cp-section" style="background:var(--paper);border:2px solid var(--gold);border-radius:14px;padding:1.1rem 1.2rem">
      <h2>🎄 Shopping for Christmas 2026?</h2>
      <p>Our <a href="/christmas-chip-gifts-2026/">Christmas chip gift guide</a> adds Japanese, Korean, British and Mexican chip sets, snack subscription boxes and gifts sorted by budget.</p>
      <p>Prefer a box that arrives from abroad? Compare <a href="/christmas-snack-box-comparison-2026/">international Christmas snack boxes</a> (Universal Yums, Bokksu, TokyoTreat, Sakuraco, MexiCrate, SnackCrate).</p>
      <p style="margin-top:.8rem"><a href="/christmas-chip-gifts-2026/" class="buy-btn">See the Christmas gift guide &#8594;</a> <a href="/christmas-snack-box-comparison-2026/" class="cp-explore-link">🎄 Snack boxes compared</a></p>
    </section>`,
    intro: 'Does someone you love treat potato chips like a food group? The <a href="/christmas-chip-gifts-2026/">Christmas chip gift guide</a> sorts US occasions: Secret Santa, a stocking stuffer, or a subscription that keeps arriving. A chip gift doesn&#8217;t have to be a fruit basket with a token bag of crisps. Below are seven Amazon.com listings we opened on ${LAST_CHECKED_LABEL}, all showing an add-to-cart button. There are two ready-to-gift boxes, three big US variety packs and two imported multipacks for someone who already has every American flavour. Details come from each listing. We don&#8217;t quote prices, because they change often and vary by seller. For monthly subscription boxes from Japan and Korea, see our <a href="/snack-boxes/">snack box comparison</a>.',
    sections: [
      { id: 'picks', h2: 'Gift Boxes &amp; Variety Packs', note: '', items: [
        ['Broadway Basketeers Towering Food Gift Boxes (6 boxes)', 'A ready-to-gift tower of six stacked boxes (6&#8243; &#215; 6&#8243; &#215; 14&#8243;) with about 4 lb of sweet and savoury snacks, including chips, popcorn, cookies and trail mix. The listing says it is certified kosher, arrives fully assembled and includes a gift tag.', 'dp:B00FBGL0CK'],
        ['Ultimate Variety Sampler Care Package (40 count)', 'A 40-item box (12&#8243; &#215; 11&#8243; &#215; 3&#8243;) mixing chips, cookies, bars, popcorn and crackers. The listing says gift wrapping and a message can be added at checkout.', 'dp:B0GGVB8P7F'],
        ['Frito-Lay Flavor Variety Pack (50 bags)', 'Fifty single-serve bags from the Frito-Lay range, 50 oz in total. It suits office or party gifting rather than a dressed-up present.', 'dp:B00E230CKE'],
        ['Wise Snacks Grab &amp; Snack Variety Pack (42 bags)', 'Forty-two individually packed bags from Wise, 39 oz in total. The listing pitches it for lunchboxes, offices and parties.', 'dp:B0HJLYJ4QJ'],
        ['Takis Variety Pack (18 &#215; 1 oz)', 'Eighteen 1 oz bags of Takis rolled tortilla chips: five Fuego, five Blue Heat, four Nitro and four Crunchy Fajitas. The listing title also says &#8220;Pack of 2&#8221;, so check the quantity at checkout. A good gift for a spice fan; see also our <a href="/spiciest-chips-you-can-buy/">spicy chips buying guide</a>.', 'dp:B0FBXZDS3Q'],
        ['Red Rock Deli Variety 10 Pack (Australia)', 'Ten bags of Australian Red Rock Deli chips in flavours such as Sea Salt, Honey Soy Chicken, Sweet Chilli &amp; Sour Cream, and Sea Salt &amp; Balsamic Vinegar. More in our <a href="/australia/">Australia chip guide</a>.', 'dp:B01L7Z11SQ'],
        ['Walkers MEGA Monster Munch Pickled Onion (6 pack)', 'A British classic: six bags of pickled onion Monster Munch corn snacks, in the bigger MEGA size. More British crisps in our <a href="/united-kingdom/">UK chip guide</a>.', 'dp:B004ISJK38'],
      ] },
    ],
    extra: `
    <section class="cp-section" id="compare">
      <h2>Comparison Table</h2>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Pick</th><th scope="col">Format</th><th scope="col">Size (per listing)</th><th scope="col">Best for</th></tr></thead>
        <tbody>
        <tr><th scope="row">Broadway Basketeers tower</th><td>Ready-to-gift stacked boxes</td><td>6 boxes, about 4 lb</td><td>A formal gift, sweet and savoury</td></tr>
        <tr><th scope="row">Ultimate Variety Sampler</th><td>Care-package box</td><td>40 items</td><td>Students and care packages</td></tr>
        <tr><th scope="row">Frito-Lay Variety Pack</th><td>Single-serve bags</td><td>50 bags, 50 oz</td><td>Offices and parties</td></tr>
        <tr><th scope="row">Wise Grab &amp; Snack</th><td>Single-serve bags</td><td>42 bags, 39 oz</td><td>Lunchboxes and offices</td></tr>
        <tr><th scope="row">Takis Variety Pack</th><td>Single-serve bags</td><td>18 &#215; 1 oz</td><td>Spice fans</td></tr>
        <tr><th scope="row">Red Rock Deli 10 Pack</th><td>Imported multipack</td><td>10 bags</td><td>Trying Australian flavours</td></tr>
        <tr><th scope="row">Walkers MEGA Monster Munch</th><td>Imported multipack</td><td>6 bags</td><td>British expats and crisp fans</td></tr>
        </tbody>
      </table>
      </div>
    </section>`,
    faqs: [
      ['What is a good gift for someone who loves chips?', 'For a dressed-up present, a ready-to-gift box such as the Broadway Basketeers tower (six stacked boxes with chips, popcorn and cookies) works well. For a pure chip fan, an imported multipack, like Australian Red Rock Deli or British Monster Munch, offers flavours they probably can&#8217;t buy locally.'],
      ['Can I add a gift message on Amazon?', 'The Ultimate Variety Sampler listing says gift wrapping and a message are available at checkout. The Broadway Basketeers tower comes with a gift tag. For other items, check the gift options shown at checkout.'],
      ['Are there chip gift boxes with international flavours?', 'Yes. Imported multipacks such as Red Rock Deli (Australia) and Walkers Monster Munch (UK) are sold on Amazon.com. For a monthly box of Japanese or Korean snacks, see our snack box comparison.'],
      ['What chip gifts work for Christmas?', 'Any of the boxes here works under the tree. For country-themed sets (Japan, Korea, the UK, Mexico), snack subscription boxes and gifts by budget, see our Christmas 2026 chip gift guide.'],
      ['What is the difference between a gift box and a variety pack?', 'A gift box is packaged to be given, often with mixed sweet and savoury snacks and a tag or message. A variety pack is a bulk box of single-serve chip bags, better value for offices, parties or stocking a pantry, but plainly packaged.'],
    ],
    sources: [],
    related: [['chip-gift-baskets', '🎁 Chip gift baskets'], ['christmas-chip-gifts-2026', '🎄 Christmas chip gift guide 2026'], ['christmas-snack-box-comparison-2026', '🎄 Christmas snack boxes compared'], ['snack-boxes', '🍱 Snack boxes compared'], ['best-international-chip-variety-packs', '🌍 International variety packs'], ['spiciest-chips-you-can-buy', '🌶️ Spicy chips to buy'], ['united-states', '🇺🇸 United States'], ['australia', '🇦🇺 Australia'], ['united-kingdom', '🇬🇧 United Kingdom']],
  },
  {
    slug: 'christmas-chip-gifts-2026',
    bol: [{ n: 'Snack gift boxes', q: 'snack cadeaupakket' }, { n: 'Japanese snacks', q: 'japanse snacks' }, { n: 'Korean snacks', q: 'koreaanse snacks' }, { n: 'Takis', q: 'takis' }],
    yumsTop: true,
    checked: '2026-11-06', checkedLabel: '6 November 2026', checkedVerb: 'Updated',
    flag: '🎄',
    crumb: 'Christmas Chip Gifts 2026',
    h1: 'Best International Chip Gifts for Christmas 2026',
    title: 'Christmas Chip Gifts 2026: Best Snack Sets | World of Chips',
    desc: 'Christmas 2026 gift guide for chip lovers: international variety packs, Japanese, Korean, British and Mexican chip sets, snack subscription boxes and budget tiers, with comparison tables and why each one makes a good gift.',
    introDark: 'Chip gifts for someone who treats potato chips like a food group, from a stocking stuffer to a box that keeps arriving.',
    nlTop: true,
    intro: 'Does someone you love treat potato chips like a food group? Here is a Christmas guide to chip gifts: a bag they can&#8217;t buy at the corner shop, a small country set, or a subscription that keeps arriving after the holiday. It pulls together gift-worthy picks from our buying guides: country sets from Japan, Korea, the UK and Mexico, variety packs, and snack boxes. Most Amazon listings here were opened in October 2026 and showed an add-to-cart button; the big snack boxes at the top and the Calbee pick were re-confirmed on 3 November 2026. We only quote a price where we recorded it from the seller&#8217;s own page, with the date; for everything else, <strong>check the current price</strong> on the listing, because gift-season prices move fast.',
    afterIntro: `
    <section class="cp-section" id="us-occasions" style="background:var(--paper);border:2px solid var(--gold);border-radius:14px;padding:1.1rem 1.2rem">
      <h2>For a US Christmas list</h2>
      <ul class="sb-list">
        <li><strong>Order in time.</strong> Christmas Day is Friday 25 December. Amazon shows the expected delivery date on each product page before you pay. Daebak&#8217;s boxes ship from Korea with the regular seasonal batch, and its <a href="https://www.cratejoy.com/products/korean-subscription-box-daebak" target="_blank" rel="nofollow noopener">Cratejoy listing</a> gives up to 3 business days to pack plus 3&#8211;10 business days to deliver (checked 6 December 2026), so a box ordered now may arrive after Christmas: check the date at checkout.</li>
        <li><strong>Secret Santa, under $30.</strong> Haitai Honey Butter Chips (3 bags) was $14.50 on Amazon on 22 October 2026. Universal Yums starts at $18 a month on the company site (US and Canada). Japan Candy Box is $25&#8211;$31 a month, so check which plan is still under $30. Prices move; confirm before you buy.</li>
        <li><strong>Stocking stuffer.</strong> A small pack fits better than a gift tower. The Honey Butter Chip three-pack is the under-$20 chip set with a price on this page. Takis variety packs are further down; check the current price on the listing.</li>
        <li><strong>Keeps arriving after Christmas.</strong> <a href="${UNIVERSAL_YUMS_AWIN.replace(/&/g, '&amp;')}" target="_blank" rel="${AWIN_REL}" data-affiliate="universalyums">Universal Yums</a> sells prepaid gift subscriptions of 1, 3, 6 or 12 months. The 12-month gift is not available for the smallest Yum box. They do not renew, and the first box includes a gift note (<a href="https://www.universalyums.com/faq" target="_blank" rel="nofollow noopener">Universal Yums FAQ</a>, checked ${HOLIDAY_CHECKED}). Regular box sizes run $18&#8211;$47; confirm the gift total at checkout. US and Canada only.</li>
      </ul>
    </section>`,
    top: `
    <section class="cp-section" id="jump" style="background:var(--paper);border:2px solid var(--gold);border-radius:14px;padding:1.1rem 1.2rem">
      <h2>Jump to a Gift</h2>
      <div class="cp-explore-grid"><a href="#us-occasions" class="cp-explore-link">🎁 US occasions</a><a href="#budget" class="cp-explore-link">💸 Gifts by budget</a><a href="#variety" class="cp-explore-link">🎁 Variety packs</a><a href="#japan" class="cp-explore-link">🇯🇵 Japanese set</a><a href="#korea" class="cp-explore-link">🇰🇷 Korean set</a><a href="#uk" class="cp-explore-link">🇬🇧 British set</a><a href="#mexico" class="cp-explore-link">🇲🇽 Mexican set</a><a href="#boxes" class="cp-explore-link">🍱 Snack subscription boxes</a><a href="/christmas-snack-box-comparison-2026/" class="cp-explore-link">🎄 Christmas snack boxes compared</a><a href="#holiday-shipping" class="cp-explore-link">📦 Holiday shipping</a><a href="#newsletter" class="cp-explore-link">✉️ Free Chip Report</a></div>
    </section>`,
    picksFirst: 2,
    sections: [
      { id: 'premium', h2: '🎄 Top Amazon Gift Picks: Big International Snack Boxes', note: '', lead: 'Bigger, ready-to-gift boxes of snacks from around the world, chips included. Listings were found on Amazon.com on 2 November 2026 and re-confirmed on 3 November 2026. We don&#8217;t quote prices, so <strong>check the current price</strong> on the listing.', items: [
        ['Universal Yums International Snack Box (40 snacks)', 'Twenty full-size foreign snacks plus a bag of 20 candies, with chips from countries such as Poland, Spain, Greece and Thailand, per the listing. <em>Why it&#8217;s a good gift:</em> a one-off world tour with no subscription to cancel.', 'dp:B0BGMJVGCR'],
        ['Snackology Elite World Snack Sampler Box (30+ snacks)', 'More than 30 chips, crackers, biscuits and candies from Asia, Europe and Central America. <em>Why it&#8217;s a good gift:</em> a big care package for students or far-away family; the listing notes contents vary.', 'dp:B07BXBQ38C'],
        ['Pop Snax International Mystery Snack Box (21 items)', 'Twenty international snacks plus one drink, from Japan, Asia and beyond, in a printed gift box with an insert card. <em>Why it&#8217;s a good gift:</em> it arrives looking like a present.', 'dp:B0FR5K8J5W'],
        ['Japanese snack gift boxes', 'Japanese snack and chip assortments are sold by several importers and stock changes often, so this links to an Amazon search. <em>Why it&#8217;s a good gift:</em> pair it with our <a href="/best-japanese-chips/">Japanese chips guide</a>.', amazonSearch('japanese snack box gift')],
      ] },
      { id: 'variety', h2: '🎁 Variety Packs &amp; Ready-to-Gift Boxes', note: '', items: [
        ['Broadway Basketeers Towering Food Gift Boxes (6 boxes)', 'A ready-to-gift tower of six stacked boxes with about 4 lb of sweet and savoury snacks, including chips, popcorn, cookies and trail mix. <em>Why it&#8217;s a good gift:</em> the listing says it arrives fully assembled with a gift tag, so it can ship straight to the recipient.', 'dp:B00FBGL0CK'],
        ['Ultimate Variety Sampler Care Package (40 count)', 'Forty chips, cookies, bars, popcorn and crackers in one box. <em>Why it&#8217;s a good gift:</em> the listing offers gift wrapping and a message at checkout, which suits students and far-away family.', 'dp:B0GGVB8P7F'],
        ['Red Rock Deli Variety 10 Pack (Australia)', 'Ten bags of Australian Red Rock Deli chips, such as Honey Soy Chicken and Sea Salt &amp; Balsamic Vinegar. <em>Why it&#8217;s a good gift:</em> flavours most US chip fans have never tried.', 'dp:B01L7Z11SQ'],
        ['Takis Variety Pack (18 &#215; 1 oz)', 'Fuego, Blue Heat, Nitro and Crunchy Fajitas in snack-size bags. <em>Why it&#8217;s a good gift:</em> a heat-level tasting flight for the spice lover; also a strong stocking stuffer.', 'dp:B0FBXZDS3Q'],
      ] },
      { id: 'japan', h2: '🇯🇵 Japanese Chip Gift Set', note: '', items: [
        ['Calbee &amp; Koikeya picks from our Japanese chips guide', 'Japan&#8217;s classics, Calbee Usushio, Norishio and Consomm&#233; Punch plus Koikeya Karamucho, are sold as imports that go in and out of stock. <em>Why it&#8217;s a good gift:</em> build a set of three or four bags for a Japan fan. Our <a href="/best-japanese-chips/">best Japanese chips guide</a> explains each flavour. The button opens Calbee Norishio (60 g).', 'dp:B0033VAJMW'],
      ] },
      { id: 'korea', h2: '🇰🇷 Korean Chip Gift Set', note: '', items: [
        ['Haitai Honey Butter Chips (pack of 3)', 'The sweet-and-buttery chip that caused a craze in Korea in 2014. <em>Why it&#8217;s a good gift:</em> the one Korean chip everyone has heard of. $14.50 when we opened the listing on 22 October 2026; check the current price.', 'dp:B01K9A9V50'],
        ['ORION Turtle Chip Official Gift Box (Choco, 2 packs)', 'The chocolate version of Orion&#8217;s four-layer Turtle Chips, sold as a gift box. <em>Why it&#8217;s a good gift:</em> it already comes in gift packaging.', 'dp:B0BWSKY5FZ'],
        ['Orion Marine Boy (Gorae-bap) Sharing Box', 'Baked crackers shaped like sea creatures in a sharing box. <em>Why it&#8217;s a good gift:</em> fun for kids and a gentle intro to Korean snacks.', 'dp:B07PZ92784'],
        ['Nongshim Shrimp Crackers Original (14.1 oz, pack of 2)', 'A baked Korean classic made with ground shrimp. <em>Why it&#8217;s a good gift:</em> a big, shareable bag for a Christmas snack table.', 'dp:B0H7F3D75L'],
      ] },
      { id: 'uk', h2: '🇬🇧 British Crisps Gift Set', note: '', lead: '<strong>UK festive crisps 2026:</strong> Tyrrells&#8217; limited-edition Christmas packaging is back on sharing bags of its five top flavours (Sea Salt &amp; Black Pepper, Sea Salt &amp; Cider Vinegar, Lightly Sea Salted, Sweet Chilli &amp; Red Pepper, Mature Cheddar &amp; Chive), per <a href="https://www.talkingretail.com/products-news/crisps-snacks/kp-snacks-rolls-out-festive-packaging-for-tyrrells-26-10-2026/" target="_blank" rel="noopener">Talking Retail, 26 Oct 2026</a>.', items: [
        ['Walkers MEGA Monster Munch Pickled Onion (6 pack)', 'Six bags of the British pickled-onion corn snack in MEGA size. <em>Why it&#8217;s a good gift:</em> pure nostalgia for British expats.', 'dp:B004ISJK38'],
        ['Walkers Variety Multipack', 'A multipack of Walkers crisps, the UK&#8217;s best-known brand. <em>Why it&#8217;s a good gift:</em> a taste of Cheese &amp; Onion and Prawn Cocktail for anyone who misses them.', 'dp:B0B8NW4ZLM'],
        ['Tyrrell&#8217;s Sea Salt &amp; Cider Vinegar', 'Hand-cooked English crisps. <em>Why it&#8217;s a good gift:</em> a posher bag for the Christmas cheese board.', 'dp:B01G2873H6'],
      ] },
      { id: 'mexico', h2: '🇲🇽 Mexican Chip Gift Set', note: '', items: [
        ['Sabritas Chile Limon Mix (30 bags)', 'A box of Sabritas, Mexico&#8217;s Lay&#8217;s, in chilli-and-lime flavours. <em>Why it&#8217;s a good gift:</em> enough bags to share at a holiday party.', 'dp:B0BQZD5QR6'],
        ['Takis Variety Pack (18 bags)', 'A mixed box of Takis rolled tortilla chips. <em>Why it&#8217;s a good gift:</em> a box of mixed Takis for a spice lover to share.', 'dp:B0DG6345BV'],
        ['Lay&#8217;s Limon (12.5 oz)', 'Lime-flavoured Lay&#8217;s, a Mexican staple. <em>Why it&#8217;s a good gift:</em> an easy add-on to a Mexican snack set.', 'dp:B083FKKRYY'],
      ] },
    ],
    extra: `
    <section class="cp-section" id="boxes">
      <h2>🍱 Snack Subscription Boxes</h2>
      <p>A subscription box is the gift that keeps arriving. Universal Yums sells prepaid gift subscriptions of 1, 3, 6 or 12 months (the 12-month gift is not available for the smallest Yum box). They do not renew, and the first box includes a gift note. Prices below come from each company&#8217;s own site, as recorded in our <a href="/snack-boxes/">snack box comparison</a> (checked October 2026); promotions and holiday shipping cut-offs change, so confirm at checkout.</p>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Box</th><th scope="col">Focus</th><th scope="col">Price (per box, from our comparison)</th><th scope="col">Why it&#8217;s a good gift</th><th scope="col"></th></tr></thead>
        <tbody>
        <tr><th scope="row">🇯🇵 Bokksu</th><td>Traditional Japanese snacks + tea</td><td>$32.99&#8211;$39.99 monthly</td><td>Feels premium; artisan makers</td><td><a href="https://www.bokksu.com/" target="_blank" rel="nofollow noopener" data-affiliate="bokksu">Visit Bokksu</a></td></tr>
        <tr><th scope="row">🇯🇵 TokyoTreat</th><td>Modern Japanese snacks</td><td>$32.50&#8211;$37.50 monthly</td><td>Convenience-store favourites and limited flavours</td><td><a href="https://tokyotreat.com/" target="_blank" rel="nofollow noopener" data-affiliate="tokyotreat">Visit TokyoTreat</a></td></tr>
        <tr><th scope="row">🇯🇵 Japan Candy Box</th><td>Japanese candy &amp; snacks</td><td>$25&#8211;$31 monthly</td><td>Lower-priced Japan box</td><td><a href="https://www.japancandystore.com/" target="_blank" rel="nofollow noopener" data-affiliate="japancandystore">Visit Japan Candy Store</a></td></tr>
        <tr><th scope="row">🇰🇷 Daebak SnackFever</th><td>Korean snacks</td><td>$40&#8211;$55 per seasonal box</td><td>The Korea pick; four boxes a year</td><td><a href="${DAEBAK_LINK}" target="_blank" rel="${DAEBAK_REL}" data-affiliate="daebak">Visit Daebak</a></td></tr>
        <tr><th scope="row">🌍 Universal Yums</th><td>A different country each month</td><td>$18&#8211;$47 monthly</td><td>Variety beyond Asia; US &amp; Canada only</td><td><a href="${UNIVERSAL_YUMS_AWIN.replace(/&/g, '&amp;')}" target="_blank" rel="${AWIN_REL}" data-affiliate="universalyums">Visit Universal Yums</a></td></tr>
        </tbody>
      </table>
      </div>
      <p style="margin-top:1rem"><a href="/christmas-snack-box-comparison-2026/" class="buy-btn">Christmas snack boxes compared &#8594;</a> <a href="/snack-boxes/" class="cp-explore-link">Asian snack boxes in depth</a></p>
    </section>

    <section class="cp-section" id="budget">
      <h2>💸 Christmas Chip Gifts by Budget</h2>
      <p>We only sort a gift into a price tier when we have a sourced price for it. Amazon picks without a recorded price are marked <strong>check price</strong>.</p>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Tier</th><th scope="col">Gift</th><th scope="col">Price (source)</th><th scope="col">Best for</th></tr></thead>
        <tbody>
        <tr><th scope="row">Under $20</th><td>Haitai Honey Butter Chips (3)</td><td>$14.50 on Amazon, 22 Oct 2026</td><td>Stocking stuffer, Korea fans</td></tr>
        <tr><th scope="row">Under $20</th><td>Universal Yums (entry box)</td><td>From $18 a month (company site)</td><td>Families who want a new country each month</td></tr>
        <tr><th scope="row">Under $40</th><td>Japan Candy Box</td><td>$25&#8211;$31 a month (company site)</td><td>Japanese snacks on a budget</td></tr>
        <tr><th scope="row">Under $40</th><td>TokyoTreat</td><td>$32.50&#8211;$37.50 a month (company site)</td><td>Modern Japanese snacks</td></tr>
        <tr><th scope="row">Under $40</th><td>Bokksu</td><td>$32.99&#8211;$39.99 a month (company site)</td><td>A premium-feeling Japan box</td></tr>
        <tr><th scope="row">Premium</th><td>Daebak SnackFever</td><td>$40&#8211;$55 per seasonal box (company site)</td><td>Korean snack fans</td></tr>
        <tr><th scope="row">Premium</th><td>Universal Yums (larger boxes)</td><td>Up to $47 a month (company site)</td><td>A bigger monthly world tour</td></tr>
        <tr><th scope="row">Check price</th><td>Broadway Basketeers tower, 40-count care package, country sets above</td><td>Check price on Amazon</td><td>Ready-to-gift or build-your-own</td></tr>
        </tbody>
      </table>
      </div>
      <p class="sb-muted">Subscription prices depend on plan length and exclude shipping; see our <a href="/snack-boxes/">snack box comparison</a> for plans and shipping. Amazon prices change often and vary by seller.</p>
    </section>

    <section class="cp-section" id="compare">
      <h2>Country Gift Sets Compared</h2>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Set</th><th scope="col">Star pick</th><th scope="col">Taste</th><th scope="col">Good gift for</th></tr></thead>
        <tbody>
        <tr><th scope="row">🇯🇵 Japanese</th><td>Calbee Norishio / Karamucho</td><td>Seaweed-salt, consomm&#233;, spicy</td><td>Anime and Japan fans</td></tr>
        <tr><th scope="row">🇰🇷 Korean</th><td>Haitai Honey Butter Chip</td><td>Sweet-savoury</td><td>K-pop and K-drama fans</td></tr>
        <tr><th scope="row">🇬🇧 British</th><td>Monster Munch Pickled Onion</td><td>Tangy, malty, cheesy</td><td>British expats</td></tr>
        <tr><th scope="row">🇲🇽 Mexican</th><td>Takis / Sabritas Chile Lim&#243;n</td><td>Chilli and lime</td><td>Spice lovers and teens</td></tr>
        <tr><th scope="row">🎁 Variety</th><td>Broadway Basketeers tower</td><td>Sweet and savoury mix</td><td>Office, in-laws, anyone</td></tr>
        </tbody>
      </table>
      </div>
      <p style="margin-top:1rem"><a href="/best-chip-gift-boxes/" class="buy-btn">More chip gift boxes &#8594;</a></p>
    </section>
${HOLIDAY_SHIPPING}`,
    faqs: [
      ['What is a good Christmas gift for someone who loves chips?', 'A country set of chips they can&#8217;t buy locally, such as Korean Honey Butter Chip or British Monster Munch, or a snack subscription that keeps arriving, such as a Universal Yums prepaid gift. For a ready-to-gift present, the Broadway Basketeers tower arrives assembled with a gift tag. It is a later option, not the first stop for a stocking or a Secret Santa.'],
      ['Which snack subscription box is best as a gift?', 'Universal Yums sends a different country each month and sells prepaid gift subscriptions of 1, 3, 6 or 12 months that do not renew (US and Canada only; no 12-month gift on the smallest Yum box). Bokksu feels the most premium for Japan fans, TokyoTreat suits modern Japanese snacks, and Daebak is the Korea pick. See our snack box comparison for plans and shipping.'],
      ['Are there chip gifts under $20?', 'Yes. Haitai Honey Butter Chips (3 bags) was $14.50 on Amazon when we checked on 22 October 2026, and Universal Yums starts from $18 a month. Prices change, so check before you buy.'],
      ['When should I order chip gifts for Christmas?', 'Universal Yums is the only seller in this guide that published dates for arrival by 25 December 2026. On its FAQ, checked 6 November 2026: 17 December for ground shipping or 18 December for Priority Mail in the contiguous US, and 16 December (ground) or 18 December (Priority Mail) for Alaska, Hawaii, Puerto Rico and US territories. Through 25 November, a new subscription or gift can ship its first box on 4 December. Bokksu, TokyoTreat, Sakuraco, Daebak, SnackCrate, MexiCrate and Japan Candy Store did not publish a guaranteed Christmas arrival date when we checked the same day. Order early and confirm with the seller. Notes are in the holiday shipping section.'],
    ],
    sources: ['https://www.universalyums.com/faq', 'https://bokksu.com/policies/shipping-policy', 'https://help.tokyotreat.com/hc/en-us/articles/360059108554-When-is-the-cut-off-date', 'https://help.tokyotreat.com/hc/en-us/articles/360059099914-Shipping-Information', 'https://help.tokyotreat.com/hc/en-us/articles/360001252007-When-will-my-order-arrive', 'https://daebak.co/pages/faq', 'https://www.snackcrate.com/help-center/billing-shipping/when-will-my-snackcrate-ship/', 'https://candybar.snackcrate.com/snack/original-holiday-crate-2/', 'https://www.mexicrate.com/policies/shipping-policy', 'https://www.japancandystore.com/pages/shipping', 'https://www.japancandybox.com/pages/tracking'],
    related: [['chip-gift-baskets', '🎁 Chip gift baskets'], ['korean-snack-box', '🇰🇷 Korean snack boxes'], ['best-chip-gift-boxes', '🎁 Chip gift boxes'], ['christmas-snack-box-comparison-2026', '🎄 Christmas snack boxes compared'], ['snack-boxes', '🍱 Snack boxes compared'], ['best-international-chip-variety-packs', '🌍 International variety packs'], ['best-japanese-chips', '🇯🇵 Best Japanese chips'], ['best-korean-chips-to-buy-online', '🇰🇷 Best Korean chips'], ['best-british-crisps-to-buy-online', '🇬🇧 Best British crisps'], ['best-mexican-chips-to-buy-online', '🇲🇽 Best Mexican chips'], ['spiciest-chips-you-can-buy', '🌶️ Spicy chips to buy']],
  },
  {
    slug: 'best-korean-chips-to-buy-online',
    daebakTop: true,
    checked: '2026-10-26', checkedLabel: '26 October 2026',
    flag: '🇰🇷',
    crumb: 'Best Korean Chips',
    h1: 'The Best Korean Chips and Snacks to Buy Online (2026)',
    title: 'Best Korean Chips to Buy Online (2026) | World of Chips',
    desc: 'Korean chips you can order on Amazon.com: Haitai Honey Butter Chips, Orion Turtle Chips (sweet corn and choco), Nongshim Shrimp Crackers and Orion Marine Boy, with what each tastes like.',
    introDark: 'Korea&#8217;s cult chips and crackers that you can order from the US Amazon store.',
    intro: 'Korean convenience-store snacks lean sweet-savoury: honey and butter on a potato chip, corn soup on a four-layer chip, real shrimp on a baked cracker. Below are five Korean snacks with Amazon.com product pages that we opened on ${LAST_CHECKED_LABEL}, all showing an add-to-cart button. Descriptions come from each listing. We don&#8217;t quote prices, because import listings change often. For the history of Korean chips, see our <a href="/south-korea/">South Korea chip guide</a>.',
    sections: [
      { id: 'picks', h2: 'Korean Chips &amp; Snacks', note: '', items: [
        ['Haitai Honey Butter Chips (pack of 3)', 'The sweet-and-buttery potato chip from Haitai that became a Korean craze in 2014. If you only try one Korean chip, make it this one.', 'dp:B01K9A9V50'],
        ['Orion Turtle Chips, Sweet Corn', 'Orion&#8217;s four-layer chip. The listing says the layered structure adds crunch, with a lightly sweet, creamy corn-soup flavour. Made in Korea.', 'dp:B0GFPXTYHH'],
        ['Orion Turtle Chip Official Gift Box (Choco, 2 packs)', 'The chocolate version of Turtle Chips, sold as a two-pack gift box.', 'dp:B0BWSKY5FZ'],
        ['Nongshim Shrimp Crackers, Original (14.1 oz, pack of 2)', 'A Korean classic, baked rather than fried. The listing says it is made with ground fresh shrimp and cooked with heated salt (&#8220;parching&#8221;), so it tastes light and savoury, not greasy.', 'dp:B0H7F3D75L'],
        ['Orion Marine Boy (Gorae-bap) Sharing Box', 'Baked crackers shaped like sea creatures, sold as a sharing gift box.', 'dp:B07PZ92784'],
      ] },
    ],
    extra: `
    <section class="cp-section" id="compare">
      <h2>Comparison Table</h2>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Snack</th><th scope="col">Maker</th><th scope="col">Type</th><th scope="col">Flavour</th></tr></thead>
        <tbody>
        <tr><th scope="row">Honey Butter Chip</th><td>Haitai</td><td>Potato chip</td><td>Honey and butter, sweet-savoury</td></tr>
        <tr><th scope="row">Turtle Chips Sweet Corn</th><td>Orion</td><td>Four-layer corn chip</td><td>Lightly sweet corn soup</td></tr>
        <tr><th scope="row">Turtle Chips Choco</th><td>Orion</td><td>Four-layer chip</td><td>Chocolate</td></tr>
        <tr><th scope="row">Shrimp Crackers</th><td>Nongshim</td><td>Baked cracker</td><td>Shrimp, lightly salty</td></tr>
        <tr><th scope="row">Marine Boy (Gorae-bap)</th><td>Orion</td><td>Baked shaped cracker</td><td>Savoury</td></tr>
        </tbody>
      </table>
      </div>
    </section>`,
    faqs: [
      ['What is the most famous Korean chip?', 'Haitai&#8217;s Honey Butter Chip, a sweet-and-buttery potato chip that became a craze in South Korea in 2014. It is sold on Amazon.com in a three-bag pack, and in Europe through Asian grocers.'],
      ['What are Turtle Chips?', 'Turtle Chips are an Orion snack built from four thin layers, which its listing says gives extra crunch. The sweet corn version tastes like a lightly sweet, creamy corn soup. A chocolate version is also sold.'],
      ['Are Nongshim Shrimp Crackers fried?', 'No. According to the listing, Nongshim Shrimp Crackers are baked using heated salt (a method it calls parching) rather than fried in oil. They are made with ground fresh shrimp.'],
      ['Can I buy Korean chips in Europe?', 'Yes. Several EU Asian grocers stock Haitai Honey Butter Chip; see our guide to buying Asian chips in Europe for shops and prices. Amazon.com links in this guide go to the US store.'],
    ],
    sources: [],
    related: [['korean-snack-box', '🇰🇷 Korean snack boxes'], ['south-korea', '🇰🇷 South Korea chip guide'], ['where-to-buy-asian-chips-europe', '🇪🇺 Buying in Europe'], ['snack-boxes', '🍱 Snack boxes (Daebak)'], ['best-japanese-chips', '🇯🇵 Best Japanese chips'], ['best-international-chip-variety-packs', '🌍 International variety packs']],
  },
  {
    slug: 'best-mexican-chips-to-buy-online',
    checked: '2026-10-26', checkedLabel: '26 October 2026',
    flag: '🇲🇽',
    crumb: 'Best Mexican Chips',
    h1: 'The Best Mexican Chips to Buy Online (2026)',
    title: 'Best Mexican Chips: Takis, Sabritas & Barcel | World of Chips',
    desc: 'Mexican chips you can order on Amazon.com: Takis Fuego and variety packs, Sabritas Chile Limón, Lay\u2019s Limón and Barcel Chip\u2019s Jalapeño. Chilli, lime and the brands behind them.',
    introDark: 'Chilli, lime and the two snack giants behind them: Sabritas and Barcel.',
    intro: 'Mexican snacking runs on lime, salt, chamoy, tamarind and chile. Two companies dominate. <strong>Sabritas</strong> began in Mexico City in 1943 and joined PepsiCo in 1966. <strong>Barcel</strong>, Grupo Bimbo&#8217;s snack arm, began in 1977 and makes Chip&#8217;s potato chips and Takis. Takis were invented in 1999, and the purple-bag Fuego arrived in 2006. Below are seven Amazon.com listings, all already featured on our site: four on the <a href="/mexico/">Mexico page</a> and three in our <a href="/spiciest-chips-you-can-buy/">spicy chips buying guide</a>. We don&#8217;t quote prices, because they change often.',
    sections: [
      { id: 'picks', h2: 'Mexican Chips to Buy', note: '', items: [
        ['Takis Variety Pack (18 bags)', 'Fuego, Blue Heat and more from Barcel in one box: the easiest way to find your Takis flavour.', 'dp:B0DG6345BV'],
        ['Takis Fuego (9.9 oz)', 'Chilli pepper and lime rolled tortilla chips, sold in the purple bag since 2006.', 'dp:B009R489PI'],
        ['Takis Fuego (17 oz, pack of 2)', 'The big fiesta-size bags. The listing rates Fuego <strong>Extreme</strong> on the Takis Heat-O-Meter.', 'dp:B0D14XB2HR'],
        ['Takis Fuego Potato Crisps (5.5 oz can)', 'The Fuego seasoning on stackable potato crisps instead of rolled tortillas.', 'dp:B09FYHFZGS'],
        ['Sabritas Chile Lim&#243;n Mix (30 bags)', 'A chilli-lime snack mix from Sabritas, Mexico&#8217;s original chip brand.', 'dp:B0BQZD5QR6'],
        ['Lay&#8217;s Lim&#243;n (12.5 oz)', 'Real-lime chips from Sabritas&#8217; US sister brand.', 'dp:B083FKKRYY'],
        ['Barcel Chip&#8217;s Jalape&#241;o (pack of 3)', 'Potato chips seasoned with jalape&#241;o and salt, from Barcel&#8217;s Chip&#8217;s range.', 'dp:B0GBYDCTXL'],
      ] },
    ],
    extra: `
    <section class="cp-section" id="compare">
      <h2>Comparison Table</h2>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Pick</th><th scope="col">Maker</th><th scope="col">Type</th><th scope="col">Flavour</th></tr></thead>
        <tbody>
        <tr><th scope="row">Takis Variety Pack</th><td>Barcel</td><td>Rolled tortilla chips</td><td>Fuego, Blue Heat and more</td></tr>
        <tr><th scope="row">Takis Fuego</th><td>Barcel</td><td>Rolled tortilla chips</td><td>Chilli pepper &amp; lime</td></tr>
        <tr><th scope="row">Takis Fuego Crisps</th><td>Barcel</td><td>Stackable potato crisps</td><td>Chilli pepper &amp; lime</td></tr>
        <tr><th scope="row">Sabritas Chile Lim&#243;n Mix</th><td>Sabritas</td><td>Snack mix</td><td>Chilli &amp; lime</td></tr>
        <tr><th scope="row">Lay&#8217;s Lim&#243;n</th><td>Lay&#8217;s (PepsiCo)</td><td>Potato chips</td><td>Lime</td></tr>
        <tr><th scope="row">Chip&#8217;s Jalape&#241;o</th><td>Barcel</td><td>Potato chips</td><td>Jalape&#241;o &amp; salt</td></tr>
        </tbody>
      </table>
      </div>
    </section>`,
    faqs: [
      ['What is the most popular chip brand in Mexico?', 'Sabritas, founded in Mexico City in 1943 and part of PepsiCo since 1966, is Mexico&#8217;s original chip brand. Its main rival is Barcel, Grupo Bimbo&#8217;s snack arm, which makes Takis and Chip&#8217;s.'],
      ['Are Takis Mexican?', 'Yes. Takis are made by Barcel, part of Mexico&#8217;s Grupo Bimbo. They were invented in 1999, first sold as &#8220;Taquis&#8221;, and the purple-bag Fuego (chilli and lime) arrived in 2006.'],
      ['What flavours are typical of Mexican chips?', 'Lime, salt and chile above all, often with chamoy or tamarind. In Mexico, chips are often &#8220;prepared&#8221; with hot sauce, lime and toppings rather than eaten plain.'],
    ],
    sources: [],
    related: [['takis-flavours-ranked', '🌶️ Takis flavours ranked by heat'], ['mexico', '🇲🇽 Mexico chip guide'], ['spiciest-chips-you-can-buy', '🌶️ Spicy chips to buy'], ['united-states', '🇺🇸 United States'], ['best-chip-gift-boxes', '🎁 Chip gift boxes']],
  },
  {
    slug: 'best-british-crisps-to-buy-online',
    checked: '2026-10-26', checkedLabel: '26 October 2026',
    flag: '🇬🇧',
    crumb: 'Best British Crisps',
    h1: 'The Best British Crisps to Buy Online (2026)',
    title: 'Best British Crisps to Buy Online (2026) | World of Chips',
    desc: 'British crisps you can order on Amazon.com: Walkers multipacks, Cheese & Onion and Salt & Shake, Tyrrell\u2019s Sea Salt & Cider Vinegar and Walkers MEGA Monster Munch, with the history behind them.',
    introDark: 'Walkers&#8217; big three, hand-cooked Tyrrell&#8217;s and a pickled-onion classic, delivered.',
    intro: 'Britain gave the world the flavoured crisp. In 1954 Ireland&#8217;s Tayto created cheese &amp; onion, and Walkers launched its own Cheese &amp; Onion the same year. Walkers was founded in Leicester in 1948 and is now Britain&#8217;s largest crisp maker. Its Salt &amp; Shake revives the old Smith&#8217;s idea of a twist of salt in the bag. Below are five crisps you can order from Amazon.com. Four link to listings already featured on our site; Cheese &amp; Onion links to an Amazon search. We don&#8217;t quote prices, because they change often. More history is in our <a href="/united-kingdom/">UK chip guide</a>.',
    sections: [
      { id: 'picks', h2: 'British Crisps to Buy', items: [
        ['Walkers Variety Multipack', 'A multipack from Britain&#8217;s biggest crisp maker: the easiest way to try Walkers&#8217; range.', 'dp:B0B8NW4ZLM'],
        ['Walkers Cheese &amp; Onion', 'A Walkers flavour since 1954, inspired by the ploughman&#8217;s lunch.', amazonSearch('walkers cheese and onion crisps')],
        ['Walkers Salt &amp; Shake', 'Plain crisps with a twist of salt to add yourself, an old-school idea first sold by Smith&#8217;s.', 'dp:B017IQA7R4'],
        ['Tyrrell&#8217;s Sea Salt &amp; Cider Vinegar', 'Thicker, hand-cooked British crisps, an alternative to the classic Walkers style.', 'dp:B01G2873H6'],
        ['Walkers MEGA Monster Munch Pickled Onion (6 pack)', 'Pickled onion Monster Munch corn snacks in the bigger MEGA size.', 'dp:B004ISJK38'],
      ] },
    ],
    extra: `
    <section class="cp-section" id="compare">
      <h2>Comparison Table</h2>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Crisp</th><th scope="col">Maker</th><th scope="col">Style</th><th scope="col">Good to know</th></tr></thead>
        <tbody>
        <tr><th scope="row">Walkers multipack</th><td>Walkers</td><td>Thin, classic</td><td>Britain&#8217;s largest crisp maker</td></tr>
        <tr><th scope="row">Cheese &amp; Onion</th><td>Walkers</td><td>Thin, classic</td><td>Flavour since 1954</td></tr>
        <tr><th scope="row">Salt &amp; Shake</th><td>Walkers</td><td>Plain, salt sachet</td><td>Revives the old Smith&#8217;s idea</td></tr>
        <tr><th scope="row">Sea Salt &amp; Cider Vinegar</th><td>Tyrrell&#8217;s</td><td>Thick, hand-cooked</td><td>A vinegar crisp</td></tr>
        <tr><th scope="row">MEGA Monster Munch</th><td>Walkers</td><td>Corn snack</td><td>Pickled onion</td></tr>
        </tbody>
      </table>
      </div>
    </section>`,
    faqs: [
      ['What are the most popular British crisp flavours?', 'Walkers&#8217; big three are Ready Salted, Cheese &amp; Onion (since 1954) and Salt &amp; Vinegar (since 1967, a nod to fish and chips).'],
      ['What is the biggest crisp brand in the UK?', 'Walkers, founded in Leicester in 1948 and owned by PepsiCo since 1989, is Britain&#8217;s largest crisp maker. Tyrrell&#8217;s, Pipers, Kettle and McCoy&#8217;s are other well-known names.'],
      ['Who invented cheese and onion crisps?', 'Cheese &amp; onion is widely credited to Joe &#8220;Spud&#8221; Murphy of Ireland&#8217;s Tayto and his employee Seamus Burke in 1954. Walkers launched its own Cheese &amp; Onion the same year.'],
    ],
    sources: [],
    related: [['united-kingdom', '🇬🇧 UK chip guide'], ['best-chip-gift-boxes', '🎁 Chip gift boxes'], ['where-to-buy-asian-chips-europe', '🇪🇺 Buying in Europe'], ['best-international-chip-variety-packs', '🌍 International variety packs']],
  },
];

GUIDES.push(...morePages({ amazonSearch, esc, ROOT }));
GUIDES.push(...fivePages({ amazonSearch, amazonDp, esc }));
// Christmas snack-box comparison (gift page). Prices/facts from each company's own site; the first four boxes
// reuse the figures verified for /snack-boxes/ (build_snack_boxes.mjs, checked 2026-10-18); MexiCrate and
// SnackCrate were read on 2026-10-28. The Paku Mystery Box was read on 2026-12-08. Most brand links are
// plain official URLs. Universal Yums (Awin) and Daebak (sca_ref) are already affiliate links (rel includes
// "sponsored"). Paku uses https://gopaku.com/WORLD20 (rel includes "sponsored").
// When another program is approved, swap that href and add "sponsored" to rel (search data-affiliate="<brand>").
{
  const off = (brand, href, label) => `<a href="${href}" target="_blank" rel="${href.includes('awin1.com') || href === DAEBAK_LINK ? AWIN_REL : 'nofollow noopener'}" data-affiliate="${brand}">${label}</a>`;
  const paku = (label) => `<a href="${PAKU_URL}" target="_blank" rel="${PAKU_REL}" data-affiliate="paku">${label}</a>`;
  const pakuHoliday = HOLIDAY_SHIPPING
    .replace('<li><strong>Japan Candy Store.</strong>', `<li><strong>Paku Mystery Box.</strong> ${paku('Its product page')} and ${ext('https://gopaku.com/policies/shipping-policy', 'shipping policy')} (checked 8 December 2026) say to order by Tuesday 15 December 2026 for Christmas delivery to most US addresses. Hawaii, Alaska and Puerto Rico take longer.</li>\n          <li><strong>Japan Candy Store.</strong>`)
    .replace(`A Christmas arrival date is listed below only when that company&#8217;s own site stated it on ${HOLIDAY_CHECKED}.`, `A Christmas arrival date is listed below only when that company&#8217;s own site stated it. The notes below were checked on ${HOLIDAY_CHECKED}, except the Paku Mystery Box, checked on 8 December 2026.`)
    .replace(`What each seller published (checked ${HOLIDAY_CHECKED})`, `What each seller published (checked ${HOLIDAY_CHECKED}; Paku on 8 December 2026)`)
    .replace(`Checked ${HOLIDAY_CHECKED}. Confirm every date with the seller.`, `Checked ${HOLIDAY_CHECKED}, except Paku on 8 December 2026. Confirm every date with the seller.`);
  const U = (t) => `<span title="Not confirmed on the official site" style="color:var(--red);font-weight:700">(unconfirmed)</span>${t ? ' ' + t : ''}`;
  const rows = [
    ['🌍', off('universalyums', UNIVERSAL_YUMS_AWIN.replace(/&/g, '&amp;'), 'Universal Yums'), 'Yum Box $18&#8211;$20 &#183; Yum Yum Box $27&#8211;$31 &#183; Super Yum Box $41&#8211;$47 (per box; lower price = 12-month plan)', 'A different country each month (you can pick your first box&#8217;s country)', '5&#8211;7, 10&#8211;12 or 15&#8211;18 sweet and savoury snacks (Super Yum adds a drink), plus a booklet with trivia and games', 'US and Canada only. Free in the contiguous US; Canada $5/$8/$10 per box by size', '18 Oct 2026'],
    ['🇯🇵', off('bokksu', 'https://www.bokksu.com/', 'Bokksu'), '$32.99&#8211;$39.99 per box ($39.99 monthly, $32.99 on 12 months)', 'Japan; ships from Japan', '20&#8211;22 traditional snacks and sweets from small makers, plus a tea and a culture guide', 'US $13.99 + $3 import duty; UK, EU, Canada, Australia $15.99 per box. EU buyers may owe duty on delivery', '18 Oct 2026'],
    ['🇯🇵', off('tokyotreat', 'https://tokyotreat.com/', 'TokyoTreat'), '$32.50&#8211;$37.50 per box ($37.50 monthly, $32.50 on 12 months)', 'Japan; ships from Japan with tracking', '12&#8211;15 full-size modern Japanese snacks: chips, KitKats, gummies, noodles, DIY candy, plus a booklet', '$16.99 per box to the US, UK and most of Europe; 7&#8211;28 days after dispatch', '18 Oct 2026'],
    ['🇯🇵', off('sakuraco', 'https://sakura.co/', 'Sakuraco'), '$32.50&#8211;$37.50 per box; Premium Tea Pairing +$10/month', 'Japan; TokyoTreat&#8217;s sister box', 'Up to 20 traditional sweets, snacks and teas plus a Japanese home good and a culture guide', 'Same table as TokyoTreat: $16.99 per box', '18 Oct 2026'],
    ['🇲🇽', off('mexicrate', 'https://www.mexicrate.com/', 'MexiCrate'), 'Peque&#241;a $14.99 &#183; Mediana $29.99 &#183; Grande $39.99 (per box). Whether these renew as a subscription and any plan discounts: ' + U('check site'), 'Mexican candy and snacks, packed and shipped from MexiCrate&#8217;s Southern California office', 'Peque&#241;a 10&#8211;15, Mediana 25+, Grande 35+ rotating Mexican candies and snacks (mostly candy; spicy, tamarind and chamoy flavours)', 'US and Canada only. Free US shipping on orders over $75 (contiguous states); Canada flat $20 under 10 lb, duty/taxes possible over $40 CAD', '28 Oct 2026'],
    ['🌍', off('snackcrate', 'https://www.snackcrate.com/', 'SnackCrate'), 'Original crate $26 (12 months) / $29 (6 months) per crate; monthly price ' + U('shown as $34.01 or $40 in the sign-up page data') + '. Bigger &#8220;Family&#8221; crate $50&#8211;$54 on longer plans ' + U('monthly price unclear'), 'A new country every month; snacks imported from that country', 'Sweet, salty and savoury full-size snacks, a local drink, a culture guide and an English ingredient guide', 'US, US territories and military bases/embassies only. Shipping fee: ' + U('see site'), '28 Oct 2026'],
    ['🇰🇷', off('daebak', DAEBAK_LINK, 'Daebak SnackFever'), 'Original $40 &#183; Deluxe $55 per seasonal box (4 a year); 10&#8211;15% off on subscriptions', 'South Korea; ships from Seoul', '8+ (Original) or 12+ (Deluxe) Korean convenience-store snacks: chips, crackers, jellies, sweets', 'Ships to 100+ countries with VAT and duties included; US/Canada $4.99/$9.99', '18 Oct 2026'],
    ['🇺🇸', paku('Paku Mystery Box'), '$29.99, paid once. No subscription', 'Japanese and Taiwanese snacks, packed and shipped from New York', 'A surprise mix of full-size snacks and candy. The item count varies. Usually chips or other savory snacks, chocolate or biscuits, and candy or gummies; some boxes include a drink', 'US only. $5.99 below $49; free to the US mainland on orders of $49+. Hawaii, Alaska, Puerto Rico and US territories ship at carrier rates and take longer. Order by Tue, Dec 15 for Christmas delivery to most US addresses', '8 Dec 2026'],
  ];
  GUIDES.push({
    slug: 'christmas-snack-box-comparison-2026', checked: '2026-12-08', checkedLabel: '8 December 2026', flag: '🎄', crumb: 'Christmas Snack Boxes Compared',
    parent: ['christmas-chip-gifts-2026', 'Christmas Chip Gifts 2026'], nlTop: true,
    h1: 'Christmas Snack Box Comparison 2026: Universal Yums vs Bokksu vs TokyoTreat vs MexiCrate & More',
    title: 'Christmas Snack Box Comparison 2026 | World of Chips',
    desc: 'Compare international snack boxes to give this Christmas: Universal Yums, Bokksu, TokyoTreat, Sakuraco, MexiCrate, SnackCrate and Daebak. Price tiers, origin, what is inside and shipping, from each company\u2019s own site.',
    introDark: 'Eight snack boxes for someone who treats potato chips like a food group, with prices, shipping and where each one delivers.',
    intro: 'Does someone you love treat potato chips like a food group? Here is a Christmas guide to snack boxes: a parcel from Japan, Mexico, Korea or a new country every month, and one subscription that keeps arriving after the holiday. The boxes differ a lot on price, contents and, above all, where they ship. Universal Yums, MexiCrate and SnackCrate only deliver in North America, while the Japanese and Korean subscription boxes ship worldwide. The Paku Mystery Box is a one-time purchase that ships within the US only. Every price below comes from the company&#8217;s own website on the date shown in the table. Holiday shipping notes were checked on 6 November 2026, and the Paku Mystery Box on 8 December 2026. Anything we could not confirm is marked <span style="color:var(--red);font-weight:700">(unconfirmed)</span>. Prices are in US dollars per box before shipping unless noted, and offers change often, so check at checkout.',
    afterIntro: `
    <section class="cp-section" id="us-occasions" style="background:var(--paper);border:2px solid var(--gold);border-radius:14px;padding:1.1rem 1.2rem">
      <h2>For a US Christmas list</h2>
      <ul class="sb-list">
        <li><strong>Secret Santa, under $30.</strong> ${off('mexicrate', 'https://www.mexicrate.com/', 'MexiCrate Peque&#241;a')} is $14.99. ${off('universalyums', UNIVERSAL_YUMS_AWIN.replace(/&/g, '&amp;'), 'Universal Yums')} starts at $18 a box. Both ship only to the US and Canada.</li>
        <li><strong>Stocking stuffer.</strong> The smaller boxes are the ones that fit a stocking budget. The Japanese boxes are closer to $33&#8211;$40 before shipping.</li>
        <li><strong>Keeps arriving after Christmas.</strong> Universal Yums sells prepaid gift subscriptions of 1, 3, 6 or 12 months (no 12-month gift on the smallest Yum box). They do not renew, and the first box includes a gift note. US and Canada only.</li>
        <li><strong>One-time gift, no subscription.</strong> ${paku('Paku Mystery Box')} is $29.99: a box of full-size Japanese and Taiwanese snacks and candy from a New York shop, shipped across the US. Nothing renews. Code WORLD20 takes 20% off orders of $29.99 or more, once per customer. Order by Tue, Dec 15 for Christmas delivery to most US addresses. Hawaii, Alaska and Puerto Rico take longer.</li>
        <!-- paku-nye-2027 -->
        <li class="paku-nye">Last days: the Paku Mystery Box is $29.99 until Sun 3 Jan, and code WORLD20 takes 20% off.</li>
        <!-- /paku-nye-2027 -->
      </ul>
    </section>
    <figure style="margin:1.2rem auto;max-width:480px">
      <img src="/christmas-snack-box-comparison-2026.png" width="1000" height="1500" alt="Gift guide cover: Christmas Snack Box Comparison 2026, from World of Chips, listing Universal Yums, Bokksu, TokyoTreat, MexiCrate, SnackCrate and more, with illustrated potato chips." style="width:100%;height:auto;border-radius:14px;border:1px solid var(--light-border)" decoding="async">
      <figcaption class="sb-muted" style="margin-top:.5rem">Christmas Snack Box Comparison 2026. Prices and shipping are in the table below.</figcaption>
    </figure>`,
    sections: [],
    top: `
    <section class="cp-section" id="quick-picks" style="background:var(--paper);border:2px solid var(--gold);border-radius:14px;padding:1.1rem 1.2rem">
      <h2>🎁 Quick Picks</h2>
      <ul class="sb-list">
        <li><strong>Cheapest box:</strong> ${off('mexicrate', 'https://www.mexicrate.com/', 'MexiCrate Peque&#241;a')} at $14.99, or ${off('universalyums', UNIVERSAL_YUMS_AWIN.replace(/&/g, '&amp;'), 'Universal Yums')} from $18 a box (both US/Canada only).</li>
        <li><strong>Most premium-feeling gift:</strong> ${off('bokksu', 'https://www.bokksu.com/', 'Bokksu')}: traditional Japanese snacks plus tea.</li>
        <li><strong>Best for chip lovers:</strong> ${off('tokyotreat', 'https://tokyotreat.com/', 'TokyoTreat')} (a chips and salty treats category) or ${off('daebak', DAEBAK_LINK, 'Daebak')} (chips and crackers in every box).</li>
        <li><strong>Best for tea drinkers:</strong> ${off('sakuraco', 'https://sakura.co/', 'Sakuraco')}, with a Japanese home good in each box.</li>
        <li><strong>A new country every month:</strong> Universal Yums or ${off('snackcrate', 'https://www.snackcrate.com/', 'SnackCrate')}.</li>
        <li><strong>Sending to Europe?</strong> Bokksu, TokyoTreat, Sakuraco and Daebak ship there; Daebak includes VAT and duties.</li>
      </ul>
    </section>

    <section class="cp-section" id="comparison">
      <h2>Snack Box Comparison Table</h2>
      <div class="sb-table-wrap">
      <table class="sb-table" style="min-width:900px">
        <thead><tr><th scope="col">Box</th><th scope="col">Price tiers (USD)</th><th scope="col">Origin</th><th scope="col">What&#8217;s inside</th><th scope="col">Shipping notes</th><th scope="col">Checked</th></tr></thead>
        <tbody>
        ${rows.map(([f, n, p, o, c, sh, d]) => `<tr><th scope="row">${f} ${n}</th><td>${p}</td><td>${o}</td><td>${c}</td><td>${sh}</td><td>${d}</td></tr>`).join('\n        ')}
        </tbody>
      </table>
      </div>
      <p class="sb-muted">Prices are per box before shipping and depend on plan length. Bokksu, TokyoTreat, Sakuraco, Daebak and Universal Yums figures match our <a href="/snack-boxes/">full snack box comparison</a> (checked 18 October 2026). MexiCrate and SnackCrate were checked on 28 October 2026. The Paku Mystery Box was checked on 8 December 2026.</p>
    </section>

    <section class="cp-section" id="gifting">
      <h2>Ordering a Snack Box as a Christmas Gift</h2>
      <ul class="sb-list">
        <li><strong>Check where it ships first.</strong> Universal Yums ships only to the US and Canada, MexiCrate only to the US and Canada, SnackCrate only within the US (plus US territories and military bases or embassies), and the Paku Mystery Box only within the US.</li>
        <li><strong>Allow time.</strong> Universal Yums publishes dates for arrival by 25 December 2026, and Paku says to order by Tuesday 15 December 2026 for Christmas delivery to most US addresses (Hawaii, Alaska and Puerto Rico take longer). See the holiday shipping notes. TokyoTreat and Sakuraco quote 7&#8211;28 days after dispatch, Daebak says a first box usually arrives within 15&#8211;20 days, and MexiCrate ships US orders within 2 business days, with 2&#8211;7 days in transit. The others did not publish a guaranteed Christmas arrival date. Confirm with the seller.</li>
        <li><strong>Watch for customs.</strong> Daebak includes VAT and duties. TokyoTreat, Sakuraco and Bokksu warn that EU buyers may owe customs duty on delivery.</li>
        <li><strong>Gift options.</strong> Universal Yums sells prepaid gift subscriptions of 1, 3, 6 or 12 months (the 12-month gift is not available for the smallest Yum box). They do not renew, and the first box includes a gift note. SnackCrate has a &#8220;Give a gift&#8221; page. For the other boxes, check each site for gift messages and prepaid plans.</li>
      </ul>
    </section>
${pakuHoliday}

    <section class="cp-section" id="more-gifts">
      <h2>More Chip Gift Ideas</h2>
      <p>Want chips rather than a mixed box? See our <a href="/christmas-chip-gifts-2026/">Christmas chip gift guide</a> for country sets and gifts by budget, or <a href="/best-chip-gift-boxes/">chip gift boxes</a> for ready-to-gift towers and variety packs.</p>
      <p style="margin-top:.8rem"><a href="/christmas-chip-gifts-2026/" class="buy-btn">See the Christmas gift guide &#8594;</a></p>
    </section>`,
    faqs: [
      ['Which snack box is best as a Christmas gift?', 'For a premium-feeling present, Bokksu (traditional Japanese snacks and tea, $32.99&#8211;$39.99 a box). For full-size modern Japanese snacks and chips, TokyoTreat ($32.50&#8211;$37.50). For a cheaper gift in the US or Canada, MexiCrate starts at $14.99 and Universal Yums at $18 a box.'],
      ['Which snack boxes ship outside North America?', 'Bokksu, TokyoTreat, Sakuraco and Daebak ship internationally, including to Europe. Universal Yums and MexiCrate ship only to the US and Canada, SnackCrate ships within the US, US territories and to military bases and embassies, and the Paku Mystery Box ships within the US only.'],
      ['What is the cheapest international snack box?', 'MexiCrate&#8217;s Peque&#241;a box costs $14.99 (10&#8211;15 Mexican candies and snacks). Universal Yums&#8217; smallest Yum Box costs $18&#8211;$20 a box with free shipping in the contiguous US.'],
      ['Is SnackCrate the same as Universal Yums?', 'No. They are separate companies with a similar idea: a different country every month. SnackCrate says its snacks are imported from the featured country and each crate includes a local drink. Universal Yums ships to the US and Canada, while SnackCrate ships within the US.'],
      ['Do snack box prices include shipping?', 'Mostly not. Universal Yums ships free in the contiguous US and Daebak&#8217;s shipping fee includes VAT and duties, but Bokksu, TokyoTreat and Sakuraco charge shipping per box. MexiCrate offers free US shipping on orders over $75. The Paku Mystery Box is $5.99 to ship one box, and free to the US mainland on orders of $49 or more.'],
      ['When is the Christmas shipping cut-off?', 'Universal Yums published dates for arrival by 25 December 2026, on its own FAQ (checked 6 November 2026): 17 December for ground shipping or 18 December for Priority Mail in the contiguous US, and 16 December (ground) or 18 December (Priority Mail) for Alaska, Hawaii, Puerto Rico and US territories. Through 25 November, a new gift or subscription can ship its first box on 4 December. Paku says to order the Mystery Box by Tuesday 15 December 2026 for Christmas delivery to most US addresses; Hawaii, Alaska and Puerto Rico take longer (checked 8 December 2026). The other boxes did not publish a guaranteed Christmas arrival date. Order early and confirm with the seller. The holiday shipping section has the notes.'],
    ],
    sourcesNote: 'Other boxes checked on 6 November 2026; the Paku Mystery Box was checked on 8 December 2026',
    sources: ['https://www.universalyums.com/join', 'https://www.universalyums.com/faq', 'https://www.bokksu.com/pages/faq', 'https://bokksu.com/policies/shipping-policy', 'https://tokyotreat.com/subscribe', 'https://help.tokyotreat.com/hc/en-us/articles/360059099914-Shipping-Information', 'https://help.tokyotreat.com/hc/en-us/articles/360059108554-When-is-the-cut-off-date', 'https://help.tokyotreat.com/hc/en-us/articles/360001252007-When-will-my-order-arrive', 'https://sakura.co/subscribe', 'https://daebak.co/products/snackfever', 'https://daebak.co/pages/faq', 'https://www.mexicrate.com/', 'https://www.mexicrate.com/products/pequena-box', 'https://www.mexicrate.com/products/mediana-box', 'https://www.mexicrate.com/products/grande-box', 'https://www.mexicrate.com/policies/shipping-policy', 'https://www.snackcrate.com/', 'https://www.snackcrate.com/signup/step-history', 'https://www.snackcrate.com/help-center/billing-shipping/where-do-you-ship-to/', 'https://www.snackcrate.com/help-center/billing-shipping/when-will-my-snackcrate-ship/', 'https://candybar.snackcrate.com/snack/original-holiday-crate-2/', 'https://www.japancandystore.com/pages/shipping', 'https://www.japancandybox.com/pages/tracking', 'https://gopaku.com/products/ten-ichi-mart-x-paku-mystery-box', 'https://gopaku.com/policies/shipping-policy'],
    related: [['christmas-chip-gifts-2026', '🎄 Christmas chip gift guide 2026'], ['best-chip-gift-boxes', '🎁 Chip gift boxes'], ['snack-boxes', '🍱 Asian snack boxes in depth'], ['best-international-chip-variety-packs', '🌍 International variety packs'], ['best-mexican-chips-to-buy-online', '🇲🇽 Best Mexican chips'], ['best-japanese-chips', '🇯🇵 Best Japanese chips']],
  });
}
GUIDES.push({ slug: 'about', flag: '🥔', crumb: 'About', checked: '2026-10-27', checkedLabel: '27 October 2026', disc: false,
  h1: 'About World of Chips',
  title: 'About World of Chips: Who Runs the Site',
  desc: 'World of Chips is a guide to potato chips around the world, founded by Michael van der Looij. How we research, source and fund the site.',
  introDark: 'A guide to potato chips around the world: brands, flavours, prices and where to buy them.',
  intro: 'World of Chips covers potato chips (crisps, not fries) country by country: the brands people actually buy, the flavours that only exist in one place, and where to get them online.',
  afterIntro: `
    <section class="cp-section" id="featured-in" aria-labelledby="featured-title">
      <h2 id="featured-title">As Featured In</h2>
      <p class="press-strip press-strip-lite">
        <a href="https://www.bakeryandsnacks.com/Article/2026/11/06/pringles-index-why-snack-prices-vary-across-30-markets/" target="_blank" rel="noopener">Bakery &amp; Snacks</a>
        <span class="press-sep" aria-hidden="true">·</span>
        <a href="https://www.foodmanufacture.co.uk/Article/2026/11/06/pringles-index-why-snack-prices-vary-across-30-markets/" target="_blank" rel="noopener">Food Manufacture</a>
        <span class="press-sep" aria-hidden="true">·</span>
        <a href="https://www.hankyung.com/article/2026111600111" target="_blank" rel="noopener">Hankyung (Korea Economic Daily)</a>
      </p>
    </section>`,
  sections: [],
  body: `
    <section class="cp-section" id="founder">
      <h2>Who Runs World of Chips</h2>
      <p><strong>Michael van der Looij</strong> is the founder of World of Chips. He has a background in finance and writes and checks the guides, including the <a href="/pringles-index/">Pringles Index</a> price comparison.</p>
    </section>
    <section class="cp-section" id="how">
      <h2>How We Work</h2>
      <ul class="sb-list">
        <li>Facts and figures link to their sources, and each guide shows the date it was last checked.</li>
        <li>Where we can&#8217;t find a reliable source, we say so instead of guessing.</li>
        <li>Some links to Amazon are affiliate links: as an Amazon Associate, World of Chips earns from qualifying purchases. This doesn&#8217;t change what we write.</li>
      </ul>
    </section>
    <section class="cp-section" id="contact">
      <h2>Contact</h2>
      <p>Email <a href="mailto:michaelvdlooij@gmail.com">michaelvdlooij@gmail.com</a>, or <a href="/submit-a-flavor/">send us a local flavour</a> we&#8217;re missing.</p>
    </section>`,
  ldExtra: [AUTHOR],
  faqs: [['Who runs World of Chips?', 'World of Chips was founded by Michael van der Looij, who has a background in finance.'], ['Does World of Chips use affiliate links?', 'Yes. Some Amazon links are affiliate links, and World of Chips earns from qualifying purchases. This doesn&#8217;t change what we write.']],
  sources: [], related: [['pringles-index', '📊 Pringles Index'], ['flavors', '🌍 Chip flavours'], ['submit-a-flavor', '📸 Add your flavour']] });

// ---------- page template ----------
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const siteNav = between(indexHtml, '<!-- SITE-NAV:START', '<!-- SITE-NAV:END -->').text + '<!-- SITE-NAV:END -->';
const gaSnippet = between(indexHtml, '<!-- Google tag (gtag.js) -->', '<meta charset').text.trim();
const fontsLink = (indexHtml.match(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/) || [])[0];
const footerHtml = between(indexHtml, '<footer>', '</footer>').text + '</footer>';

// Newsletter (MailerLite): the universal loader before </head> and the signup form markup
// (embed div + fallback + privacy note) are reused verbatim from index.html, so the form id
// and wording live in one place. Pages get a compact block around that shared markup.
const mlUniversal = between(indexHtml, '<!-- MailerLite Universal -->', '<!-- End MailerLite Universal -->').text +
  '<!-- End MailerLite Universal -->';
if (!/ml\('account', '\d+'\)/.test(mlUniversal)) throw new Error('MailerLite universal snippet not found / account id missing');
const nlFormRaw = between(indexHtml, '<!-- NEWSLETTER-FORM:START', '<!-- NEWSLETTER-FORM:END -->').text;
const nlForm = nlFormRaw.slice(nlFormRaw.indexOf('-->') + 3).split('\n').map((l) => l.replace(/^ {4}/, '')).join('\n').trim();
if (!/class="ml-embedded" data-form="[A-Za-z0-9]+"/.test(nlForm)) throw new Error('MailerLite embed div not found in NEWSLETTER-FORM region');
const newsletterBlock = (indent) => `<aside class="nl nl-compact" id="newsletter" aria-labelledby="nl-title">
<h2 id="nl-title">Get the monthly Chip Report</h2>
<p class="nl-pitch">New and weird chips from around the world, once a month. No spam.</p>
${nlForm}
</aside>`.split('\n').map((l, i) => (i ? indent + (l.startsWith('<aside') || l.startsWith('</aside') ? '' : '  ') + l : l)).join('\n');

// Author box + Person schema on buying guides and the Pringles Index (facts only: name, role, finance background).
const hasAuthor = (g) => g.slug === 'pringles-index' || g.slug === 'whats-in-a-bag-of-chips' || g.slug === 'global-chip-price-report-2027' || /^best-|-buy|^where-to-buy-|^chip-seasoning-powders$|^christmas-|^chip-gift-baskets$|^korean-snack-box$|^lays-flavours-around-the-world$|^takis-flavours-ranked$/.test(g.slug);
const authorBox = `
    <aside class="cp-section" aria-label="About the author" style="background:var(--paper);border:1px solid var(--light-border);border-radius:12px;padding:1rem 1.2rem">
      <p style="margin:0"><strong style="color:var(--brown);font-family:'Playfair Display',serif">Michael van der Looij, founder of World of Chips</strong></p>
      <p class="sb-muted" style="margin-top:.4rem">Michael has a background in finance and runs World of Chips, a guide to potato chips from around the world: the brands, the flavours and what they cost. Every guide links to its sources. <a href="/about/">About World of Chips</a></p>
    </aside>
`;
const MORE = [['pringles-index', '📊 Pringles Index'], ['global-chip-price-report-2027', '💶 Chip Price Report'], ['whats-in-a-bag-of-chips', '🧪 What\u2019s in a bag?'], ['why-chips-cant-be-called-parmesan', '🧀 Parmesan names'], ['smoky-bacon-crisps-ban', '🥓 Smoky bacon ban?'], ['shrinkflation', '📉 Shrinkflation'], ['spiciest-chips', '🌶️ Spice Ladder'], ['which-chip-are-you', '❓ Chip Quiz'], ['make-chips-at-home', '🥔 Make at Home'], ['flavors', '🌍 Flavours'], ['limited-edition-chips', '📅 Drops'], ['submit-a-flavor', '📸 Add your flavour'], ['chips-around-the-world-classroom', '🏫 For teachers']];
const isFeature = (slug) => MORE.some(([s]) => s === slug) || slug.startsWith('flavors/') || ['homemade-crisps-recipe', 'best-mandoline-slicers-for-chips', 'best-deep-fryers-for-chips', 'best-air-fryers-for-chips', 'chip-seasoning-powders'].includes(slug);
const moreRow = (slug) => `
    <nav class="cp-section" aria-label="More to explore">
      <h2>More to Explore</h2>
      <div class="cp-explore-grid">${MORE.filter(([s]) => s !== slug).map(([s, l]) => `<a href="/${s}/" class="cp-explore-link">${l}</a>`).join('')}</div>
    </nav>
`;
// Prominent inline signup for gift pages (g.nlTop): same MailerLite markup + 8-second fallback, shown right after the intro.
const giftNewsletter = () => '\n    ' + newsletterBlock('    ').replace('class="nl nl-compact"', 'class="nl nl-compact nl-gift"')
  .replace('Get the monthly Chip Report', '🎁 Get our Christmas chip gift picks by email')
  .replace('New and weird chips from around the world, once a month. No spam.', 'New gift ideas, snack-box price changes and the monthly Chip Report. One email a month, no spam.') + '\n';
const GIFT_BANNER = `
    <p class="cp-section" style="background:var(--paper);border:2px solid var(--gold);border-radius:14px;padding:.9rem 1.1rem;font-size:.95rem">🎄 <strong>Buying for someone?</strong> See our <a href="/christmas-chip-gifts-2026/">Christmas 2026 chip gift guide</a>: country chip sets, snack boxes and gifts by budget.</p>
`;
const SHOP_TOP_CSS = `.shop-top{background:var(--paper);border:2px solid var(--gold);border-radius:14px;padding:1.3rem 1.4rem;margin:1.2rem 0 1.6rem;text-align:center;box-shadow:0 6px 18px rgba(232,168,56,.18)}
.shop-top h2{margin-bottom:.4rem}
.shop-top p{margin:.3rem 0}
.buy-btn.buy-btn-lg{justify-content:center;min-height:58px;font-size:1.15rem;padding:1rem 2.4rem;margin:.7rem 0 .4rem;box-shadow:0 4px 12px rgba(196,138,32,.35)}
@media(max-width:600px){.buy-btn.buy-btn-lg{display:flex;width:100%}}
`;
// Large above-the-fold Amazon button box (flavour pages): { href, title, text, label }.
const shopTop = (t) => `
    <aside class="cp-section shop-top" id="shop-top" aria-labelledby="shop-top-title">
      <h2 id="shop-top-title">${t.title}</h2>
      <p>${t.text}</p>
      <a href="${esc(t.href)}" target="_blank" rel="sponsored nofollow noopener" class="buy-btn buy-btn-lg">🛒 ${t.label || 'Shop on Amazon'} &#8594;</a>
      <p class="aff-disc">As an Amazon Associate, World of Chips earns from qualifying purchases.</p>
    </aside>
`;
function render(g) {
  const CK = g.checked || LAST_CHECKED, CKL = g.checkedLabel || LAST_CHECKED_LABEL;
  const fill = (t) => t.replace(/\$\{LAST_CHECKED_LABEL\}/g, CKL);
  const href = (h) => (h.startsWith('dp:') ? amazonDp(h.slice(3)) : h);
  const url = `${SITE}/${g.slug}/`;
  const ogP = ogPhoto(g.slug);
  const ogImg = ogP ? ogP.src : `/assets/og/${g.slug.replace(/\//g, '-')}.png`;
  const ogAlt = ogP ? ogP.alt : g.title;
  const photo = photoFor(g.slug);
  for (const [s] of g.related) if (!fs.existsSync(path.join(ROOT, s, 'index.html')) && !GUIDES.some((x) => x.slug === s)) throw new Error(`missing page /${s}/`);
  const intro = fill(g.intro);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': `${url}#article`, headline: g.h1, description: g.desc, url, mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      inLanguage: 'en', dateModified: CK,
      author: hasAuthor(g) ? AUTHOR : { '@type': 'Organization', name: 'World of Chips', url: `${SITE}/` },
      publisher: { '@type': 'Organization', name: 'World of Chips', url: `${SITE}/` },
      isPartOf: { '@type': 'WebSite', name: 'World of Chips', url: `${SITE}/` } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'World of Chips', item: `${SITE}/` },
      ...(g.parent ? [{ '@type': 'ListItem', position: 2, name: g.parent[1], item: `${SITE}/${g.parent[0]}/` }] : []),
      { '@type': 'ListItem', position: g.parent ? 3 : 2, name: g.crumb, item: url }] },
    ...(g.sections.length ? [{ '@type': 'ItemList', name: g.sections[0].h2, itemListElement: g.sections[0].items.map(([n], i) => ({ '@type': 'ListItem', position: i + 1, name: stripTags(n) })) }] : []),
    ...(g.ldExtra || []),
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: g.faqs.map(([q, a]) => ({ '@type': 'Question', name: stripTags(q), acceptedAnswer: { '@type': 'Answer', text: stripTags(a) } })) },
  ] };
  const secHtml = g.sections.map((s) => `
    <section class="cp-section" id="${s.id}">
      <h2>${s.h2}</h2>${s.lead ? `
      <p>${s.lead}</p>` : ''}
      <ol class="gd-picks">
        ${s.items.map(([n, d, h]) => `<li><strong>${n}</strong><p>${fill(d)}</p><p>${h.startsWith('dp:') ? `<a href="${esc(href(h))}" target="_blank" rel="sponsored nofollow noopener" class="buy-btn">Buy on Amazon &#8594;</a>` : h.startsWith('yums:') ? `<a href="${esc(UNIVERSAL_YUMS_AWIN)}" target="_blank" rel="${AWIN_REL}" class="buy-btn snack-yums" data-affiliate="universalyums">🌍 Open a Universal Yums box &#8594;</a>` : amz(h, `Find ${n} on Amazon &#8594;`)}</p></li>`).join('\n        ')}
      </ol>
      ${s.note === '' ? '' : '<p class="sb-muted">We link to Amazon searches where single import listings go in and out of stock often; pick a listing that shows as in stock and check the pack size.</p>'}
    </section>`);
  const early = secHtml.slice(0, g.picksFirst || 0).join(''), sections = secHtml.slice(g.picksFirst || 0).join('');
  return `<!DOCTYPE html>
<html lang="en">
<head>
${gaSnippet}
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(g.title)}</title>
<meta name="description" content="${esc(g.desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(g.title)}">
<meta property="og:description" content="${esc(g.desc)}">
<meta property="og:site_name" content="World of Chips">
<meta property="og:image" content="${SITE}${ogImg}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}${ogImg}">
<meta name="twitter:title" content="${esc(g.title)}">
<meta name="twitter:description" content="${esc(g.desc)}">
<script type="application/ld+json">
${jsonLd(ld)}
</script>
${fontsLink}
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="stylesheet" href="/assets/site.css">
${PHOTO_CSS_LINK}
<style>
.nav-logo a{color:inherit;text-decoration:none;display:flex;align-items:center;gap:.5rem}
.cp-crumbs{font-size:.75rem;color:var(--muted);margin-bottom:1rem}
.cp-crumbs a{color:var(--gold);text-decoration:none}
.cp-intro-dark{color:var(--muted);max-width:640px;margin:1rem auto 0;font-size:.95rem}
.cp-cta h2{font-family:'Playfair Display',serif;font-size:1.3rem;color:var(--brown);margin-bottom:.6rem}
.sb-top-disc{margin:0 auto 2rem;padding-top:0;border-top:none}
${g.shopTop || g.picksFirst || g.yumsTop || g.daebakTop || g.pakuTop || g.snackLead || g.snackCss || g.bol ? SHOP_TOP_CSS : ''}${g.pakuTop ? '.paku-top a.buy-btn{color:#fff}\n' : ''}${g.slug === 'best-international-chip-variety-packs' ? '.gd-picks a.snack-yums{background:linear-gradient(180deg,#F8D78A 0%,#E8A838 46%,#D4922A 100%);color:#1A1108;font-weight:700}\n' : ''}${g.snackLead || g.snackCss ? `.snack-more{margin:.7rem auto 0;max-width:34rem;text-align:left}
.snack-more summary{cursor:pointer;font-weight:700;color:var(--brown)}
.snack-more .buy-btn{margin-top:.35rem}
` : ''}.gd-picks{margin:1rem 0 0 1.3rem}
.gd-picks li{background:var(--paper);border:1px solid var(--light-border);border-radius:12px;padding:.9rem 1rem;margin-bottom:.8rem;font-size:.92rem;line-height:1.6}
.gd-picks strong{color:var(--brown);font-family:'Playfair Display',serif;font-size:1.05rem}
.gd-picks a,.cp-section a{color:#1A4570}
.buy-btn{display:inline-flex;align-items:center;min-height:48px;background:var(--gold);color:#fff;font-weight:700;padding:.8rem 1.5rem;border-radius:999px;text-decoration:none;font-size:.98rem}
.buy-btn:hover{filter:brightness(1.08)}
.sb-table-wrap{overflow-x:auto;margin-top:1rem;border:1px solid var(--light-border);border-radius:12px}
.sb-table{border-collapse:collapse;width:100%;min-width:560px;font-size:.85rem;background:var(--paper)}
.sb-table th,.sb-table td{padding:.65rem .7rem;text-align:left;vertical-align:top;border-bottom:1px solid var(--light-border)}
.sb-table thead th{background:var(--dark);color:var(--cream);font-size:.72rem;text-transform:uppercase;letter-spacing:.06em}
.sb-muted{color:var(--muted);font-size:.85em;margin-top:.6rem}
.sb-sources{font-size:.72rem;color:var(--muted);margin-top:.8rem;word-break:break-word}
.sb-sources a{color:var(--muted)}
.sb-faq h3{font-size:1rem;color:var(--brown);margin-top:1.2rem}
.sb-faq p{margin-top:.3rem}
.cp-section ul.sb-list{margin:.5rem 0 1rem 1.3rem;font-size:.95rem;line-height:1.8}
.nl-gift{border:2px solid var(--gold);border-top:6px solid var(--gold);box-shadow:0 6px 28px rgba(196,138,32,.14);margin:1.5rem 0 2.5rem}
.nl-gift h2{font-family:'Playfair Display',serif;color:var(--brown);font-size:1.35rem}
</style>
${mlUniversal}
</head>
<body>

${siteNav}

<main>
<article class="country-page active" id="${g.slug}">
  <div class="cp-hero">
    <a href="/" class="cp-back">← Back to World of Chips</a>
    <nav class="cp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › ${g.parent ? `<a href="/${g.parent[0]}/">${esc(g.parent[1])}</a> › ` : ''}<span>${esc(g.crumb)}</span></nav>
    <span class="cp-flag">${g.flag}</span>
    <h1 class="cp-title">${esc(g.h1)}</h1>
    <span class="cp-region">${g.checkedVerb || 'Last checked'} ${CKL}</span>
    <p class="cp-intro-dark">${g.introDark}</p>
  </div>
  <div class="cp-body">
${g.disc === false ? '' : `    <p class="aff-disc sb-top-disc">${DISCLOSURE}</p>`}

    <p class="cp-intro">${intro}</p>
${g.afterIntro || ''}${photo ? photoFigure(photo, { eager: true }) : ''}${g.snackLead ? snackBoxLead({ tone: 'spice' }) : ''}${g.shopTop ? shopTop(g.shopTop) : ''}${g.yumsTop ? yumsBox() : ''}${g.daebakTop ? daebakBox() : ''}${g.pakuTop ? pakuBox() : ''}${early}${g.nlTop ? giftNewsletter() : ''}${/^(best-|where-to-buy-|spiciest-chips-you-can-buy$)/.test(g.slug) && g.slug !== 'best-chip-gift-boxes' && !/fryer|mandoline/.test(g.slug) ? GIFT_BANNER : ''}${fill(g.top || '')}${sections}${fill(g.body || '')}${g.bol ? bolBox(g.bol) : ''}${g.nlEarly ? '\n    ' + newsletterBlock('    ').replace('Get the monthly Chip Report', g.nlEarly) + '\n' : ''}${fill(g.extra || '')}

${hasAuthor(g) ? authorBox : ''}    <section class="cp-section sb-faq" id="faq">
      <h2>FAQs</h2>
      ${g.faqs.map(([q, a]) => `<h3>${q}</h3>\n      <p>${a}</p>`).join('\n      ')}
    </section>
${g.sources.length ? `
    <section class="cp-section" id="sources">
      <h2>Sources</h2>
      <p class="sb-sources">${g.sourcesNote || `Checked on ${CKL}`}: ${g.sources.map(srcLink).join(', ')}</p>
    </section>
` : ''}
${g.disc === false ? '' : `    <p class="aff-disc">${DISCLOSURE}</p>
`}
${g.nlEarly || g.nlTop ? '' : `    ${newsletterBlock('    ')}\n`}${isFeature(g.slug) ? moreRow(g.slug) : ''}
${shareRow(url, g.title)}    <nav class="cp-cta" aria-label="More chip guides">
      <h2>More Chip Guides</h2>
      <div class="cp-explore-grid">${g.related.map(([s, l]) => `<a href="/${s}/" class="cp-explore-link">${l}</a>`).join('')}<a href="/news/" class="cp-explore-link">📰 Chip News</a></div>
      <p style="margin-top:2rem"><a href="/" class="cp-explore-link">🌍 Back to the Global Chip Map</a></p>
    </nav>
  </div>
</article>
</main>

${footerHtml}
${(g.scriptSrc || []).map((u) => `<script src="${u}"></script>\n`).join('')}${g.script ? `<script>\n${g.script}\n</script>\n` : ''}
</body>
</html>
`;
}

// ---------- sitemap entries (after /snack-boxes/, else /news/, else homepage) ----------
const sitemapPath = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(sitemapPath, 'utf8');
for (const g of GUIDES) sm = sm.replace(new RegExp(`  <url>\\n    <loc>${SITE.replace(/\./g, '\\.')}/${g.slug}/</loc>\\n[\\s\\S]*?</url>\\n`), '');
let at = -1;
for (const p of ['snack-boxes/', 'news/', '']) { const i = sm.indexOf(`<loc>${SITE}/${p}</loc>`); if (i >= 0) { at = sm.indexOf('</url>\n', i); break; } }
if (at < 0) throw new Error('sitemap.xml has no <url> entries');
const blocks = GUIDES.map((g) => `  <url>\n    <loc>${SITE}/${g.slug}/</loc>\n    <lastmod>${g.checked || LAST_CHECKED}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`).join('');
const newSitemap = sm.slice(0, at + 7) + blocks + sm.slice(at + 7);

// ---------- quiz result share pages (/which-chip-are-you/r/<country>/) ----------
// Static landing pages so each result has its own og:image / title when shared. People are sent
// straight on to the quiz with ?r=<country>; crawlers read the meta tags. noindex, not in the sitemap.
const quizG = GUIDES.find((g) => g.quizResults);
const quizPage = (k, [flag, name, blurb]) => {
  const plainName = stripTags(name).replace(/&amp;/g, '&');
  const t = `I\u2019m ${plainName}! Which country\u2019s chip are you? | World of Chips`;
  const d = `${stripTags(blurb).replace(/&amp;/g, '&')} Take the five-question World of Chips quiz to find your chip.`;
  const u = `${SITE}/which-chip-are-you/r/${k}/`, img = `${SITE}/assets/og/which-chip-are-you-r-${k}.png`, to = `/which-chip-are-you/?r=${k}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(t)}</title>
<meta name="description" content="${esc(d)}">
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${SITE}/which-chip-are-you/">
<meta property="og:type" content="website">
<meta property="og:url" content="${u}">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(d)}">
<meta property="og:site_name" content="World of Chips">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(t)}">
<meta name="twitter:description" content="${esc(d)}">
<meta name="twitter:image" content="${img}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="stylesheet" href="/assets/site.css">
<script>location.replace(${JSON.stringify(to)});</script>
</head>
<body>
<main style="max-width:640px;margin:3rem auto;padding:0 1rem;text-align:center">
<h1 class="cp-title" style="color:var(--brown)">You are ${name}!</h1>
<p>${blurb}</p>
<p><a href="${to}" class="cp-explore-link">See the result and take the quiz &#8594;</a></p>
</main>
</body>
</html>
`;
};
const quizOutputs = quizG ? Object.entries(quizG.quizResults).map(([k, r]) => [path.join(ROOT, 'which-chip-are-you', 'r', k, 'index.html'), quizPage(k, r)]) : [];
// /pringles-index/ is frozen: its page is maintained separately and must not be rewritten by template
// changes here (shared nav/footer, photos, share links), so it is excluded from the outputs.
const FROZEN = new Set(['pringles-index']);
const outputs = [...GUIDES.filter((g) => !FROZEN.has(g.slug)).map((g) => [path.join(ROOT, g.slug, 'index.html'), retag(render(g), guideSection(g.slug))]), ...quizOutputs, [sitemapPath, newSitemap]];
if (CHECK) {
  // Ignore the hreflang block that build_i18n.mjs adds to pages with translations.
  const stale = outputs.filter(([p, body]) => !fs.existsSync(p) || fs.readFileSync(p, 'utf8').replace(/\n?<!-- HREFLANG:START -->[\s\S]*?<!-- HREFLANG:END -->/, '') !== body).map(([p]) => path.relative(ROOT, p));
  if (stale.length) { console.error(`Guide output out of date: ${stale.join(', ')}. Run: node scripts/build_guides.mjs`); process.exit(1); }
  console.log(`Guide pages up to date (${GUIDES.length}, checked ${LAST_CHECKED}).`);
} else {
  for (const [p, body] of outputs) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, body); }
  console.log(`Built ${GUIDES.map((g) => `/${g.slug}/`).join(', ')} (checked ${LAST_CHECKED}).`);
}
