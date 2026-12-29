// Five guides added December 2026:
//   /best-chips-for-dipping/  /chip-gift-baskets/  /korean-snack-box/
//   /lays-flavours-around-the-world/  /takis-flavours-ranked/
// Facts were checked on CHECKED. Prices are quoted only with that date.
// Snack-box buttons sit above the first Amazon link. Amazon hrefs use the default
// tag; build_guides.mjs retags them to the guides section tag.
import { UNIVERSAL_YUMS_AWIN, AWIN_REL, DAEBAK_LINK, DAEBAK_REL, PAKU_URL, PAKU_REL } from './affiliate_tags.mjs';

const CHECKED = '2026-12-24';
const CHECKED_LABEL = '24 December 2026';
const ext = (href, label) => `<a href="${href}" target="_blank" rel="nofollow noopener">${label}</a>`;
const yums = (label) => `<a href="${UNIVERSAL_YUMS_AWIN.replace(/&/g, '&amp;')}" target="_blank" rel="${AWIN_REL}" data-affiliate="universalyums">${label}</a>`;
const daebak = (label) => `<a href="${DAEBAK_LINK}" target="_blank" rel="${DAEBAK_REL}" data-affiliate="daebak">${label}</a>`;
const paku = (label) => `<a href="${PAKU_URL}" target="_blank" rel="${PAKU_REL}" data-affiliate="paku">${label}</a>`;

export default function fivePages({ amazonSearch, amazonDp, esc }) {
  const S = (q) => amazonSearch(q);
  const amz = (href, label) => `<a href="${esc(href)}" target="_blank" rel="sponsored nofollow noopener">${label}</a>`;

  const dipping = {
    slug: 'best-chips-for-dipping', flag: '🥣', crumb: 'Best Chips for Dipping',
    checked: CHECKED, checkedLabel: CHECKED_LABEL, yumsTop: true,
    h1: 'Best Chips for Dipping',
    title: 'Best Chips for Dipping: Picks by Dip | World of Chips',
    desc: 'Which chip shapes and cuts hold which dips, with picks you can buy: ridged chips for French onion, kettle chips for heavier dips, and scoops for salsa.',
    introDark: 'Sturdy chips for heavy dips. Match the chip to the bowl, then buy the bag.',
    intro: 'The one rule: use a sturdy chip for a heavy dip. Thin classic potato chips snap in thick dips, while ridges, a kettle crunch or a scoop shape give the dip something to cling to. The pairings below match our <a href="/super-bowl-chips/">Super Bowl chip guide</a>, so the two pages agree.',
    sections: [],
    top: `
    <section class="cp-section" id="quick-picks">
      <h2>Quick picks by dip</h2>
      <p>These are the same pairings as the Super Bowl dip table. They are our picks for which chip holds each dip, not a sales ranking.</p>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Dip</th><th scope="col">Best chip type</th><th scope="col">Why</th><th scope="col">Example product</th></tr></thead>
        <tbody>
          <tr><th scope="row">Salsa</th><td>Scoop-shaped tortilla chips</td><td>Thin salsa needs a bowl, not a flat chip</td><td>Tostitos Scoops</td></tr>
          <tr><th scope="row">Queso</th><td>Thick restaurant-style tortilla chips</td><td>Warm cheese is heavy; thin chips snap</td><td>Restaurant-style tortilla chips</td></tr>
          <tr><th scope="row">French onion dip</th><td>Ridged potato chips</td><td>Ridges hold a cold, creamy dip</td><td>Ruffles Original</td></tr>
          <tr><th scope="row">Ranch</th><td>Kettle chips or spicy chips</td><td>It cools the heat</td><td>Cape Cod kettle chips, jalape&#241;o</td></tr>
          <tr><th scope="row">Guacamole</th><td>Lime tortilla chips</td><td>Lime is already in the bowl</td><td>Lime tortilla chips</td></tr>
          <tr><th scope="row">Buffalo chicken dip</th><td>Scoops or thick corn chips</td><td>It is a scoop-and-lift dip</td><td>Fritos Scoops</td></tr>
        </tbody>
      </table>
      </div>
      <p class="sb-muted">Pairings match <a href="/super-bowl-chips/#dips">Which chip goes with which dip?</a> on the Super Bowl guide. We do not repeat that page&#8217;s Instacart order figures here.</p>
    </section>
    <section class="cp-section" id="what-makes">
      <h2>What makes a chip good for dipping</h2>
      <ul class="sb-list">
        <li><strong>Thickness.</strong> ${ext('https://www.consumerreports.org/food/tortilla-chips/best-tortilla-chips-and-potato-chips-for-your-dip-a1158833466/', 'Consumer Reports')} found classic thin potato chips too fragile for dipping, and kettle chips thicker and sturdier. ${ext('https://sporked.com/article/best-chips-for-dipping/', 'Sporked')} likewise calls kettle chips thick and rigid enough to hold up to most dips.</li>
        <li><strong>Ridges.</strong> Consumer Reports quotes a Michigan State potato researcher: if he is dipping, he goes for the ridges. Its tester calls ridged chips reinforced flat chips, slightly stronger against bending. Ruffles describes its ridges as made to hold dips; Target&#8217;s Ruffles listing says the thick ridges hold up to thick dips and suggests onion dip.</li>
        <li><strong>Kettle cooking.</strong> Consumer Reports says kettle chips, fried longer at a lower temperature, tend to be thicker and better for heavy dips such as spinach-artichoke and buffalo chicken. Sporked pairs kettle chips with creamy onion dip or ranch.</li>
        <li><strong>Bowl shape.</strong> Consumer Reports found Tostitos Scoops suited to chunky salsa, because the cup holds pieces that roll off a flat chip. The cups were too delicate for the thickest dips in that test.</li>
      </ul>
    </section>
    <section class="cp-section" id="ridged">
      <h2>Best ridged chips</h2>
      <p>For French onion dip and other cold, creamy dips, start with a ridged potato chip. Ruffles is the ridged brand Consumer Reports names, and our Super Bowl table uses Ruffles Original as the example for onion dip. Ridges work best when they point into the dip rather than lying flat, Consumer Reports notes.</p>
    </section>
    <section class="cp-section" id="kettle">
      <h2>Best kettle chips</h2>
      <p>Kettle chips are the sturdy choice for ranch, and Consumer Reports also recommends them for spinach-artichoke dip. Our Super Bowl table pairs ranch with kettle chips or spicy chips, because the dip cools the heat. Cape Cod&#8217;s Sweet &amp; Spicy Jalape&#241;o is the kettle example already on our spicy-chips guide.</p>
    </section>
    <section class="cp-section" id="scoops">
      <h2>Best scoop or bowl-shaped chips</h2>
      <p>Scoop and bowl shapes are tortilla chips, not potato chips. Use them for salsa and buffalo chicken dip, as the Super Bowl table does. For a fuller tortilla-chip shop, see that guide&#8217;s party picks. This page stays with potato chips for the ridged and kettle sections, and treats scoops as the cross-reference.</p>
    </section>
    <section class="cp-section" id="world">
      <h2>Dips from around the world and the chips that go with them</h2>
      <ul class="sb-list">
        <li><strong>United States.</strong> French onion dip, also called California dip, is sour cream and onion soup mix, created in Los Angeles in 1954 and usually served with potato chips (${ext('https://en.wikipedia.org/wiki/French_onion_dip', 'Wikipedia')}; the same history is on our <a href="/flavors/sour-cream-and-onion/">sour cream and onion</a> page).</li>
        <li><strong>Sweden.</strong> Our <a href="/sweden/">Sweden guide</a> describes fredagsmys: bags of Sourcream &amp; Onion with a bowl of dip made from a powder mix. OLW and Estrella both sell dip mixes.</li>
        <li><strong>New Zealand.</strong> Our <a href="/new-zealand/">New Zealand guide</a> says a bowl of chips with onion dip is a fixture at parties. The dip, reduced cream mixed with onion soup mix, was created in the early 1960s in Nestl&#233;&#8217;s New Zealand test kitchen. ${ext('https://en.wikipedia.org/wiki/French_onion_dip', 'Wikipedia')} notes a similar reduced-cream dip became popular in New Zealand around the same time as the American version.</li>
        <li><strong>Netherlands.</strong> Our <a href="/netherlands/">Netherlands guide</a> lists tortilla chips with salsa, guacamole or melted cheddar as part of the borrel, alongside ridged paprika chips.</li>
      </ul>
    </section>`,
    extra: `
    <section class="cp-section" id="buy">
      <h2>Chips to buy for dipping</h2>
      <p>Amazon links open a search or a listing already used on this site. We do not quote prices, because they change. Check the pack size.</p>
      <ul class="gd-picks">
        <li><strong>Ridged, for French onion dip:</strong> Ruffles Original. ${amz(S('Ruffles Original party size'), 'Find Ruffles Original on Amazon &#8594;')}</li>
        <li><strong>Kettle, for ranch or spinach dip:</strong> Cape Cod kettle chips. ${amz(amazonDp('B0FBYHGB9L'), 'See Cape Cod Sweet &amp; Spicy Jalape&#241;o on Amazon &#8594;')}</li>
        <li><strong>Scoops, for salsa:</strong> Tostitos Scoops. ${amz(S('Tostitos Scoops party size'), 'Find Tostitos Scoops on Amazon &#8594;')}</li>
        <li><strong>A mixed party box:</strong> Frito-Lay Flavor Variety Pack. ${amz(amazonDp('B00E230CKE'), 'See the variety pack on Amazon &#8594;')}</li>
      </ul>
      <p>More party maths is on the <a href="/super-bowl-chips/">Super Bowl chips calculator</a>. For heat, see <a href="/spiciest-chips/">the spice ladder</a>. For bags from other countries, see <a href="/best-international-chip-variety-packs/">international variety packs</a> and <a href="/flavors/">chip flavours</a>.</p>
    </section>`,
    faqs: [
      ['What are the best chips for French onion dip?', 'Ridged potato chips. Ridges hold a cold, creamy dip. Ruffles Original is the example on our Super Bowl dip table, and Consumer Reports found ridged and wavy chips better for sour-cream onion dip than thin classic chips.'],
      ['What are the best chips for spinach dip?', 'Kettle chips. Consumer Reports says kettle chips are thicker and sturdier, and especially suitable for spinach-artichoke dip. Sporked also recommends kettle chips for creamy dips.'],
      ['Are ridged chips better for dipping?', 'Often, yes, for creamy dips. Consumer Reports found ridges reinforce a chip, and Ruffles markets its ridges for dipping. A scoop shape is better when the dip is chunky salsa.'],
      ['Kettle or regular chips for dipping?', 'Kettle chips for heavy dips. Consumer Reports found classic thin chips too fragile, and kettle chips thicker. Regular thin chips are better eaten on their own.'],
      ['How many chips do I need per person?', 'Use the calculator on our Super Bowl chips page. It follows Tasting Table&#8217;s party rule and lets you switch between chips as a side and chips as the main food. <a href="/super-bowl-chips/#calculator">Open the calculator</a>.'],
    ],
    sources: [
      'https://www.consumerreports.org/food/tortilla-chips/best-tortilla-chips-and-potato-chips-for-your-dip-a1158833466/',
      'https://sporked.com/article/best-chips-for-dipping/',
      'https://www.target.com/p/ruffles-original-flavor-party-size-ridged-potato-chips-13oz/-/A-13327225',
      'https://www.webstaurantstore.com/ruffles-original-ridged-potato-chips-1-5-oz-case/1139944363.html',
      'https://en.wikipedia.org/wiki/French_onion_dip',
      'https://www.tastingtable.com/2174031/how-much-chips-dip-party/',
    ],
    related: [['super-bowl-chips', '🏈 Super Bowl chips'], ['best-international-chip-variety-packs', '🌍 International variety packs'], ['spiciest-chips', '🌶️ Spice ladder'], ['flavors', '🌍 Chip flavours'], ['sweden', '🇸🇪 Sweden'], ['new-zealand', '🇳🇿 New Zealand'], ['united-states', '🇺🇸 United States']],
  };

  const gifts = {
    slug: 'chip-gift-baskets', flag: '🎁', crumb: 'Chip Gift Baskets',
    checked: CHECKED, checkedLabel: CHECKED_LABEL,
    h1: 'Chip Gift Baskets and Crisps Gift Boxes',
    title: 'Chip Gift Baskets & Crisps Gift Boxes | World of Chips',
    desc: 'Chip gift baskets, crisps hampers and snack boxes for birthdays, thank-yous and Father\'s Day, with shipping notes for the US and UK.',
    introDark: 'A year-round gift guide: snack boxes, US variety packs and UK crisp boxes, for any occasion.',
    intro: 'A chip gift can be a snack box that arrives from another country, a variety pack, or a UK crisp box. This page is the evergreen guide. The Christmas pages stay up for the season; use this one for birthdays, thank-you gifts and Father&#8217;s Day. We only name a product when we opened the seller&#8217;s page, and we say when a listing was sold out.',
    afterIntro: `
    <aside class="cp-section shop-top yums-top" id="gift-cta" aria-labelledby="gift-cta-title">
      <h2 id="gift-cta-title">Snack-box gifts</h2>
      <p>${yums('Universal Yums')} sends a different country each month and sells prepaid gift subscriptions. It ships to the US and Canada only. ${daebak('Daebak SnackFever')} is a Korean snack box that ships internationally from Seoul, including as a one-time box.</p>
      <p><a href="${UNIVERSAL_YUMS_AWIN.replace(/&/g, '&amp;')}" target="_blank" rel="${AWIN_REL}" class="buy-btn buy-btn-lg" data-affiliate="universalyums">Get Universal Yums &#8594;</a></p>
      <p><a href="${DAEBAK_LINK}" target="_blank" rel="${DAEBAK_REL}" class="buy-btn" data-affiliate="daebak">See the Daebak box &#8594;</a></p>
      <p class="aff-disc">Affiliate links: World of Chips may earn a commission if you subscribe, at no extra cost to you.</p>
    </aside>`,
    sections: [],
    top: `
    <section class="cp-section" id="occasions">
      <h2>Quick picks by occasion</h2>
      <ul class="sb-list">
        <li><strong>Birthday.</strong> A snack box or a ready-to-gift tower. Universal Yums gift subscriptions run 1, 3, 6 or 12 months (the 12-month gift is not offered on the smallest Yum box), do not renew, and include a gift note, per its FAQ.</li>
        <li><strong>Thank-you.</strong> A smaller box or a multipack is enough. Check the current price on the seller&#8217;s page.</li>
        <li><strong>For him.</strong> A crisp box or a spicy variety pack. In the UK, crisp gift boxes are sold as presents for him; confirm the shop ships to the address.</li>
        <li><strong>For a snack lover abroad.</strong> Daebak ships to 100+ countries with VAT and duties included in the shipping fee. Universal Yums does not ship outside the US and Canada.</li>
      </ul>
    </section>
    <section class="cp-section" id="snack-boxes">
      <h2>Snack-box gifts</h2>
      <p>Details below were re-read on the companies&#8217; own pages on ${CHECKED_LABEL}. Our <a href="/snack-boxes/">snack box comparison</a> still shows the figures checked on 18 October 2026; we have not changed that page.</p>
      <ul class="sb-list">
        <li><strong>Universal Yums.</strong> A different country each month, plus a booklet. Box sizes on the join page and FAQ are 5&#8211;7, 10&#8211;12 or 15&#8211;18 snacks. We do not quote a price here: the join page on ${CHECKED_LABEL} showed monthly prices, and we could not confirm those figures on a second page. Ships to the US and Canada. Free shipping in the contiguous US, per the FAQ.</li>
        <li><strong>Daebak SnackFever.</strong> Original $40 or Deluxe $55 for one box, or a seasonal subscription. 8+ or 12+ Korean snacks. Ships from Seoul. See the <a href="/korean-snack-box/">Korean snack box guide</a>.</li>
        <li><strong>Paku Mystery Box.</strong> A one-time box, no subscription, US shipping only. ${paku('Paku')} uses code WORLD20. Full notes are on the snack box comparison, checked 8 December 2026.</li>
        <!-- paku-nye-2027 -->
        <li class="paku-nye">Last days: the Paku Mystery Box is $29.99 until Sun 3 Jan, and code WORLD20 takes 20% off.</li>
        <!-- /paku-nye-2027 -->
      </ul>
    </section>`,
    extra: `
    <section class="cp-section" id="amazon">
      <h2>Chip gift baskets and variety packs on Amazon (US)</h2>
      <p>These Amazon.com listings are already on our gift guides. We do not quote Amazon prices. Check the listing for the current pack and whether gift options are offered.</p>
      <ul class="gd-picks">
        <li><strong>Broadway Basketeers towering gift boxes.</strong> ${amz(amazonDp('B00FBGL0CK'), 'See it on Amazon &#8594;')}</li>
        <li><strong>Ultimate Variety Sampler, 40 count.</strong> ${amz(amazonDp('B0GGVB8P7F'), 'See it on Amazon &#8594;')}</li>
        <li><strong>Frito-Lay Flavor Variety Pack.</strong> ${amz(amazonDp('B00E230CKE'), 'See it on Amazon &#8594;')}</li>
      </ul>
      <p>More US picks are on <a href="/best-chip-gift-boxes/">chip gift boxes</a>.</p>
    </section>
    <section class="cp-section" id="uk">
      <h2>Crisps gift boxes and hampers in the UK</h2>
      <p>Two UK shops listed crisp gift boxes when we checked on ${CHECKED_LABEL}. Both product pages showed the item as sold out that day, so treat them as examples of what a crisp box contains, and confirm stock before you rely on either.</p>
      <ul class="sb-list">
        <li><strong>${ext('https://britishcandybox.co/products/the-british-crisp-box', 'British Candy Box, The British Crisp Box')}.</strong> 18 bags: Walkers Cheese &amp; Onion, Walkers Prawn Cocktail, Hula Hoops Ready Salted, Cheesy Wotsits, McCoy&#8217;s Salt &amp; Malt Vinegar and Smith&#8217;s Frazzles Crispy Bacon, three of each. The page says items may vary. The page was marked sold out on ${CHECKED_LABEL}. The shop says it offers tracked worldwide shipping. We do not quote the price: only this seller page showed it.</li>
        <li><strong>${ext('https://thebritfixco.com/products/crisp-box', 'The Brit Fix, Savoury Snack Box')}.</strong> Walkers Ready Salted, Cheese &amp; Onion, Salt &amp; Vinegar, Roast Chicken and Prawn Cocktail, plus pork scratchings, KP nuts, Scampi Fries and Bacon Fries. Marked sold out on ${CHECKED_LABEL}. We do not quote the price: only this seller page showed it.</li>
      </ul>
      <p>Walkers multipacks are the everyday UK crisp gift; see our <a href="/united-kingdom/">UK guide</a> and <a href="/best-british-crisps-to-buy-online/">British crisps to buy online</a>.</p>
    </section>
    <section class="cp-section" id="diy">
      <h2>DIY chip gift basket ideas</h2>
      <ul class="sb-list">
        <li>Pick one ridged bag, one kettle bag and one flavour the person cannot buy locally.</li>
        <li>Add a dip they already like. French onion dip is the classic partner for ridged chips; see <a href="/best-chips-for-dipping/">best chips for dipping</a>.</li>
        <li>For a UK hamper, the shop boxes above mix Walkers classics with a second brand such as McCoy&#8217;s or Hula Hoops.</li>
        <li>Write the best-before dates on a card. Import bags can be short-dated.</li>
      </ul>
    </section>
    <section class="cp-section" id="seasons">
      <h2>Gifts by season</h2>
      <ul class="sb-list">
        <li><a href="/christmas-chip-gifts-2026/">Christmas chip gifts 2026</a> and <a href="/best-chip-gift-boxes/">Christmas chip gift boxes</a>.</li>
        <li><a href="/super-bowl-chips/">Super Bowl chips</a> for 14 February 2027.</li>
        <li>Easter and Father&#8217;s Day guides are not on the site yet. This page covers those occasions until they are.</li>
      </ul>
    </section>`,
    faqs: [
      ['What is a good gift for someone who loves chips?', 'A snack box, a variety pack, or a crisp box from another country. Universal Yums suits US and Canadian addresses. Daebak suits someone who wants Korean snacks and can wait for a parcel from Seoul.'],
      ['Can I send a snack box abroad?', 'It depends on the company. Universal Yums ships to the US and Canada only. Daebak ships to 100+ countries. The Paku Mystery Box ships within the US only. Always check the seller before you pay.'],
      ['What goes in a crisp hamper?', 'The UK boxes we checked mix several crisp flavours, often Walkers, with other savoury snacks such as hoops, baked corn snacks or nuts. Contents change, and both boxes we opened were sold out on 24 December 2026.'],
    ],
    sources: [
      'https://www.universalyums.com/join',
      'https://www.universalyums.com/faq',
      'https://daebak.co/products/snackfever',
      'https://daebak.co/pages/faq',
      'https://britishcandybox.co/products/the-british-crisp-box',
      'https://thebritfixco.com/products/crisp-box',
      'https://gopaku.com/WORLD20',
    ],
    related: [['snack-boxes', '🍱 Snack boxes'], ['best-chip-gift-boxes', '🎁 Chip gift boxes'], ['christmas-chip-gifts-2026', '🎄 Christmas chip gifts'], ['super-bowl-chips', '🏈 Super Bowl chips'], ['korean-snack-box', '🇰🇷 Korean snack box'], ['best-international-chip-variety-packs', '🌍 Variety packs']],
  };

  const korean = {
    slug: 'korean-snack-box', flag: '🇰🇷', crumb: 'Korean Snack Boxes',
    checked: CHECKED, checkedLabel: CHECKED_LABEL, snackCss: true,
    h1: 'Korean Snack Boxes',
    title: 'Korean Snack Boxes: Daebak Guide | World of Chips',
    desc: 'What comes in a Korean snack box, subscription versus one-off, shipping, and which box suits chip lovers.',
    introDark: 'Daebak SnackFever, what a Korean snack box usually holds, and how shipping works.',
    intro: 'A Korean snack box is a curated parcel of convenience-store snacks, not a single bag of chips. Daebak&#8217;s SnackFever is the Korean box on our comparison page. You can buy one box or subscribe. The Daebak button is first; Amazon links for single snacks are further down.',
    afterIntro: `
    <aside class="cp-section shop-top daebak-top" id="daebak" aria-labelledby="daebak-top-title">
      <h2 id="daebak-top-title">Korean snack box: Daebak</h2>
      <p>Daebak SnackFever ships Korean convenience-store snacks from Seoul. One-time boxes and subscriptions are both offered.</p>
      <a href="${DAEBAK_LINK}" target="_blank" rel="${DAEBAK_REL}" class="buy-btn buy-btn-lg" data-affiliate="daebak">Get the Daebak box &#8594;</a>
      <p class="aff-disc">Affiliate link: World of Chips may earn a commission if you subscribe, at no extra cost to you.</p>
    </aside>`,
    sections: [],
    top: `
    <section class="cp-section" id="whats-inside">
      <h2>What&#8217;s in a Korean snack box</h2>
      <p>Daebak describes SnackFever as a surprise mix of snacks trending in Seoul convenience stores: jellies, chips and crackers, chocolate and candy. It names Haitai Honey Butter Chips, Pepero, Choco Pie, Binggrae Banana Milk, Buldak noodles and Nongshim shrimp crackers as typical picks. It does not promise a set number of chip bags. Orion Turtle Chips are a well-known Korean layered snack; our <a href="/best-korean-chips-to-buy-online/">Korean chips guide</a> covers that bag. We do not claim Turtle Chips are in every SnackFever box.</p>
    </section>
    <section class="cp-section" id="daebak-details">
      <h2>Daebak SnackFever: what&#8217;s inside, price, shipping</h2>
      <p>Re-checked on Daebak&#8217;s product page and FAQ on ${CHECKED_LABEL}. The same prices and counts are on our snack box comparison, checked 18 October 2026.</p>
      <ul class="sb-list">
        <li><strong>Original:</strong> $40 for one box, 8+ snacks. Seasonal subscription $36 a box. Annual plan $136 for four boxes.</li>
        <li><strong>Deluxe:</strong> $55 for one box, 12+ snacks. Seasonal subscription $49.50 a box. Annual plan $187 for four boxes.</li>
        <li><strong>Cadence:</strong> four seasonal boxes a year, not monthly. Spring, summer, fall and winter.</li>
        <li><strong>Shipping:</strong> from Seoul to 100+ countries. VAT and customs duties are included in the box shipping fee. US and Canada: $4.99 Original, $9.99 Deluxe. UK: $6.99 / $13.99. The first box typically arrives within 15&#8211;20 days of subscribing.</li>
      </ul>
    </section>
    <section class="cp-section" id="subscribe">
      <h2>Subscription vs one-time box</h2>
      <p>Daebak&#8217;s FAQ says you can buy a single box without subscribing. A seasonal subscription is 10% off and billed every three months. An annual subscription is 15% off, prepaid for four boxes, and renews yearly unless cancelled. You cannot choose the contents.</p>
    </section>
    <section class="cp-section" id="gifts">
      <h2>Korean snack boxes as gifts</h2>
      <p>A one-time SnackFever box is the gift option: Daebak calls the single box suitable as a gift. Allow 15&#8211;20 days for the first box. For other chip gifts, see <a href="/chip-gift-baskets/">chip gift baskets</a> and <a href="/christmas-chip-gifts-2026/">Christmas chip gifts</a>.</p>
    </section>
    <section class="cp-section" id="shipping">
      <h2>Ordering from the UK, Canada, Australia and Europe</h2>
      <p>Daebak&#8217;s FAQ, checked ${CHECKED_LABEL}, lists these box rates, with VAT and duties included:</p>
      <ul class="sb-list">
        <li><strong>UK:</strong> $6.99 Original, $13.99 Deluxe. Estimated 4&#8211;9 business days after dispatch.</li>
        <li><strong>Canada and the US:</strong> $4.99 / $9.99. Estimated 4&#8211;10 business days after dispatch.</li>
        <li><strong>Australia:</strong> free shipping on the Original box, $3.99 on Deluxe. Estimated 3&#8211;8 business days after dispatch. The same row covers Japan, Hong Kong, Singapore, New Zealand and the UAE.</li>
        <li><strong>Europe:</strong> rates differ by country. France, Italy, Spain and Poland are $6.99 / $9.99. Germany is not in the published table; Daebak says other rates appear at checkout.</li>
      </ul>
      <p>Customs note: Daebak says box shipping includes VAT and duties, so nothing extra is due on delivery. That is Daebak&#8217;s rule for its boxes. Separately, the EU ended the customs-duty relief for consignments up to &#8364;150 on 1 July 2026 and applies a temporary &#8364;3 duty per item until 1 July 2028 (${ext('https://eur-lex.europa.eu/eli/reg/2026/382/oj/eng', 'Council Regulation (EU) 2026/382')}; ${ext('https://taxation-customs.ec.europa.eu/news/guidance-and-legal-text-temporary-flat-fee-low-value-imports-which-will-apply-until-1-july-2028-2026-06-08_en', 'European Commission guidance')}). If a seller does not include duty, the buyer may still see a charge. UK rules are separate from the EU rules.</p>
    </section>`,
    extra: `
    <section class="cp-section" id="amazon">
      <h2>Prefer single snacks? Korean chips on Amazon</h2>
      <p>These Amazon.com listings are already on our Korean chips guide. We do not quote current Amazon prices here.</p>
      <ul class="gd-picks">
        <li><strong>Haitai Honey Butter Chips, pack of 3.</strong> ${amz(amazonDp('B01K9A9V50'), 'See it on Amazon &#8594;')}</li>
        <li><strong>Orion Turtle Chips, Sweet Corn.</strong> ${amz(amazonDp('B0GFPXTYHH'), 'See it on Amazon &#8594;')}</li>
        <li><strong>Nongshim Shrimp Crackers.</strong> ${amz(amazonDp('B0H7F3D75L'), 'See it on Amazon &#8594;')}</li>
      </ul>
      <p>Honey Butter Chip launched in August 2014 and sold out across Korean convenience stores (${ext('https://en.wikipedia.org/wiki/Honey_Butter_Chips', 'Wikipedia')}; ${ext('https://www.koreatimes.co.kr/business/companies/20141224/honey-butter-chip-sorry-sold-out', 'The Korea Times')}). More shops in Europe: <a href="/where-to-buy-honey-butter-chip-europe/">where to buy Honey Butter Chip</a>.</p>
    </section>`,
    faqs: [
      ['Is there a Korean snack box?', 'Yes. Daebak SnackFever ships Korean convenience-store snacks from Seoul: 8+ snacks for $40 or 12+ for $55, checked 24 December 2026.'],
      ['Can I order without a subscription?', 'Yes. Daebak sells a one-time SnackFever box. A seasonal or annual subscription is optional.'],
      ['Does it ship to the UK?', 'Yes. On 24 December 2026 Daebak listed UK box shipping at $6.99 for Original and $13.99 for Deluxe, with VAT and duties included.'],
      ['What Korean chips are famous?', 'Haitai Honey Butter Chip, the sweet-and-buttery chip that caused a shortage in 2014, and Orion Turtle Chips. Nongshim shrimp crackers are a baked classic rather than a potato chip.'],
    ],
    sources: [
      'https://daebak.co/products/snackfever',
      'https://daebak.co/pages/faq',
      'https://en.wikipedia.org/wiki/Honey_Butter_Chips',
      'https://www.koreatimes.co.kr/business/companies/20141224/honey-butter-chip-sorry-sold-out',
      'https://eur-lex.europa.eu/eli/reg/2026/382/oj/eng',
      'https://taxation-customs.ec.europa.eu/news/guidance-and-legal-text-temporary-flat-fee-low-value-imports-which-will-apply-until-1-july-2028-2026-06-08_en',
    ],
    related: [['best-korean-chips-to-buy-online', '🇰🇷 Best Korean chips'], ['snack-boxes', '🍱 Snack boxes'], ['south-korea', '🇰🇷 South Korea'], ['where-to-buy-honey-butter-chip-europe', '🍯 Honey Butter Chip in Europe'], ['chip-gift-baskets', '🎁 Chip gift baskets']],
  };

  const LAYS = [
    ['china', 'China', 'Cucumber', 'A popular flavour on our China guide, alongside Original and Tomato. PepsiCo brought Lay&#8217;s to China in 1993 and localised the range.', 'https://en.wikipedia.org/wiki/Lay%27s'],
    ['china', 'China', 'Spicy Crayfish', 'Listed on our China guide among newer launches, with cumin lamb skewer.', 'https://en.wikipedia.org/wiki/Lay%27s'],
    ['india', 'India', 'India&#8217;s Magic Masala', 'A signature flavour on our India guide. Food Dive reports the Indian version uses dried mango powder.', 'https://www.fooddive.com/news/pepsico-kellanova-snacking-lays-pringles-emerging-markets-global-menu/699975/'],
    ['india', 'India', 'Spanish Tomato Tango', 'Listed on our India guide as a local speciality. Wikipedia also lists it for India.', 'https://en.wikipedia.org/wiki/Lay%27s'],
    ['thailand', 'Thailand', 'Nori Seaweed', 'Our Thailand guide names Lay&#8217;s Nori Seaweed as a seaweed staple. Wikipedia lists Japanese Nori Seaweed for Thailand and the Philippines.', 'https://en.wikipedia.org/wiki/Lay%27s'],
    ['thailand', 'Thailand', 'Hot Chili Squid', 'Our Thailand guide names Lay&#8217;s Rock Hot Chili Squid. Wikipedia lists Spicy Chili Squid for the same markets.', 'https://en.wikipedia.org/wiki/Lay%27s'],
    ['netherlands', 'Netherlands', 'Patatje Joppie', 'Our Netherlands guide lists Patatje Joppie as a local flavour. Albert Heijn says it won the 2011&#8211;2012 Maak de Smaak campaign and tastes of Joppie sauce.', 'https://www.ah.be/producten/product/wi526376/lay-s-patatje-joppie'],
    ['canada', 'Canada', 'Ketchup', 'Our Canada guide lists ketchup as a signature flavour. Wikipedia lists Ketchup among Lay&#8217;s Canada flavours.', 'https://en.wikipedia.org/wiki/Lay%27s'],
    ['canada', 'Canada', 'All Dressed', 'Our Canada guide lists All Dressed with ketchup. Wikipedia lists All Dressed for Canada.', 'https://en.wikipedia.org/wiki/Lay%27s'],
    ['poland', 'Poland', 'Zielona Cebulka (Green Onion)', 'Our Poland guide leads with green onion. Wikipedia lists Green Onion among Lay&#8217;s Poland flavours.', 'https://en.wikipedia.org/wiki/Lay%27s'],
    ['egypt', 'Egypt', 'Kebab', 'Chipsy is Lay&#8217;s in Egypt. Our Egypt guide names kebab as a local flavour. Wikipedia lists charcoal-grilled kebab for Chipsy.', 'https://en.wikipedia.org/wiki/Lay%27s'],
    ['united-kingdom', 'United Kingdom', 'Cheese &amp; Onion', 'Walkers is Lay&#8217;s in the UK. Cheese &amp; Onion is one of Walkers&#8217; big three on our UK guide. Food Dive notes cheese and onion as the UK Lay&#8217;s flavour.', 'https://www.fooddive.com/news/pepsico-kellanova-snacking-lays-pringles-emerging-markets-global-menu/699975/'],
    ['mexico', 'Mexico', 'Chile &amp; Lim&#243;n', 'Sabritas is Lay&#8217;s in Mexico. Chile and lime is a signature on our Mexico guide. Wikipedia lists Sabritas Lime.', 'https://en.wikipedia.org/wiki/Lay%27s'],
    ['united-states', 'United States', 'Sour Cream &amp; Onion', 'A signature flavour on our United States guide. Wikipedia lists it for the US.', 'https://en.wikipedia.org/wiki/Lay%27s'],
    ['russia', 'Russia', 'Red Caviar', 'Wikipedia lists Red Caviar among Lay&#8217;s Russia flavours. Our Russia guide lists Red Caviar as a local speciality, and also notes Moskovsky Kartofel sells a Red Caviar flavour, so check the brand on the bag.', 'https://en.wikipedia.org/wiki/Lay%27s'],
  ];

  const lays = {
    slug: 'lays-flavours-around-the-world', flag: '🗺️', crumb: "Lay's Flavours Around the World",
    checked: CHECKED, checkedLabel: CHECKED_LABEL, yumsTop: true,
    h1: "Lay's Flavours Around the World",
    title: "Lay's Flavours Around the World | World of Chips",
    desc: "Unusual and famous Lay's flavours by country, from our country guides and a second source, plus where to buy them.",
    introDark: 'Country by country: the Lay&#8217;s flavours our guides already describe, with a second source for each row.',
    intro: 'Lay&#8217;s does not sell one flavour list worldwide. PepsiCo builds local flavours for local food cultures. This page collects flavours already described on our country guides, and only keeps a row when a second source agrees. Ranges change, so a flavour named here may be seasonal or absent from a given shop.',
    sections: [{ id: 'list', h2: 'Lay&#8217;s flavours in this guide', items: LAYS.map((r) => [r[2], `${r[1]}: ${r[3]}`, S(`Lays ${r[2].replace(/&amp;/g, 'and').replace(/&#8217;/g, '').replace(/&#243;/g, 'o')} chips`)]) }],
    top: `
    <section class="cp-section" id="why">
      <h2>Why Lay&#8217;s flavours differ by country</h2>
      <p>PepsiCo says local food culture is central to its snack business, and it keeps culinary teams who study how people eat in each region (${ext('https://www.fooddive.com/news/pepsico-kellanova-snacking-lays-pringles-emerging-markets-global-menu/699975/', 'Food Dive, 2024')}). Wikipedia&#8217;s Lay&#8217;s article lists different flavour ranges by country, and notes that some markets keep a local brand name, such as Walkers in the UK and Sabritas in Mexico (${ext('https://en.wikipedia.org/wiki/Lay%27s', 'Wikipedia')}).</p>
    </section>
    <section class="cp-section" id="by-country">
      <h2>Lay&#8217;s flavours by country</h2>
      <p>Wording follows our country guides. Each row links to that guide. We left out flavours we could not match to a second source.</p>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Country</th><th scope="col">Flavour</th><th scope="col">Short description</th></tr></thead>
        <tbody>
          ${LAYS.map(([slug, country, flavour, desc]) => `<tr><th scope="row"><a href="/${slug}/">${country}</a></th><td>${flavour}</td><td>${desc}</td></tr>`).join('\n          ')}
        </tbody>
      </table>
      </div>
    </section>
    <section class="cp-section" id="unusual">
      <h2>Most unusual Lay&#8217;s flavours</h2>
      <p>These are editorial picks, not a ranking. They are the rows above that taste least like a standard US Lay&#8217;s bag: Cucumber in China, Magic Masala in India, Patatje Joppie in the Netherlands, Hot Chili Squid in Thailand, and Red Caviar in Russia. &#8220;Unusual&#8221; depends on where you live.</p>
    </section>
    <section class="cp-section" id="limited">
      <h2>Lay&#8217;s limited editions</h2>
      <p>PepsiCo&#8217;s 19 October 2026 release lists the Holi-LAY&#8217;S lineup: Cheddar Scalloped-Style Potatoes and Roasted Holiday Turkey from 25 October, Maple Bacon from 8 November, and chocolate-covered Wavy Milk Chocolate and Dubai-Style Dark Chocolate at select retailers from 1 December, with a wider rollout planned for 2027. The same drops are on our <a href="/limited-edition-chips/">limited-edition calendar</a>.</p>
    </section>`,
    extra: `
    <section class="cp-section" id="buy">
      <h2>Where to buy international Lay&#8217;s</h2>
      <p>Import listings change often. These links open Amazon searches. Check the seller, the country of origin and the date on the bag.</p>
      <ul class="gd-picks">
        <li><strong>Chinese Lay&#8217;s, including cucumber.</strong> ${amz(S('lays cucumber potato chips china'), 'Search Amazon &#8594;')}</li>
        <li><strong>International Lay&#8217;s variety packs.</strong> ${amz(S('international lays potato chips variety pack'), 'Search Amazon &#8594;')}</li>
      </ul>
      <p>Also see <a href="/best-international-chip-variety-packs/">international variety packs</a>, <a href="/flavors/">flavour guides</a> and <a href="/snack-boxes/">snack boxes</a>.</p>
    </section>`,
    faqs: [
      ['What is the most popular Lay&#8217;s flavour in the world?', 'We do not have a sourced worldwide ranking. PepsiCo calls Lay&#8217;s the best-selling snack brand in the world, which is a brand claim, not a flavour ranking. Local favourites differ: Magic Masala in India, cucumber in China, cheese and onion in the UK.'],
      ['Which country has the most Lay&#8217;s flavours?', 'We do not publish a current count. Our China guide says Lay&#8217;s has sold more than 200 flavours in China since 1993. That is a cumulative figure for one market, not a comparison of every country&#8217;s shelf today.'],
      ['Where can I buy international Lay&#8217;s in the US or UK?', 'Asian grocers, import shops and Amazon searches are the usual routes. A snack box such as Universal Yums can include chips from the featured country, but it does not promise a named Lay&#8217;s flavour. Universal Yums ships to the US and Canada only.'],
    ],
    sources: [
      'https://en.wikipedia.org/wiki/Lay%27s',
      'https://www.fooddive.com/news/pepsico-kellanova-snacking-lays-pringles-emerging-markets-global-menu/699975/',
      'https://www.ah.be/producten/product/wi526376/lay-s-patatje-joppie',
      'https://www.pepsico.com/newsroom/press-releases/2026/lays-brings-the-holi-lays-with-five-new-limited-time-flavors-inspired-by-holiday-dishes',
      'https://www.universalyums.com/faq',
    ],
    related: [['flavors', '🌍 Chip flavours'], ['limited-edition-chips', '📅 Limited editions'], ['snack-boxes', '🍱 Snack boxes'], ['china', '🇨🇳 China'], ['india', '🇮🇳 India'], ['thailand', '🇹🇭 Thailand'], ['netherlands', '🇳🇱 Netherlands'], ['canada', '🇨🇦 Canada']],
  };

  const TAKIS = [
    ['Intense Nacho', 'Non-Spicy', 'Nacho cheese, no chilli heat', 'Current', 'https://takis.ca/products/spicy-tortilla-chips/takis-intense-nacho-80g/80-g', 'https://www.tasteofhome.com/article/takis-new-nonspicy-flavor/'],
    ['Buckin&#8217; Ranch', 'Non-Spicy / zero heat', 'Ranch, creamy and tangy', 'Current', 'https://www.target.com/p/takis-buckin-39-ranch-9-9oz/-/A-91273294', 'https://www.prnewswire.com/news-releases/takis-adds-an-intense-twist-to-snack-lineup-with-new-takis-buckin-ranch-302071118.html'],
    ['Crunchy Fajitas', 'Mild', 'Fajita seasoning, slightly spicy', 'Current', 'https://www.takis.us/product/takis-crunchy-fajitas-rolls', 'https://www.kroger.com/p/takis-crunchy-fajitas-rolled-tortilla-chips/0075752800870'],
    ['Guacamole', 'Mild', 'Guacamole with a hint of chilli', 'Current', 'https://www.takis.us/product/takis-guacamole-rolls', 'https://www.kroger.com/p/takis-guacamole-rolled-tortilla-chips/0075752804912'],
    ['Dragon Sweet Chili', 'Hot', 'Sweet chilli, then heat', 'Current', 'https://takis.ca/products/spicy-tortilla-chips/takis-dragon-sweet-chili-90g/90-g', 'https://takis.ca/products/spicy-tortilla-chips/takis-dragon-sweet-chili/280-g'],
    ['Fuego', 'Extreme', 'Hot chilli pepper and lime', 'Current', 'https://www.takis.us/product/takis-fuego-rolls', 'https://takis.ca/products/spicy-tortilla-chips/takis-fuego/90-g'],
    ['Blue Heat', 'Extreme', 'Hot chilli pepper, no lime', 'Current', 'https://takis.ca/products/spicy-tortilla-chips/takis-blue-heat-80g/80-g', 'https://www.takis.us/product/takis-blue-heat-crisps'],
    ['Nitro', 'Extreme', 'Habanero, lime and cucumber', 'Current', 'https://www.takis.us/product/takis-nitro-rolls', 'https://www.kroger.com/p/takis-nitro-habanero-lime-rolled-tortilla-chips/0075752800869'],
  ];

  const takis = {
    slug: 'takis-flavours-ranked', flag: '🌶️', crumb: 'Takis Flavours Ranked',
    checked: CHECKED, checkedLabel: CHECKED_LABEL, snackLead: true,
    h1: 'Takis Flavours Ranked by Heat',
    title: 'Takis Flavours Ranked by Heat (2026 List) | World of Chips',
    desc: "Takis flavours ordered by the brand's own heat rating, from non-spicy to Extreme, with where to buy.",
    introDark: 'Heat ratings from Takis pages and packaging claims, not a homemade Scoville scale.',
    intro: 'Takis are rolled corn tortilla chips from Barcel. The brand prints a heat rating, called the Heat Meter or Heat-O-Meter, rather than a Scoville number. This list only includes flavours whose rating we could read on a Takis page or a retailer listing that quotes that rating, with a second source. Flavours that share a rating are not ranked against each other.',
    sections: [{ id: 'glance-list', h2: 'Takis flavours in heat order', items: TAKIS.map(([n, h, t]) => [n, `${h}. ${t}.`, S(`Takis ${n.replace(/&#8217;/g, '')}`)]) }],
    top: `
    <section class="cp-section" id="glance">
      <h2>Takis flavours at a glance</h2>
      <p>Ordered from the mildest confirmed rating to Extreme. Checked ${CHECKED_LABEL}. We do not assign Scoville numbers.</p>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Flavour</th><th scope="col">Heat level</th><th scope="col">Taste</th><th scope="col">Status</th></tr></thead>
        <tbody>
          ${TAKIS.map(([n, h, t, st]) => `<tr><th scope="row">${n}</th><td>${h}</td><td>${t}</td><td>${st}</td></tr>`).join('\n          ')}
        </tbody>
      </table>
      </div>
      <p class="sb-muted">Fuego, Blue Heat and Nitro are all rated Extreme. Takis does not publish which Extreme flavour is hotter. Our spice ladder places Blue Heat just above Fuego as an editorial estimate; that estimate is not a Takis rating.</p>
    </section>
    <section class="cp-section" id="hottest">
      <h2>The hottest Takis</h2>
      <p>On the pages we checked, the hottest rating Takis uses is Extreme. Fuego is rated Extreme on Takis US and Takis Canada. Blue Heat is rated Extreme on Takis Canada; the US Blue Heat Crisps page describes extreme heat. Nitro is rated Extreme on Takis US and on Kroger&#8217;s listing. We cannot name a single hottest Takis beyond that shared rating.</p>
    </section>
    <section class="cp-section" id="mild">
      <h2>Mildest Takis and non-spicy flavours</h2>
      <p>Intense Nacho is rated Non-Spicy on Takis Canada. Buckin&#8217; Ranch is sold as zero heat / non-spicy; Target&#8217;s listing title says Zero Heat, and Barcel&#8217;s launch release calls it a non-spicy ranch chip. Crunchy Fajitas and Guacamole are rated Mild.</p>
    </section>
    <section class="cp-section" id="limited">
      <h2>Limited and discontinued Takis flavours</h2>
      <p>We could not confirm a full discontinued list from two current sources, so we do not publish one. What we could source:</p>
      <ul class="sb-list">
        <li><strong>Zombie, UK, Halloween 2026.</strong> Talking Retail, Better Retailing and Convenience Store reported the limited edition back from 1 September 2026. Our <a href="/halloween-chips-2026/">Halloween chips page</a> carries those sources. We did not re-read a Heat-O-Meter for the UK pack on this pass, so Zombie is not in the heat table.</li>
        <li><strong>2026 US releases named by Taste of Home</strong> (13 March 2026): Xtreme Lime, Smokin&#8217; BBQ, Crazy Buffalo, Pickle Punch, Hot Honey and Jalape&#241;o. Taste of Home calls Xtreme Lime non-spicy. We did not find a Takis page stating the Heat-O-Meter for each of these, so they are not ranked above.</li>
      </ul>
    </section>
    <section class="cp-section" id="world">
      <h2>Takis around the world</h2>
      <p>Takis were invented in Mexico; see our <a href="/mexico/">Mexico guide</a>. For shops in Sweden, the Netherlands and Germany, see <a href="/where-to-buy-takis-europe/">where to buy Takis in Europe</a>. Heat names can differ by market: Canada uses Non-Spicy, Hot and Extreme on the pages we opened.</p>
    </section>`,
    extra: `
    <section class="cp-section" id="buy">
      <h2>Takis variety packs</h2>
      <p>Amazon links use listings already on this site. We do not quote prices.</p>
      <ul class="gd-picks">
        <li><strong>Takis 18-bag variety pack.</strong> ${amz(amazonDp('B0FBXZDS3Q'), 'See it on Amazon &#8594;')}</li>
        <li><strong>Takis Fuego rolled chips.</strong> ${amz(amazonDp('B0D14XB2HR'), 'See it on Amazon &#8594;')}</li>
      </ul>
      <p>Also: <a href="/spiciest-chips/">spice ladder</a>, <a href="/spiciest-chips-you-can-buy/">spicy chips to buy</a>, <a href="/best-mexican-chips-to-buy-online/">Mexican chips</a>, <a href="/flavors/flamin-hot/">Flamin&#8217; Hot</a>, <a href="/snack-boxes/">snack boxes</a>.</p>
    </section>`,
    faqs: [
      ['What is the hottest Takis?', 'Fuego, Blue Heat and Nitro are all rated Extreme on the sources we checked. Takis does not publish a finer order among those three, and it does not publish Scoville numbers.'],
      ['How many Takis flavours are there?', 'We do not give a single count. The US and Canadian sites list different ranges, and shops sell limited and regional flavours. This page lists only flavours whose heat rating we could confirm twice.'],
      ['Are Takis chips or tortilla chips?', 'Classic Takis are rolled corn tortilla chips. Takis also sells potato crisps, including Fuego and Blue Heat crisps, with the same seasonings.'],
      ['Where can I buy Takis in Europe?', 'See our guide to Takis in Sweden, the Netherlands and Germany, checked November 2026. Stock and prices change, so confirm in the shop.'],
    ],
    sources: TAKIS.flatMap((r) => [r[4], r[5]]).concat([
      'https://www.talkingretail.com/products-news/crisps-snacks/takis-zombie-flavour-returns-for-halloween-01-09-2026/',
      'https://www.tasteofhome.com/article/takis-new-nonspicy-flavor/',
    ]),
    related: [['spiciest-chips', '🌶️ Spice ladder'], ['spiciest-chips-you-can-buy', '🌶️ Spicy chips to buy'], ['best-mexican-chips-to-buy-online', '🇲🇽 Mexican chips'], ['where-to-buy-takis-europe', '🇪🇺 Takis in Europe'], ['mexico', '🇲🇽 Mexico'], ['flavors/flamin-hot', '🔥 Flamin&#8217; Hot'], ['snack-boxes', '🍱 Snack boxes']],
  };

  // Dragon Sweet Chili's second URL is another Takis Canada page. Keep both; they are two product pages.
  // Drop the unused esc import warning by referencing it in a comment-free way:
  void esc;
  return [dipping, gifts, korean, lays, takis];
}
