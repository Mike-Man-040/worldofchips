#!/usr/bin/env node
// Localized pages (pilot, Dec 2026): /nl/, /de/, /sv/, /fr/ and /es/
//
// Source: data/i18n/<lang>/<name>.html. Each file starts with a JSON front-matter comment:
//   <!--{"key":"spice","slug":"pittigste-chips","title":"…","desc":"…","h1":"…","flag":"🌶️","crumb":"…",
//        "intro":"…","og":"/assets/og/spiciest-chips.png","date":"2026-12-10","draft":false}-->
// followed by the page body HTML (sections inside .cp-body).
//
// key groups the language versions of one page; KEYS maps each key to its English URL.
// The script writes /<lang>/<slug>/index.html, adds hreflang links (en, nl, de, x-default) to every
// version including the English page, and keeps the sitemap entries in sync.
// Drafts (draft: true) are never published; `--preview <dir>` renders every file, drafts included,
// into <dir> for reviewers.
//
// Run it LAST, after the other builders: they rewrite English pages and drop the hreflang block.
// validate_site.py fails if an English page is missing its hreflang links.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bolLink, bolSearchUrl, BOL_REL, DEFAULT_AMAZON_TAG, DAEBAK_LINK, DAEBAK_REL, YUMS_BOX_CSS } from './affiliate_tags.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://worldofchips.com';
const LANGS = ['nl', 'de', 'sv', 'fr', 'es'];
export const KEYS = { hub: '/', spice: '/spiciest-chips/', flavors: '/flavors/', 'nl-country': '/netherlands/', 'de-country': '/germany/', 'sv-country': '/sweden/', 'fr-country': '/france/', 'mx-country': '/mexico/' };
const UI = {
  nl: { home: 'Home', back: '← Terug naar World of Chips', read: 'Deze pagina in het', langs: { en: 'Engels', de: 'Duits', nl: 'Nederlands', sv: 'Zweeds', fr: 'Frans', es: 'Spaans' }, upd: 'Bijgewerkt' },
  de: { home: 'Start', back: '← Zurück zu World of Chips', read: 'Diese Seite auf', langs: { en: 'Englisch', de: 'Deutsch', nl: 'Niederländisch', sv: 'Schwedisch', fr: 'Französisch', es: 'Spanisch' }, upd: 'Aktualisiert' },
  sv: { home: 'Start', back: '← Tillbaka till World of Chips', read: 'Den här sidan på', langs: { en: 'engelska', de: 'tyska', nl: 'nederländska', sv: 'svenska', fr: 'franska', es: 'spanska' }, upd: 'Uppdaterad' },
  es: { home: 'Inicio', back: '← Volver a World of Chips', read: 'Esta página en', langs: { en: 'inglés', de: 'alemán', nl: 'neerlandés', sv: 'sueco', fr: 'francés', es: 'español' }, upd: 'Actualizado el' },
  fr: { home: 'Accueil', back: '← Retour à World of Chips', read: 'Cette page en', langs: { en: 'anglais', de: 'allemand', nl: 'néerlandais', sv: 'suédois', fr: 'français', es: 'espagnol' }, upd: 'Mis à jour le' },
};
const MONTHS = { nl: ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'],
  de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  sv: ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'],
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'] };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmtDate = (d, lang) => { const [y, m, day] = d.split('-').map(Number); return lang === 'de' ? `${day}. ${MONTHS.de[m - 1]} ${y}` : lang === 'es' ? `${day} de ${MONTHS.es[m - 1]} de ${y}` : `${day} ${MONTHS[lang][m - 1]} ${y}`; };

const previewIdx = process.argv.indexOf('--preview');
const PREVIEW = previewIdx > -1 ? path.resolve(process.argv[previewIdx + 1]) : null;

// ---------- read sources ----------
const pages = [];
for (const lang of LANGS) {
  const dir = path.join(ROOT, 'data', 'i18n', lang);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.html')).sort()) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    const m = src.match(/^<!--(\{[\s\S]*?\})-->\n?/);
    if (!m) throw new Error(`${lang}/${f}: missing JSON front matter`);
    const meta = JSON.parse(m[1]);
    if (!KEYS[meta.key]) throw new Error(`${lang}/${f}: unknown key ${meta.key}`);
    pages.push({ ...meta, lang, body: src.slice(m[0].length), url: meta.slug ? `/${lang}/${meta.slug}/` : `/${lang}/` });
  }
}
const live = pages.filter((p) => !p.draft);

// hreflang group for a key: English + every live (or, in preview, every) translation.
function group(key, pool) {
  const g = [['en', KEYS[key]]];
  for (const p of pool.filter((x) => x.key === key)) g.push([p.lang, p.url]);
  return g;
}
const hreflangBlock = (g) => ['<!-- HREFLANG:START -->', ...g.map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${u}">`),
  `<link rel="alternate" hreflang="x-default" href="${SITE}${g[0][1]}">`, '<!-- HREFLANG:END -->'].join('\n');

// Shop buttons in source files:
//   {{amz:ASIN|Label}}  Amazon product link (OneLink sends EU visitors to their own Amazon store)
//   {{bol:Label|search text}}  bol.com search link (Netherlands & Belgium)
function shopButtons(body) {
  return body
    .replace(/\{\{amz:([A-Z0-9]{10})\|([^}]+)\}\}/g, (_, asin, label) =>
      `<a href="https://www.amazon.com/dp/${asin}?tag=${DEFAULT_AMAZON_TAG}" target="_blank" rel="sponsored nofollow noopener" class="buy-btn">${label} &#8594;</a>`)
    .replace(/\{\{bol:([^|}]+)\|([^}]+)\}\}/g, (_, label, q) =>
      `<a href="${bolLink(bolSearchUrl(q), label).replace(/&/g, '&amp;')}" target="_blank" rel="${BOL_REL}" class="buy-btn" data-affiliate="bol">${label} &#8594;</a>`);
}


// ---------- Daebak snack box (above the first shop links) ----------
// Facts from daebak.co (SnackFever product page and FAQ shipping table), checked 2026-12-11:
// SnackFever Original: 8+ items, about 1 kg; $40 one-time, $36 per box on the seasonal plan
// (one box every 3 months). First box usually arrives within 15–20 days. Box shipping rates include
// VAT and customs duties: Netherlands $8.99, Sweden $8.99, France $6.99, Mexico $12.99 (Original).
// Germany is not in Daebak's published shipping table, so the German pages get no block.
const DAEBAK_URL = DAEBAK_LINK.replace('https://daebak.co?', 'https://daebak.co/products/snackfever?');
const DAEBAK = {
  nl: { h: '🇰🇷 Koreaanse snacks per post: Daebak',
    p1: 'SnackFever van Daebak is een verrassingsdoos met snacks uit Koreaanse buurtsupers, ingepakt in Seoul. Eerdere dozen bevatten onder meer Honey Butter Chips, Choco Pie en Pepero. De Original-doos (8+ producten, ongeveer 1 kg) kost $40 als losse doos, of $36 per doos met een abonnement van één doos per seizoen.',
    p2: 'Verzending naar Nederland: $8,99, inclusief btw en invoerrechten, dus niets extra te betalen bij de deur. De eerste doos komt meestal binnen 15 tot 20 dagen.',
    btn: 'Bekijk de Daebak-doos', disc: 'Prijzen en verzending volgens daebak.co, gecontroleerd op 11 december 2026. Affiliatelink: World of Chips kan een commissie ontvangen, zonder extra kosten voor jou.' },
  sv: { h: '🇰🇷 Koreanska snacks på posten: Daebak',
    p1: 'Daebaks SnackFever är en överraskningslåda med snacks från koreanska närbutiker, packad i Seoul. Tidigare lådor har bland annat innehållit Honey Butter Chips, Choco Pie och Pepero. Original-lådan (8+ produkter, cirka 1 kg) kostar 40 USD som engångsköp, eller 36 USD per låda med en låda per säsong.',
    p2: 'Frakt till Sverige: 8,99 USD, med moms och tull inräknade, så inget extra att betala vid leverans. Första lådan kommer oftast inom 15–20 dagar.',
    btn: 'Se Daebak-lådan', disc: 'Priser och frakt enligt daebak.co, kontrollerade 11 december 2026. Affiliatelänk: World of Chips kan få provision, utan extra kostnad för dig.' },
  fr: { h: '🇰🇷 Des snacks coréens par la poste : Daebak',
    p1: 'SnackFever de Daebak est une box surprise de snacks des supérettes coréennes, préparée à Séoul. Les box précédentes contenaient par exemple des Honey Butter Chips, des Choco Pie et des Pepero. La box Original (8 produits ou plus, environ 1 kg) coûte 40 $ à l’unité, ou 36 $ par box avec l’abonnement saisonnier (une box par saison).',
    p2: 'Livraison en France : 6,99 $, TVA et droits de douane compris, donc rien à payer à la livraison. La première box arrive généralement sous 15 à 20 jours.',
    btn: 'Voir la box Daebak', disc: 'Prix et livraison selon daebak.co, vérifiés le 11 décembre 2026. Lien affilié : World of Chips peut toucher une commission, sans surcoût pour vous.' },
  es: { h: '🇰🇷 Botanas coreanas a domicilio: Daebak',
    p1: 'SnackFever de Daebak es una caja sorpresa con botanas de las tiendas de conveniencia de Corea, armada en Seúl. Cajas anteriores trajeron, por ejemplo, Honey Butter Chips, Choco Pie y Pepero. La caja Original (8 productos o más, cerca de 1 kg) cuesta 40 USD como compra única, o 36 USD por caja con la suscripción de temporada (una caja por temporada).',
    p2: 'Envío a México: 12.99 USD, con impuestos y aranceles incluidos, así que no pagas nada extra al recibirla. La primera caja suele llegar en 15 a 20 días.',
    btn: 'Ver la caja Daebak', disc: 'Precios y envío según daebak.co, revisados el 11 de diciembre de 2026. Enlace de afiliado: World of Chips puede recibir una comisión, sin costo extra para ti.' },
};
function daebakBlock(lang) {
  const t = DAEBAK[lang];
  if (!t) return '';
  return `    <aside class="cp-section shop-top yums-top" id="daebak" aria-labelledby="daebak-title">
      <h2 id="daebak-title">${t.h}</h2>
      <p>${t.p1}</p>
      <p>${t.p2}</p>
      <a href="${DAEBAK_URL}" target="_blank" rel="${DAEBAK_REL}" class="buy-btn buy-btn-lg" data-affiliate="daebak">🇰🇷 ${t.btn} &#8594;</a>
      <p class="aff-disc" style="border:none;padding-top:.35rem;margin:.45rem auto 0">${t.disc}</p>
    </aside>
`;
}
// Insert before the section holding the first shop link, so the snack box sits above Amazon/bol.
function withDaebak(body, lang) {
  const box = daebakBlock(lang);
  if (!box) return body;
  const i = body.search(/\{\{(amz|bol):/);
  const at = i > -1 ? body.lastIndexOf('<section', i) : -1;
  if (at < 0) return body + '\n' + box;
  const ls = body.lastIndexOf('\n', at) + 1;
  return body.slice(0, ls) + box + body.slice(ls);
}

// ---------- page shell from a stable guide page ----------
const TEMPLATE = fs.readFileSync(path.join(ROOT, 'chips-around-the-world-classroom', 'index.html'), 'utf8');
// The site-wide newsletter signup (one MailerLite embed per page, checked by validate_site.py).
const NEWSLETTER = TEMPLATE.match(/ *<aside class="nl[^"]*" id="newsletter"[\s\S]*?<\/aside>/)[0];
function render(p, pool) {
  const ui = UI[p.lang];
  const url = SITE + p.url;
  const og = SITE + (p.og || '/assets/og/home.png');
  const g = group(p.key, pool);
  const others = g.filter(([l]) => l !== p.lang);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': `${url}#article`, headline: p.h1, description: p.desc, inLanguage: p.lang, datePublished: p.date, dateModified: p.date,
      mainEntityOfPage: url, image: og, author: { '@type': 'Organization', name: 'World of Chips', url: `${SITE}/` }, publisher: { '@type': 'Organization', name: 'World of Chips', logo: { '@type': 'ImageObject', url: `${SITE}/icon-512.png` } } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: ui.home, item: `${SITE}/${p.lang}/` }, ...(p.slug ? [{ '@type': 'ListItem', position: 2, name: p.crumb || p.h1, item: url }] : [])] },
  ] };
  const head = `<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${url}">
${hreflangBlock(g)}
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:locale" content="${{ nl: 'nl_NL', de: 'de_DE', sv: 'sv_SE', fr: 'fr_FR', es: 'es_MX' }[p.lang]}">
<meta property="og:site_name" content="World of Chips">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${og}">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.desc)}">
<script type="application/ld+json">
${JSON.stringify(ld)}
</script>${DAEBAK[p.lang] ? `\n<style>${YUMS_BOX_CSS}</style>` : ''}`;
  const switcher = others.length ? `<p class="lang-switch">🌐 ${ui.read} ${others.map(([l, u]) => `<a href="${u}" hreflang="${l}" lang="${l}">${ui.langs[l]}</a>`).join(' · ')}</p>` : '';
  const main = `<main>
<article class="country-page active" id="${p.lang}-${p.slug || 'home'}" lang="${p.lang}">
  <div class="cp-hero">
    <a href="/${p.lang}/" class="cp-back">${ui.back}</a>
    <nav class="cp-crumbs" aria-label="Breadcrumb"><a href="/${p.lang}/">${ui.home}</a>${p.slug ? ` › <span>${esc(p.crumb || p.h1)}</span>` : ''}</nav>
    <span class="cp-flag">${p.flag || '🌍'}</span>
    <h1 class="cp-title">${esc(p.h1)}</h1>
    <span class="cp-region">${ui.upd} ${fmtDate(p.date, p.lang)}</span>
    <p class="cp-intro-dark">${esc(p.intro)}</p>
    ${switcher}
  </div>
  <div class="cp-body">
${shopButtons(withDaebak(p.body.trim(), p.lang))}
${NEWSLETTER}
  </div>
</article>
</main>`;
  let html = TEMPLATE.replace('<html lang="en">', `<html lang="${p.lang}">`);
  const a = html.indexOf('<title>');
  const b = html.indexOf('</script>', html.indexOf('application/ld+json', a)) + '</script>'.length;
  html = html.slice(0, a) + head + html.slice(b);
  html = html.replace(/<main>[\s\S]*<\/main>/, main);
  if (p.draft) html = html.replace('<meta name="viewport"', '<meta name="robots" content="noindex">\n<meta name="viewport"');
  return html;
}

// ---------- write pages ----------
if (PREVIEW) {
  for (const p of pages) {
    const out = path.join(PREVIEW, p.url);
    fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(path.join(out, 'index.html'), render(p, pages));
  }
  console.log(`Preview: ${pages.length} pages in ${PREVIEW}`);
  process.exit(0);
}
for (const lang of LANGS) {
  const d = path.join(ROOT, lang);
  if (fs.existsSync(d)) fs.rmSync(d, { recursive: true });
}
for (const p of live) {
  const out = path.join(ROOT, p.url);
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'index.html'), render(p, live));
}

// ---------- hreflang on the English pages ----------
for (const key of Object.keys(KEYS)) {
  const enFile = path.join(ROOT, KEYS[key], 'index.html');
  let h = fs.readFileSync(enFile, 'utf8').replace(/\n?<!-- HREFLANG:START -->[\s\S]*?<!-- HREFLANG:END -->/, '');
  const g = group(key, live);
  if (g.length > 1) h = h.replace(/(<link rel="canonical"[^>]*>)/, `$1\n${hreflangBlock(g)}`);
  fs.writeFileSync(enFile, h);
}

// ---------- sitemap ----------
const smPath = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8').replace(/\s*<url>\s*<loc>https:\/\/worldofchips\.com\/(nl|de|sv|fr|es)\/[^<]*<\/loc>[\s\S]*?<\/url>/g, '');
const entries = live.map((p) => `  <url>\n    <loc>${SITE}${p.url}</loc>\n    <lastmod>${p.date}</lastmod>\n    <changefreq>monthly</changefreq>\n  </url>`).join('\n');
if (entries) sm = sm.replace('</urlset>', `${entries}\n</urlset>`);
fs.writeFileSync(smPath, sm);
console.log(`Built ${live.length} localized pages (${pages.length - live.length} drafts skipped).`);
