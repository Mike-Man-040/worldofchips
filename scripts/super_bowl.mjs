// Super Bowl chip guide (/super-bowl-chips/): party calculator, dip pairings, tap-to-play chip bracket.
// Facts checked 22 December 2026; sources are listed on the page.
import { snackBoxLead, PAKU_URL, PAKU_REL } from './affiliate_tags.mjs';
import { nextSteps } from './seasonal.mjs';
export default function superBowlPage({ S, D, buy, esc }) {
  const src = (u, t) => `<a href="${u}" target="_blank" rel="nofollow noopener">${t}</a>`;
  const SNAC = 'https://www.potatopro.com/node/170705';
  const INSTA = 'https://www.fox13news.com/news/your-states-favorite-super-bowl-snack-2026-instacart';
  const FW = 'https://www.aol.com/lifestyle/most-popular-super-bowl-snacks-160000261.html';
  const TT = 'https://www.tastingtable.com/2174031/how-much-chips-dip-party/';
  const NFL = 'https://www.nfl.com/news/super-bowl-lxi-event-info-overview';
  const SI = 'https://www.si.com/nfl/super-bowl/date-location-logos-halftime-show-everything-you-need-to-know';
  const LEMON = 'https://soyummy.com/uncategorized/doritos-is-taking-a-bold-new-direction-with-its-next-chip-flavor/';
  const TICKETS = 'https://www.krtv.com/sports/a-bag-of-chips-could-win-you-super-bowl-tickets-for-life';
  // id, name, blurb, photo, credit, shop link, guide link
  const T = [
    ['doritos', 'Nacho Cheese Doritos', 'doritos-nacho-cheese', 'Famartin, CC BY-SA 4.0', S('Doritos Nacho Cheese party size'), '/united-states/'],
    ['takis', 'Takis Fuego', 'takis', 'knucklebone55, CC BY-SA 3.0', D('B0FBXZDS3Q'), '/best-mexican-chips-to-buy-online/'],
    ['ruffles', 'Ruffles Original', 'ruffles-original', 'Doggo19292, public domain', S('Ruffles Original party size'), '/united-states/'],
    ['sv', 'Walkers Salt &amp; Vinegar', 'walkers-salt-vinegar', 'Gerolsteiner91, CC BY-SA 2.5', S('Walkers salt and vinegar crisps'), '/best-british-crisps-to-buy-online/'],
    ['lays', 'Lay&#8217;s Classic', 'lays-classic', 'Famartin, CC BY-SA 4.0', S('Lays Classic potato chips party size'), '/united-states/'],
    ['honey', 'Honey Butter Chip', 'honey-butter-chip', '\uC218\uC6D0\uC54C\uB9BC\uC774 *\uB77C\uD504*, CC BY 4.0', D('B01K9A9V50'), '/best-korean-chips-to-buy-online/'],
    ['pringles', 'Pringles Original', 'pringles-original', 'Famartin, CC BY-SA 4.0', S('Pringles Original'), '/united-states/'],
    ['nori', 'Japanese Nori Chip', 'calbee-norishio', '\u4E9B\u7D30\u306A\u65E5\u5E38, CC BY-SA 4.0', S('Calbee nori shio potato chips'), '/best-japanese-chips/'],
  ];
  const DIPS = [
    ['Salsa', '+96%', 'Scoop-shaped tortilla chips', 'Thin salsa needs a bowl, not a flat chip', 'Tostitos Scoops party size'],
    ['Queso', '+196%', 'Thick restaurant-style tortilla chips', 'Warm cheese is heavy; thin chips snap', 'restaurant style tortilla chips party size'],
    ['French onion dip', '+146%', 'Ridged potato chips', 'Ridges hold a cold, creamy dip', 'Ruffles Original party size'],
    ['Ranch', 'Most-ordered dip', 'Kettle chips or spicy chips', 'It cools the heat', 'Cape Cod kettle chips jalapeno'],
    ['Guacamole', '', 'Lime tortilla chips', 'Lime is already in the bowl', 'lime tortilla chips party size'],
    ['Buffalo chicken dip', '', 'Scoops or thick corn chips', 'It is a scoop-and-lift dip', 'Fritos Scoops party size'],
  ];
  const SALES = [['Potato chips', 195.6, '32 million lb', '+8%'], ['Tortilla chips', 184, '37 million lb', '+6.9%'], ['Cheese snacks', 60.4, '8 million lb', '+3%'], ['Pretzels', 52.2, '11.1 million lb', '+22.5%'], ['Corn snacks', 47.1, '6.7 million lb', '+9.2%'], ['Popcorn (ready to eat)', 42.5, '4.9 million lb', '+25.4%']];
  const body = `
    <style>
    .sbc{background:var(--paper);border:2px solid var(--gold);border-radius:16px;padding:1.1rem 1.2rem;box-shadow:0 6px 18px rgba(232,168,56,.16)}
    .sbc label{display:block;font-weight:700;color:var(--brown);margin:.7rem 0 .25rem}
    .sbc input[type=number],.sbc select{width:100%;max-width:22rem;min-height:46px;padding:.5rem .7rem;font:inherit;border:1px solid var(--light-border);border-radius:10px;background:#fff;color:var(--brown)}
    .sbc-out{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:.6rem;margin:1rem 0}
    .sbc-out div{background:var(--dark);color:var(--cream);border-radius:12px;padding:.7rem .8rem;font-size:.82rem}
    .sbc-out b{display:block;font-family:'Playfair Display',serif;font-size:1.55rem;color:#F5D78E;line-height:1.2}
    .sbc-out div:first-child{grid-column:1/-1}
    .brk .buy-btn,#picks .buy-btn{color:#1A1108}#picks .buy-btn{min-height:42px;padding:.5rem 1.1rem;font-size:.9rem;margin-top:.5rem}
    .sbar{display:grid;grid-template-columns:8.6rem 1fr;gap:.2rem .7rem;align-items:center;font-size:.88rem;margin:.9rem 0}
    .sbar i{display:block;height:22px;border-radius:6px;background:var(--gold)}
    .sbar span{display:block}
    .brk-pair{display:grid;grid-template-columns:1fr 1fr;gap:.7rem;margin-top:.8rem}
    .brk-pair button{border:2px solid var(--light-border);border-radius:14px;background:#fff;padding:0 0 .7rem;cursor:pointer;font:inherit;font-weight:700;color:var(--brown);overflow:hidden;display:flex;flex-direction:column;align-items:center}
    .brk-pair button:hover,.brk-pair button:focus-visible{border-color:var(--gold)}
    .brk-pair img,.brk-win img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;margin-bottom:.55rem}
    .brk-win{text-align:center}.brk-win img{max-width:22rem;margin:0 auto .7rem;border-radius:14px}
    @media print{nav,footer,.shop-top,.woc-share,.next-steps,.newsletter,#picks,#world{display:none!important}}
    </style>
    <section class="cp-section" id="calculator">
      <h2>How many chips do you need?</h2>
      <div class="sbc">
        <label for="sb-guests">Guests</label>
        <input id="sb-guests" type="number" min="2" max="200" value="10" inputmode="numeric">
        <label for="sb-food">What else is on the table?</label>
        <select id="sb-food"><option value="1.6">Wings, pizza or other food too</option><option value="2.5">Chips and dips are the main event</option></select>
        <div class="sbc-out" aria-live="polite">
          <div><b id="o-lb">1 lb</b>chips in total</div>
          <div><b id="o-tor">9 oz</b>tortilla chips</div>
          <div><b id="o-pot">7 oz</b>potato chips</div>
          <div><b id="o-dip">2 cups</b>dip</div>
          <div><b id="o-bag">2 bags</b>party size (about 13 oz)</div>
        </div>
        <p><button type="button" id="sb-copy" class="cp-explore-link" style="cursor:pointer">Copy my shopping list</button> <a href="#picks" class="cp-explore-link">See what to order &#8595;</a></p>
        <p class="sb-muted">Based on ${src(TT, 'Tasting Table&#8217;s')} rule of 1 lb of chips and 1 pint of dip per 10 guests. For a chips-only party we allow 2.5 oz of chips and 2.5 fl oz of dip each, which is our own estimate. The tortilla and potato split follows what Americans bought in Super Bowl week 2025. Bags are rounded up, with at least one of each.</p>
      </div>
    </section>
    <section class="cp-section" id="dips">
      <h2>Which chip goes with which dip?</h2>
      <p>The best chip is the one that doesn&#8217;t break. These pairings are our picks; the jumps show how much more often Instacart shoppers ordered each dip on Super Bowl weekend 2025 than on average.</p>
      <div class="sb-table-wrap">
      <table class="sb-table">
        <thead><tr><th scope="col">Dip</th><th scope="col">Best chip</th><th scope="col">Super Bowl jump</th><th scope="col">Why</th></tr></thead>
        <tbody>
        ${DIPS.map(([d, up, c, w]) => `<tr><th scope="row">${d}</th><td>${c}</td><td>${up || '&#8211;'}</td><td>${w}</td></tr>`).join('\n        ')}
        </tbody>
      </table>
      </div>
      <p class="sb-muted">Order data: Instacart, 7&#8211;9 February 2025, via ${src(FW, 'Food &amp; Wine')} and ${src(INSTA, 'FOX 13')}. Tortilla chips rose 106% and potato chips 32%.</p>
      <p>Choosing a bag for the dip bowl? See <a href="/best-chips-for-dipping/">best chips for dipping</a>.</p>
    </section>
${snackBoxLead({ tone: 'spice' })}
    <section class="cp-section" id="picks">
      <h2>Chips to order for the party</h2>
      <p>Amazon shows the delivery date before you pay. We don&#8217;t quote prices because they change.</p>
      <ul class="gd-picks">
        <li><strong>One box for a mixed crowd:</strong> Frito-Lay Flavor Variety Pack, 50 oz. <br>${buy(D('B00E230CKE'), 'See it on Amazon &#8594;').replace('<a ', '<a class=\"buy-btn\" ')}</li>
        <li><strong>Grab-and-go bags:</strong> Wise Snacks variety pack, 42 small bags. No sharing bowls needed. <br>${buy(D('B0HJLYJ4QJ'), 'See it on Amazon &#8594;').replace('<a ', '<a class=\"buy-btn\" ')}</li>
        <li><strong>For salsa and buffalo dip:</strong> scoop-shaped tortilla chips. <br>${buy(S('Tostitos Scoops party size'), 'Find them on Amazon &#8594;').replace('<a ', '<a class=\"buy-btn\" ')}</li>
        <li><strong>For onion dip:</strong> ridged potato chips. <br>${buy(S('Ruffles Original party size'), 'Find them on Amazon &#8594;').replace('<a ', '<a class=\"buy-btn\" ')}</li>
        <li><strong>For the spice crowd:</strong> Takis variety pack, 18 bags. <br>${buy(D('B0FBXZDS3Q'), 'See it on Amazon &#8594;').replace('<a ', '<a class=\"buy-btn\" ')}<br>Hotter still? Climb the <a href="/spiciest-chips/">spice ladder</a>.</li>
      </ul>
    </section>
    <section class="cp-section brk" id="bracket">
      <h2>Play the Chip Bowl</h2>
      <p>Eight chips, seven matchups, one champion. Tap your winner each time. It also works as a blind taste test at the party.</p>
      <div class="sbc" id="brk"><noscript>The bracket needs JavaScript.</noscript></div>
      <p class="sb-muted">Photos, via Wikimedia Commons, resized: ${T.map((t) => `${t[1]} by ${esc(t[3])}`).join('; ')}.</p>
    </section>
    <section class="cp-section" id="world">
      <h2>Give the table a world tour</h2>
      <p>One bowl per country makes an easy talking point.</p>
      <ul class="sb-list">
        <li>🇰🇷 <strong>South Korea:</strong> Haitai Honey Butter Chip, sweet and buttery. ${buy(D('B01K9A9V50'), 'See it on Amazon &#8594;')}</li>
        <li>🇲🇽 <strong>Mexico:</strong> Sabritas chile and lime mix, 30 bags. ${buy(D('B0BQZD5QR6'), 'See it on Amazon &#8594;')}</li>
        <li>🇬🇧 <strong>United Kingdom:</strong> Walkers variety multipack. ${buy(D('B0B8NW4ZLM'), 'See it on Amazon &#8594;')}</li>
        <li>🇯🇵 <strong>Japan and Asia:</strong> pick every snack yourself at Paku, which ships to US addresses. Code WORLD20 takes 20% off orders of $29.99 or more, once per customer. <a href="${PAKU_URL}" target="_blank" rel="${PAKU_REL}" data-affiliate="paku">Build a Paku box &#8594;</a></li>
        <!-- paku-nye-2027 -->
        <li class="paku-nye">Last days: the Paku Mystery Box is $29.99 until Sun 3 Jan, and code WORLD20 takes 20% off.</li>
        <!-- /paku-nye-2027 -->
        <li>🇨🇦 <strong>Canada:</strong> ketchup chips. ${buy(S('Canadian ketchup chips'), 'Find them on Amazon &#8594;')} Read <a href="/flavors/ketchup/">why Canada loves them</a>.</li>
      </ul>
    </section>
    <section class="cp-section" id="new">
      <h2>New for the 2027 game</h2>
      <ul class="sb-list">
        <li><strong>Doritos Lemon Pepper.</strong> A limited-time flavor inspired by Atlanta&#8217;s lemon pepper wings, due in early 2027. No exact release date has been announced (${src(LEMON, 'So Yummy')}).</li>
        <li><strong>Super Bowl tickets for life.</strong> Marked bags of Tostitos, Doritos, Lay&#8217;s and Cheetos carry entry codes from 21 December. The winner gets two tickets a year from 2028 (${src(TICKETS, 'KRTV')}).</li>
        <li><strong>Valentine&#8217;s Day.</strong> This is the first Super Bowl played on 14 February (${src(SI, 'Sports Illustrated')}).</li>
      </ul>
      <p>We add new launches here as brands announce them. See also the <a href="/limited-edition-chips/">limited-edition calendar</a>.</p>
    </section>
    <section class="cp-section" id="numbers">
      <h2>What America buys in Super Bowl week</h2>
      <p>US savory snack sales reached $742 million in Super Bowl week 2025. Potato chips earned the most money; tortilla chips weighed the most.</p>
      <div class="sbar">
        ${SALES.map(([n, v, lb, up]) => `<span>${n}</span><span><i style="width:${Math.round(v / 195.6 * 100)}%"></i>$${v}M &#183; ${lb} &#183; ${up}</span>`).join('\n        ')}
      </div>
      <p class="sb-muted">Circana data for SNAC International, via ${src(SNAC, 'PotatoPro')}; percentages show sales growth as SNAC reports it. The same release says &#8220;22 billion pounds&#8221; in total. Its own category figures add up to about 100 million pounds, so we use those instead.</p>
    </section>
${nextSteps([['/spiciest-chips/', '🌶️', 'Spice ladder', 'Eleven chips, mild to brutal'], ['/which-chip-are-you/', '❓', 'Which chip are you?', 'A 30-second quiz for guests'], ['/snack-boxes/', '🍱', 'Snack boxes compared', 'Snacks from abroad, delivered']])}`;
  const data = T.map(([id, n, p, , shop, guide]) => ({ id, n: n.replace(/&amp;/g, '&').replace(/&#8217;/g, '\u2019'), p, shop, guide }));
  const script = `(function(){var $=function(i){return document.getElementById(i)};var g=$('sb-guests'),f=$('sb-food');
function oz(n){return n>=16?(Math.round(n/16*10)/10)+' lb':Math.round(n)+' oz';}
function calc(){var n=Math.min(200,Math.max(1,parseInt(g.value,10)||1)),r=parseFloat(f.value),c=n*r,t=c*37/69,p=c-t,b=Math.max(1,Math.ceil(t/13-.05))+Math.max(1,Math.ceil(p/13-.05)),d=Math.max(.5,Math.round(n*r/8*2)/2);
$('o-lb').textContent=oz(c);$('o-tor').textContent=oz(t);$('o-pot').textContent=oz(p);$('o-dip').textContent=d+(d===1?' cup':' cups');$('o-bag').textContent=b+' bags';
return 'Super Bowl chips for '+n+': '+oz(t)+' tortilla chips, '+oz(p)+' potato chips ('+b+' party-size bags), '+d+' cups of dip. '+location.origin+location.pathname;}
g.addEventListener('input',calc);f.addEventListener('change',calc);calc();
$('sb-copy').addEventListener('click',function(){var t=calc(),b=this;if(navigator.share&&/Mobi/.test(navigator.userAgent)){navigator.share({text:t}).catch(function(){});}else if(navigator.clipboard){navigator.clipboard.writeText(t);b.textContent='Copied!';}});
var T=${JSON.stringify(data)},box=$('brk'),round,next,i;
function el(t,x,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e;}
function img(t,s){var m=el('img');m.src='/assets/photos/'+t.p+'-480.webp';m.alt=s?'':t.n;m.width=480;m.height=360;return m;}
function start(){round=T.slice();next=[];i=0;draw();}
function draw(){box.innerHTML='';if(round.length===1)return win(round[0]);
var name=round.length===8?'Quarterfinal':round.length===4?'Semifinal':'The final';box.appendChild(el('strong',name+(round.length>2?' '+(i/2+1)+' of '+round.length/2:'')));
var p=el('div','','brk-pair');[round[i],round[i+1]].forEach(function(t){var b=el('button');b.type='button';b.appendChild(img(t,true));b.appendChild(document.createTextNode(t.n));b.addEventListener('click',function(){next.push(t);i+=2;if(i>=round.length){round=next;next=[];i=0;}draw();});p.appendChild(b);});box.appendChild(p);}
function win(t){var w=el('div','','brk-win');w.setAttribute('role','status');w.appendChild(img(t));w.appendChild(el('h3','\\uD83C\\uDFC6 Your champion: '+t.n));
var a=el('a','Get it for game day on Amazon \\u2192','buy-btn');a.href=t.shop;a.target='_blank';a.rel='sponsored nofollow noopener';var q=el('p');q.appendChild(a);w.appendChild(q);
var r=el('p'),s=el('button','Share my champion','cp-explore-link');s.type='button';s.style.cursor='pointer';s.addEventListener('click',function(){var u=location.origin+location.pathname+'#bracket',x='My Chip Bowl champion is '+t.n+'. What\\u2019s yours?';if(navigator.share){navigator.share({text:x,url:u}).catch(function(){});}else if(navigator.clipboard){navigator.clipboard.writeText(x+' '+u);s.textContent='Copied!';}});
var z=el('button','Play again','cp-explore-link');z.type='button';z.style.cursor='pointer';z.addEventListener('click',start);var l=el('a','More like it','cp-explore-link');l.href=t.guide;[s,z,l].forEach(function(e){r.appendChild(e);r.appendChild(document.createTextNode(' '));});w.appendChild(r);box.appendChild(w);}
start();})();`;
  return { slug: 'super-bowl-chips', flag: '🏈', crumb: 'Super Bowl Chips', checked: '2026-12-22', checkedLabel: '22 December 2026', checkedVerb: 'Updated', snackCss: true,
    h1: 'Super Bowl Chips 2027: How Many to Buy, and Which Ones',
    title: 'Super Bowl Chips 2027: Party Calculator & Picks | World of Chips',
    desc: 'How many chips per person for a Super Bowl party? Use the calculator, match the right chip to each dip, and pick a champion in our tap-to-play chip bracket.',
    introDark: 'Super Bowl LXI is on Sunday 14 February 2027. Sort the chips in two minutes.',
    intro: `For 10 guests, buy about 1 lb of chips and 2 cups of dip if you&#8217;re serving other food too. Serving only chips and dips? Make it about 1.5 lb. Work out your own number below.`,
    sections: [], body, script,
    faqs: [
      ['How many chips do I need per person for a Super Bowl party?', 'About 1.6 oz per person if you also serve wings, pizza or other food. That is Tasting Table&#8217;s rule of 1 lb per 10 guests. If chips and dips are the main food, we allow about 2.5 oz each.'],
      ['How much dip do I need for 20 people?', 'About 4 cups (2 pints) in total alongside other food. With two or three dips, split that amount between them.'],
      ['What are the most popular chips for the Super Bowl?', 'By money, potato chips: $195.6 million in Super Bowl week 2025, against $184 million for tortilla chips. By weight, tortilla chips lead with 37 million pounds against 32 million.'],
      ['When is the Super Bowl in 2027?', 'Super Bowl LXI is on Sunday 14 February 2027 at SoFi Stadium in Inglewood, California. Kickoff is listed as 6:30 p.m. ET.'],
      ['Which chips are best for dipping?', 'Scoop-shaped tortilla chips for salsa and buffalo chicken dip, thick tortilla chips for queso, and ridged potato chips for French onion dip.'],
    ],
    sourcesNote: 'World of Chips is not affiliated with the NFL. Checked on 22 December 2026',
    sources: [NFL, SI, SNAC, INSTA, FW, TT, LEMON, TICKETS],
    related: [['best-chips-for-dipping', '🥣 Best chips for dipping'], ['spiciest-chips', '🌶️ Spice ladder'], ['united-states', '🇺🇸 American chips'], ['best-mexican-chips-to-buy-online', '🇲🇽 Mexican chips'], ['limited-edition-chips', '📅 Limited-edition drops'], ['snack-boxes', '🍱 Snack boxes']] };
}
