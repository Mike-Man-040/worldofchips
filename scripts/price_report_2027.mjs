// /global-chip-price-report-2027/ — standalone 3-tier chip price study.
// Figures are copied from data/price-report-2027/ (prices.csv, findings.md, methodology.md).
// Do not recompute, re-round, or invent a figure that is not in those files.
import fs from 'node:fs';
import path from 'node:path';

const ACCESS = '2026-12-24';
const ACCESS_LABEL = '24 December 2026';
const FX_DATE = '2026-12-23';
const FX_LABEL = '23 December 2026';
const FX_URL = 'https://api.frankfurter.dev/v1/latest?base=EUR';
const CSV_HREF = '/data/price-report-2027/prices.csv';
const PNG_HREF = '/assets/global-chip-price-report-2027.png';

// Published 3-tier basket ranking and brand-tax / wage-share figures from findings.md.
// EUR basket averages appear only where findings.md states them.
const SUMMARY = [
  { rank: 1, country: 'United Kingdom', main: '1.98', store: '0.89', kettle: '2.34', basketUsd: '1.74', basketEur: '1.63', tax: '+121%', wage: '0.99%' },
  { rank: 2, country: 'United States', main: '1.98', store: '0.99', kettle: '2.11', basketUsd: '1.69', basketEur: '1.59', tax: '+100%', wage: '0.82%' },
  { rank: 3, country: 'Australia', main: '1.91', store: '1.11', kettle: '1.89', basketUsd: '1.64', basketEur: '1.53', tax: '+72%', wage: '0.84%' },
  { rank: 4, country: 'Japan', main: '1.59', store: '1.06', kettle: '1.86', basketUsd: '1.50', basketEur: null, tax: '+51%', wage: '1.76%' },
  { rank: 5, country: 'Germany', main: '1.42', store: '0.58', kettle: '2.22', basketUsd: '1.40', basketEur: null, tax: '+143%', wage: '0.64%' },
  { rank: 6, country: 'Spain', main: '1.26', store: '0.89', kettle: '1.92', basketUsd: '1.36', basketEur: null, tax: '+41%', wage: '1.25%' },
  { rank: 7, country: 'Netherlands', main: '1.17', store: '0.41', kettle: '1.88', basketUsd: '1.16', basketEur: null, tax: '+183%', wage: '0.65%' },
  { rank: 8, country: 'Italy', main: '1.29', store: '0.69', kettle: '1.40', basketUsd: '1.13', basketEur: null, tax: '+86%', wage: '0.94%' },
  { rank: 9, country: 'France', main: '1.18', store: '0.70', kettle: '1.46', basketUsd: '1.11', basketEur: '1.04', tax: '+69%', wage: '0.89%' },
  { rank: 10, country: 'Canada', main: '1.21', store: '0.55', kettle: '1.31', basketUsd: '1.02', basketEur: '0.96', tax: '+120%', wage: '0.69%' },
  { rank: 11, country: 'Sweden', main: '0.97', store: '0.86', kettle: '1.10', basketUsd: '0.97', basketEur: '0.91', tax: '+12%', wage: '0.57%' },
];

const WAGES = [
  ['United States', 'USD 62,608', 'USD 240.80', 'Median gross', 'U.S. BLS ($1,204/wk full-time median, 2025)'],
  ['United Kingdom', 'GBP 40,911', 'GBP 157.35', 'Median gross', 'ONS ASHE (full-time median, 2026)'],
  ['Canada', 'CAD 65,618', 'CAD 252.38', 'Median gross', 'Statistics Canada (C$33.65/h median × 37.5h FTE, 2026)'],
  ['Australia', 'AUD 90,500', 'AUD 348.08', 'Median gross', 'ABS (full-time median, 2025)'],
  ['Germany', 'EUR 53,900', 'EUR 207.31', 'Median gross', 'Destatis (full-time gross median, 2026)'],
  ['France', 'EUR 32,200', 'EUR 123.85', 'Median gross', 'INSEE (gross FTE median; net FTE median €2,238/mo, Insee Première n°2132)'],
  ['Netherlands', 'EUR 43,500', 'EUR 167.31', 'Median gross', 'Statistics Netherlands / CBS (gross median, 2026)'],
  ['Sweden', 'SEK 459,600', 'SEK 1,767.69', 'Median gross', 'Statistics Sweden / SCB (38,300 SEK/mo medianlön, 2025)'],
  ['Spain', 'EUR 24,497', 'EUR 94.22', 'Median gross', 'INE EAES 2024 definitive (salario mediano)'],
  ['Italy', 'EUR 33,500', 'EUR 128.85', 'Average gross (labelled)', 'ISTAT / Eurostat (FTE gross average, 2026 — labelled because no comparable annual national median is published)'],
  ['Japan', 'JPY 3,800,000', 'JPY 14,615', 'Median gross', 'Japan National Tax Agency (gross annual median, 2026)'],
];

const FX = [
  ['EUR', '1.0000', '0.9365'],
  ['USD', '1.0678', '1.0000'],
  ['GBP', '0.8367', '0.7836'],
  ['CAD', '1.5356', '1.4381'],
  ['AUD', '1.6437', '1.5393'],
  ['SEK', '11.2235', '10.5109'],
  ['JPY', '172.7300', '161.7625'],
];

function parseCsv(text) {
  const rows = [];
  let i = 0, field = '', row = [], inQ = false;
  while (i < text.length) {
    const c = text[i];
    if (inQ) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i += 2; continue; }
        inQ = false; i += 1; continue;
      }
      field += c; i += 1; continue;
    }
    if (c === '"') { inQ = true; i += 1; continue; }
    if (c === ',') { row.push(field); field = ''; i += 1; continue; }
    if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i += 1;
      row.push(field); field = '';
      if (row.some((x) => x !== '')) rows.push(row);
      row = []; i += 1; continue;
    }
    field += c; i += 1;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  const header = rows[0];
  return rows.slice(1).map((r) => Object.fromEntries(header.map((h, idx) => [h, r[idx] ?? ''])));
}

function money(sym, n) { return `${sym}${n}`; }

export default function priceReportPage({ esc, ROOT }) {
  const csvPath = path.join(ROOT, 'data', 'price-report-2027', 'prices.csv');
  const rows = parseCsv(fs.readFileSync(csvPath, 'utf8'));
  if (rows.length !== 33) throw new Error(`price report: expected 33 price rows, found ${rows.length}`);
  for (const r of rows) {
    for (const k of ['country', 'tier', 'product', 'source1_url', 'source2_url', 'access_date', 'fx_date', 'price_per_100g_usd', 'price_per_100g_eur']) {
      if (!r[k]) throw new Error(`price report: missing ${k} on ${r.country} ${r.tier}`);
    }
    if (r.access_date !== ACCESS) throw new Error(`price report: access_date ${r.access_date}`);
    if (r.fx_date !== FX_DATE) throw new Error(`price report: fx_date ${r.fx_date}`);
  }
  const byCountry = Object.fromEntries(SUMMARY.map((s) => [s.country, { ...s, tiers: {} }]));
  for (const r of rows) {
    if (!byCountry[r.country]) throw new Error(`price report: unexpected country ${r.country}`);
    byCountry[r.country].tiers[r.tier] = r;
  }
  for (const s of SUMMARY) {
    const t = byCountry[s.country].tiers;
    if (!t.Mainstream || !t['Store-brand'] || !t['Premium/Kettle']) throw new Error(`price report: missing tier for ${s.country}`);
    if (t.Mainstream.price_per_100g_usd !== s.main) throw new Error(`price report: ${s.country} mainstream USD ${t.Mainstream.price_per_100g_usd} != findings ${s.main}`);
    if (t['Store-brand'].price_per_100g_usd !== s.store) throw new Error(`price report: ${s.country} store USD mismatch`);
    if (t['Premium/Kettle'].price_per_100g_usd !== s.kettle) throw new Error(`price report: ${s.country} kettle USD mismatch`);
    if (t.Mainstream.pct_of_median_daily_wage !== s.wage) throw new Error(`price report: ${s.country} wage share mismatch`);
  }

  const srcA = (url, label) => `<a href="${esc(url)}" target="_blank" rel="nofollow noopener">${esc(label)}</a>`;
  const priceCell = (usd, eur) => `<span class="pr-usd">${money('$', usd)}</span><span class="pr-eur" hidden>${money('€', eur)}</span>`;

  const kpi = `
    <section class="cp-section" id="kpis">
      <h2>Key figures</h2>
      <div class="pr-kpis">
        <div class="pr-kpi"><div class="pr-kpi-label">Most expensive basket</div><div class="pr-kpi-value">United Kingdom</div><div class="pr-kpi-sub">${priceCell('1.74', '1.63')} per 100g</div></div>
        <div class="pr-kpi"><div class="pr-kpi-label">Cheapest basket</div><div class="pr-kpi-value">Sweden</div><div class="pr-kpi-sub">${priceCell('0.97', '0.91')} per 100g</div></div>
        <div class="pr-kpi"><div class="pr-kpi-label">Biggest brand tax</div><div class="pr-kpi-value">Netherlands +183%</div><div class="pr-kpi-sub">Mainstream vs store brand; kettle +355%</div></div>
        <div class="pr-kpi"><div class="pr-kpi-label">Least affordable by wage</div><div class="pr-kpi-value">Japan 1.76%</div><div class="pr-kpi-sub">of a median daily wage for 100g of Calbee</div></div>
      </div>
      <p class="pr-toggles" role="group" aria-label="Currency">
        <button type="button" class="filter-btn active" data-ccy="usd">USD</button>
        <button type="button" class="filter-btn" data-ccy="eur">EUR</button>
      </p>
      <p class="sb-muted">FX: European Central Bank euro reference rates via Frankfurter, ${FX_LABEL}. The UK and Sweden basket cards switch to the euro figures published in the findings. The country table keeps the published USD basket ranking.</p>
    </section>`;

  const maxUsd = Math.max(...rows.map((r) => Number(r.price_per_100g_usd)));
  const ladder = SUMMARY.map((s) => {
    const t = byCountry[s.country].tiers;
    const pts = [
      ['store', t['Store-brand']],
      ['main', t.Mainstream],
      ['kettle', t['Premium/Kettle']],
    ];
    const dots = pts.map(([k, r]) => {
      const leftUsd = (Number(r.price_per_100g_usd) / maxUsd) * 100;
      return `<span class="pr-dot pr-dot-${k}" data-usd="${esc(r.price_per_100g_usd)}" data-eur="${esc(r.price_per_100g_eur)}" style="left:${leftUsd}%" title="${esc(r.tier)} ${money('$', r.price_per_100g_usd)}"></span>`;
    }).join('');
    const store = t['Store-brand'], kettle = t['Premium/Kettle'];
    const lineLeft = (Number(store.price_per_100g_usd) / maxUsd) * 100;
    const lineWidth = ((Number(kettle.price_per_100g_usd) - Number(store.price_per_100g_usd)) / maxUsd) * 100;
    return `<div class="pr-ladder-row" data-country="${esc(s.country)}">
        <span class="pr-ladder-name">${esc(s.country)}</span>
        <span class="pr-ladder-track"><span class="pr-ladder-line" style="left:${lineLeft}%;width:${Math.max(lineWidth, 0)}%"></span>${dots}</span>
        <span class="pr-ladder-vals">${priceCell(store.price_per_100g_usd, store.price_per_100g_eur)} → ${priceCell(t.Mainstream.price_per_100g_usd, t.Mainstream.price_per_100g_eur)} → ${priceCell(kettle.price_per_100g_usd, kettle.price_per_100g_eur)}</span>
      </div>`;
  }).join('\n      ');

  const findings = `
    <section class="cp-section" id="findings">
      <h2>Headline findings</h2>
      <ol class="pr-findings">
        <li><strong>The UK and US tie for the world&#8217;s priciest mainstream chips ($1.98/100g) — more than double Sweden ($0.97/100g).</strong> Across the full 3-tier basket, the United Kingdom is the most expensive chip market ($1.74 / €1.63 per 100g), ahead of the United States ($1.69 / €1.59) and Australia ($1.64 / €1.53). Sweden is the cheapest overall ($0.97 / €0.91 per 100g), followed by Canada ($1.02 / €0.96) and France ($1.11 / €1.04). In the mainstream tier alone, a 100g serving of Walkers Ready Salted in the UK ($1.98) or Lay&#8217;s Classic in the US ($1.98) costs 104% more than Estrella Lättsaltade in Sweden ($0.97).</li>
        <li><strong>The &#8220;Brand Tax&#8221; swings from +12% in Sweden to +183% in the Netherlands.</strong> Dutch store-brand plain chips (Albert Heijn &amp; Jumbo) average €0.39 / $0.41 per 100g. Lay&#8217;s Naturel (€1.10 / $1.17) carries a +183% brand tax, and Kettle Sea Salt (€1.76 / $1.88) carries a +355% markup (4.55× the store brand). In Germany, store brands (ja! &amp; GUT&amp;GÜNSTIG, €0.55 / $0.58 per 100g) undercut funny-frisch Chipsfrisch by 143% and funny-frisch Kessel Chips by 281%. UK and Canada shoppers pay a +121% and +120% brand tax. In Sweden, Estrella costs only +12% more than ICA Basic/Garant, and skin-on Svenska LantChips cost +27% more than store brand.</li>
        <li><strong>Wage-adjusted affordability flips the map: Japan and Spain feel the steepest pinch.</strong> Japan is the least affordable market: 100g of mainstream Calbee Usu-shio takes 1.76% of a median daily wage (and 2.06% for Koikeya Pride Potato) — more than 3× Sweden&#8217;s 0.57% and more than 2× the US&#8217;s 0.82%. Spain ranks #2 least affordable: 100g of Lay&#8217;s Al Punto de Sal takes 1.25% of a Spanish median daily wage, and Lay&#8217;s Gourmet takes 1.91%. Sweden (0.57% mainstream / 0.58% basket) and Canada (0.69% mainstream / 0.58% basket) are the most affordable relative to local earnings.</li>
        <li><strong>The 5× pack-size divide: Japan&#8217;s 55g bag vs Sweden&#8217;s 275g bag.</strong> Smallest mainstream packs: Japan 55g (Calbee Usu-shio), France 135g (Lay&#8217;s Nature), Germany/Spain/UK 150g. Largest: Sweden 275g (Estrella), Canada 235g (Lay&#8217;s Classic), US 226.8g (8 oz Lay&#8217;s Classic). Japan&#8217;s mainstream unit price ($1.59/100g) exceeds Canada&#8217;s ($1.21), France&#8217;s ($1.18) and Sweden&#8217;s ($0.97).</li>
        <li><strong>The US–Canada border gap: exact same brands, ~39% cheaper in Canada.</strong> Lay&#8217;s Classic is $1.21/100g in Canada (235g bag averaging C$4.08) vs $1.98/100g in the US (8 oz / 226.8g bag averaging $4.49) — 39% cheaper in Canada. Kettle Brand Sea Salt is $1.31/100g in Canada vs $2.11/100g in the US — 38% cheaper in Canada. Store brands are $0.55/100g in Canada vs $0.99/100g in the US — 44% cheaper in Canada.</li>
        <li><strong>Australia&#8217;s high-low supermarket cycle inverts the kettle premium.</strong> Australia has the highest store-brand chip price in the study ($1.11/100g, A$3.00 for 175g at both Coles and Woolworths) and a steep A$5.00 regular shelf price on Smith&#8217;s 170g ($1.91/100g). Woolworths&#8217; permanent &#8220;Lower Shelf Price&#8221; cut on Kettle Sea Salt 165g (from A$6.00 to A$3.60) pulls Australia&#8217;s two-grocer kettle average ($1.89/100g) 1% below its regular mainstream shelf price ($1.91/100g), the only price inversion in the 11-country dataset.</li>
        <li><strong>The UK&#8217;s 20% &#8220;crisp VAT&#8221; helps push British kettle chips to the #1 highest price ($2.34/100g).</strong> Continental European markets tax potato chips at reduced food VAT rates (5.5% in France, 7% in Germany, 9% in the Netherlands, 10% in Spain and Italy, 12% in Sweden). The UK applies its full 20% standard VAT rate to potato crisps. UK kettle crisps are $2.34 / €2.19 per 100g, the priciest in the study.</li>
      </ol>
    </section>`;

  const usdRank = SUMMARY.map((s) => s.country);
  const wageRank = [...SUMMARY].sort((a, b) => Number(b.wage.replace('%', '')) - Number(a.wage.replace('%', '')));
  const rankList = (items, kind) => items.map((s, i) => {
    const row = typeof s === 'string' ? SUMMARY.find((x) => x.country === s) : s;
    const val = kind === 'usd' ? money('$', row.basketUsd) : esc(row.wage);
    return `<li data-country="${esc(row.country)}"><span class="pr-rank">${i + 1}</span> ${esc(row.country)} <strong>${val}</strong>${row.country === 'Italy' ? ' <span class="sb-muted">(average wage, labelled)</span>' : ''}</li>`;
  }).join('\n        ');

  const tableRows = SUMMARY.map((s) => {
    const t = byCountry[s.country].tiers;
    const m = t.Mainstream, st = t['Store-brand'], k = t['Premium/Kettle'];
    const basketEur = money('$', s.basketUsd);
    const detail = [m, st, k].map((r) => `<div class="pr-detail">
          <p><strong>${esc(r.tier)}:</strong> ${esc(r.product)} · ${esc(r.pack_size)} · ${esc(r.currency)} ${esc(r.local_price)} · ${esc(r.price_per_100g_local)} ${esc(r.currency)}/100g · ${priceCell(r.price_per_100g_usd, r.price_per_100g_eur)}/100g · ${esc(r.pct_of_median_daily_wage)} of daily wage${r.wage_metric_type === 'average_gross_labelled' ? ' (average gross, labelled)' : ''}</p>
          <p class="sb-sources">Accessed ${esc(r.access_date)}. ${srcA(r.source1_url, r.source1_retailer)} (${esc(r.currency)} ${esc(r.source1_price_local)} / ${esc(r.source1_pack_g)}g) · ${srcA(r.source2_url, r.source2_retailer)} (${esc(r.currency)} ${esc(r.source2_price_local)} / ${esc(r.source2_pack_g)}g)</p>
          <p class="sb-muted">${esc(r.notes)}</p>
        </div>`).join('');
    return `<tr data-country="${esc(s.country)}" data-basket="${esc(s.basketUsd)}" data-wage="${esc(s.wage.replace('%', ''))}" data-tax="${esc(s.tax.replace(/[+%]/g, ''))}">
        <th scope="row"><button type="button" class="pr-expand" aria-expanded="false">${esc(s.country)}</button></th>
        <td>${priceCell(m.price_per_100g_usd, m.price_per_100g_eur)}<br><span class="sb-muted">${esc(m.pack_size)}</span></td>
        <td>${priceCell(st.price_per_100g_usd, st.price_per_100g_eur)}</td>
        <td>${priceCell(k.price_per_100g_usd, k.price_per_100g_eur)}</td>
        <td>${basketEur}</td>
        <td>${esc(s.tax)}</td>
        <td>${esc(s.wage)}${s.country === 'Italy' ? '*' : ''}</td>
      </tr>
      <tr class="pr-drawer" hidden data-country="${esc(s.country)}"><td colspan="7">${detail}</td></tr>`;
  }).join('\n        ');

  const sourceRows = rows.map((r) => `<tr>
        <th scope="row">${esc(r.country)}</th>
        <td>${esc(r.tier)}</td>
        <td>${esc(r.product)}</td>
        <td>${esc(r.pack_size)}</td>
        <td>${esc(r.currency)} ${esc(r.local_price)}</td>
        <td>${priceCell(r.price_per_100g_usd, r.price_per_100g_eur)}</td>
        <td>${srcA(r.source1_url, r.source1_retailer)}<br>${srcA(r.source2_url, r.source2_retailer)}<br><span class="sb-muted">Accessed ${esc(r.access_date)}</span></td>
      </tr>`).join('\n        ');

  const body = `
    <style>
    .pr-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:.8rem;margin:1rem 0}
    .pr-kpi{background:var(--paper);border:1px solid var(--light-border);border-radius:12px;padding:.9rem 1rem}
    .pr-kpi-label{font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}
    .pr-kpi-value{font-family:'Playfair Display',serif;font-size:1.2rem;color:var(--brown);margin:.25rem 0}
    .pr-kpi-sub{font-size:.85rem}
    .pr-toggles,.pr-filters{display:flex;flex-wrap:wrap;gap:.5rem;margin:.8rem 0}
    .pr-findings{margin:.6rem 0 0 1.2rem}
    .pr-findings li{background:var(--paper);border:1px solid var(--light-border);border-radius:12px;padding:.9rem 1rem;margin:0 0 .8rem;list-style:decimal}
    .pr-ladder-row{display:grid;grid-template-columns:9.5rem 1fr 14rem;gap:.6rem;align-items:center;margin:.45rem 0}
    .pr-ladder-name{font-size:.85rem;font-weight:700;color:var(--brown)}
    .pr-ladder-track{position:relative;height:1.3rem;background:var(--light-border);border-radius:999px}
    .pr-ladder-line{position:absolute;top:50%;height:3px;background:var(--brown);transform:translateY(-50%)}
    .pr-dot{position:absolute;top:50%;width:.85rem;height:.85rem;border-radius:50%;transform:translate(-50%,-50%);border:2px solid #fff}
    .pr-dot-store{background:#4A8C5C}.pr-dot-main{background:#C48A20}.pr-dot-kettle{background:#D44B2C}
    .pr-ladder-vals{font-size:.78rem}
    .pr-legend span{display:inline-flex;align-items:center;gap:.3rem;margin-right:.8rem;font-size:.8rem}
    .pr-legend i{width:.7rem;height:.7rem;border-radius:50%;display:inline-block}
    .pr-ranks{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
    .pr-ranks ol{margin:0;padding:0;list-style:none}
    .pr-ranks li{display:flex;gap:.5rem;align-items:baseline;padding:.35rem 0;border-bottom:1px solid var(--light-border);font-size:.9rem}
    .pr-rank{width:1.4rem;color:var(--muted);font-weight:700}
    .pr-expand{background:none;border:0;color:#1A4570;font:inherit;font-weight:700;cursor:pointer;padding:0;text-align:left}
    .pr-detail{margin:.4rem 0 .8rem}
    .pr-filters input{min-height:40px;border:1px solid var(--light-border);border-radius:999px;padding:.4rem .8rem;font:inherit;background:#fff}
    .pr-panel{margin-top:1rem;background:var(--paper);border:1px solid var(--light-border);border-radius:12px;padding:1rem 1.1rem;scroll-margin-top:5.5rem}
    .pr-panel .sb-sources,.pr-panel p{overflow-wrap:anywhere}
    .pr-cite{background:var(--paper);border:1px solid var(--light-border);border-radius:12px;padding:1rem 1.1rem}
    @media(max-width:820px){.pr-ladder-row,.pr-ranks{grid-template-columns:1fr}.pr-ladder-vals{font-size:.8rem}}
    </style>
    ${kpi}
    <section class="cp-section" id="ladder">
      <h2>The 3-tier price ladder</h2>
      <p>Each row runs from store-brand to mainstream to premium/kettle, per 100g. The Netherlands ($0.41 → $1.88) and Germany ($0.58 → $2.22) show a wide spread; Sweden ($0.86 → $1.10) is tightly bunched.</p>
      <p class="pr-legend"><span><i style="background:#4A8C5C"></i> Store-brand</span><span><i style="background:#C48A20"></i> Mainstream</span><span><i style="background:#D44B2C"></i> Premium/Kettle</span></p>
      <div id="prLadder">${ladder}</div>
      <p style="margin-top:1rem"><a href="${PNG_HREF}" download>Download the ladder chart (PNG)</a></p>
      <p><a href="${PNG_HREF}"><img src="${PNG_HREF}" alt="Global Chip Price Report 2027: store-brand, mainstream and kettle chip prices per 100g in 11 countries" width="1200" height="780" loading="lazy" style="max-width:100%;height:auto;border-radius:12px;border:1px solid var(--light-border)"></a></p>
    </section>
    ${findings}
    <section class="cp-section" id="affordability">
      <h2>Nominal price vs wage share</h2>
      <p>Japan is #4 by USD basket price and #1 least affordable by wage share. High-wage US, Australia and Germany sit in the cheaper half of the wage ranking.</p>
      <p class="pr-toggles" role="group" aria-label="Ranking">
        <button type="button" class="filter-btn active" data-rank="usd">Cheapest in USD</button>
        <button type="button" class="filter-btn" data-rank="wage">Most affordable by median daily wage</button>
      </p>
      <div class="pr-ranks">
        <div>
          <h3>3-tier basket, USD per 100g</h3>
          <ol id="prRankUsd">${rankList(usdRank, 'usd')}</ol>
        </div>
        <div>
          <h3>Mainstream share of daily wage</h3>
          <ol id="prRankWage">${rankList([...SUMMARY].sort((a, b) => Number(a.wage.replace('%', '')) - Number(b.wage.replace('%', ''))), 'wage')}</ol>
        </div>
      </div>
      <p class="sb-muted">Italy&#8217;s wage share uses an ISTAT/Eurostat full-time-adjusted gross average, labelled because no comparable annual national median is published. Canada&#8217;s published basket wage share is 0.58%; the mainstream figure is 0.69%.</p>
    </section>
    <section class="cp-section" id="table">
      <h2>Country table</h2>
      <p>Sort or filter the 11 verified markets. Open a country to see product names, local prices and both retailer sources, accessed ${ACCESS_LABEL}.</p>
      <p class="pr-filters">
        <label>Filter <input id="prFilter" type="search" placeholder="Country" aria-label="Filter countries"></label>
        <button type="button" class="filter-btn" data-sort="basket">Sort by basket</button>
        <button type="button" class="filter-btn" data-sort="wage">Sort by wage share</button>
        <button type="button" class="filter-btn" data-sort="tax">Sort by brand tax</button>
        <button type="button" class="filter-btn" data-sort="country">Sort by country</button>
      </p>
      <div class="sb-table-wrap">
      <table class="sb-table" id="prTable">
        <thead><tr><th scope="col">Country</th><th scope="col">Mainstream /100g &amp; pack</th><th scope="col">Store-brand /100g</th><th scope="col">Premium/Kettle /100g</th><th scope="col">3-tier basket avg (USD)</th><th scope="col">Brand tax</th><th scope="col">Mainstream % of daily wage</th></tr></thead>
        <tbody>
        ${tableRows}
        </tbody>
      </table>
      </div>
      <p class="sb-muted">Swipe the table sideways on a small screen to see basket, brand tax and wage share. * Italy wage share uses ISTAT/Eurostat full-time-adjusted gross average (labelled in prices.csv), as no comparable annual national median is published. Brand-tax and basket figures are the published USD values in the study findings. The currency toggle switches the per-100g tier prices, which are published in both USD and EUR.</p>
      <p><a href="${CSV_HREF}" download="prices.csv">Download prices.csv</a> — 33 product rows and 66 retailer price observations, two retailer URLs per row, access date ${ACCESS}.</p>
      <div id="prPanel" class="pr-panel" hidden></div>
    </section>
    <section class="cp-section" id="sources-table">
      <h2>Every price row and its two sources</h2>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Country</th><th scope="col">Tier</th><th scope="col">Product</th><th scope="col">Pack</th><th scope="col">Local price</th><th scope="col">Per 100g</th><th scope="col">Two retailer sources</th></tr></thead>
        <tbody>
        ${sourceRows}
        </tbody>
      </table>
      </div>
    </section>
    <section class="cp-section" id="method">
      <h2>Methodology, sources and dropped markets</h2>
      <p>Access date: ${ACCESS_LABEL}. FX reference date and source: ${FX_LABEL}, European Central Bank (ECB) euro reference rates via Frankfurter API (${srcA(FX_URL, 'api.frankfurter.dev')}). Scope: 11 verified countries × 3 comparable plain/salted potato chip tiers = 33 product benchmarks backed by 66 verified retail price observations (2 current retailer sources per item).</p>
      <p>This study is an independent dataset. It does not alter, replace or contradict any published <a href="/pringles-index/">Pringles Index</a> figure. The Pringles Index tracks a single brand of stacked potato crisps across 30 markets; this report compares a 3-tier sliced potato chip basket across 11 countries.</p>
      <h3>The 3-tier basket</h3>
      <ol class="sb-list">
        <li><strong>Mainstream:</strong> the market&#8217;s leading plain or lightly salted sliced potato chip in its standard grocery pack.</li>
        <li><strong>Store-brand:</strong> plain or salted sliced potato chips from two distinct major national supermarket chains&#8217; own brands.</li>
        <li><strong>Premium / kettle-cooked:</strong> a leading kettle-cooked, skin-on or gourmet plain/sea-salt potato chip.</li>
      </ol>
      <h3>Verification and pricing rules</h3>
      <ul class="sb-list">
        <li>Every benchmark row is verified against two distinct current retailer or supermarket-tracker sources, each with its full URL and access date ${ACCESS}.</li>
        <li>Regular (non-promotional, non-loyalty-card) shelf prices are used wherever both regular and promotional prices are displayed. Permanent everyday shelf-price reductions are recorded at the current everyday shelf tag and noted.</li>
        <li>Each observation is normalised to local currency per 100g first: <code>source_price_per_100g = (source_price / source_pack_grams) × 100</code>, then <code>price_per_100g_local = (source1_price_per_100g + source2_price_per_100g) / 2</code>.</li>
        <li>Shelf prices follow local retail convention: tax-inclusive in Europe, the UK, Australia and Japan, and tax-exclusive in the United States and Canada.</li>
        <li>No prices were estimated or extrapolated.</li>
      </ul>
      <h3>Foreign exchange</h3>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Currency</th><th scope="col">Units per 1 EUR</th><th scope="col">Implied units per 1 USD</th></tr></thead>
        <tbody>
          ${FX.map(([c, eur, usd]) => `<tr><th scope="row">${c}</th><td>${eur}</td><td>${usd}</td></tr>`).join('\n          ')}
        </tbody>
      </table>
      </div>
      <h3>Wage-share metric</h3>
      <p><code>pct_of_median_daily_wage = (price_per_100g_local / median_daily_gross_wage_local) × 100</code>. Annual gross wages from each country&#8217;s official statistical agency are divided by 260 working days.</p>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Country</th><th scope="col">Annual gross wage</th><th scope="col">Daily gross wage (÷260)</th><th scope="col">Metric type</th><th scope="col">Official source</th></tr></thead>
        <tbody>
          ${WAGES.map((w) => `<tr><th scope="row">${esc(w[0])}</th><td>${esc(w[1])}</td><td>${esc(w[2])}</td><td>${esc(w[3])}</td><td>${esc(w[4])}</td></tr>`).join('\n          ')}
        </tbody>
      </table>
      </div>
      <p class="sb-muted">Because ISTAT/Eurostat publishes a full-time-adjusted gross average rather than a comparable national annual median, Italy&#8217;s wage denominator is labelled average_gross_labelled in prices.csv. Averages exceed medians by roughly 10%–15%, so Italy&#8217;s true median wage share is slightly higher (less affordable) than the 0.94% mainstream figure shown.</p>
      <h3>Countries dropped</h3>
      <ol class="sb-list">
        <li><strong>Mexico:</strong> Mainstream (Sabritas Original 160g at Soriana MXN 54.90 and Chedraui/Rappi MXN 45.00) and Premium (Kettle 212g at Walmart MX MXN 90.00 and Rappi MXN 94.00) were located, but Walmart.com.mx and Bodega Aurrera blocked automated verification (HTTP 403) for the store-brand plain salted tier (Great Value Saladas 160g).</li>
        <li><strong>India:</strong> Mainstream (Lay&#8217;s Classic Salted 48g at ₹20 MRP on BigBasket &amp; Zepto) and Premium (Kettle Studio 125g at ₹99 Blinkit &amp; ₹94.05 BigBasket) were verified, but Indian grocery retail does not have a comparable two-retailer supermarket own-brand plain salted potato chip tier.</li>
        <li><strong>Brazil:</strong> Mainstream (Lay&#8217;s Clássica 70g at R$10.89 Carrefour &amp; R$9.99 Mercado Valqueire) was verified, but supermarket private labels predominantly sell batata palha rather than sliced plain potato chips, and two-source kettle-cooked plain salted verification was unavailable.</li>
        <li><strong>South Africa:</strong> Mainstream (Lay&#8217;s Salted 120g at R24.88 Pick n Pay, R24.99 Checkers &amp; Woolworths) was verified, but Woolworths timed out and store-brand plain salted sliced chips lacked two verified current online retailer URLs.</li>
        <li><strong>South Korea:</strong> Mainstream (Orion Poca Chip Original 66g) and one private-label item (Emart No Brand 110g at ₩980 on SSG.com) were found, but major Korean grocers gate live single-pack prices behind JS/login walls and lack a comparable two-source plain salted kettle tier.</li>
      </ol>
    </section>
    <section class="cp-section" id="cite">
      <h2>Cite this data</h2>
      <div class="pr-cite">
        <p><code>World of Chips, Global Chip Price Report 2027, accessed 24 December 2026, https://worldofchips.com/global-chip-price-report-2027/</code></p>
        <p>Press contact: Michael van der Looij, <a href="mailto:michaelvdlooij@gmail.com">michaelvdlooij@gmail.com</a>.</p>
        <ul class="sb-list">
          <li><a href="${CSV_HREF}" download="prices.csv">prices.csv</a> — full dataset with both retailer URLs</li>
          <li><a href="${PNG_HREF}" download>Ladder chart (PNG)</a></li>
        </ul>
        <p>Journalists may reuse the chart and table with a link back to this page.</p>
        <pre id="prEmbed" style="white-space:pre-wrap;word-break:break-all;background:#fff;border:1px solid var(--light-border);border-radius:12px;padding:.8rem;font-size:.75rem">&lt;a href=&quot;https://worldofchips.com/global-chip-price-report-2027/&quot;&gt;&lt;img src=&quot;https://worldofchips.com/assets/global-chip-price-report-2027.png&quot; alt=&quot;Global Chip Price Report 2027 price ladder&quot; width=&quot;1200&quot; height=&quot;780&quot; style=&quot;max-width:100%;height:auto&quot;&gt;&lt;/a&gt;</pre>
        <p><button type="button" class="filter-btn" id="prCopy">Copy embed code</button></p>
      </div>
    </section>`;

  const script = `(function(){
var ccy='usd';
function applyCcy(){
  document.querySelectorAll('.pr-usd').forEach(function(el){el.hidden=ccy!=='usd';});
  document.querySelectorAll('.pr-eur').forEach(function(el){el.hidden=ccy!=='eur';});
  document.querySelectorAll('[data-ccy]').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-ccy')===ccy);});
  var max=0;
  document.querySelectorAll('.pr-dot').forEach(function(d){var v=parseFloat(d.getAttribute(ccy==='usd'?'data-usd':'data-eur'));if(v>max)max=v;});
  document.querySelectorAll('.pr-ladder-row').forEach(function(row){
    var dots=[].slice.call(row.querySelectorAll('.pr-dot'));
    var vals=dots.map(function(d){return parseFloat(d.getAttribute(ccy==='usd'?'data-usd':'data-eur'));});
    dots.forEach(function(d,i){d.style.left=((vals[i]/max)*100)+'%';});
    var line=row.querySelector('.pr-ladder-line');
    var lo=Math.min.apply(null,vals),hi=Math.max.apply(null,vals);
    line.style.left=((lo/max)*100)+'%';
    line.style.width=(((hi-lo)/max)*100)+'%';
  });
}
document.querySelectorAll('[data-ccy]').forEach(function(b){b.addEventListener('click',function(){ccy=b.getAttribute('data-ccy');applyCcy();});});
document.querySelectorAll('[data-rank]').forEach(function(b){b.addEventListener('click',function(){
  document.querySelectorAll('[data-rank]').forEach(function(x){x.classList.toggle('active',x===b);});
  var wage=b.getAttribute('data-rank')==='wage';
  document.getElementById('prRankUsd').parentNode.style.outline=wage?'none':'2px solid var(--gold)';
  document.getElementById('prRankWage').parentNode.style.outline=wage?'2px solid var(--gold)':'none';
});});
document.querySelectorAll('.pr-expand').forEach(function(btn){btn.addEventListener('click',function(){
  var row=btn.closest('tr');var drawer=row.nextElementSibling;var open=btn.getAttribute('aria-expanded')==='true';
  document.querySelectorAll('.pr-expand').forEach(function(b){b.setAttribute('aria-expanded','false');});
  var panel=document.getElementById('prPanel');
  if(open){panel.hidden=true;panel.innerHTML='';return;}
  btn.setAttribute('aria-expanded','true');
  panel.innerHTML='<h3>'+btn.textContent+'</h3>'+drawer.querySelector('td').innerHTML;
  panel.hidden=false;
  panel.scrollIntoView({block:'nearest'});
});});
var filter=document.getElementById('prFilter');
function applyFilter(){
  var q=(filter.value||'').toLowerCase();
  document.querySelectorAll('#prTable tbody tr[data-country]').forEach(function(tr){
    if(tr.classList.contains('pr-drawer'))return;
    var show=!q||tr.getAttribute('data-country').toLowerCase().indexOf(q)>-1;
    tr.hidden=!show;var drawer=tr.nextElementSibling;if(drawer&&drawer.classList.contains('pr-drawer')&&!show)drawer.hidden=true;
  });
}
filter.addEventListener('input',applyFilter);
document.querySelectorAll('[data-sort]').forEach(function(b){b.addEventListener('click',function(){
  var key=b.getAttribute('data-sort');var tb=document.querySelector('#prTable tbody');
  var pairs=[].slice.call(tb.querySelectorAll('tr[data-country]')).filter(function(tr){return !tr.classList.contains('pr-drawer');}).map(function(tr){return [tr,tr.nextElementSibling];});
  pairs.sort(function(a,c){
    if(key==='country')return a[0].getAttribute('data-country').localeCompare(c[0].getAttribute('data-country'));
    return parseFloat(c[0].getAttribute('data-'+key))-parseFloat(a[0].getAttribute('data-'+key));
  });
  pairs.forEach(function(p){tb.appendChild(p[0]);tb.appendChild(p[1]);});
});});
var cp=document.getElementById('prCopy');if(cp)cp.addEventListener('click',function(){var t=document.getElementById('prEmbed').textContent;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){cp.textContent='Copied';});});
applyCcy();
})();`;

  const dataset = {
    '@type': 'Dataset',
    name: 'World of Chips Global Chip Price Report 2027',
    description: '66 verified supermarket shelf prices for mainstream, store-brand and kettle plain salted potato chips in 11 countries, normalised per 100g in local currency, USD and EUR, with wage-share figures.',
    url: 'https://worldofchips.com/global-chip-price-report-2027/',
    creator: { '@type': 'Organization', name: 'World of Chips' },
    dateModified: ACCESS,
    license: 'https://worldofchips.com/global-chip-price-report-2027/',
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: 'https://worldofchips.com/data/price-report-2027/prices.csv' }],
  };

  return {
    slug: 'global-chip-price-report-2027',
    flag: '💶',
    crumb: 'Chip Price Report 2027',
    checked: ACCESS,
    checkedLabel: ACCESS_LABEL,
    checkedVerb: 'Prices accessed',
    disc: false,
    h1: 'The Global Chip Price Report 2027',
    title: 'Global Chip Price Report 2027: 11 Countries | World of Chips',
    desc: 'We verified 66 supermarket prices across 11 countries—comparing mainstream, store-brand and kettle chips per 100g and against local median daily wages.',
    introDark: 'How much does 100g of plain salted potato chips really cost—and how hard does it hit a day&#8217;s pay?',
    intro: 'We verified 66 regular supermarket shelf prices across 11 countries, two current retailers per item, accessed 24 December 2026. Each market is compared across three plain salted tiers — the national best-seller, supermarket store brands, and kettle or gourmet chips — normalised per 100g and set against local median daily wages. FX uses ECB reference rates of 23 December 2026 via Frankfurter. Every figure below is taken from the published dataset; nothing is estimated.',
    sections: [],
    body,
    script,
    ldExtra: [dataset],
    faqs: [
      ['Where are mainstream potato chips most expensive?', 'In this December 2026 snapshot, the United Kingdom and the United States tie at $1.98 per 100g. That is more than double Sweden at $0.97 per 100g.'],
      ['Where is the 3-tier chip basket cheapest?', 'Sweden, at $0.97 / €0.91 per 100g, followed by Canada ($1.02 / €0.96) and France ($1.11 / €1.04).'],
      ['What is the brand tax in this report?', 'The brand tax is how much more the mainstream best-seller costs per 100g than the store-brand average. It runs from +12% in Sweden to +183% in the Netherlands.'],
      ['Where do chips take the largest share of a day’s wage?', 'Japan: 100g of mainstream Calbee Usu-shio takes 1.76% of a median daily wage. Spain is next at 1.25%. Italy uses a labelled average wage because no comparable national median is published.'],
      ['How does this differ from the Pringles Index?', 'The Pringles Index compares one can of Pringles Original in 30 countries. This report compares a 3-tier sliced potato chip basket in 11 countries. The two studies sit side by side; neither replaces the other.'],
      ['Why were Mexico, India, Brazil, South Africa and South Korea left out?', 'Each failed the two-source, three-tier rule: a missing store-brand or kettle pair, blocked retailer pages, or no comparable supermarket own-brand sliced plain chip.'],
    ],
    sources: [FX_URL],
    sourcesNote: `Retailer URLs for every price are in the tables above and in prices.csv. Prices accessed ${ACCESS_LABEL}; FX ${FX_LABEL}`,
    related: [['pringles-index', '📊 Pringles Index'], ['shrinkflation', '📉 Shrinkflation'], ['whats-in-a-bag-of-chips', '🧪 What’s in a bag?']],
  };
}
