// Extra pages rendered by build_guides.mjs with the same template (header, footer, newsletter, CSS):
// make-chips-at-home cluster, spice ladder, flavour pages, limited-edition calendar and the chip quiz.
// Facts are sourced (see each page's Sources). Product links are Amazon searches for named models
// (Amazon served captchas, so single ASIN pages were not re-verified); no prices or specs are quoted.
import { flavourChipsSection } from './chip_links.mjs';
import { xmasStrip, nextSteps } from './seasonal.mjs';
import superBowlPage from './super_bowl.mjs';
import pringlesFlavoursPage from './pringles_flavours.mjs';
import { ingredientStudy, MEASURES as STUDY_MEASURES } from './ingredient_study.mjs';
import fs from 'node:fs';
import path from 'node:path';
import pringlesPage from './pringles_page.mjs';
import priceReportPage from './price_report_2027.mjs';

const WP = (t) => `https://en.wikipedia.org/wiki/${t}`;
const FOOD52 = 'https://food52.com/recipes/18123-homemade-potato-chips';
const BBCGF_AIR = 'https://www.bbcgoodfood.com/recipes/air-fryer-crisps';
const BBC_CRISPS = 'https://www.bbc.co.uk/food/crisps';
const CK = { checked: '2026-10-27', checkedLabel: '27 October 2026' };
const SEARCH_NOTE = 'Links open an Amazon search for the named model, because single listings change often. Pick a listing sold by the brand or a reputable seller, and check the current model, size and price there.';

import { DEFAULT_AMAZON_TAG } from './affiliate_tags.mjs';
export default function morePages({ amazonSearch, esc, ROOT }) {
  const S = (q) => amazonSearch(q);
  // Product page link with the same tag (ASINs checked against amazon.com listings, 8 Dec 2026)
  const D = (asin) => amazonSearch('x').replace('/s?k=x&', `/dp/${asin}?`);
  const buy = (href, label) => `<a href="${esc(href)}" target="_blank" rel="sponsored nofollow noopener">${label}</a>`;
  const homeRelated = [['make-chips-at-home', '🥔 Make chips at home'], ['homemade-crisps-recipe', '📌 Homemade crisps recipe'], ['best-mandoline-slicers-for-chips', '🔪 Mandoline slicers'], ['best-deep-fryers-for-chips', '🍳 Deep fryers'], ['best-air-fryers-for-chips', '💨 Air fryers'], ['chip-seasoning-powders', '🧂 Chip seasonings']];
  const rel = (self) => homeRelated.filter(([s]) => s !== self);

  // ---------- make chips at home cluster ----------
  const cluster = [
    { slug: 'best-mandoline-slicers-for-chips', flag: '🔪', crumb: 'Mandoline Slicers', parent: ['make-chips-at-home', 'Make Chips at Home'],
      h1: 'Best Mandoline Slicers for Homemade Chips',
      title: 'Best Mandoline Slicers for Chips (2026) | World of Chips',
      desc: 'Five well-known mandoline slicers for cutting paper-thin potato slices for homemade chips and crisps, from OXO and Benriner to KitchenAid, plus a pair of cut-resistant gloves.',
      introDark: 'Thin, even slices are the single biggest factor in crisp homemade chips.',
      intro: 'Recipe writers agree on the tool: the mandoline. Food52&#8217;s homemade potato chip recipe slices at a 1.3&#160;mm setting, and BBC Food recommends a mandoline &#8220;to get the thinnest possible slices&#8221;. Below are five widely sold mandolines plus cut-resistant gloves. We don&#8217;t quote prices or blade specs, because they change between model years and sellers; check the listing.',
      sections: [{ id: 'picks', h2: 'Mandolines to Consider', items: [
        ['OXO Good Grips Chef&#8217;s Mandoline Slicer', 'OXO&#8217;s full-size mandoline with a stand. A sensible pick if you want one tool for chips, fries and vegetables.', D('B0716HGWWK')],
        ['OXO Good Grips V-Blade Mandoline Slicer', 'A V-shaped blade, which slices round potatoes from two angles at once. Compare it with the Chef&#8217;s model before buying.', S('OXO Good Grips V-Blade Mandoline Slicer')],
        ['Benriner Japanese Mandoline', 'The plastic-bodied Japanese slicer many cooks keep for paper-thin cuts. It&#8217;s compact, with fewer extras than the OXO models.', D('B01D2C09LW')],
        ['KitchenAid Mandoline Slicer', 'A kitchen-brand option if you prefer to buy from a maker you already use.', S('KitchenAid Mandoline Slicer')],
        ['Mueller Multi Blade Mandoline', 'A budget-friendly multi-blade slicer that is widely sold on Amazon. Check the reviews of the current version before you buy.', S('Mueller mandoline slicer')],
        ['Cut-resistant kitchen gloves', 'Recipe writers stress always using the guard, and gloves add a second layer of protection. Pick a pair rated for cut resistance.', S('cut resistant gloves kitchen')],
      ] }],
      extra: `
    <section class="cp-section" id="tips">
      <h2>How to Use a Mandoline for Chips</h2>
      <ul class="sb-list">
        <li>Always use the hand guard. Food52 notes that you should leave the last stub of each potato for soup rather than risk your fingertips.</li>
        <li>Aim for very thin slices; Food52 uses a 1.3&#160;mm setting.</li>
        <li>Put the slices straight into cold water to rinse off surface starch, then dry them well. Our <a href="/homemade-crisps-recipe/">homemade crisps recipe</a> covers each step.</li>
      </ul>
    </section>`,
      faqs: [
        ['What thickness should homemade chips be?', 'Very thin. Food52&#8217;s homemade potato chip recipe uses a 1.3 mm mandoline setting, and BBC Food recommends the thinnest possible slices from a mandoline or a sharp peeler.'],
        ['Can I make chips without a mandoline?', 'Yes. BBC Food says a sharp potato peeler does a similar job if you don&#8217;t own a mandoline, though the slices are less even.'],
        ['Are mandolines dangerous?', 'The blades are very sharp. Always use the guard, and consider cut-resistant gloves.'],
      ],
      sources: [FOOD52, BBC_CRISPS], related: rel('best-mandoline-slicers-for-chips') },

    { slug: 'best-deep-fryers-for-chips', flag: '🍳', crumb: 'Deep Fryers', parent: ['make-chips-at-home', 'Make Chips at Home'],
      h1: 'Best Deep Fryers for Homemade Chips',
      title: 'Best Deep Fryers for Chips (2026) | World of Chips',
      desc: 'Five well-known home deep fryers for frying homemade potato chips at a steady 180°C/350°F, from T-fal and Cuisinart to the Presto FryDaddy, with safety tips.',
      introDark: 'A thermostat-controlled fryer keeps the oil at the 180°C (350°F) that chip recipes call for.',
      intro: 'Classic chip recipes fry thin slices in small batches at around 180&#160;&#176;C (350&#160;&#176;F). That is the temperature in Food52&#8217;s homemade potato chip recipe and BBC Good Food&#8217;s deep-fried matchstick chips. An electric deep fryer with a thermostat makes that easier to hold than a pan on the hob. Below are five widely sold fryers. We don&#8217;t quote capacities or prices, which differ by model and region.',
      sections: [{ id: 'picks', h2: 'Deep Fryers to Consider', items: [
        ['T-fal Ultimate EZ Clean Deep Fryer', 'Known for its built-in oil filtration and storage system, which drains and stores the oil after frying. Check the listing for the current model.', D('B00NQ7QFGM')],
        ['Presto FryDaddy Electric Deep Fryer', 'A long-running, simple, compact fryer. Look at the current listing for its temperature control, which is more basic than on larger fryers.', D('B00005KB37')],
        ['Cuisinart Deep Fryer', 'A stainless-steel countertop fryer from a major kitchen brand.', S('Cuisinart deep fryer stainless')],
        ['Hamilton Beach Professional-Style Deep Fryer', 'A basket fryer with an adjustable temperature dial. Hamilton Beach sells several sizes.', S('Hamilton Beach professional style deep fryer')],
        ['Breville Smart Fryer', 'A higher-end fryer from Breville; compare it with the others if you fry often.', S('Breville Smart Fryer')],
      ] }],
      extra: `
    <section class="cp-section" id="safety">
      <h2>Frying Safety</h2>
      <ul class="sb-list">
        <li>Dry the slices thoroughly. BBC Food warns that hot oil will spit unless the potatoes are as dry as possible.</li>
        <li>Fry in small batches so the chips don&#8217;t stick together (Food52), and never leave hot oil unattended (BBC Good Food).</li>
        <li>Prefer less oil? See our <a href="/best-air-fryers-for-chips/">air fryer guide</a>.</li>
      </ul>
    </section>`,
      faqs: [
        ['What temperature should I fry homemade chips at?', 'Around 180 °C (350 °F). That is the frying temperature in Food52&#8217;s homemade potato chip recipe and in BBC Good Food&#8217;s deep-fried matchstick chips.'],
        ['How long do thin crisps take to fry?', 'Very little time. Food52 says a minute or two, until the bubbling calms, and BBC Food warns that very thin slices can cook in 10 to 15 seconds, so watch them closely.'],
        ['Do I need a deep fryer?', 'No. A heavy pan and a thermometer work, but a thermostat-controlled fryer holds the temperature more easily. An air fryer is a lower-oil alternative.'],
      ],
      sources: [FOOD52, 'https://www.bbcgoodfood.com/recipes/matchstick-chips', BBC_CRISPS], related: rel('best-deep-fryers-for-chips') },

    { slug: 'best-air-fryers-for-chips', flag: '💨', crumb: 'Air Fryers', parent: ['make-chips-at-home', 'Make Chips at Home'],
      h1: 'Best Air Fryers for Homemade Chips',
      title: 'Best Air Fryers for Chips (2026) | World of Chips',
      desc: 'Five popular air fryers for making lower-oil homemade potato crisps, from Ninja and COSORI to Instant and Philips, with BBC Good Food\'s air-fryer crisp method.',
      introDark: 'Lower-oil crisps: thin slices, a little oil, a hot basket and a shake halfway through.',
      intro: 'BBC Good Food&#8217;s air-fryer crisps soak mandoline-thin slices in ice-cold water for 15 minutes and dry them thoroughly. The slices are tossed with a little oil and seasoning, then cooked at 210&#160;&#176;C for 12 to 15 minutes, with a shake halfway. Basket size matters most here, because the slices need to sit in a single layer. Below are five widely sold air fryers. We don&#8217;t quote capacities or prices; check the listing.',
      sections: [{ id: 'picks', h2: 'Air Fryers to Consider', items: [
        ['Ninja Air Fryer (AF101 and successors)', 'Ninja&#8217;s basic basket air fryer is one of the best-known models. Check which generation the listing is selling.', D('B07FDJMC9Q')],
        ['Ninja Foodi DualZone Air Fryer', 'Two separate baskets, which lets you cook two batches of slices, or two seasonings, at the same time.', S('Ninja Foodi DualZone air fryer')],
        ['COSORI Pro LE Air Fryer', 'A popular COSORI basket model.', D('B0936FGLQS')],
        ['Instant Vortex Plus Air Fryer', 'From the maker of the Instant Pot. Several sizes are sold under the Vortex name.', D('B07VHFMZHJ')],
        ['Philips Essential Airfryer', 'Philips&#8217; mainstream basket air fryer.', S('Philips Essential Airfryer')],
      ] }],
      extra: `
    <section class="cp-section" id="method">
      <h2>Air-Fryer Crisps in Brief</h2>
      <ul class="sb-list">
        <li>Slice thinly with a <a href="/best-mandoline-slicers-for-chips/">mandoline</a> and soak the slices in ice-cold water for 15 minutes.</li>
        <li>Pat them completely dry. BBC Good Food notes they won&#8217;t crisp if even slightly wet.</li>
        <li>Toss with a little oil and <a href="/chip-seasoning-powders/">seasoning</a>, then cook in a single layer at 210&#160;&#176;C for 12&#8211;15 minutes, shaking halfway.</li>
      </ul>
    </section>`,
      faqs: [
        ['Can you make crisps in an air fryer?', 'Yes. BBC Good Food&#8217;s method soaks thin slices in ice-cold water for 15 minutes, dries them thoroughly and tosses them with a little oil and seasoning. They cook at 210 °C for 12 to 15 minutes, shaken halfway.'],
        ['Why are my air-fryer crisps soggy?', 'Usually the slices were too thick, still wet or overlapping. Slice thinly, dry them well and cook in a single layer, in batches if needed.'],
        ['Which air fryer size is best for chips?', 'A larger basket fits more slices in one layer, which means fewer batches. Dual-basket models let you run two batches at once.'],
      ],
      sources: [BBCGF_AIR], related: rel('best-air-fryers-for-chips') },

    { slug: 'chip-seasoning-powders', flag: '🧂', crumb: 'Chip Seasonings', parent: ['make-chips-at-home', 'Make Chips at Home'],
      h1: 'Chip Seasoning Powders for Homemade Crisps',
      title: 'Chip Seasoning Powders for Homemade Crisps | World of Chips',
      desc: 'Six seasonings you can buy to flavour homemade potato chips, including Tajín, Old Bay, ranch seasoning, smoked paprika, salt & vinegar powder and popcorn seasonings, plus when to add them.',
      introDark: 'Season while the chips are still warm, so the powder sticks.',
      intro: 'Factory chips are seasoned in a tumbling drum straight after frying. At home, the equivalent is to toss warm chips in a bowl with the seasoning; BBC Food says to season crisps while they&#8217;re still warm. BBC Good Food&#8217;s air-fryer recipe suggests barbecue rub, garlic granules or paprika. Below are six widely sold seasonings that work on chips. Each one links to an Amazon search; check the ingredients and pack size on the listing.',
      sections: [{ id: 'picks', h2: 'Seasonings to Try', items: [
        ['Tajín Clásico Seasoning', 'Mexico&#8217;s chilli-lime-salt seasoning, close to the chile-and-lime chips in our <a href="/mexico/">Mexico guide</a>.', D('B008C98U3K')],
        ['Old Bay Seasoning', 'The classic Chesapeake Bay seafood seasoning, also used on chips in the US. <a href="/united-states/">United States guide</a>.', S('Old Bay seasoning')],
        ['Ranch seasoning mix', 'Dry ranch mix (for example Hidden Valley) gives a ranch-style chip. Toss it on the chips sparingly, because the mixes are salty.', S('Hidden Valley ranch seasoning mix')],
        ['Smoked paprika', 'For a paprika chip like the ones popular in <a href="/germany/">Germany</a>, <a href="/netherlands/">the Netherlands</a> and <a href="/poland/">Poland</a>. See our <a href="/flavors/paprika/">paprika chips page</a>.', S('smoked paprika')],
        ['Salt &amp; vinegar seasoning powder', 'Vinegar powder gives the sharp tang of <a href="/flavors/salt-and-vinegar/">salt &amp; vinegar crisps</a> without making the chips soggy. Several brands sell it.', S('salt and vinegar seasoning powder')],
        ['Popcorn seasoning variety pack', 'Popcorn powders (for example Kernel Season&#8217;s) are finely ground, so they cling to chips well.', S('Kernel Seasons popcorn seasoning variety pack')],
      ] }],
      faqs: [
        ['When should I season homemade chips?', 'While they are still warm. BBC Food says to season crisps while they&#8217;re warm, and Food52 tosses the chips in a large bowl with the seasoning, flipping them to coat.'],
        ['How do I make salt and vinegar chips at home?', 'Liquid vinegar makes chips soggy, so use a vinegar powder or a salt &amp; vinegar seasoning and toss the chips while they are warm.'],
        ['What seasonings suit air-fryer crisps?', 'BBC Good Food suggests barbecue rub, garlic granules or paprika, tossed with the oiled slices before cooking.'],
      ],
      sources: [BBC_CRISPS, FOOD52, BBCGF_AIR], related: rel('chip-seasoning-powders') },
  ];

  const recipeLd = { '@type': 'Recipe', name: 'Homemade Potato Crisps (Chips)', image: ['https://worldofchips.com/assets/pins/homemade-crisps-pin.png'],
    description: 'Thin homemade potato crisps, deep-fried at 180°C or air-fried at 210°C, seasoned while warm.',
    author: { '@type': 'Organization', name: 'World of Chips' }, recipeCategory: 'Snack', recipeCuisine: 'International',
    keywords: 'homemade crisps, homemade potato chips, air fryer crisps', recipeYield: '2-4 servings as a snack',
    recipeIngredient: ['3 large floury potatoes (e.g. russet)', 'Vegetable, sunflower or canola oil for frying (or 3 tbsp for the air fryer)', 'Fine salt or seasoning of your choice'],
    recipeInstructions: [
      { '@type': 'HowToStep', name: 'Slice', text: 'Slice the potatoes very thinly with a mandoline, using the guard (about 1.3 mm).' },
      { '@type': 'HowToStep', name: 'Rinse', text: 'Put the slices in cold water to rinse off surface starch, then drain.' },
      { '@type': 'HowToStep', name: 'Dry', text: 'Pat the slices completely dry with a clean towel or kitchen paper.' },
      { '@type': 'HowToStep', name: 'Cook', text: 'Deep-fry small batches at 180°C (350°F) until light golden and the bubbling calms, about 1-2 minutes; or toss with a little oil and air-fry in a single layer at 210°C for 12-15 minutes, shaking halfway.' },
      { '@type': 'HowToStep', name: 'Season', text: 'Drain on a rack or paper and season while still warm.' },
    ] };

  const hubAndRecipe = [
    { slug: 'make-chips-at-home', flag: '🥔', crumb: 'Make Chips at Home', disc: true,
      h1: 'Make Chips at Home: Tools, Seasonings & Recipe',
      title: 'How to Make Potato Chips at Home | World of Chips',
      desc: 'Everything you need to make potato chips and crisps at home: a step-by-step recipe, plus guides to mandoline slicers, deep fryers, air fryers and chip seasonings.',
      introDark: 'From potato to crisp in four steps: slice, rinse, dry, fry. Here&#8217;s the kit and the method.',
      intro: 'Homemade chips need very little: a way to slice potatoes paper-thin, a way to cook them hot and fast, and something to season them with. Start with the recipe, then use the guides below to choose your kit.',
      sections: [],
      body: `
    <section class="cp-section" id="what-you-need">
      <div style="background:var(--paper);border:1px solid var(--light-border);border-radius:12px;padding:1rem 1.2rem">
      <h2 style="margin-top:0">What You&#8217;ll Need</h2>
      <ul class="sb-list">
        <li><strong>Potatoes, oil and salt.</strong> See the <a href="/homemade-crisps-recipe/">homemade crisps recipe</a> for quantities and method.</li>
        <li><strong>A mandoline slicer</strong> for even, paper-thin slices: <a href="/best-mandoline-slicers-for-chips/">our mandoline guide</a> &#183; ${buy(D('B0716HGWWK'), 'OXO Good Grips Chef&#8217;s Mandoline on Amazon')} &#183; ${buy(S('cut resistant gloves kitchen'), 'cut-resistant gloves on Amazon')}</li>
        <li><strong>A deep fryer</strong> (classic crisps): <a href="/best-deep-fryers-for-chips/">our deep fryer guide</a> &#183; ${buy(D('B00NQ7QFGM'), 'T-fal Ultimate EZ Clean on Amazon')}</li>
        <li><strong>Or an air fryer</strong> (less oil): <a href="/best-air-fryers-for-chips/">our air fryer guide</a> &#183; ${buy(D('B07FDJMC9Q'), 'Ninja Air Fryer on Amazon')}</li>
        <li><strong>Seasoning</strong>: <a href="/chip-seasoning-powders/">our chip seasoning guide</a> &#183; ${buy(D('B008C98U3K'), 'Taj&#237;n Cl&#225;sico on Amazon')} &#183; ${buy(S('smoked paprika'), 'smoked paprika on Amazon')}</li>
      </ul>
      <p class="sb-muted">${SEARCH_NOTE}</p>
      </div>
    </section>
    <section class="cp-section" id="guides">
      <h2>The Make-at-Home Guides</h2>
      <div class="cp-explore-grid">
        <a href="/homemade-crisps-recipe/" class="cp-explore-link">📌 Homemade crisps recipe</a>
        <a href="/best-mandoline-slicers-for-chips/" class="cp-explore-link">🔪 Best mandoline slicers</a>
        <a href="/best-deep-fryers-for-chips/" class="cp-explore-link">🍳 Best deep fryers</a>
        <a href="/best-air-fryers-for-chips/" class="cp-explore-link">💨 Best air fryers</a>
        <a href="/chip-seasoning-powders/" class="cp-explore-link">🧂 Chip seasoning powders</a>
      </div>
    </section>
    <section class="cp-section" id="basics">
      <h2>The Four Steps</h2>
      <ol class="sb-list">
        <li><strong>Slice</strong> very thin, ideally on a mandoline with the guard on.</li>
        <li><strong>Rinse</strong> the slices in cold water to remove surface starch.</li>
        <li><strong>Dry</strong> them thoroughly. Wet slices spit in hot oil and won&#8217;t crisp in an air fryer.</li>
        <li><strong>Cook</strong> in small batches (deep-fry at about 180&#160;&#176;C, or air-fry at 210&#160;&#176;C), then season while warm.</li>
      </ol>
      <p>Want to taste how the professionals season them? Browse our <a href="/flavors/">flavour pages</a>.</p>
    </section>`,
      faqs: [
        ['What potatoes are best for homemade chips?', 'Food52&#8217;s homemade potato chip recipe uses russet potatoes. BBC Good Food recommends floury varieties such as Maris Piper for fried chips.'],
        ['Is it cheaper to make chips at home?', 'It can be, but it depends on oil, energy and potato prices where you live, so we don&#8217;t quote a figure. The main reason to make them is control over thickness, oil and seasoning.'],
      ],
      sources: [FOOD52, BBC_CRISPS, BBCGF_AIR], related: rel('make-chips-at-home').concat([['flavors', '🌍 Chip flavours']]) },

    { slug: 'homemade-crisps-recipe', flag: '📌', crumb: 'Homemade Crisps Recipe', parent: ['make-chips-at-home', 'Make Chips at Home'],
      ogImage: '/assets/pins/homemade-crisps-pin.png', ldExtra: [recipeLd],
      h1: 'Homemade Potato Crisps Recipe (Fried or Air-Fried)',
      title: 'Homemade Crisps Recipe: Fried or Air Fryer | World of Chips',
      desc: 'A simple homemade potato crisps (chips) recipe: slice thin, rinse, dry, then deep-fry at 180°C or air-fry at 210°C and season while warm. Pin-friendly step-by-step.',
      introDark: 'Four steps, two cooking methods, one very crunchy snack.',
      intro: 'This method follows two tested sources: Food52&#8217;s homemade potato chips (deep-fried) and BBC Good Food&#8217;s air-fryer crisps. We&#8217;ve condensed them into one card and credited both below.',
      sections: [],
      body: `
    <section class="cp-section" id="recipe">
      <h2>Recipe Card</h2>
      <p style="text-align:center"><img src="/assets/pins/homemade-crisps-pin.png" alt="Homemade potato crisps: slice thin, rinse, dry, fry in small batches, then salt" width="300" height="450" loading="lazy" style="border-radius:12px;max-width:100%;height:auto" data-pin-description="Homemade potato crisps recipe, fried or air-fried, from World of Chips"></p>
      <h3>Ingredients</h3>
      <ul class="sb-list">
        <li>3 large floury potatoes (Food52 uses russets)</li>
        <li>Oil for deep-frying, or about 3 tbsp for the air fryer</li>
        <li>Fine salt or a <a href="/chip-seasoning-powders/">chip seasoning</a></li>
      </ul>
      <h3>Equipment</h3>
      <ul class="sb-list">
        <li>A <a href="/best-mandoline-slicers-for-chips/">mandoline</a> (with guard) or a sharp peeler</li>
        <li>A <a href="/best-deep-fryers-for-chips/">deep fryer</a> or heavy pan with a thermometer, <em>or</em> an <a href="/best-air-fryers-for-chips/">air fryer</a></li>
      </ul>
      <h3>Method</h3>
      <ol class="sb-list">
        <li><strong>Slice</strong> the potatoes very thinly (Food52 uses a 1.3&#160;mm mandoline setting).</li>
        <li><strong>Rinse</strong>: cover the slices with cold water, swish and drain. For the air fryer, BBC Good Food soaks them in ice-cold water for 15 minutes.</li>
        <li><strong>Dry</strong> the slices completely in a clean towel.</li>
        <li><strong>Cook.</strong> <em>Deep-fried:</em> heat oil to 180&#160;&#176;C (350&#160;&#176;F) and fry in small batches for a minute or two, until light golden and the bubbling calms. <em>Air fryer:</em> toss with a little oil and seasoning, then cook in a single layer at 210&#160;&#176;C for 12&#8211;15 minutes, shaking halfway.</li>
        <li><strong>Season</strong> while warm. Food52 says the chips are best eaten the same day and keep for a day or two in an airtight container.</li>
      </ol>
      <p class="sb-muted">Hot oil is dangerous: never leave it unattended, and make sure the slices are dry before they go in.</p>
    </section>`,
      faqs: [
        ['Why soak potato slices before frying?', 'Rinsing or soaking removes surface starch. BBC Food says this helps make ultra-crunchy crisps, and drying the slices afterwards stops the hot oil from spitting.'],
        ['How long do homemade crisps keep?', 'Food52 says they are best eaten the day you make them but will keep for a day or two in an airtight container. BBC Food gives up to 2 to 3 days in a cool, dry place.'],
        ['Can I bake crisps instead?', 'Yes. BBC Food suggests baking dried slices with a little oil in a hot oven at 200 °C (390 °F, gas 6) until golden and crisp.'],
      ],
      sources: [FOOD52, BBCGF_AIR, BBC_CRISPS], related: rel('homemade-crisps-recipe') },
  ];

  // ---------- spice ladder ----------
  // Evidence tiers: [M] maker names the pepper / heat claim; [P] pepper SHU (Wikipedia/Guinness, pepper not chip); [E] editorial estimate.
  const rungs = [
    [1, 'Cape Cod Sweet &amp; Spicy Jalape&#241;o', 'Kettle chips with jalape&#241;o and a sweet touch.<br><span class="sb-muted"><em>Basis:</em> jalape&#241;o, 4,000&#8211;8,500 SHU as a pepper [P]; sweetness tempers it.</span>', 'dp:B0FBYHGB9L'],
    [2, 'Chip&#8217;s Jalape&#241;o (Barcel)', 'A straight jalape&#241;o-and-salt potato chip, sold as &#8220;bold, spicy&#8221;.<br><span class="sb-muted"><em>Basis:</em> jalape&#241;o [P], no sweetener [M].</span>', 'dp:B0GBYDCTXL'],
    [3, 'Ruffles Flamin&#8217; Hot', 'Ridged chips with Frito-Lay&#8217;s Flamin&#8217; Hot seasoning. See our <a href="/flavors/flamin-hot/">Flamin&#8217; Hot history</a>.<br><span class="sb-muted"><em>Basis:</em> no named pepper or heat scale published; placement is an <strong>estimate</strong> [E].</span>', 'dp:B073BYBQBJ'],
    [4, 'Pringles x Hot Ones Los Calientes Rojo', 'Built on the Los Calientes Rojo hot sauce, described as medium-spice.<br><span class="sb-muted"><em>Basis:</em> jalape&#241;o and habanero (100,000&#8211;350,000 SHU as a pepper) [M][P]; maker calls the sauce medium [M].</span>', 'dp:B0D9YF3CC2'],
    [5, 'Takis Fuego', 'Rolled tortilla chips with chilli pepper and lime.<br><span class="sb-muted"><em>Basis:</em> rated &#8220;Extreme&#8221; on Takis&#8217; Heat-O-Meter [M]; pepper not named, so position vs. habanero chips is an <strong>estimate</strong> [E].</span>', 'dp:B0D14XB2HR'],
    [6, 'Takis Blue Heat', 'The blue sibling of Fuego.<br><span class="sb-muted"><em>Basis:</em> also &#8220;Extreme&#8221;; listing says it &#8220;battles for our hottest snack&#8221; [M]. Ranked just above Fuego on that claim [E].</span>', 'dp:B0G44XCDZL'],
    [7, 'Route 11 Mama Zuma&#8217;s Revenge', 'Kettle chips from Route 11 Potato Chips (Mount Jackson, Virginia): habanero mash on their barbecue seasoning.<br><span class="sb-muted"><em>Basis:</em> habanero powder in the ingredients; Route 11 says it aims to be &#8220;hot enough to satisfy most chileheads&#8221; [M][P].</span>', 'dp:B07C1ZRPG6'],
    [8, 'Lowcountry Kettle Carolina Reaper', 'Charleston-made kettle potato chips seasoned with Carolina Reaper.<br><span class="sb-muted"><em>Basis:</em> Carolina Reaper pepper [M][P], but this is an eat-the-bag snack chip, so we place it below Paqui&#8217;s ghost-pepper chip [E].</span>', 'dp:B08NXF8DX9'],
    [9, 'Paqui Haunted Ghost Pepper', 'Tortilla chips with ghost pepper, cayenne and chipotle.<br><span class="sb-muted"><em>Basis:</em> ghost pepper (bhut jolokia), about 855,000&#8211;1,041,427 SHU as a pepper [P]; Paqui calls it the spiciest of its bag lineup [M].</span>', 'Paqui Haunted Ghost Pepper tortilla chips'],
    [10, 'Red Hot Reaper Chip Challenge', 'A single-chip challenge snack, sold in a box like the old One Chip Challenge.<br><span class="sb-muted"><em>Basis:</em> Carolina Reaper and Trinidad Moruga Scorpion [M]; Scorpion averaged about 1,200,000 SHU in New Mexico State University&#8217;s Chile Pepper Institute 2012 tests; Reaper about 1,641,183 (Guinness) [P]. Not for children; one per person, as the maker warns.</span>', 'dp:B0CMPCGRN6'],
    [11, 'Paqui One Chip Challenge (discontinued)', 'A single chip made with Carolina Reaper (later versions added Scorpion or Naga Viper). Paqui pulled it in September 2023 after the death of a teenager who had eaten it, so there is no buy link. Don&#8217;t try to recreate it.<br><span class="sb-muted"><em>Basis:</em> Carolina Reaper, Guinness-certified average of 1,641,183 SHU (2013) [P]; marketed by Paqui as the world&#8217;s hottest chip [M].</span>', ''],
  ];
  const ladderItems = rungs.map(([n, name, note, h]) => {
    const btn = !h ? '' : h.startsWith('dp:') ? `<p><a href="https://www.amazon.com/dp/${h.slice(3)}?tag=${DEFAULT_AMAZON_TAG}" target="_blank" rel="sponsored nofollow noopener" class="buy-btn">Buy on Amazon &#8594;</a></p>` : `<p>${buy(S(h), `Find ${name} on Amazon &#8594;`)}</p>`;
    return `<li data-heat="${n}"><strong>${n}. ${name}</strong><p>${note}</p>${btn}</li>`;
  }).join('\n        ');
  const spice = { slug: 'spiciest-chips', flag: '🌶️', crumb: 'Spice Ladder', snackLead: true, ...CK,
    h1: 'Spiciest Chips Ranked by Heat: The Chip Spice Ladder',
    title: 'Spiciest Chips in the World, Ranked by Heat | World of Chips',
    desc: 'The spiciest chips in the world, ranked by heat: eleven chips from jalape\u00f1o kettle chips to Paqui ghost pepper and Carolina Reaper, with the Scoville range of each pepper and where to buy them.',
    introDark: 'A heat ranking in eleven rungs, from a gentle jalapeño kettle chip to the Carolina Reaper chip that was pulled from sale.',
    intro: 'Eleven spicy chips, mildest first, ranked by the hottest pepper the maker names. Heat figures are for the pepper, not the chip; <a href="#method">how we rank</a>.',
    sections: [],
    body: `
    <section class="cp-section" id="hottest">
      <h2>The hottest regular bags here</h2>
      <ul class="sb-list">
        <li><strong>Paqui Haunted Ghost Pepper</strong> (rung 9, ghost pepper): ${buy(S('Paqui Haunted Ghost Pepper tortilla chips'), 'Find it on Amazon &#8594;')}</li>
        <li><strong>Lowcountry Kettle Carolina Reaper</strong> (rung 8, Carolina Reaper): <a href="https://www.amazon.com/dp/B08NXF8DX9?tag=${DEFAULT_AMAZON_TAG}" target="_blank" rel="sponsored nofollow noopener">See it on Amazon &#8594;</a></li>
        <li><strong>Route 11 Mama Zuma&#8217;s Revenge</strong> (rung 7, habanero): <a href="https://www.amazon.com/dp/B07C1ZRPG6?tag=${DEFAULT_AMAZON_TAG}" target="_blank" rel="sponsored nofollow noopener">See it on Amazon &#8594;</a></li>
      </ul>
    </section>
    <section class="cp-section" id="ladder">
      <h2>The Ladder</h2>
      <p><label for="heat">Show rungs up to heat level <output id="heat-out" for="heat">11</output> of 11</label><br>
      <input type="range" id="heat" min="1" max="11" value="11" step="1" style="width:100%;max-width:360px;accent-color:var(--gold)"></p>
      <ol class="gd-picks" id="ladder-list" style="list-style:none;margin-left:0">
        ${ladderItems}
      </ol>
      <p class="sb-muted">Ranking: World of Chips editorial, ${'${LAST_CHECKED_LABEL}'}. Pepper Scoville figures: Wikipedia (Jalape&#241;o, Habanero, Bhut jolokia, Carolina Reaper, Trinidad Moruga Scorpion). Ingredients and heat claims: makers&#8217; sites (rt11.com, Paqui) and each product&#8217;s Amazon listing.</p>
    </section>
    <section class="cp-section" id="method">
      <h2>How we rank</h2>
      <p>Chip makers don&#8217;t publish Scoville ratings for their chips, so we rank by evidence, in this order: (1) the hottest pepper the maker names on the pack or listing, using its published Scoville range; (2) the maker&#8217;s own heat claim; (3) only where those run out, our <strong>editorial estimate</strong>, marked [E]. Each rung shows its basis: [M] maker, [P] pepper SHU, [E] estimate. Pepper heat isn&#8217;t chip heat: dose matters, so treat neighbouring rungs as close calls. Where we quote Scoville heat units (SHU), they describe the <em>pepper</em>, not the finished chip, and come from the cited source. Disagree with the order? Good: tell us via the newsletter. Just want to order something hot? Our buying guide, <a href="/spiciest-chips-you-can-buy/">spicy chips to buy online</a>, lists seven picks.</p>
    </section>${flavourChipsSection('flamin-hot', 'Flamin\u2019 Hot')}
${nextSteps([
  ['/flavors/flamin-hot/', '&#128293;', 'Flamin\u2019 Hot history', 'Where the flavour came from'],
  ['/mexico/', '&#127474;&#127485;', 'Chips in Mexico', 'Chilli-lime country: brands and flavours'],
  ['/which-chip-are-you/', '&#10067;', 'Which chip are you?', 'A one-minute quiz'],
])}`,
    script: `(function(){var r=document.getElementById('heat'),o=document.getElementById('heat-out'),li=document.querySelectorAll('#ladder-list li');function u(){o.textContent=r.value;for(var i=0;i<li.length;i++){li[i].style.display=(+li[i].getAttribute('data-heat')<=+r.value)?'':'none';}}r.addEventListener('input',u);u();})();`,
    faqs: [
      ['What is the spiciest chip ever sold?', 'The Paqui One Chip Challenge chip, made with Carolina Reaper (and later Naga Viper) peppers, was marketed as one of the hottest. Paqui withdrew it in September 2023 after a teenager died, so it is no longer sold.'],
      ['Do spicy chips have a Scoville rating?', 'Makers don&#8217;t publish Scoville ratings for their chips. Scoville figures on this page describe the peppers used, such as the jalape&#241;o or ghost pepper, not the finished chip.'],
      ['What is the hottest chip you can still buy?', 'Of the chips here, the Red Hot Reaper Chip Challenge (Carolina Reaper and Trinidad Moruga Scorpion) is the hottest on pepper evidence; among regular bags, Paqui Haunted Ghost Pepper. Challenge chips carry real health warnings: keep them away from children.'],
      ['Are Takis hotter than Flamin&#8217; Hot chips?', 'Takis rates Fuego and Blue Heat as Extreme on its own Heat-O-Meter. Neither brand names its pepper or publishes a scale, so ranking Takis above Ruffles Flamin&#8217; Hot is our editorial estimate, not a lab measurement.'],
    ],
    sources: [WP('One_Chip_Challenge'), WP('Carolina_Reaper'), WP('Bhut_jolokia'), WP('Habanero'), WP('Jalape%C3%B1o'), WP('Trinidad_moruga_scorpion')],
    related: [['takis-flavours-ranked', '🌶️ Takis flavours ranked by heat'], ['spiciest-chips-you-can-buy', '🌶️ Spicy chips to buy online'], ['flavors/flamin-hot', '🔥 Flamin\u2019 Hot history'], ['mexico', '🇲🇽 Mexico'], ['which-chip-are-you', '❓ Which country\u2019s chip are you?']] };

  // ---------- flavour pages ----------
  const F = [
    { s: 'prawn-cocktail', n: 'Prawn Cocktail', flag: '🦐',
      t: 'Prawn Cocktail Crisps: 1970s Origins | World of Chips',
      d: 'Walkers introduced prawn cocktail crisps in the 1970s, inspired by the fashionable prawn cocktail starter. The history, who makes them and where to buy prawn cocktail crisps.', countries: [['united-kingdom', '🇬🇧 United Kingdom']],
      lead: 'Prawn cocktail crisps are a sweet, tangy, tomato-and-seafood-sauce flavour and a fixture of British crisp aisles.',
      hist: 'Walkers introduced Prawn Cocktail in the 1970s, inspired by the prawn cocktail starter that was fashionable at the time. As of 2010 it ranked fourth among Walkers&#8217; flavours, after Cheese &amp; Onion, Ready Salted and Salt &amp; Vinegar. Ireland&#8217;s Tayto also sells a Prawn Cocktail crisp.',
      buy: 'Walkers Prawn Cocktail', src: [WP('Walkers_(snack_foods)'), WP('Tayto_(Republic_of_Ireland)')] },
    { s: 'ketchup', n: 'Ketchup', flag: '🍅', countries: [['canada', '🇨🇦 Canada']],
      lead: 'Ketchup chips are Canada&#8217;s signature flavour: tangy-sweet tomato, sugar and vinegar, closer to &#8220;inspired by ketchup&#8221; than the real thing.',
      hist: 'Ketchup chips appeared by the 1970s. Their Canadian introduction is usually credited to Hostess Potato Chips, which experimented with new flavours in the early 1970s. They are available in almost every Canadian grocery store. Supply in the United States is limited: Old Dutch stopped selling them there, and Frito-Lay doesn&#8217;t sell its ketchup chips in the US. Walkers made a Heinz-partnered ketchup crisp in the UK from 2001.',
      buy: 'ketchup potato chips Canada', src: [WP('Ketchup_chips')] },
    { s: 'salt-and-vinegar', n: 'Salt &amp; Vinegar', flag: '🧂',
      t: 'Salt & Vinegar Crisps: Launched in 1967 | World of Chips',
      d: 'Salt & vinegar crisps went national in Britain in 1967: Smith’s launched them after a test by its subsidiary Tudor, and Walkers followed the same year. The history and where to buy them.', countries: [['united-kingdom', '🇬🇧 United Kingdom'], ['canada', '🇨🇦 Canada'], ['united-states', '🇺🇸 United States']],
      lead: 'Salt &amp; vinegar is the sharp, mouth-puckering classic, and in Britain it&#8217;s inseparable from fish and chips.',
      hist: 'In the UK, Smith&#8217;s answered Golden Wonder&#8217;s cheese &amp; onion with salt &amp; vinegar. It was tested first by its north-east England subsidiary Tudor and launched nationally in 1967, starting a two-decade flavour war. Walkers launched its own Salt and Vinegar in 1967, inspired by fish and chips. In a 2024 Perspectus Global survey of British crisp eaters, Walkers Salt &amp; Vinegar came third.',
      buy: 'salt and vinegar chips', src: [WP('Potato_chip'), WP('Walkers_(snack_foods)')] },
    { s: 'sour-cream-and-onion', n: 'Sour Cream &amp; Onion', flag: '🧅', countries: [['united-states', '🇺🇸 United States'], ['sweden', '🇸🇪 Sweden'], ['germany', '🇩🇪 Germany']],
      lead: 'Sour cream &amp; onion is creamy, tangy and oniony, and one of the best-selling chip flavours from the US to Scandinavia.',
      hist: 'We haven&#8217;t found a reliable source for the first sour cream &amp; onion chip, so we don&#8217;t give a date. The flavour mirrors America&#8217;s French onion (&#8220;California&#8221;) dip of sour cream and onion soup mix, which an unknown cook in Los Angeles created in 1954 and which is usually served with potato chips. Today it&#8217;s a signature flavour in our United States and Sweden guides, and Lay&#8217;s sells it in markets as far away as Indonesia.',
      buy: 'sour cream and onion chips', src: [WP('French_onion_dip'), WP('Lay%27s')] },
    { s: 'paprika', n: 'Paprika', flag: '🫑', countries: [['germany', '🇩🇪 Germany'], ['netherlands', '🇳🇱 Netherlands'], ['poland', '🇵🇱 Poland']],
      lead: 'Paprika chips are mild, sweet-smoky and red-dusted, and continental Europe&#8217;s answer to cheese &amp; onion.',
      hist: 'Paprika is a signature flavour in our Germany, Netherlands and Poland guides, and German Wikipedia notes that flavoured chips commonly use spices such as paprika. We haven&#8217;t found a reliable source for who sold the first paprika chip or when, so we don&#8217;t give one. Paprika chips are much less common in the UK and US, which is why expats often hunt for them online.',
      buy: 'paprika potato chips', src: ['https://de.wikipedia.org/wiki/Kartoffelchips'] },
    { s: 'nori-seaweed', n: 'Nori / Seaweed', flag: '🌊', countries: [['japan', '🇯🇵 Japan'], ['indonesia', '🇮🇩 Indonesia']],
      lead: 'Nori chips, Japan&#8217;s <em>norishio</em> (seaweed and salt), are savoury and oceanic, with flecks of green laver.',
      hist: 'Calbee introduced Potato Chips Nori-Shio in 1976 as its second-ever chip. In 2026, ahead of the flavour&#8217;s 50th anniversary, Calbee reworked the recipe after 171 test batches, switching its hidden umami note from scallop to bonito extract (see <a href="/news/#calbee-norishio-50th-anniversary-renewal">our news story</a>). Norishio is one of Japan&#8217;s standard chip flavours, and Lay&#8217;s sells a nori seaweed flavour in Indonesia.',
      buy: 'Calbee nori potato chips', src: ['https://www.calbee.co.jp/news/pdf/4283-23934.pdf', WP('Potato_chip'), WP('Lay%27s')] },
    { s: 'bbq', n: 'BBQ', flag: '🔥', countries: [['united-states', '🇺🇸 United States'], ['canada', '🇨🇦 Canada']],
      lead: 'Barbecue chips are smoky, sweet and savoury, and America&#8217;s oldest flavoured chip.',
      hist: 'Wikipedia traces the first flavoured chips in the United States, barbecue, to 1954. It also credits Herr&#8217;s with introducing barbecue-flavoured potato chips in Pennsylvania in 1958. BBQ remains a signature flavour in our United States guide, and versions are sold worldwide, from Walkers in the UK to Jack &#8217;n Jill in Hong Kong.',
      buy: 'BBQ potato chips', src: [WP('Potato_chip'), WP('Herr%27s')] },
    { s: 'dill-pickle', n: 'Dill Pickle', flag: '🥒', countries: [['canada', '🇨🇦 Canada'], ['united-states', '🇺🇸 United States']],
      lead: 'Dill pickle chips are vinegary, garlicky and herby: a North American cult favourite.',
      hist: 'Wikipedia lists dill pickle, with all-dressed and ketchup, among Canada&#8217;s regional chip varieties. Dill Pickle is also one of the unique flavours in our United States guide. We haven&#8217;t found a reliable first-launch date, so we don&#8217;t give one. Sweden has its own dill take: Dill &amp; Gr&#228;ddfil, a dill and sour cream chip.',
      buy: 'dill pickle potato chips', src: [WP('Potato_chip')] },
    { s: 'flamin-hot', n: 'Flamin&#8217; Hot', flag: '🌶️', countries: [['united-states', '🇺🇸 United States'], ['mexico', '🇲🇽 Mexico']],
      lead: 'Flamin&#8217; Hot is Frito-Lay&#8217;s red-dusted chilli seasoning, used on Cheetos, Lay&#8217;s, Ruffles, Doritos and more.',
      hist: 'Frito-Lay filed a trademark for Flamin&#8217; Hot in June 1990. From August 1990 it test-marketed spicy Lay&#8217;s, Cheetos, Fritos and Bakenets in Chicago, Detroit and Houston. Former Frito-Lay employee Richard Monta&#241;ez says he invented Flamin&#8217; Hot Cheetos, a story told in the 2023 film <em>Flamin&#8217; Hot</em>. Frito-Lay told the LA Times it does not credit the creation to him, and credits a team managed by Lynne Greenfeld.',
      buy: 'Flamin Hot chips', src: [WP('Flamin%27_Hot')] },
    { s: 'cheese-and-onion', n: 'Cheese &amp; Onion', flag: '🧀',
      t: 'Cheese & Onion Crisps: First Made in 1954 | World of Chips',
      d: 'Cheese & onion crisps were first made in 1954, when Joe “Spud” Murphy of Ireland’s Tayto found a way to season crisps during production. The sourced history and where to buy them.', countries: [['united-kingdom', '🇬🇧 United Kingdom']],
      lead: 'Cheese &amp; onion is where flavoured crisps began, and it&#8217;s still Britain&#8217;s favourite.',
      hist: 'In 1954, Joe &#8220;Spud&#8221; Murphy, owner of Ireland&#8217;s Tayto, developed a way to add cheese and onion seasoning during production, creating the first flavoured crisps. Walkers followed with its own Cheese and Onion, inspired by the ploughman&#8217;s lunch, and as of 2010 it was the brand&#8217;s most popular flavour. A 2024 Perspectus Global survey also put Walkers Cheese &amp; Onion first among British crisp eaters.',
      buy: 'cheese and onion crisps', src: [WP('Walkers_(snack_foods)'), WP('Tayto_(Republic_of_Ireland)')] },
  ];
  const plain = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&amp;/g, '&');
  const flavorPages = F.map((f) => ({ slug: `flavors/${f.s}`, flag: f.flag, crumb: plain(f.n), parent: ['flavors', 'Flavours'], ...CK,
    h1: `${plain(f.n)} Chips: Origin, History & Where to Buy`,
    title: f.t || [`${plain(f.n)} Chips: Origins & Where to Buy | World of Chips`, `${plain(f.n)} Chips: Where to Buy | World of Chips`].find((t) => t.length <= 62) || `${plain(f.n)} Chips | World of Chips`,
    desc: f.d || `${plain(f.lead.replace(/<[^>]+>/g, ''))} Sourced history, the countries that love it, and where to buy ${plain(f.n).toLowerCase()} chips online.`,
    introDark: f.lead, intro: f.lead, sections: [],
    shopTop: { href: S(f.buy), title: `Shop ${f.n} Chips on Amazon`, text: `Imported bags go in and out of stock, so this opens an Amazon search for ${f.n.toLowerCase()} chips. Check the pack size and seller.`, label: 'Shop on Amazon' },
    body: `
    <section class="cp-section" id="history">
      <h2>Origin &amp; History</h2>
      <p>${f.hist}</p>
    </section>
    <section class="cp-section" id="countries">
      <h2>Where It&#8217;s Big</h2>
      <div class="cp-explore-grid">${f.countries.map(([s, l]) => `<a href="/${s}/" class="cp-explore-link">${l} chip guide</a>`).join('')}</div>
    </section>${flavourChipsSection(f.s, plain(f.n))}
    <section class="cp-section" id="buy">
      <h2>Where to Buy</h2>
      <p>Imported bags go in and out of stock, so this links to an Amazon search rather than a single listing. Check the pack size and seller.</p>
      <p><a href="${esc(S(f.buy))}" target="_blank" rel="sponsored nofollow noopener" class="buy-btn">Find ${plain(f.n)} chips on Amazon &#8594;</a></p>
      <p>Want to make your own? Try our <a href="/homemade-crisps-recipe/">homemade crisps recipe</a> and <a href="/chip-seasoning-powders/">seasoning guide</a>.</p>
    </section>`,
    faqs: [
      [`Where did ${plain(f.n).toLowerCase()} chips come from?`, f.hist.replace(/<[^>]+>/g, '').split(/(?<=\.)\s/).slice(0, 2).join(' ')],
      [`Where can I buy ${plain(f.n).toLowerCase()} chips?`, `In shops in ${f.countries.map(([, l]) => l.replace(/^\S+\s/, '')).join(', ')}, and online through importers and Amazon sellers. Stock changes often, so check the pack size and seller before ordering.`],
    ],
    sources: f.src,
    related: [['flavors', '🌍 All chip flavours'], ...(f.s === 'sour-cream-and-onion' ? [['best-chips-for-dipping', '🥣 Best chips for dipping']] : []), ...(f.s === 'flamin-hot' ? [['takis-flavours-ranked', '🌶️ Takis flavours ranked']] : []), ...F.filter((x) => x.s !== f.s).slice(0, 3).map((x) => [`flavors/${x.s}`, `${x.flag} ${plain(x.n)}`])],
  }));
  const flavorIndex = { slug: 'flavors', flag: '🌍', crumb: 'Flavours', ...CK,
    h1: 'Chip Flavours of the World',
    title: 'Chip Flavours of the World & Where to Buy | World of Chips',
    desc: 'One page per classic chip flavour, from prawn cocktail and ketchup to nori, paprika and Flamin\' Hot, with sourced origin stories and where to buy them.',
    introDark: 'The stories behind the flavours in our ticker, with sources.',
    intro: 'Every country has a flavour it can&#8217;t live without. Each page below covers where a flavour came from (with sources, and no invented dates), the countries that love it most, and where to buy it.',
    sections: [], disc: true,
    body: `
    <section class="cp-section" id="all-flavors">
      <h2>All Flavour Pages</h2>
      <div class="cp-explore-grid">${F.map((f) => `<a href="/flavors/${f.s}/" class="cp-explore-link">${f.flag} ${f.n}</a>`).join('')}</div>
      <p style="margin-top:1rem">Like it hot? Climb the <a href="/spiciest-chips/">chip spice ladder</a>.</p>
    </section>`,
    faqs: [['What was the first flavoured crisp?', 'Cheese and onion. In 1954 Joe &#8220;Spud&#8221; Murphy of Ireland&#8217;s Tayto developed a way to add cheese and onion seasoning during production (Wikipedia, Walkers article).'], ['What flavour of chips is most popular in the UK?', 'Cheese &amp; onion. It was Walkers&#8217; most popular flavour as of 2010, and a 2024 Perspectus Global survey of British crisp eaters also put it first.']],
    sources: [WP('Walkers_(snack_foods)')], related: [['lays-flavours-around-the-world', '🗺️ Lay\'s flavours around the world'], ['best-chips-for-dipping', '🥣 Best chips for dipping'], ['spiciest-chips', '🌶️ Spice ladder'], ['limited-edition-chips', '📅 Limited-edition drops'], ['make-chips-at-home', '🥔 Make chips at home']] };

  // ---------- limited-edition calendar (data/limited_editions.json) ----------
  const drops = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'limited_editions.json'), 'utf8')).sort((a, b) => b.date.localeCompare(a.date));
  const names = {}; for (const d of drops) { const p = path.join(ROOT, d.country, 'index.html'); if (!fs.existsSync(p)) throw new Error(`limited_editions.json: unknown country ${d.country}`); names[d.country] = (fs.readFileSync(p, 'utf8').match(/<span class="cp-flag">([^<]+)<\/span>/) || [, ''])[1] + ' ' + d.country.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' '); }
  const months = [...new Set(drops.map((d) => d.date.slice(0, 7)))];
  const mLabel = (ym) => new Date(`${ym}-01T00:00:00Z`).toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const calBody = months.map((ym) => {
    const inM = drops.filter((d) => d.date.startsWith(ym));
    const byC = [...new Set(inM.map((d) => d.country))];
    return `
    <section class="cp-section" id="m-${ym}">
      <h2>${mLabel(ym)}</h2>
      ${byC.map((c) => `<h3 style="font-size:1rem;color:var(--brown);margin-top:1rem"><a href="/${c}/">${esc(names[c])}</a></h3>
      <ul class="sb-list">
        ${inM.filter((d) => d.country === c).map((d) => `<li><strong>${esc(d.when)}</strong>: ${esc(d.brand)} ${esc(d.product)}. ${esc(d.note)} <span class="sb-muted">Source: <a href="${esc(d.source_url)}" target="_blank" rel="nofollow noopener">${esc(d.source_name)}</a>${d.news_id ? ` &#183; <a href="/news/#${esc(d.news_id)}">our story</a>` : ''}</span></li>`).join('\n        ')}
      </ul>`).join('\n      ')}
    </section>`;
  }).join('');
  const lastDrop = drops.map((d) => d.date).filter((d) => d <= CK.checked).sort().pop();
  const calendar = { slug: 'limited-edition-chips', flag: '📅', crumb: 'Limited-Edition Drops', ...CK, disc: false,
    h1: 'Limited-Edition Chip Drop Calendar',
    title: 'Limited-Edition Chip Calendar 2026 | World of Chips',
    desc: 'A running calendar of limited-edition and new chip flavours by month and country, from Lay\'s Holi-LAY\'S to KETTLE festive editions and Korean collaborations, each with a source.',
    introDark: 'New and limited-edition chips by month and country, updated weekly from our news desk.',
    intro: `🎃 Halloween? See <a href="/halloween-chips-2026/">spooky &amp; limited-edition chips around the world</a>. Each entry links to its source and, where we covered it, to our news story. Dates are on-shelf dates from the source. Where the source only reported a launch, we show &#8220;Reported&#8221; with the article date. The calendar is updated weekly (${drops.length} drops listed; last checked ${CK.checkedLabel}). Know a launch we missed? Reply to the newsletter.`,
    sections: [], body: calBody,
    faqs: [['How often is the limited-edition calendar updated?', 'Weekly, from launches covered by our news desk and from brand press releases and trade press. Every entry carries its source.'], ['What are the Lay\'s holiday flavours for 2026?', 'According to PepsiCo, the Holi-LAY\'S lineup is Cheddar Scalloped-Style Potatoes and Roasted Holiday Turkey (25 October), Maple Bacon (8 November), and chocolate-covered Wavy Milk Chocolate and Dubai-Style Dark Chocolate at select retailers from 1 December.']],
    nlEarly: 'Get the monthly drop calendar', sources: [], related: [['lays-flavours-around-the-world', '🗺️ Lay\'s flavours around the world'], ['news', '📰 Chip news'], ['flavors', '🌍 Chip flavours'], ['spiciest-chips', '🌶️ Spice ladder']] };
  void lastDrop;

  // ---------- Halloween 2026 feature (spooky picks verified with 2+ sources + seasonal drops from limited_editions.json) ----------
  const SPOOKY = [
    { country: 'united-kingdom', brand: 'Takis', product: 'Zombie (limited edition)', when: 'Back since 1 Sep 2026',
      note: 'Habanero chilli, cucumber and lime rolled tortilla chips, back in the UK for Halloween in 55 g, 100 g (RRP &#163;2.49) and 180 g (RRP &#163;3.49) packs.',
      src: [['Talking Retail', 'https://www.talkingretail.com/products-news/crisps-snacks/takis-zombie-flavour-returns-for-halloween-01-09-2026/'], ['Better Retailing', 'https://www.betterretailing.com/br/product-news/takis-brings-back-zombie-flavour-for-halloween/'], ['Convenience Store', 'https://www.conveniencestore.co.uk/products/takis-zombie-flavour-comes-back-from-the-dead-for-halloween/723049.article']] },
    { country: 'united-kingdom', brand: 'Wotsits', product: 'Bag of Bones Really Cheesy (Avengers: Doomsday pack)', when: 'From Sep 2026',
      note: 'Limited-edition 120 g sharing bag in Doctor Doom-themed packaging, pitched by Walkers as a Halloween party snack. Part of an on-pack promotion running to 31 December 2026.',
      src: [['Grocery Trader', 'https://grocerytrader.co.uk/walkers-snacks-joins-forces-with-marvel-studios-avengers-doomsday-for-on-pack-promotion/'], ['Convenience Store', 'https://www.conveniencestore.co.uk/products/walkers-offers-tokyo-trips-with-marvel-studios-avengers-on-pack-promo/723692.article']] },
    { country: 'united-states', brand: 'Cheetos', product: 'Sweet Phantom Heat Puffs', when: 'From 31 Aug 2026',
      note: 'Limited-time Halloween puffs: cinnamon-sugar notes, then heat, tingling and a subtle fizz inspired by compounds found in Sichuan pepper. 8 oz and 2.5 oz bags.',
      src: [['PepsiCo', 'https://www.pepsico.com/newsroom/stories/2026/halloween-snacks-drinks-variety-packs-from-pepsico-for-spooky-season'], ['Bakery&amp;Snacks', 'https://www.bakeryandsnacks.com/Article/2026/10/12/halloween-snacks-from-cheetos-hostess-chips-ahoy-and-more/'], ['CStore Decisions', 'https://cstoredecisions.com/sweet-heat-cheese-puff/']] },
    { country: 'united-states', brand: 'Cheetos', product: 'Bag of Bones (White Cheddar and Cinnamon Sugar)', when: 'Halloween 2026',
      note: 'Skeleton-shaped seasonal Cheetos, returning in two flavours.',
      src: [['PepsiCo', 'https://www.pepsico.com/newsroom/stories/2026/halloween-snacks-drinks-variety-packs-from-pepsico-for-spooky-season'], ['Bakery&amp;Snacks', 'https://www.bakeryandsnacks.com/Article/2026/10/12/halloween-snacks-from-cheetos-hostess-chips-ahoy-and-more/']] },
  ];
  for (const x of SPOOKY) if (!names[x.country]) throw new Error(`halloween: country ${x.country} not in names`);
  const seasonal = drops.filter((d) => d.date >= '2026-09-01' && d.date <= '2026-12-31');
  const card = (x) => `<div class="explore-card" style="cursor:default">
        <span class="explore-icon">🎃</span><h3>${esc(x.brand)} ${x.product}</h3>
        <p><strong>${esc(x.when)}</strong> &#183; <a href="/${x.country}/">${esc(names[x.country])}</a></p>
        <p>${x.note}</p>
        <p class="sb-muted">Sources: ${x.src.map(([n, u]) => `<a href="${u}" target="_blank" rel="nofollow noopener">${n}</a>`).join(', ')}</p>
      </div>`;
  const halloweenBody = `
    <section class="cp-section" id="spooky">
      <h2>🎃 Halloween 2026 Chips</h2>
      <p>Halloween-themed chips and puffs on shelves this season, each confirmed by at least two sources.</p>
      <div class="explore-grid">
      ${SPOOKY.map(card).join('\n      ')}
      </div>
    </section>
    <section class="cp-section" id="limited">
      <h2>📅 Limited Editions Around the World</h2>
      <p>Other seasonal and limited-edition chips from our <a href="/limited-edition-chips/">drop calendar</a>, September to December 2026. Open a country for the details and sources.</p>
      ${[...new Set(seasonal.map((d) => d.country))].map((c) => { const inC = seasonal.filter((d) => d.country === c); return `<details style="border:1px solid var(--light-border);border-radius:12px;padding:.7rem 1rem;margin-bottom:.7rem;background:var(--paper)">
        <summary style="font-weight:700;color:var(--brown);cursor:pointer">${esc(names[c])} (${inC.length})</summary>
        <ul class="sb-list">
          ${inC.map((d) => `<li><strong>${esc(d.when)}</strong>: ${esc(d.brand)} ${esc(d.product)}. ${esc(d.note)} <span class="sb-muted">Source: <a href="${esc(d.source_url)}" target="_blank" rel="nofollow noopener">${esc(d.source_name)}</a></span></li>`).join('\n          ')}
        </ul>
        <p><a href="/${c}/">More about chips in ${esc(names[c].replace(/^\S+ /, ''))} &#8594;</a></p>
      </details>`; }).join('\n      ')}
    </section>`;
  const halloween = { slug: 'halloween-chips-2026', flag: '🎃', crumb: 'Halloween Chips 2026', ...CK, checked: '2026-10-30', checkedLabel: '30 October 2026', disc: false,
    h1: 'Spooky &amp; Limited-Edition Chips Around the World',
    title: 'Halloween Chips 2026: Spooky Flavours | World of Chips',
    desc: 'Halloween 2026 chips: Takis Zombie, Wotsits Bag of Bones, Cheetos Sweet Phantom Heat and Bag of Bones, plus limited-edition drops by country. Every item sourced.',
    introDark: 'Halloween 2026: the spooky chips on shelves now, plus the limited editions landing around the world.',
    intro: `Four Halloween picks from the UK and US, then ${seasonal.length} seasonal and limited-edition launches from our drop calendar. Every entry links to its source.`,
    sections: [], body: halloweenBody,
    faqs: [['What Halloween chips are out in 2026?', 'In the UK, Takis Zombie (habanero chilli, cucumber and lime) is back, and Wotsits has a limited-edition Bag of Bones Really Cheesy bag. In the US, PepsiCo lists Cheetos Sweet Phantom Heat Puffs and Cheetos Bag of Bones in White Cheddar and Cinnamon Sugar.']],
    sources: [], related: [['limited-edition-chips', '📅 Limited-edition drops'], ['spiciest-chips', '🌶️ Spice ladder'], ['christmas-chip-gifts-2026', '🎄 Christmas chip gifts 2026']] };

  // ---------- quiz ----------
  const Q = [
    ['Pick a Saturday-night snack mood:', [['Something sharp and tangy', 'united-kingdom canada'], ['Big, bold and spicy', 'mexico thailand'], ['Delicate and savoury', 'japan spain'], ['Sweet-meets-salty', 'south-korea united-states']]],
    ['Your ideal dip or topping:', [['Malt vinegar', 'united-kingdom'], ['Lime and chilli', 'mexico'], ['Seaweed and salt', 'japan'], ['Honey butter', 'south-korea'], ['Ketchup', 'canada'], ['Paprika', 'germany']]],
    ['Where would you rather eat chips?', [['At the pub', 'united-kingdom germany'], ['At a street-food stall', 'mexico thailand india'], ['On a bullet train', 'japan'], ['Tailgating before a game', 'united-states canada'], ['With tapas and a drink', 'spain']]],
    ['Pick a texture:', [['Ultra-thin and light', 'japan spain'], ['Thick, crunchy kettle', 'united-states united-kingdom'], ['Rolled and dense', 'mexico'], ['Wavy', 'india germany']]],
    ['How hot can you go?', [['No heat, please', 'spain japan germany'], ['A gentle kick', 'united-kingdom canada south-korea'], ['Properly spicy', 'india thailand'], ['Bring the fire', 'mexico united-states']]],
  ];
  const R = { 'united-kingdom': ['🇬🇧', 'a British crisp', 'Sharp, tangy and pub-ready: think cheese &amp; onion and salt &amp; vinegar.'], canada: ['🇨🇦', 'a Canadian ketchup chip', 'Tangy, a little sweet and proudly regional.'], mexico: ['🇲🇽', 'a Mexican chile-lime chip', 'Bold, loud and spicy, from Takis to Sabritas.'], japan: ['🇯🇵', 'a Japanese nori chip', 'Subtle, savoury and precise.'], 'south-korea': ['🇰🇷', 'a Korean honey butter chip', 'Sweet-meets-salty and a little bit viral.'], 'united-states': ['🇺🇸', 'an American kettle chip', 'Big flavours and crunch, from BBQ to Flamin\u2019 Hot.'], germany: ['🇩🇪', 'a German paprika chip', 'Mild, smoky-sweet and reliable.'], spain: ['🇪🇸', 'a Spanish olive-oil chip', 'Simple, salty and made for tapas.'], thailand: ['🇹🇭', 'a Thai tom yum chip', 'Hot, sour and fragrant.'], india: ['🇮🇳', 'an Indian Magic Masala chip', 'Spiced, tangy and moreish.'] };
  for (const s of Object.keys(R)) if (!fs.existsSync(path.join(ROOT, s, 'index.html'))) throw new Error(`quiz result /${s}/ missing`);
  const quizBody = `
    <section class="cp-section" id="quiz">
      <h2>Take the Quiz</h2>
      <form id="chip-quiz">
        ${Q.map(([q, opts], i) => `<fieldset style="border:1px solid var(--light-border);border-radius:12px;padding:.9rem 1rem;margin-bottom:.8rem;background:var(--paper)"><legend style="font-weight:700;color:var(--brown);padding:0 .3rem">${i + 1}. ${q}</legend>
          ${opts.map(([l, v], j) => `<label style="display:block;margin:.3rem 0;cursor:pointer"><input type="radio" name="q${i}" value="${v}"${j ? '' : ' required'}> ${l}</label>`).join('\n          ')}
        </fieldset>`).join('\n        ')}
        <p><button type="submit" class="buy-btn" style="border:0;cursor:pointer">Show my chip &#8594;</button></p>
      </form>
      <div id="quiz-result" class="gd-picks" hidden style="margin-left:0"></div>
    </section>
    <noscript><p>The quiz needs JavaScript. Browse the <a href="/#countries">country guides</a> instead.</p></noscript>`;
  const quizScript = `(function(){var R=${JSON.stringify(R)};var f=document.getElementById('chip-quiz'),out=document.getElementById('quiz-result');
function link(path,text,cls){var a=document.createElement('a');a.setAttribute('href',path);a.textContent=text;if(cls)a.className=cls;return a;}
function show(k,push){var r=R[k];if(!r)return;out.innerHTML='';var h=document.createElement('h3');h.style.fontFamily="'Playfair Display',serif";h.style.color='var(--brown)';h.textContent=r[0]+' You are '+r[1].replace(/&amp;/g,'&')+'!';var p=document.createElement('p');p.innerHTML=r[2];
var g=document.createElement('p');g.appendChild(link('/'+k+'/','Read your country guide and where to buy \u2192','buy-btn'));
var u=location.origin+'/which-chip-are-you/r/'+k+'/';var s=document.createElement('p');var b=document.createElement('button');b.type='button';b.className='cp-explore-link';b.style.cursor='pointer';b.textContent='Share my result';
b.addEventListener('click',function(){if(navigator.share){navigator.share({title:'Which country\u2019s chip are you?',url:u}).catch(function(){});}else if(navigator.clipboard){navigator.clipboard.writeText(u);b.textContent='Link copied!';}});
s.appendChild(b);s.appendChild(document.createTextNode(' '));s.appendChild(link(location.pathname,'Retake the quiz','cp-explore-link'));
out.appendChild(h);out.appendChild(p);out.appendChild(g);out.appendChild(s);out.hidden=false;if(push&&history.replaceState)history.replaceState(null,'','?r='+k);out.scrollIntoView({behavior:'smooth',block:'start'});}
f.addEventListener('submit',function(e){e.preventDefault();var sc={},best=null;var d=new FormData(f);d.forEach(function(v){v.split(' ').forEach(function(c){sc[c]=(sc[c]||0)+1;});});
Object.keys(sc).forEach(function(c){if(!best||sc[c]>sc[best])best=c;});show(best,true);});
var m=location.search.match(/[?&]r=([a-z-]+)/);if(m)show(m[1],false);})();`;
  const quiz = { slug: 'which-chip-are-you', flag: '❓', crumb: 'Chip Quiz', ...CK, disc: false,
    h1: 'Which Country\u2019s Chip Are You?',
    title: 'Quiz: Which Country\'s Chip Are You? | World of Chips',
    desc: 'Five quick questions match you to a country\'s signature chip, from British salt & vinegar to Korean honey butter, then take you to that country\'s chip guide. Shareable result link.',
    introDark: 'Five questions. Ten countries. One chip that is unmistakably you.',
    intro: 'Answer five quick questions and we&#8217;ll match you to a country&#8217;s signature chip, then send you to that country&#8217;s guide, with brands, flavours and where to buy. Your result gets its own link to share. Just for fun: the matching is our own light-hearted scoring.',
    sections: [], body: quizBody, script: quizScript,
    faqs: [['How does the chip quiz work?', 'Each answer adds points to one or more countries, and the country with the most points is your result. The scoring is our own light-hearted editorial mapping, not a scientific test.'], ['Can I share my quiz result?', 'Yes. Your result gets its own link (for example worldofchips.com/which-chip-are-you/r/japan/) that opens straight to the same result.']],
    sources: [], related: [['flavors', '🌍 Chip flavours'], ['spiciest-chips', '🌶️ Spice ladder'], ['make-chips-at-home', '🥔 Make chips at home']], quizResults: R };


  // ---------- community flavour submission (FormSubmit.co, no backend) ----------
  const countryOpts = fs.readdirSync(ROOT).filter((d) => /cp-facts/.test(fs.existsSync(path.join(ROOT, d, 'index.html')) ? fs.readFileSync(path.join(ROOT, d, 'index.html'), 'utf8') : ''))
    .sort().map((d) => d.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' '));
  const fld = 'display:block;width:100%;max-width:520px;padding:.55rem .7rem;border:1px solid var(--light-border);border-radius:8px;font:inherit;background:#fff;margin:.25rem 0 .9rem';
  const lab = (id, text, input) => `<label for="${id}" style="font-weight:700;color:var(--brown);font-size:.9rem">${text}</label>\n        ${input}`;
  const submitBody = `
    <section class="cp-section" id="thanks" hidden>
      <h2>Thank you!</h2>
      <p>Your flavour is in our inbox. We review every submission by hand and will add approved finds to the map and the country page, with credit if you gave a name or handle.</p>
    </section>
    <section class="cp-section" id="form">
      <h2>Submit a Flavour</h2>
      <form action="https://formsubmit.co/michaelvdlooij@mail.grokbot.com" method="POST" enctype="multipart/form-data" id="flavor-form">
        <input type="hidden" name="_subject" value="New World of Chips flavour submission">
        <input type="hidden" name="_captcha" value="true">
        <input type="hidden" name="_template" value="table">
        <input type="hidden" name="_next" value="https://worldofchips.com/submit-a-flavor/?sent=1">
        <input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">
        ${lab('f-credit', 'Name or handle for credit (optional)', `<input id="f-credit" name="credit" type="text" maxlength="60" style="${fld}">`)}
        ${lab('f-country', 'Country', `<input id="f-country" name="country" type="text" list="f-countries" required maxlength="60" style="${fld}"><datalist id="f-countries">${countryOpts.map((c) => `<option value="${c}"></option>`).join('')}</datalist>`)}
        ${lab('f-city', 'City (optional)', `<input id="f-city" name="city" type="text" maxlength="60" style="${fld}">`)}
        ${lab('f-flavor', 'Flavour or chip name', `<input id="f-flavor" name="flavor" type="text" required maxlength="80" style="${fld}">`)}
        ${lab('f-brand', 'Brand', `<input id="f-brand" name="brand" type="text" required maxlength="60" style="${fld}">`)}
        ${lab('f-desc', 'Short description (what does it taste like, where did you find it?)', `<textarea id="f-desc" name="description" required maxlength="500" rows="4" style="${fld}"></textarea>`)}
        ${lab('f-photo', 'Photo of the bag (JPG or PNG, max 10 MB)', `<input id="f-photo" name="attachment" type="file" accept="image/jpeg,image/png,image/webp" required style="${fld}">`)}
        ${lab('f-email', 'Email (optional, only to ask you a question; never published)', `<input id="f-email" name="email" type="email" maxlength="120" style="${fld}">`)}
        <label style="display:block;margin:.3rem 0 1rem;font-size:.9rem"><input type="checkbox" name="consent" value="yes" required> I took this photo and allow World of Chips to publish it with credit</label>
        <p><button type="submit" class="buy-btn" style="border:0;cursor:pointer">Send my flavour &#8594;</button></p>
        <p class="sb-muted">Submissions are sent by email via FormSubmit.co and reviewed by hand before anything is published. We only publish the name or handle you enter above.</p>
      </form>
    </section>`;
  const submit = { slug: 'submit-a-flavor', flag: '📸', crumb: 'Add Your Local Flavour', ...CK, disc: false,
    h1: 'Add Your Local Flavour to the Map',
    title: 'Add Your Local Chip Flavour to Our Map | World of Chips',
    desc: 'Spotted a local chip flavour we are missing? Send us a photo and a few details. Approved finds appear on the Global Chip Map and the country page, credited to you.',
    introDark: 'Found a chip flavour we haven&#8217;t covered? Snap the bag and tell us about it.',
    intro: 'Every approved submission gets a &#8220;Community finds&#8221; spot on the <a href="/#map-section">Global Chip Map</a> and on its country page, credited to the name or handle you choose. We check each entry by hand, so it can take a few days to appear.',
    sections: [], body: submitBody,
    script: `(function(){if(/[?&]sent=1/.test(location.search)){document.getElementById('thanks').hidden=false;document.getElementById('form').hidden=true;}})();`,
    faqs: [['How do I add a chip flavour to World of Chips?', 'Fill in the form on this page with the brand, flavour, country and a photo of the bag you took yourself. We review submissions by hand and add approved ones to the map and the country page.'], ['Will my email address be published?', 'No. Email is optional and only used if we have a question. We publish only the name or handle you enter for credit, or no name if you leave it blank.']],
    sources: [], related: [['flavors', '🌍 Chip flavours'], ['limited-edition-chips', '📅 Limited-edition drops'], ['which-chip-are-you', '❓ Chip quiz']] };

  // ---------- shrinkflation tracker (data/shrinkflation.json) ----------
  const SH = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'shrinkflation.json'), 'utf8'));
  const cname = (slug) => slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
  for (const c of SH.cases) { for (const k of ['year', 'country', 'brand', 'product', 'old', 'new', 'source_name', 'source_url']) if (!c[k]) throw new Error(`shrinkflation.json: case missing ${k}`); if (!fs.existsSync(path.join(ROOT, c.country, 'index.html'))) throw new Error(`shrinkflation.json: unknown country ${c.country}`); }
  const srcA = (c) => c.source_url.startsWith('/') ? `<a href="${esc(c.source_url)}">${esc(c.source_name)}</a>` : `<a href="${esc(c.source_url)}" target="_blank" rel="nofollow noopener">${esc(c.source_name)}</a>`;
  const shRows = SH.cases.map((c) => `<tr><th scope="row">${esc(c.brand)} ${esc(c.product)}</th><td><a href="/${esc(c.country)}/">${esc(cname(c.country))}</a></td><td>${esc(c.old)}</td><td>${esc(c.new)}</td><td>${c.pct.toFixed(1)}%</td><td>${esc(c.year)}</td><td>${esc(c.note)} ${srcA(c)}</td></tr>`).join('\n          ');
  const biggest = [...SH.cases].sort((a, b) => a.pct - b.pct)[0];
  const shrink = { slug: 'shrinkflation', flag: '📉', crumb: 'Shrinkflation Tracker', ...CK, disc: false,
    h1: 'The Chip Shrinkflation Tracker',
    title: 'Chip Shrinkflation Tracker | World of Chips',
    desc: `A sourced log of chip and crisp packs that got smaller: ${SH.cases.length} cases from Lay's, Walkers, Pringles, Doritos and others in the UK, US, Germany and the Netherlands, with old and new sizes.`,
    introDark: 'Same price, fewer crisps. Every case below links to its source.',
    intro: `Shrinkflation is when a pack gets smaller while the price stays the same or rises. This is a curated log of chip and crisp cases reported by consumer groups and the press, with the old and new size, the year and the source. It lists ${SH.cases.length} cases so far; the change percentages are worked out from the sizes shown. Seen a pack shrink? <a href="/submit-a-flavor/">Tell us</a>.`,
    sections: [],
    body: `
    <section class="cp-section" id="cases">
      <h2>The Log</h2>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Product</th><th scope="col">Country</th><th scope="col">Before</th><th scope="col">After</th><th scope="col">Change</th><th scope="col">Year</th><th scope="col">Notes &amp; source</th></tr></thead>
        <tbody>
          ${shRows}
        </tbody>
      </table>
      </div>
      <p class="sb-muted">Pack counts (multipacks) are shown where the source reports bags rather than grams. ShrinkRadar entries link to its Lay&#8217;s page, which cites the original consumer-group or press source shown in brackets.</p>
    </section>
    <section class="cp-section" id="background">
      <h2>The Bigger Picture</h2>
      <ul class="sb-list">
        ${SH.background.map((b) => `<li>${esc(b.text)} <span class="sb-muted">Source: <a href="${esc(b.source_url)}" target="_blank" rel="nofollow noopener">${esc(b.source_name)}</a></span></li>`).join('\n        ')}
      </ul>
      <p>Comparing prices across countries instead? See the <a href="/pringles-index/">Pringles Index</a>, which compares every country per 100 g.</p>
    </section>`,
    faqs: [
      ['What is shrinkflation?', 'Shrinkflation is when a product gets smaller, or a multipack loses items, while the price stays the same or rises, so you pay more per gram.'],
      ['Have Lay\'s bags got smaller?', 'Yes, in several markets. For example, Verbraucherzentrale Hamburg recorded German Lay\'s Paprika going from 175 g to 150 g in 2022, and Mouseprint recorded a US Lay\'s bag going from 15.25 oz to 13 oz in 2020 (both via ShrinkRadar).'],
      ['What is the biggest chip shrinkflation case in the log?', `${biggest.brand} ${biggest.product} (${cname(biggest.country)}, ${biggest.year}), which went from ${biggest.old} to ${biggest.new}, a change of ${biggest.pct.toFixed(1)}%.`],
    ],
    sources: [], related: [['pringles-index', '📊 Pringles Index'], ['limited-edition-chips', '📅 Limited-edition drops'], ['united-kingdom', '🇬🇧 United Kingdom']] };

  // ---------- ingredient study (scripts/ingredient_study.mjs, Open Food Facts 16 Nov 2026) ----------
  const ST = ingredientStudy();
  const SR = Object.fromEntries(ST.rows.map((r) => [r.slug, r]));
  const fmt = (n) => n.toLocaleString('en-US');
  const pc = (v) => `${v.pct.toFixed(1)}%`;
  const ofN = (r, k) => `${r.measures[k].count} of ${fmt(r.n)}`;
  const us = SR['united-states'], uk = SR['united-kingdom'], nl = SR.netherlands, mx = SR.mexico;
  const bar = (r, k, colour) => `<div style="display:flex;align-items:center;gap:.6rem;margin:.25rem 0"><span style="width:8.5rem;flex:none;font-size:.85rem">${esc(r.name)}</span><span style="flex:1;background:var(--light-border);border-radius:4px;height:1.1rem;position:relative"><span style="position:absolute;left:0;top:0;bottom:0;width:${r.measures[k].pct}%;background:${colour};border-radius:4px"></span></span><span style="width:3.5rem;flex:none;text-align:right;font-weight:700;font-size:.85rem">${pc(r.measures[k])}</span></div>`;
  const chart = (k, title, colour) => `<figure style="margin:1rem 0 1.4rem"><figcaption style="font-weight:700;color:var(--brown);margin-bottom:.4rem">${title}</figcaption>${ST.rows.map((r) => bar(r, k, colour)).join('')}</figure>`;
  const ci = (v) => `${v.ci[0]}&#8211;${v.ci[1]}%`;
  const tableRows = [
    ['Products in the sample', (r) => fmt(r.n)],
    ['Median number of ingredients', (r) => String(r.median_ingredients)],
    ['Three ingredients or fewer', (r) => pc(r.plain)],
    ...STUDY_MEASURES.map((m) => [esc(m.label), (r) => `${pc(r.measures[m.key])} <span class="sb-muted">(${r.measures[m.key].count})</span>`]),
  ];
  const study = { slug: 'whats-in-a-bag-of-chips', flag: '🧪', crumb: 'What’s in a Bag of Chips?', checked: '2026-11-16', checkedLabel: '16 November 2026', disc: false,
    h1: `What’s in a Bag of Chips? ${fmt(ST.unique_products)} Ingredient Lists Compared`,
    title: 'What’s in a Bag of Chips? US, UK, NL & Mexico | World of Chips',
    desc: `We read ${fmt(ST.unique_products)} chip ingredient lists from Open Food Facts. ${pc(uk.measures.yeast)} of UK chips list yeast extract but ${pc(uk.measures.msg)} list MSG; in the US, ${pc(us.measures.msg)} list MSG.`,
    introDark: 'MSG, yeast extract, sugar and frying oil in the United States, United Kingdom, Netherlands and Mexico, from the labels themselves.',
    intro: `We read the ingredient lists of ${fmt(ST.unique_products)} potato chips and crisps recorded in <a href="https://world.openfoodfacts.org/" target="_blank" rel="nofollow noopener">Open Food Facts</a> for the United States, the United Kingdom, the Netherlands and Mexico, and counted how often each one names MSG, yeast extract, sugar and each frying oil. These are counts of products listed in an open, volunteer-built database, not sales. The method and its limits are set out below, and the figures can be downloaded.`,
    sections: [],
    body: `
    <section class="cp-section" id="findings">
      <h2>What We Found</h2>
      <ul class="sb-list">
        <li><strong>British crisps use yeast extract, not MSG.</strong> ${pc(uk.measures.yeast)} of UK crisps list yeast extract (${ofN(uk, 'yeast')}), while ${pc(uk.measures.msg)} list MSG (${ofN(uk, 'msg')}).</li>
        <li><strong>MSG is more common in American chips.</strong> ${pc(us.measures.msg)} of US chips list MSG (${ofN(us, 'msg')}), about ${Math.round(us.measures.msg.pct / uk.measures.msg.pct * 10) / 10} times the UK share.</li>
        <li><strong>In Mexico, nearly half list MSG:</strong> ${pc(mx.measures.msg)} (${ofN(mx, 'msg')}). Mexico&#8217;s sample is small, so the true share could be anywhere from about ${mx.measures.msg.ci[0]}% to ${mx.measures.msg.ci[1]}%.</li>
        <li><strong>Cottonseed oil is an American habit.</strong> It appears in ${pc(us.measures.cottonseed)} of US ingredient lists (${ofN(us, 'cottonseed')}) and in none of the ${fmt(uk.n)} British or ${fmt(nl.n)} Dutch ones.</li>
        <li><strong>Sugar is common everywhere.</strong> Sugar or dextrose appears in ${pc(uk.measures.sugar)} of UK, ${pc(nl.measures.sugar)} of Dutch, ${pc(us.measures.sugar)} of US and ${pc(mx.measures.sugar)} of Mexican chips. Palm oil is rare: ${pc(us.measures.palm)} or less in every country.</li>
      </ul>
    </section>
    <section class="cp-section" id="charts">
      <h2>MSG and Yeast Extract by Country</h2>
      <p>Share of products whose ingredient list names each one.</p>
      ${chart('msg', 'Lists MSG (monosodium glutamate, E621)', 'var(--gold)')}
      ${chart('yeast', 'Lists yeast extract', 'var(--brown)')}
    </section>
    <section class="cp-section" id="table">
      <h2>All the Figures</h2>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Share of products that list&#8230;</th>${ST.rows.map((r) => `<th scope="col">${esc(r.name)}</th>`).join('')}</tr></thead>
        <tbody>
          ${tableRows.map(([label, f]) => `<tr><th scope="row">${label}</th>${ST.rows.map((r) => `<td>${f(r)}</td>`).join('')}</tr>`).join('\n          ')}
        </tbody>
      </table>
      </div>
      <p class="sb-muted">Number of products in brackets. An oil counts when the list names it anywhere, including &#8220;and/or&#8221; blends such as &#8220;canola, sunflower and/or corn oil&#8221;, so oil shares add up to more than 100%.</p>
      <p>Download: <a href="/data/chips/export/ingredients-by-country.csv">ingredients-by-country.csv</a> (with 95% confidence intervals). Open Database License; contains information from Open Food Facts.</p>
    </section>
    <section class="cp-section" id="method">
      <h2>How We Counted</h2>
      <ol class="sb-list">
        <li><strong>Data.</strong> The Open Food Facts nightly export of 16 November 2026, filtered to potato crisps that have an ingredient list. The same records power our <a href="/chips/">chip database</a>.</li>
        <li><strong>Countries.</strong> A product counts in every study country Open Food Facts tags it with. We left out France: most of its records are British supermarket crisps also sold there. Other countries had too few records.</li>
        <li><strong>Matching.</strong> We searched each list as printed, in English, Dutch, Spanish, French and German, for terms such as &#8220;monosodium glutamate&#8221;, &#8220;E621&#8221;, &#8220;glutamato monos&#243;dico&#8221; and &#8220;gistextract&#8221;, including common typos on scanned labels. Claims such as &#8220;no added MSG&#8221; were removed first, so they do not count as MSG.</li>
        <li><strong>Ingredient count.</strong> Ingredients separated by commas, with sub-ingredients in brackets folded into their parent. It is a rough guide, not an exact count.</li>
        <li><strong>Uncertainty.</strong> The CSV gives a 95% confidence interval for every share. For example, UK MSG is ${pc(uk.measures.msg)} (${ci(uk.measures.msg)}) and Mexico MSG is ${pc(mx.measures.msg)} (${ci(mx.measures.msg)}).</li>
      </ol>
    </section>
    <section class="cp-section" id="limits">
      <h2>What This Can&#8217;t Tell You</h2>
      <ul class="sb-list">
        <li>Open Food Facts is built by volunteers who scan packs. It covers some brands and shops better than others, and it is not weighted by sales: a best-seller counts the same as a niche bag.</li>
        <li>Some products appear more than once (different sizes or barcodes), and some ingredient lists are old or contain scanning errors.</li>
        <li>Yeast extract contains naturally occurring glutamate. This study counts what the label names, not what the food contains.</li>
        <li>Recipes change. Check the pack.</li>
      </ul>
    </section>`,
    faqs: [
      ['Do British crisps contain MSG?', `Few list it. In our sample, ${pc(uk.measures.msg)} of UK crisps (${ofN(uk, 'msg')}) list MSG, while ${pc(uk.measures.yeast)} list yeast extract, which is often used for a similar savoury taste.`],
      ['Do American chips have more MSG than British crisps?', `In our sample, yes: ${pc(us.measures.msg)} of US chips list MSG, against ${pc(uk.measures.msg)} of UK crisps. These are counts of products listed in Open Food Facts, not sales.`],
      ['Is palm oil common in potato chips?', `Not in these four countries. Palm oil appears in ${pc(us.measures.palm)} of US, ${pc(uk.measures.palm)} of UK, ${pc(nl.measures.palm)} of Dutch and ${pc(mx.measures.palm)} of Mexican ingredient lists in our sample.`],
    ],
    sources: ['https://world.openfoodfacts.org/', 'https://opendatacommons.org/licenses/odbl/1-0/'],
    related: [['chips', '🔎 Chip database'], ['pringles-index', '📊 Pringles Index'], ['united-kingdom', '🇬🇧 United Kingdom'], ['united-states', '🇺🇸 United States'], ['mexico', '🇲🇽 Mexico']] };

  // ---------- why chips can't be called parmesan (Hallandsposten, 21 Nov 2026) ----------
  const HP = 'https://www.hallandsposten.se/hallands-affarer/populara-chipsen-forbjuds-far-inte-heta-parmesan.898b4e77-06f4-52be-aa38-032195e91d84';
  const REG = 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1143';
  const PARMCASE = 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62005CJ0132';
  const FETACASE = 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62002CJ0465';
  const FETAEC = 'https://agriculture.ec.europa.eu/farming/geographical-indications-and-quality-schemes/geographical-indications-food-and-drink/feta-pdo_en';
  const CHAMP = 'https://www.gov.uk/protected-food-drink-names/champagne';
  const extA = (href, label) => `<a href="${esc(href)}" target="_blank" rel="nofollow noopener">${label}</a>`;
  const parmesan = { slug: 'why-chips-cant-be-called-parmesan', flag: '🧀', crumb: 'Why chips can’t be called parmesan', checked: '2026-11-22', checkedLabel: '22 November 2026', disc: false,
    h1: 'Why Chips Can’t Be Called Parmesan',
    title: 'Why Chips Can’t Be Called Parmesan | World of Chips',
    desc: 'Parmesan is an EU protected name for Parmigiano Reggiano. Gårdschips in Laholm, Sweden, is renaming two flavours from 1 May 2027. The recipe stays the same.',
    introDark: 'A protected cheese name, a cheese powder, and a Swedish crisp that is changing its label.',
    intro: `In the European Union, parmesan is not a free word for any hard, salty cheese. It points to Parmigiano Reggiano, a protected designation of origin. That is why a chip factory in Laholm, Sweden, is dropping the name from its best-selling flavour. The facts of the case below are from ${extA(HP, 'Hallandsposten')} (Jonatan Gernes, 21 November 2026). The short version is in our <a href="/news/#gardschips-parmesan-name-ban-2026">news item</a>.`,
    sections: [],
    body: `
    <section class="cp-section" id="protected-names">
      <h2>What a protected food name is</h2>
      <p>A protected designation of origin is a name the EU registers for a product from a specific place, region or, in exceptional cases, a country. The product&#8217;s quality or characteristics have to be essentially or exclusively due to that place, and every production step has to happen in the defined area. ${extA(REG, 'Regulation (EU) 2024/1143')}, Article 46, is the current definition for agricultural products.</p>
      <p>Once a name is on the register, Article 26 of that regulation protects it against misuse, imitation and evocation. The protection still applies if the true origin is shown, if the name is translated, or if the product is used as an ingredient. Words such as &#8220;style&#8221;, &#8220;type&#8221; or &#8220;flavour&#8221; next to the name do not lift the protection.</p>
      <p>Parmigiano Reggiano is one of those registered names. In 2008 the EU Court of Justice said that using &#8220;Parmesan&#8221; on a hard cheese, grated or meant to be grated, evokes Parmigiano Reggiano: the names sound and look alike, and they are conceptually close. The Court dismissed the Commission&#8217;s case against Germany because the Commission had not proved that Germany failed to meet its obligations. The useful point for labelling is the evocation finding, in ${extA(PARMCASE, 'Case C-132/05, Commission v Germany')} (26 February 2008).</p>
    </section>
    <section class="cp-section" id="powder">
      <h2>Why the powder mattered in this case</h2>
      <p>A separate rule covers a protected name in the name of another food. Article 27 of the same regulation says the name may be used for a processed product that contains the protected product as an ingredient only when three things are true: the food contains no comparable product in its place, the protected ingredient is used in a large enough quantity to give the food an essential characteristic, and the label states the percentage.</p>
      <p>The regulation does not set out a special rule for cheese that has been turned into powder. In the Gårdschips case, that was the reason the local authority gave. Hallandsposten reports that Annica Hegefeldt, environment chief for Laholm municipality, said that once the cheese is ground, frozen and given anti-caking agents to make a powder, it has been changed enough that it cannot be called parmesan, even though real parmesan is used. Laholm&#8217;s environment unit drafted the decision with guidance from Livsmedelsverket, the Swedish Food Agency.</p>
    </section>
    <section class="cp-section" id="gardschips">
      <h2>The Gårdschips case</h2>
      <p>Gårdschips is made at the chip factory in Laholm, in Halland, <a href="/sweden/">Sweden</a>. Hallandsposten reports that the company is owned by SNX Production AB and that Peter Eriksson is its chief executive. Parmesan is its best-selling flavour.</p>
      <p>An Italian producer group representing the cheesemakers objected about two years ago. The objection cited the EU protected designation of origin Parmigiano Reggiano, a cheese from <a href="/italy/">Italy</a>.</p>
      <p>Laholm&#8217;s environment unit drafted a decision to ban the products named Parmesan and Dill och parmesan from 1 May 2027. The company will comply. It is renaming the product and is not changing the recipe. The new name is not finalised. Site manager Hanna Åhsberg said grated cheese would not stick to hot chips, so the cheese has to be a powder. Hallandsposten reports that the manufacturer has five months to change the packaging.</p>
      <p>Dill och parmesan is a dill-and-parmesan flavour, not the same thing as the dill-pickle chips on our <a href="/flavors/dill-pickle/">dill pickle page</a> or the British <a href="/flavors/cheese-and-onion/">cheese and onion</a> crisp. Those pages are here because cheese and dill are the flavour families this dispute sits next to.</p>
    </section>
    <section class="cp-section" id="other-names">
      <h2>Other protected names</h2>
      <p>The same kind of protection applies to other registered names.</p>
      <ul class="sb-list">
        <li><strong>Feta</strong> is a protected designation of origin for a cheese from Greece. The Court of Justice upheld that registration in 2005 (${extA(FETACASE, 'joined cases C-465/02 and C-466/02')}). The European Commission&#8217;s <a href="${esc(FETAEC)}" target="_blank" rel="nofollow noopener">feta page</a> describes the cheese.</li>
        <li><strong>Champagne</strong> is a protected designation of origin for wine from the Champagne region of France. The UK&#8217;s register of protected names, which records the earlier EU registration, lists it as a wine PDO first registered with the EU on 18 September 1973 (${extA(CHAMP, 'Champagne on GOV.UK')}).</li>
      </ul>
      <p>In each case the registered name is reserved for the product that meets the specification. Using it on something else is a labelling question of the same family, not a claim that any particular crisp brand has been told to rename a bag.</p>
    </section>
    <section class="cp-section" id="shoppers">
      <h2>What it means for shoppers</h2>
      <p>If you buy Gårdschips Parmesan or Dill och parmesan, the taste is not what is changing. The company is keeping the recipe and changing the name. From 1 May 2027 those two names are the ones the draft decision would take off the bags.</p>
      <p>This page will be updated when the new name is announced.</p>
    </section>`,
    faqs: [
      ['Why can&#8217;t chips be called parmesan?', 'In the EU, Parmesan evokes the protected name Parmigiano Reggiano. A processed food may use a protected name in its own name only when it contains no comparable substitute, uses enough of the ingredient to give the food an essential characteristic, and prints the percentage. In this case, Hallandsposten reports that Laholm municipality has drafted a decision stopping Gårdschips from using Parmesan and Dill och parmesan from 1 May 2027, because the cheese is ground, frozen and given anti-caking agents to make a powder.'],
      ['Will Gårdschips Parmesan taste different?', 'No change of recipe has been announced. Hallandsposten reports that the company will comply by renaming the product and will not change the recipe. The new name is not finalised.'],
      ['When do the Parmesan names have to come off the bags?', 'The draft decision bans the names Parmesan and Dill och parmesan from 1 May 2027. Hallandsposten reports that the manufacturer has five months to change the packaging.'],
      ['What is a protected designation of origin?', 'It is an EU name for a product from a defined place, whose quality or characteristics are essentially or exclusively due to that place, and whose production steps all take place there. Registered names are protected against misuse, imitation and evocation, including translations and use on a food that contains the product as an ingredient.'],
      ['When will this page give the new flavour name?', 'The new name is not finalised. This page will be updated when the new name is announced.'],
    ],
    sources: [HP, REG, PARMCASE, FETACASE, FETAEC, CHAMP],
    related: [['sweden', '🇸🇪 Chips in Sweden'], ['italy', '🇮🇹 Chips in Italy'], ['flavors/cheese-and-onion', '🧀 Cheese &amp; onion'], ['flavors/dill-pickle', '🥒 Dill pickle'], ['flavors', '🌍 All chip flavours']] };

  // ---------- are smoky bacon crisps being banned? (11 Dec 2026) ----------
  const SM = {
    ec: 'https://ec.europa.eu/newsroom/sante/items/827828/en',
    reg: 'https://eur-lex.europa.eu/eli/2024/2067/oj',
    fw: 'https://foodwatch.org/en/european-ban-on-smoke-flavourings-step-in-the-right-direction',
    it: 'https://irishtimes.com/ireland/2026/11/12/kerry-group-fails-in-challenge-to-eus-phasing-out-of-smoke-flavourings/',
    gbn: 'https://www.gbnews.com/politics/brexit-fury-nigel-farage-keir-starmer-british-product',
    nf: 'https://www.newfoodmagazine.com/uk-eu-brexit-reset-agreement-signed-to-target-food-trade-and-sustainability/2137052.article',
    sps: 'https://www.gov.uk/government/publications/ukeu-summit-2026-key-documents/uk-eu-summit-2026-explainer-sps-html',
    scope: 'https://www.gov.uk/government/news/uk-eu-sps-agreement-legislation-in-scope',
    fish: 'https://www.gov.uk/government/publications/sps-agreement-preparing-your-business/fish-and-shellfish-preparing-your-business',
    grocer: 'https://www.thegrocer.co.uk/analysis-and-features/is-food-and-drink-ready-for-the-eu-reset/716992.article',
  };
  const smoky = { slug: 'smoky-bacon-crisps-ban', flag: '🥓', crumb: 'Are smoky bacon crisps being banned?', checked: '2026-12-11', checkedLabel: '11 December 2026', disc: false,
    h1: 'Are Smoky Bacon Crisps Being Banned in the UK?',
    title: 'Are Smoky Bacon Crisps Being Banned? | World of Chips',
    desc: 'Nigel Farage says the UK–EU food deal means smoky bacon crisps can’t be made in the UK. What the rules say: 8 smoke flavourings, the EU dates, and 1 March 2028 for the UK.',
    introDark: 'A viral claim, an EU rule on eight smoke flavourings, and a UK deal that starts in 2028.',
    intro: `Nigel Farage has said that the UK&#8217;s new food agreement with the EU means smoky bacon crisps can no longer be made in Britain. This page sets out what the rules actually cover and when they apply. In short: the rules remove eight specific smoke flavourings, not the smoky bacon flavour itself, and in Great Britain they are not due to apply until 1 March 2028.`,
    sections: [],
    body: `
    <section class="cp-section" id="claim">
      <h2>The claim</h2>
      <p>Speaking on GB News, Nigel Farage, leader of Reform UK, said the government&#8217;s EU reset &#8220;has harmonised us with EU food rules&#8221; and that, as a result, &#8220;your traditional smoky bacon crisps can no longer be manufactured in this country&#8221; (${extA(SM.gbn, 'GB News')}). He has repeated the point in a video on TikTok.</p>
      <p>The UK government describes the same agreement differently: it says the deal will make it easier and cheaper to move many products between the UK and the EU and help ease pressure on food prices (${extA(SM.sps, 'GOV.UK explainer')}).</p>
    </section>
    <section class="cp-section" id="eu-rule">
      <h2>What the EU rule does</h2>
      <p>In April 2024, EU member states backed a European Commission proposal not to renew the authorisation of eight smoke flavourings (${extA(SM.ec, 'European Commission')}). The rule was adopted as ${extA(SM.reg, 'Implementing Regulation (EU) 2024/2067')}. According to the food-safety group foodwatch, the European Food Safety Authority found that six of the eight contain substances that can damage DNA, and could not rule out such effects for the other two (${extA(SM.fw, 'foodwatch')}).</p>
      <p>The phase-out depends on how the flavouring is used:</p>
      <ul class="sb-list">
        <li><strong>Added for extra flavour</strong> (crisps, soups, sauces): two years, which ran until July 2026.</li>
        <li><strong>Used instead of traditional smoking</strong> (ham, fish, cheese): five years, until July 2029.</li>
      </ul>
      <p>The flavour is not banned. EU producers have mostly moved to alternative ingredients that give a similar taste, according to ${extA(SM.it, 'The Irish Times')}, which also reported in November 2026 that the ingredients company Kerry Group lost its court challenge to the rule.</p>
    </section>
    <section class="cp-section" id="uk">
      <h2>What changes in the UK, and when</h2>
      <p>The eight flavourings remain authorised in Great Britain for now (${extA(SM.fish, 'GOV.UK')}). Northern Ireland already follows the EU rule under the Windsor Framework (${extA(SM.grocer, 'The Grocer')}).</p>
      <p>The UK and the EU formally confirmed their food and farming agreement (the SPS agreement) at a summit in Brussels on 20 November 2026 (${extA(SM.nf, 'New Food Magazine')}). The government says it will apply from 1 March 2028, subject to UK and EU procedures, and that the whole UK and the EU will then have the same rules in the areas it covers (${extA(SM.sps, 'GOV.UK')}). The EU smoke-flavourings regulation is on the government&#8217;s list of legislation in scope (${extA(SM.scope, 'GOV.UK')}).</p>
      <p>So, unless the terms change, crisps made in Great Britain would have to stop using the eight flavourings from 2028. Makers that use them would need to reformulate, as EU makers have already done. Public information does not say which British brands use the affected flavourings, so we are not naming any.</p>
    </section>
    <section class="cp-section" id="shoppers">
      <h2>What it means for shoppers</h2>
      <p>Smoky bacon crisps are still on sale in the EU, made with other ingredients. In Great Britain nothing changes before 2028. Whether a reformulated bag tastes different is the open question, and the one we would like to hear your view on.</p>
      <p>Looking for British crisps abroad? See our guide to <a href="/best-british-crisps-to-buy-online/">British crisps you can buy online</a>, or the <a href="/flavors/bbq/">barbecue flavour page</a> for the wider smoky family.</p>
    </section>`,
    faqs: [
      ['Are smoky bacon crisps being banned in the UK?', 'Not the flavour. The UK–EU SPS agreement, which the government says will apply from 1 March 2028, brings the EU rule on eight smoke flavourings into force in Great Britain. Crisps that use those flavourings would need new recipes; smoky bacon crisps made with other ingredients can still be sold, as they are in the EU.'],
      ['Why did the EU stop allowing the smoke flavourings?', 'The European Food Safety Authority found that six of the eight contain substances that can damage DNA and could not rule out such effects for the other two, according to foodwatch. The EU did not renew their authorisation in 2024.'],
      ['When did the EU rule apply to crisps?', 'For foods where the smoke flavouring is added for extra flavour, such as crisps, soups and sauces, the phase-out period was two years, until July 2026. For foods where it replaces traditional smoking, such as ham, fish and cheese, it is five years, until July 2029.'],
      ['What did Nigel Farage say?', 'On GB News he said the EU reset has harmonised the UK with EU food rules, so traditional smoky bacon crisps can no longer be manufactured in the UK. The agreement is due to apply from 1 March 2028.'],
      ['Which brands are affected?', 'Public information does not say which British brands use the eight affected flavourings, so we do not name any.'],
    ],
    sources: [SM.gbn, SM.sps, SM.ec, SM.reg, SM.fw, SM.it, SM.fish, SM.grocer, SM.nf, SM.scope],
    related: [['united-kingdom', '🇬🇧 Crisps in the UK'], ['best-british-crisps-to-buy-online', '🛒 British crisps to buy online'], ['flavors/bbq', '🔥 Barbecue flavour'], ['why-chips-cant-be-called-parmesan', '🧀 Why chips can’t be called parmesan'], ['flavors', '🌍 All chip flavours']] };

  // ---------- classroom page (6 Dec 2026): for teachers, no affiliate links ----------
  const PI = (() => {
    const lines = fs.readFileSync(path.join(ROOT, 'data', 'pringles_index_2026-10.csv'), 'utf8').trim().split('\n');
    const head = lines[0].split(',');
    const rows = lines.slice(1).map((l) => { const v = l.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((x) => x.replace(/,$/, '').replace(/^"|"$/g, '')); return Object.fromEntries(head.map((h, i) => [h, v[i]])); });
    return (c) => rows.find((r) => r.country === c);
  })();
  const SYM = { USD: '$', GBP: '£', AUD: 'A$', EUR: '€', MXN: 'MX$' };
  const mathRows = ['United States', 'United Kingdom', 'France', 'Australia', 'Mexico'].map((c) => {
    const r = PI(c); const price = +r.local_price, g = +r.pack_grams, fx = +r.fx_local_per_usd;
    const per100 = price / g * 100, usd = per100 / fx;
    return { c, cur: r.currency, sym: SYM[r.currency], price, g, fx, per100, usd };
  });
  const ranked = [...mathRows].sort((a, b) => b.usd - a.usd);
  const money = (sym, v) => `${sym}${v.toFixed(2)}`;
  const MAP_ROWS = [
    ['Canada', 'Ketchup', 'North America'], ['Mexico', 'Esquites (street-corn flavour)', 'North America'], ['Peru', 'Papas Nativas (native Andean potatoes)', 'South America'],
    ['United Kingdom', 'Marmite', 'Europe'], ['Germany', 'Currywurst', 'Europe'], ['Spain', 'Iberian Ham', 'Europe'], ['Egypt', 'Kebab', 'Africa'],
    ['India', 'Chaat Chaska', 'Asia'], ['South Korea', 'Honey Butter', 'Asia'], ['Japan', 'Wasabi', 'Asia'], ['Australia', 'Honey Soy Chicken', 'Oceania'],
  ];
  const classroom = { slug: 'chips-around-the-world-classroom', flag: '🏫', crumb: 'For Teachers', checked: '2026-12-06', checkedLabel: '6 December 2026', checkedVerb: 'Updated', disc: false,
    h1: 'Chips Around the World: Free Classroom Activities',
    title: 'Chips Around the World: Free Lesson Ideas | World of Chips',
    desc: 'Three free, printable classroom activities about potato chips around the world: a flavour map hunt, a unit-price maths task with real Pringles prices from five countries, and discussion questions. With answers.',
    introDark: 'Three printable activities for ages 9 to 14: geography, maths and culture, using real data from 28 countries.',
    intro: 'Potato chips are sold almost everywhere, but the flavours change from country to country, and so does the price of the same can. That makes them a friendly way into geography, unit prices and culture. Below are three activities for pupils aged about 9 to 14, each 15 to 30 minutes, with answers at the end. They are free to print and copy for classroom use, with no sign-up. This page has no shop links.',
    sections: [],
    body: `
    <p class="print-hide"><button type="button" class="btn-primary" onclick="window.print()">&#128424; Print the worksheets</button></p>
    <section class="cp-section" id="map-hunt">
      <h2>Activity 1: The Flavour Map Hunt (geography, 20 minutes)</h2>
      <p>Each country below sells a chip flavour you are unlikely to find anywhere else. Give pupils a blank world map, such as the free <a href="https://commons.wikimedia.org/wiki/File:BlankMap-World.svg" target="_blank" rel="noopener">blank world map on Wikimedia Commons</a>.</p>
      <ol class="sb-list">
        <li>Find each country and colour it in. Write the flavour next to it.</li>
        <li>Which continent has the most countries on the list?</li>
        <li>Choose one flavour you don&#8217;t know. Find out what the food is and where it comes from.</li>
        <li>Invent a chip flavour for where you live. Which local food would you choose, and why?</li>
      </ol>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Country</th><th scope="col">A flavour sold there</th><th scope="col">Continent</th></tr></thead>
        <tbody>
          ${MAP_ROWS.map(([c, f]) => `<tr><td>${esc(c)}</td><td>${esc(f)}</td><td>&nbsp;</td></tr>`).join('\n          ')}
        </tbody>
      </table>
      </div>
      <p class="sb-muted">Flavours from our country guides, such as <a href="/canada/">Canada</a>, <a href="/japan/">Japan</a> and <a href="/egypt/">Egypt</a>.</p>
    </section>
    <section class="cp-section" id="unit-price">
      <h2>Activity 2: Same Can, Different Price (maths, 25 minutes)</h2>
      <p>A can of Pringles Original is sold in many countries, but cans come in different sizes and prices are in different currencies. To compare fairly, work out the price of 100 grams, then change it into US dollars.</p>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Country</th><th scope="col">Price of one can</th><th scope="col">Can size</th><th scope="col">1 US dollar =</th><th scope="col">Price per 100 g</th><th scope="col">In US dollars</th></tr></thead>
        <tbody>
          ${mathRows.map((r) => `<tr><td>${esc(r.c)}</td><td>${esc(r.sym)}${r.price.toFixed(2)}</td><td>${r.g} g</td><td>${r.fx.toFixed(4)} ${esc(r.cur)}</td><td>&nbsp;</td><td>&nbsp;</td></tr>`).join('\n          ')}
        </tbody>
      </table>
      </div>
      <ol class="sb-list">
        <li><strong>Price per 100 g</strong> = price &#247; can size &#215; 100. Round to 2 decimal places.</li>
        <li><strong>In US dollars</strong> = price per 100 g &#247; the exchange rate.</li>
        <li>Rank the five countries from most to least expensive.</li>
        <li>Discuss: why might the same product cost more in one country than another? Think about taxes, importing, shop prices and wages.</li>
      </ol>
      <p class="sb-muted">Prices are regular shelf prices from our <a href="/pringles-index/">Pringles Index</a> (October 2026 edition, prices checked 27&#8211;29 October 2026), with the exchange rates used there. Prices change; the method is the point.</p>
    </section>
    <section class="cp-section" id="discuss">
      <h2>Activity 3: Why Do Flavours Differ? (culture, 15 to 30 minutes)</h2>
      <ul class="sb-list">
        <li><strong>Warm-up:</strong> take the one-minute quiz <a href="/which-chip-are-you/">Which country&#8217;s chip are you?</a> as a class.</li>
        <li>Several flavours on the map are named after a dish: currywurst, esquites, kebab. Why would a chip company copy a famous local dish?</li>
        <li>Peru&#8217;s flavour is about the potatoes themselves. What does that tell you about where potatoes come from?</li>
        <li>For older pupils: <a href="/whats-in-a-bag-of-chips/">What&#8217;s in a bag of chips?</a> compares ingredient labels in four countries, and <a href="/shrinkflation/">Shrinkflation</a> shows packs getting smaller. Ask: what can a label tell you, and what can&#8217;t it?</li>
      </ul>
    </section>
    <section class="cp-section" id="answers">
      <h2>Answers</h2>
      <details class="answers">
        <summary>Show the answers</summary>
        <p><strong>Activity 1.</strong> ${MAP_ROWS.map(([c, , k]) => `${esc(c)}: ${k}`).join('; ')}. Asia and Europe have three countries each; North America has two.</p>
        <p><strong>Activity 2.</strong></p>
        <ul class="sb-list">
          ${mathRows.map((r) => `<li>${esc(r.c)}: ${esc(r.sym)}${r.price.toFixed(2)} &#247; ${r.g} &#215; 100 = ${money(r.sym, r.per100)} per 100 g; ${money(r.sym, r.per100)} &#247; ${r.fx.toFixed(4)} = ${money('$', r.usd)}</li>`).join('\n          ')}
        </ul>
        <p>Most to least expensive: ${ranked.map((r) => `${esc(r.c)} (${money('$', r.usd)})`).join(', ')}.</p>
      </details>
    </section>`,
    faqs: [
      ['Can I print and copy these activities?', 'Yes. They are free to print and copy for classroom use. A link back to this page is appreciated.'],
      ['What age are the activities for?', 'They are written for pupils aged about 9 to 14. Activity 2 suits pupils who can divide decimals; younger pupils can do just the price-per-100-grams step.'],
      ['Where do the figures come from?', 'The flavours come from our country guides and the prices from the World of Chips Pringles Index, October 2026 edition, which lists the shop and date for every price.'],
    ],
    sources: [],
    related: [['which-chip-are-you', '❓ Chip quiz'], ['pringles-index', '📊 Pringles Index'], ['flavors', '🌍 Chip flavours'], ['whats-in-a-bag-of-chips', '🧪 What’s in a bag?']],
  };
  return [...hubAndRecipe, ...cluster.map((g) => ({ ...CK, ...g })), spice, superBowlPage({ S, D, buy, esc }), pringlesFlavoursPage({ ROOT, S, buy }), flavorIndex, ...flavorPages, calendar, halloween, quiz, submit, pringlesPage({ esc, ROOT, CK }), priceReportPage({ esc, ROOT }), shrink, study, parmesan, smoky, classroom].map((g) => ({ ...CK, ...g }));
}
