// "Pringles flavours around the world" map (/pringles-flavors-around-the-world/).
// Data checked 22 December 2026. Separate from the Pringles Index: no prices here, and that page is not touched.
// Status: 'shop' = seen in a retailer listing found on 22 Dec 2026; a string = when a source reported or sampled it.
import fs from 'fs';
import path from 'path';
import { DAEBAK_LINK, DAEBAK_REL, UNIVERSAL_YUMS_AWIN, AWIN_REL } from './affiliate_tags.mjs';
import { nextSteps } from './seasonal.mjs';
const Y = ['Yahoo Life UK', 'https://uk.style.yahoo.com/worlds-weirdest-pringles-flavours-many-160000500.html'];
const U = ['Uproxx', 'https://uproxx.com/life/best-pringles-flavors-in-the-world-ranked-2023/'];
const J = ['Japan Truly', 'https://shop.japantruly.com/blogs/what-to-eat/types-of-pringles-flavors-in-japan'];
const K = ['Daebak', 'https://daebak.co/blogs/magazine/pringles-have-taken-flavor-to-a-new-level-in-korea'];
const BB = ['BigBasket', 'https://www.bigbasket.com/pb/pringles/chips-corn-snacks/'];
const AH = ['Albert Heijn', 'https://www.ah.nl/producten/merk/pringles'];
const RO = ['Rossmann', 'https://www.rossmann.de/de/marken/pringles/c/online-dachmarke_4455611'];
const BO = ['Bonial', 'https://www.bonial.fr/magazine/toutes-les-sortes-de-pringles-reunies-dans-une-liste-complete/'];
const FD = ['Food &amp; Drink Business', 'https://www.foodanddrinkbusiness.com.au/new-in-store/pringles-drops-loaded-new-flavours'];
const FM = ['Inside FMCG', 'https://insidefmcg.com.au/2025/01/30/pringles-launches-two-limited-flavours-in-australasia/'];
const WM = ['Walmart M&#233;xico', 'https://www.walmart.com.mx/browse/abarrotes/botana-y-fruta-fresca/chicharrones/120005_120069_970117'];
const TW = ['Beauty321', 'https://www.beauty321.com/post/25050'];
const MO = ['momo', 'https://www.momoshop.com.tw/product/14897113'];
const T = (id) => ['Tesco', `https://www.tesco.com/shop/en-GB/products/${id}`];
// tags: m meat, f fish and seafood, c cheese, s spicy, w sweet, v veg and herbs
export const COUNTRIES = [
  ['us', '🇺🇸', 'United States', '/united-states/', 'Dill Pickle', [['Dill Pickle', 'v', 'Back since October 2024', Y], ['Enchilada Adobada', 's', 'shop', ['H-E-B', 'https://www.heb.com/product-detail/pringles-potato-crisps-chips-enchilada-adobada/8911514']], ['Las Meras Meras Habaneras', 's', 'shop', ['Walmart', 'https://www.walmart.com/ip/2-pack-Pringles-Las-Meras-Meras-Habaneras-Potato-Crisps-Lunch-Snacks-5-5-oz-Canister/14914111233']], ['Honey Mustard', 'w', 'Back since 2024', Y], ['Pecan Pie', 'w', '2013', Y], ['Cinnamon &amp; Sugar', 'w', '2012', Y]]],
  ['ca', '🇨🇦', 'Canada', '/canada/', 'Ketchup', [['Ketchup', 'w', 'Sold here before the US got it in 2017', Y], ['Buffalo Ranch', 's', '2023', U], ['Dill Pickle', 'v', '2023', U]]],
  ['mx', '🇲🇽', 'Mexico', '/mexico/', 'Vivaracho con Queso Nacho', [['Vivaracho con Queso Nacho', 'cs', 'shop', WM], ['Crema y Cebolla', 'v', 'shop', WM], ['Cheddar Sour Cream', 'c', 'shop', WM]]],
  ['br', '🇧🇷', 'Brazil', '/brazil/', 'Parmesan &amp; Olive Oil', [['Parmesan &amp; Olive Oil', 'c', '2014', Y], ['Pizza', 'c', '2014', Y]]],
  ['gb', '🇬🇧', 'United Kingdom', '/united-kingdom/', 'Prawn Cocktail', [['Prawn Cocktail', 'f', '2023', U], ['Flame Grilled Steak', 'm', 'shop', T('322063749').map((x) => x.replace('shop/en-GB', 'groceries/en-GB'))], ['Hot Chilli Cheese', 'cs', 'shop', T('315959115')], ['Hot Sweet Chilli', 'sw', 'shop', T('321843888')], ['Santa&#8217;s Secret Flavour', '', 'shop', T('322642139')], ['Pigs in Blankets', 'm', '2015 and 2017', Y]]],
  ['fr', '🇫🇷', 'France', '/france/', 'Emmental', [['Emmental', 'c', '2023', BO], ['Ham &amp; Cheese', 'mc', '2023', BO], ['Rosemary &amp; Olive Oil', 'v', '2023', BO], ['Roasted Chicken &amp; Herbs', 'm', '2023', BO], ['Tzatziki', 'v', 'Limited edition, 2023', BO]]],
  ['be', '🇧🇪', 'Belgium', '', 'Emmental', [['Emmental', 'c', '2023', U]]],
  ['nl', '🇳🇱', 'Netherlands', '/netherlands/', 'Nacho Paprika', [['Nacho Paprika', 'v', 'shop', ['Albert Heijn', 'https://www.ah.nl/producten/product/wi629237']], ['Paprika', 'v', 'shop', AH], ['Pizza', 'c', 'shop', AH], ['Salt &amp; Vinegar', 'v', 'shop', AH]]],
  ['de', '🇩🇪', 'Germany', '/germany/', 'Mexican Style Spicy Salsa', [['Mexican Style Spicy Salsa', 's', 'shop', ['REWE', 'https://www.rewe.de/shop/p/pringles-mexican-style-spicy-salsa-165g/9434785']], ['Classic Paprika', 'v', 'shop', RO], ['Hot &amp; Spicy', 's', 'shop', RO], ['Pizza', 'c', 'shop', RO]]],
  ['es', '🇪🇸', 'Spain', '/spain/', 'Patatas Bravas', [['Patatas Bravas', 's', '2024', ['Directo al Paladar', 'https://www.directoalpaladar.com/actualidad-1/no-que-parecen-asi-saben-nuevas-pringles-bravas']], ['Jam&#243;n', 'm', 'Sold in Spain, date not given', ['Chollometro', 'https://www.chollometro.com/ofertas/comprando-4pringles-sabor-jamon-aperitivo-salado-200g-aperitivo-salado-crujiente-de-pringles-sabor-jamon-en-tubo-1995448']], ['Hot Fiery Paprika', 's', 'February 2026', ['OCU', 'https://www.ocu.org/alimentacion/alimentos/test/comparar-nachos-patatas/pringles-hot-fiery-paprika-flavour/581/125300']]]],
  ['it', '🇮🇹', 'Italy', '/italy/', 'Rosemary &amp; Olive Oil', [['Rosemary &amp; Olive Oil', 'v', '2012', Y]]],
  ['ru', '🇷🇺', 'Russia', '/russia/', 'Crab', [['Crab', 'f', '2020', Y]]],
  ['in', '🇮🇳', 'India', '/india/', 'Desi Masala Tadka', [['Desi Masala Tadka', 's', 'shop', BB], ['Fusion Chutney', 'sv', 'shop', BB], ['Peri Peri', 's', 'shop', BB], ['Tangy Tomato Twist', 'v', 'shop', BB]]],
  ['cn', '🇨🇳', 'China', '/china/', 'Seaweed', [['Seaweed', 'v', 'shop', ['Weee!', 'https://sayweee.com/en/product/Pringles-Seaweed-110g-China/2106875']], ['BBQ Steak', 'm', '2023', U], ['Tomato', 'v', '2023', U], ['Super Hot Spicy Strips', 's', '2023', U]]],
  ['tw', '🇹🇼', 'Taiwan', '', 'Salt-and-Pepper Fried Chicken', [['Salt-and-Pepper Fried Chicken (&#40573;&#37221;&#38622;)', 'm', '2018', TW], ['Garlic Shrimp (&#33948;&#38957;&#34662;)', 'f', '2019', TW], ['Sweet-and-Sour Short Ribs (&#31958;&#37259;&#29275;&#23567;&#25490;)', 'mw', '2019', TW], ['Sea Salt Truffle', 'v', 'shop', MO], ['Cheese Lasagna', 'c', 'shop', MO]]],
  ['jp', '🇯🇵', 'Japan', '/japan/', 'Takoyaki', [['Takoyaki', 'f', 'April 2026', J], ['Miso Ramen', '', 'April 2026', J], ['Karaage Fried Chicken', 'm', 'April 2026', J], ['Squid Soy Sauce', 'f', 'Limited edition, April 2026', J], ['Yuzu Sour Cream &amp; Onion', 'v', 'April 2026', J], ['Hokkaido Scallop Butter Soy Sauce', 'f', '2023', U], ['Mentaiko', 'fs', '2023', U], ['French Salad', 'v', '2016', Y]]],
  ['kr', '🇰🇷', 'South Korea', '/south-korea/', 'Cheese Bibimbap', [['Cheese Bibimbap', 'c', 'Returning seasonal, 2026', K], ['Hot Spicy Chicken', 'ms', '2026', K], ['Garlic Soy Sauce', 'v', '2026', K], ['Hot Honey Chicken', 'mw', '2026', K], ['Spicy Lobster', 'fs', '2026', K], ['Mango Habanero', 'sw', 'Summer limited edition', K], ['Butter Caramel', 'w', '2016', Y]]],
  ['th', '🇹🇭', 'Thailand', '/thailand/', 'Hot and Spicy Grilled Squid', [['Hot and Spicy Grilled Squid', 'fs', 'Sold from Thailand, date not given', ['eBay listing', 'https://www.ebay.com/itm/383775475588']], ['Golden Fried Chicken', 'm', '2023', U], ['Spicy Garlic Prawn', 'fs', '2023', U]]],
  ['my', '🇲🇾', 'Malaysia', '', 'Tom Yum Song Kreung', [['Tom Yum Song Kreung', 'fs', '2019', Y], ['Roasted Seaweed', 'v', '7-Eleven only, 2021', Y]]],
  ['au', '🇦🇺', 'Australia', '/australia/', 'Meat Pie', [['Meat Pie', 'm', 'Limited edition, date not given', ['The AU Review', 'https://www.theaureview.com/shelf/pringles-have-introduced-limited-edition-chicken-salt-and-meat-pie-flavours/']], ['Chicken Salt', 'm', 'Limited edition, date not given', ['The AU Review', 'https://www.theaureview.com/shelf/pringles-have-introduced-limited-edition-chicken-salt-and-meat-pie-flavours/']], ['Sizzling Meat Lovers Pizza', 'mc', 'Limited edition, February 2026', FD], ['Sweet &amp; Salty Butter Caramel', 'w', 'Limited edition, February 2026', FD], ['Kickin&#8217; Peri Peri', 's', 'Limited edition, February 2026', FD]]],
  ['nz', '🇳🇿', 'New Zealand', '/new-zealand/', 'Japanese Sticky Teriyaki', [['Japanese Sticky Teriyaki', 'w', 'Limited edition, 2025', FM], ['Caribbean Spiced Chicken', 'ms', 'Limited edition, 2025', FM]]],
];
const CRAVE = [['m', '🍗', 'Meat'], ['f', '🦐', 'Seafood'], ['c', '🧀', 'Cheese'], ['s', '🌶️', 'Spicy'], ['w', '🍯', 'Sweet'], ['v', '🌿', 'Veg and herbs']];
export default function pringlesFlavoursPage({ ROOT, S, buy }) {
  const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/world_map_110m.json'), 'utf8'));
  const total = COUNTRIES.reduce((n, c) => n + c[5].length, 0);
  const plain = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&amp;/g, '&');
  const attr = (s) => plain(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const svg = `<svg id="pf-map" viewBox="0 25 940 420" role="group" aria-label="World map of Pringles flavours. The same list is below the map.">
        <path class="pf-rest" d="${map.rest}"/>
        ${COUNTRIES.map(([k, , n]) => `<path class="pf-c" data-c="${k}" d="${map.hit[k]}" aria-label="${n}"/>`).join('\n        ')}
        ${COUNTRIES.map(([k]) => `<circle class="pf-dot" data-c="${k}" cx="${map.xy[k][0]}" cy="${map.xy[k][1]}" r="4.5"/>`).join('')}
      </svg>`;
  const row = ([n, t, st, s]) => `<li data-t="${t}"><strong>${n}</strong> <span class="pf-st${st === 'shop' ? ' on' : ''}">${st === 'shop' ? 'In shops now' : st}</span> <a class="pf-src" href="${s[1]}" target="_blank" rel="nofollow noopener">${s[0]}</a></li>`;
  const body = `
    <style>
    .pf-box{background:var(--paper);border:2px solid var(--gold);border-radius:16px;padding:.9rem;box-shadow:0 6px 18px rgba(232,168,56,.16)}
    #pf-map{display:block;width:100%;height:auto;background:#FFF8EC;border-radius:10px}
    .pf-rest{fill:#E9DFC6;stroke:#FFF8EC;stroke-width:.5}
    .pf-c{fill:#E8A838;stroke:#FFF8EC;stroke-width:.5;cursor:pointer;transition:fill .15s}
    .pf-dot{fill:#3D2B0F;stroke:#FFF8EC;stroke-width:1.5;cursor:pointer}
    .pf-c:hover{fill:#C48A20}.pf-c.sel{fill:#C0392B}.pf-dot.sel{fill:#C0392B}.pf-c.dim{fill:#E3D3AC}.pf-dot.dim{opacity:.25}
    .pf-row{display:flex;flex-wrap:wrap;gap:.45rem;margin:.8rem 0}
    .pf-row button{font:inherit;font-size:.9rem;font-weight:600;min-height:40px;padding:.35rem .8rem;border-radius:999px;border:1.5px solid var(--light-border);background:#fff;color:var(--brown);cursor:pointer}
    .pf-row button[aria-pressed=true]{background:var(--brown);color:#FFF8EC;border-color:var(--brown)}
    .pf-flags{flex-wrap:nowrap;overflow-x:auto;padding-bottom:.4rem;-webkit-overflow-scrolling:touch}.pf-flags button{padding:.35rem .6rem;white-space:nowrap;flex:none}#pf-map{margin-bottom:.8rem}
    #pf-panel{background:#fff;border:1px solid var(--light-border);border-radius:12px;padding:.9rem 1rem;min-height:9rem}
    #pf-panel h3{margin:0 0 .4rem;font-family:'Playfair Display',serif;color:var(--brown);font-size:1.25rem}
    .pf-list{list-style:none;margin:0;padding:0}.pf-list li{padding:.4rem 0;border-bottom:1px solid var(--light-border);font-size:.95rem;line-height:1.5}.pf-list li:last-child{border:0}
    .pf-st{display:inline-block;font-size:.76rem;padding:.08rem .5rem;border-radius:999px;background:#F0E6CE;color:#5B4520;margin:0 .2rem}.pf-st.on{background:#DDEFD9;color:#1E5A24}
    .pf-src{font-size:.78rem}
    .pf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:.8rem}
    .pf-card{background:var(--paper);border:1px solid var(--light-border);border-radius:14px;padding:.9rem 1rem}.pf-card h3{margin:0 0 .3rem;font-family:'Playfair Display',serif;color:var(--brown);font-size:1.1rem}
    #boxes .buy-btn{color:#1A1108}
    </style>
    <section class="cp-section" id="map">
      <h2>Tap a country</h2>
      <div class="pf-box">
        <div class="pf-row" id="pf-crave" role="group" aria-label="Filter by craving">${CRAVE.map(([t, i, n]) => `<button type="button" data-t="${t}" aria-pressed="false">${i} ${n}</button>`).join('')}</div>
        <div class="pf-row pf-flags" id="pf-flags" role="group" aria-label="Choose a country">${COUNTRIES.map(([k, f, n]) => `<button type="button" data-c="${k}" aria-pressed="false">${f} ${n}</button>`).join('')}</div>
      ${svg}
        <div id="pf-panel" aria-live="polite"><noscript>The full list is below.</noscript></div>
        <p style="margin-top:.7rem"><button type="button" id="pf-random" class="cp-explore-link" style="cursor:pointer">🎲 Surprise me</button> <button type="button" id="pf-share" class="cp-explore-link" style="cursor:pointer">Share this flavour</button></p>
      </div>
      <p class="sb-muted">&#8220;In shops now&#8221; means we found it in a retailer&#8217;s online listing on 22 December 2026. Other labels show when a source reported or tasted the flavour. Many were limited editions and may be gone.</p>
    </section>
    <aside class="cp-section shop-top" id="boxes" aria-labelledby="boxes-title">
      <h2 id="boxes-title">Try snacks from another country</h2>
      <p>Daebak says its SnackFever box from Korea includes rotating Pringles flavours. The flavours change, so no single one is guaranteed.</p>
      <a href="${DAEBAK_LINK}" target="_blank" rel="${DAEBAK_REL}" class="buy-btn buy-btn-lg" data-affiliate="daebak">🇰🇷 See the Daebak box &#8594;</a>
      <p>In the US or Canada? <a href="${UNIVERSAL_YUMS_AWIN.replace(/&/g, '&amp;')}" target="_blank" rel="${AWIN_REL}" data-affiliate="universalyums">Universal Yums</a> sends snacks from a different country each month.</p>
      <p class="aff-disc">Affiliate links: World of Chips may earn a commission if you buy, at no extra cost to you.</p>
    </aside>
    <section class="cp-section" id="list">
      <h2>All ${total} flavours by country</h2>
      <div class="pf-grid">
        ${COUNTRIES.map(([k, f, n, g, , fl]) => `<div class="pf-card" id="c-${k}"><h3>${f} ${n}</h3><ul class="pf-list">${fl.map(row).join('')}</ul>${g ? `<p class="sb-muted"><a href="${g}">Chips in ${/^United/.test(n) || n === 'Netherlands' ? 'the ' : ''}${n} &#8594;</a></p>` : ''}</div>`).join('\n        ')}
      </div>
      <p class="sb-muted">This is a map of local standouts, not a complete catalogue. Original, Sour Cream &amp; Onion and other global flavours are mostly left out. Taiwanese flavour names are our translations.</p>
    </section>
    <section class="cp-section" id="why">
      <h2>What stands out</h2>
      <ul class="sb-list">
        <li><strong>Local dishes travel into the can.</strong> Japan has takoyaki and miso ramen, Korea has cheese bibimbap, India has masala tadka and Australia has had a meat pie.</li>
        <li><strong>Seafood is mostly an Asian idea.</strong> Squid, shrimp, lobster and scallop appear across East and Southeast Asia. Britain&#8217;s prawn cocktail and Russia&#8217;s crab are the exceptions here.</li>
        <li><strong>Sweet cans come and go.</strong> The US has had pecan pie, and Korea had butter caramel in 2016. Australia got its own butter caramel in February 2026.</li>
      </ul>
    </section>
    <section class="cp-section" id="buy">
      <h2>Where to find them</h2>
      <p>Imported cans go in and out of stock. These links open an Amazon search, so check the seller, the date and the price there.</p>
      <ul class="gd-picks">
        <li><strong>Japanese Pringles.</strong> ${buy(S('Pringles Japan flavor'), 'Search on Amazon &#8594;')}</li>
        <li><strong>Enchilada Adobada and Habanero.</strong> ${buy(S('Pringles Enchilada Adobada'), 'Search on Amazon &#8594;')}</li>
        <li><strong>Seaweed.</strong> ${buy(S('Pringles seaweed'), 'Search on Amazon &#8594;')}</li>
      </ul>
    </section>
    <section class="cp-section" id="use">
      <h2>Use the map</h2>
      <p>The map image is free to use in articles, posts and lessons with a link to this page. <a href="/assets/pringles-flavours-map-2026.png" download>Download the map (PNG)</a>.</p>
      <p>Seen a flavour we missed? <a href="/submit-a-flavor/">Send it in</a> with a photo and we&#8217;ll credit you.</p>
      <p class="sb-muted">Independent guide by World of Chips. Not affiliated with, sponsored by or endorsed by Pringles or its owner. Pringles is a trademark of its owner. Country shapes: Natural Earth.</p>
    </section>
${nextSteps([['/which-chip-are-you/', '❓', 'Which chip are you?', 'Five questions, ten countries'], ['/flavors/', '🌍', 'Chip flavours explained', 'Where ketchup, nori and more came from'], ['/pringles-index/', '📊', 'The Pringles Index', 'The same can in 30 countries']])}`;
  const D = COUNTRIES.map(([k, f, n, , star, fl]) => ({ k, f, n, s: plain(star), t: fl.map((x) => x[1]).join('') }));
  const script = `(function(){var D=${JSON.stringify(D)},cur=null,crave='';var P=document.getElementById('pf-panel');
function all(s){return Array.prototype.slice.call(document.querySelectorAll(s));}
function by(k){for(var i=0;i<D.length;i++)if(D[i].k===k)return D[i];}
function li(k,t){return all('#c-'+k+' li').filter(function(l){return !t||l.getAttribute('data-t').indexOf(t)>=0;}).map(function(l){return l.cloneNode(true);});}
function show(k){cur=k;crave='';paint();var c=by(k);P.innerHTML='';var h=document.createElement('h3');h.textContent=c.f+' '+c.n+': '+c.s;P.appendChild(h);var u=document.createElement('ul');u.className='pf-list';li(k).forEach(function(x){u.appendChild(x);});P.appendChild(u);if(history.replaceState)history.replaceState(null,'','?c='+k);}
function want(t){crave=crave===t?'':t;cur=null;paint();P.innerHTML='';if(!crave){hello();return;}var u=document.createElement('ul');u.className='pf-list';var n=0;D.forEach(function(c){li(c.k,crave).forEach(function(x){x.insertBefore(document.createTextNode(c.f+' '),x.firstChild);u.appendChild(x);n++;});});var h=document.createElement('h3');h.textContent=n+' flavours for that craving';P.appendChild(h);P.appendChild(u);}
function paint(){all('.pf-c,.pf-dot').forEach(function(e){var k=e.getAttribute('data-c'),c=by(k);e.classList.toggle('sel',k===cur);e.classList.toggle('dim',!!crave&&c.t.indexOf(crave)<0);});all('#pf-flags button').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-c')===cur));});all('#pf-crave button').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-t')===crave));});}
function hello(){P.innerHTML='<h3>Pick a country, or a craving</h3><p>Start with Japan, India or Australia.</p>';}
all('#pf-map [data-c],#pf-flags button').forEach(function(e){e.addEventListener('click',function(){show(e.getAttribute('data-c'));});});
all('#pf-crave button').forEach(function(b){b.addEventListener('click',function(){want(b.getAttribute('data-t'));});});
document.getElementById('pf-random').addEventListener('click',function(){var k;do{k=D[Math.floor(Math.random()*D.length)].k;}while(k===cur);show(k);});
document.getElementById('pf-share').addEventListener('click',function(){var b=this,c=cur&&by(cur),t=c?c.n+' has '+c.s+' Pringles. What does your country have?':'Pringles flavours around the world, on one map',u=location.origin+location.pathname+(cur?'?c='+cur:'');if(navigator.share){navigator.share({text:t,url:u}).catch(function(){});}else if(navigator.clipboard){navigator.clipboard.writeText(t+' '+u);b.textContent='Copied!';}});
var m=location.search.match(/[?&]c=([a-z]{2})/);if(m&&by(m[1]))show(m[1]);else hello();})();`;
  return { slug: 'pringles-flavors-around-the-world', flag: '🗺️', crumb: 'Pringles Flavours Map', checked: '2026-12-22', checkedLabel: '22 December 2026', checkedVerb: 'Updated', snackCss: true,
    h1: 'Pringles Flavours Around the World',
    title: 'Pringles Flavours Around the World: the Map | World of Chips',
    desc: `Takoyaki in Japan, masala tadka in India, meat pie in Australia: tap the map to see ${total} local Pringles flavours in ${COUNTRIES.length} countries, each with its source.`,
    introDark: `${total} local flavours. ${COUNTRIES.length} countries. One can.`,
    intro: 'Pringles change with the country they&#8217;re sold in. Tap a country to see its local flavours, or pick a craving and find out where to go for it.',
    sections: [], body, script,
    faqs: [
      ['Which country has the strangest Pringles flavours?', 'That is a matter of taste, but Japan has the longest list here. It includes takoyaki, miso ramen, squid soy sauce, and scallop with butter and soy sauce.'],
      ['How many Pringles flavours are there?', `No official worldwide count was found. This map shows ${total} local flavours in ${COUNTRIES.length} countries. It leaves out most flavours that are sold nearly everywhere.`],
      ['Can I buy Pringles from other countries?', 'Yes, through import shops and marketplace sellers, but stock changes often. Check the best-before date and who the seller is.'],
      ['Are these flavours still sold?', 'Some are. &#8220;In shops now&#8221; marks flavours found in a retailer&#8217;s listing on 22 December 2026. Many of the others were limited editions.'],
    ],
    sources: [], related: [['flavors', '🌍 Chip flavours'], ['limited-edition-chips', '📅 Limited-edition drops'], ['which-chip-are-you', '❓ Chip quiz'], ['best-japanese-chips', '🇯🇵 Japanese chips'], ['pringles-index', '📊 Pringles Index']] };
}
