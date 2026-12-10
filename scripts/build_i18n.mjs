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
import { bolLink, bolSearchUrl, BOL_REL, DEFAULT_AMAZON_TAG } from './affiliate_tags.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://worldofchips.com';
const LANGS = ['nl', 'de', 'sv', 'fr', 'es'];
export const KEYS = { hub: '/', spice: '/spiciest-chips/', 'nl-country': '/netherlands/', 'de-country': '/germany/', 'sv-country': '/sweden/', 'fr-country': '/france/', 'mx-country': '/mexico/' };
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
</script>`;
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
${shopButtons(p.body.trim())}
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
