# Global Chip Price Report 2027 — Methodology

**Access date:** 24 December 2026  
**FX reference date & source:** 23 December 2026, European Central Bank (ECB) euro reference rates via Frankfurter API (`https://api.frankfurter.dev/v1/latest?base=EUR`)  
**Scope:** 11 verified countries × 3 comparable plain/salted potato chip tiers = 33 product benchmarks backed by **66 verified retail price observations** (2 current retailer sources per item).  
**Relationship to the Pringles Index:** This study is an independent dataset designed for its own dedicated URL on worldofchips.com. It does **not** alter, replace, or contradict any published Pringles Index figure (which tracks a single brand of stacked potato crisps across 30 markets).

---

## 1. The 3-Tier Comparable Basket

To capture how potato chips are actually priced across supermarket shelves—not just a single international brand—each verified country is benchmarked across three plain/salted potato chip tiers:

1. **Mainstream (National Best-Seller):** The market's leading plain/lightly salted sliced potato chip brand in its standard everyday sharing/grocery pack (e.g., Lay's Classic/Nature/Naturel/Al Punto de Sal, Walkers Ready Salted, Smith's Original, funny-frisch Chipsfrisch, Estrella Lättsaltade, San Carlo Classica, Calbee Usu-shio).
2. **Store-Brand (Supermarket Private Label):** Plain/salted sliced potato chips from two distinct major national supermarket chains' own brands in that country (e.g., Kroger & Target Good & Gather in the US; ASDA & Tesco in the UK; Albert Heijn & Jumbo in the Netherlands; ICA Basic & Garant in Sweden).
3. **Premium / Kettle-Cooked:** A leading kettle-cooked, skin-on, or gourmet plain/sea-salt potato chip (e.g., Kettle Brand Sea Salt, Tyrrells Lightly Sea Salted, funny-frisch Kessel Chips, Bret's Sel de Guérande, Svenska LantChips, Lay's Gourmet Corte Fino, San Carlo 1936 Antica Ricetta, Koikeya Pride Potato).

---

## 2. Verification & Pricing Rules

- **Two-source minimum:** Every benchmark row in `prices.csv` is verified against **two distinct current retailer or supermarket-tracker sources**, each recorded with its full URL and access date (`2026-12-24`).
- **Regular shelf prices:** Regular (non-promotional, non-loyalty-card) shelf prices are used wherever both regular and promotional prices are displayed (for example, Tesco £2.15 regular rather than £1.75 Clubcard; Coles & Drakes A$5.00 "Was" price rather than A$2.50 half-price special; Coop Sweden 27.95 kr regular rather than 2-for-45 kr member offer). Permanent everyday shelf-price reductions (such as Woolworths Australia's "Lower Shelf Price" A$3.60 on Kettle 165g) are recorded at the current everyday shelf tag and explicitly noted.
- **Pack-size normalisation:** Because standard bag sizes vary 5× across markets (from 55g in Japan to 275g in Sweden), every observation is normalised to **local currency per 100g** first:
  - `source_price_per_100g = (source_price / source_pack_grams) × 100`
  - `price_per_100g_local = (source1_price_per_100g + source2_price_per_100g) / 2`
  - Where two store-brand retailers sell different standard pack sizes (e.g., Netherlands 200g & 250g; Sweden 200g & 250g; Italy 200g & 300g; Japan 160g & 130g), normalising each source to per-100g before averaging prevents pack-size distortion.
- **Tax treatment:** Shelf prices follow local retail convention: tax-inclusive in Europe, the UK, Australia, and Japan (including Japan's 8% reduced food consumption tax, where tax-exclusive figures were converted using × 1.08), and tax-exclusive in the United States and Canada (where groceries are exempt from state sales tax in most US states, while snacks may attract GST/HST in Canada). Local VAT/GST rates on potato chips are noted per country in `prices.csv`.
- **Zero invented figures:** No prices were estimated or extrapolated.

---

## 3. Foreign Exchange Conversion

All local per-100g prices are converted to **USD** and **EUR** using a single set of ECB euro reference rates dated **23 December 2026** (fetched via Frankfurter API, `https://api.frankfurter.dev/v1/latest?base=EUR`):

| Currency | Units per 1 EUR | Implied Units per 1 USD |
|---|---:|---:|
| EUR | 1.0000 | 0.9365 |
| USD | 1.0678 | 1.0000 |
| GBP | 0.8367 | 0.7836 |
| CAD | 1.5356 | 1.4381 |
| AUD | 1.6437 | 1.5393 |
| SEK | 11.2235 | 10.5109 |
| JPY | 172.7300 | 161.7625 |

---

## 4. Wage-Share Affordability Metric

To measure how expensive 100g of chips feels to a typical local worker, we compute:

`pct_of_median_daily_wage = (price_per_100g_local / median_daily_gross_wage_local) × 100`

Annual gross median wages from each country's official statistical agency are divided by **260 working days per year** (52 weeks × 5 working days) to obtain a consistent daily gross wage denominator.

| Country | Annual Gross Wage (Local) | Daily Gross Wage (÷260) | Metric Type | Official Source |
|---|---:|---:|---|---|
| United States | USD 62,608 | USD 240.80 | Median gross | U.S. BLS ($1,204/wk full-time median, 2025) |
| United Kingdom | GBP 40,911 | GBP 157.35 | Median gross | ONS ASHE (full-time median, 2026) |
| Canada | CAD 65,618 | CAD 252.38 | Median gross | Statistics Canada (C$33.65/h median × 37.5h FTE, 2026) |
| Australia | AUD 90,500 | AUD 348.08 | Median gross | ABS (full-time median, 2025) |
| Germany | EUR 53,900 | EUR 207.31 | Median gross | Destatis (full-time gross median, 2026) |
| France | EUR 32,200 | EUR 123.85 | Median gross | INSEE (gross FTE median; net FTE median €2,238/mo, Insee Première n°2132) |
| Netherlands | EUR 43,500 | EUR 167.31 | Median gross | Statistics Netherlands / CBS (gross median, 2026) |
| Sweden | SEK 459,600 | SEK 1,767.69 | Median gross | Statistics Sweden / SCB (38,300 SEK/mo medianlön, 2025) |
| Spain | EUR 24,497 | EUR 94.22 | Median gross | INE EAES 2024 definitive (`salario mediano`) |
| Italy | EUR 33,500 | EUR 128.85 | **Average gross (labelled)** | ISTAT / Eurostat (FTE gross average, 2026 — labelled because no comparable annual national median is published) |
| Japan | JPY 3,800,000 | JPY 14,615 | Median gross | Japan National Tax Agency (gross annual median, 2026) |

*Transparency note on Italy:* Because ISTAT/Eurostat publishes a full-time-adjusted gross **average** rather than a comparable national annual median, Italy's wage denominator is explicitly labelled `average_gross_labelled` in `prices.csv`. Because averages exceed medians by roughly 10%–15%, Italy's true median wage share is slightly higher (less affordable) than the 0.94% mainstream figure shown.

---

## 5. Countries Dropped & Reasons

Five additional target markets were researched and **excluded** from the final dataset to uphold the strict two-source, three-tier verification rule:

1. **Mexico:** Mainstream (Sabritas Original 160g at Soriana MXN 54.90 and Chedraui/Rappi MXN 45.00) and Premium (Kettle 212g at Walmart MX MXN 90.00 and Rappi MXN 94.00) were located, but Walmart.com.mx and Bodega Aurrera blocked automated verification (HTTP 403) for the store-brand plain salted tier (Great Value Saladas 160g), leaving store-brand unverified across two sources.
2. **India:** Mainstream (Lay's Classic Salted 48g at ₹20 MRP on BigBasket & Zepto) and Premium (Kettle Studio 125g at ₹99 Blinkit & ₹94.05 BigBasket) were verified, but Indian grocery retail does not have a comparable two-retailer supermarket own-brand plain salted potato chip tier (regional value brands such as Balaji, Bingo, and Uncle Chipps fill that slot instead).
3. **Brazil:** Mainstream (Lay's Clássica 70g at R$10.89 Carrefour & R$9.99 Mercado Valqueire) was verified, but supermarket private labels predominantly sell *batata palha* (shoestring potato sticks) rather than sliced plain potato chips, and two-source kettle-cooked plain salted verification was unavailable.
4. **South Africa:** Mainstream (Lay's Salted 120g at R24.88 Pick n Pay, R24.99 Checkers & Woolworths) was verified, but Woolworths timed out and store-brand plain salted sliced chips lacked two verified current online retailer URLs.
5. **South Korea:** Mainstream (Orion Poca Chip Original 66g) and one private-label item (Emart No Brand 110g at ₩980 on SSG.com) were found, but major Korean grocers gate live single-pack prices behind JS/login walls and lack a comparable two-source plain salted kettle tier.

These markets can be added in a v2 update once in-country or verified two-source retail snapshots are obtained for all three tiers.
