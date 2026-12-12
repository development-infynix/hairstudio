// Builds the static salon landing pages: public/<slug>/index.html for every
// salon in src/data/salons.js, plus the /salons/ hub page.
// Run with: npm run salon-pages
// Plain HTML in the main site's design language (dark, gold, Playfair Display
// + Outfit, square corners), so Google and Maps visitors get the full page
// instantly without waiting for the React app.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  salons, siteUrl, email, instagram, youtube,
  salonUrl, mapsUrl, whatsappUrl, salonSchema, organizationSchema,
} from '../src/data/salons.js';
import { dirUrl, statusTag, STATUS_JS, lazyMap, MAP_JS, fontLinks, heroPreload, heroPicture } from './landing-kit.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// Same tracking as the main site (calls, WhatsApp, directions); edit IDs in public/track.js.
const TRACK = readFileSync(join(root, 'public/track.js'), 'utf8');

// Brand key visual from the main site (src/assets/hero.webp), resized by hand:
// 800x1000 phone crop and 1600x900 desktop. Replace with real salon photos when available.
const HERO = { small: '/img/hero-800.webp', large: '/img/hero-1600.webp', w: 800, h: 1000 };
const HERO_ALT = 'Long, glossy styled hair at Hair Studio De Luxe';
const LOGO = '/img/logo-light.webp';
const FONTS = 'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500&family=Playfair+Display:wght@500;600&display=swap';

// Short arrival detail, only facts we know (floor, landmark, parking).
const ARRIVE = {
  thrissur: 'On Ambakkadan Road in Keerankulangara, 2 minutes from Swaraj Round.',
  edappal: 'Inside Forum Center on Pattambi Road, Edappal town.',
  pattambi: 'Inside Garuda Mall in Pattambi town.',
  perumpilavu: '2nd floor of Falcon Mall on SH 69, near Akkikavu. Mall parking available.',
  kakkattil: '1st floor of K Mall, Kakkattil. Mall parking available.',
};
// Names Google Maps resolves to each Business Profile (tested 2026-12-12).
const DEST = {
  thrissur: 'Hair Studio Deluxe Thrissur, Ambakkadan Road, Keerankulangara, Thrissur',
  edappal: 'Hair Studio De Luxe Edappal, Pattambi Road, Edappal',
  pattambi: 'Hair Studio De Luxe, Garuda Mall, Pattambi',
  perumpilavu: 'Hair Studio De Luxe, Falcon Mall, Perumpilavu',
  kakkattil: 'Hair Studio De Luxe, K Mall, Kakkattil',
};
// Short place name used in headings.
const PLACE = { perumpilavu: 'Falcon Mall, Perumpilavu', kakkattil: 'K Mall, Kakkattil', pattambi: 'Garuda Mall, Pattambi', edappal: 'Forum Center, Edappal', thrissur: 'Keerankulangara, Thrissur' };

// Menu categories and starting prices as published on /services.
const MENU = [
  ['Hair care', '₹200', 'Cuts, colour, keratin, Shine Bond and hair spa.'],
  ['Skin care', '₹300', 'Facials, clean-ups, bleach and threading.'],
  ['Waxing', '₹350', 'Full and part waxing for men and women.'],
  ['Hand & foot care', '₹600', 'Manicure and pedicure rituals.'],
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const short = (p) => p.replace(/^\+91/, '').replace(/(\d{5})(\d{5})/, '$1 $2');

const css = `
:root{--bg:#0e0e0e;--surface:#151515;--line:#2a2a2a;--text:#f2efe9;--muted:#a3a09a;--gold:#c49a6c;--gold2:#d8af83}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--text);font:300 1rem/1.7 Outfit,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:inherit;text-decoration:none}img{max-width:100%;display:block}
h1,h2,h3{font-family:"Playfair Display",Georgia,serif;font-weight:500;line-height:1.12;margin:0}
.eyebrow{display:block;font-size:.72rem;font-weight:500;letter-spacing:.32em;text-transform:uppercase;color:var(--gold);margin-bottom:14px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:15px 28px;font:500 .78rem/1 Outfit,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;border:1px solid var(--gold);background:var(--gold);color:#0e0e0e;transition:background .3s,color .3s}
.btn:hover{background:transparent;color:var(--gold)}
.btn.line{background:transparent;color:var(--text);border-color:rgba(255,255,255,.55)}
.btn.line:hover{border-color:var(--gold);color:var(--gold)}
.btns{display:flex;flex-wrap:wrap;gap:12px}
.status{font-size:.86rem;color:var(--muted)}
.status::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:7px;vertical-align:middle;background:currentColor}
.status.is-open{color:#7fc79a}.status.is-closed{color:var(--muted)}
/* header */
.nav{position:absolute;top:0;left:0;right:0;z-index:3;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:14px 5%}
.nav .l{font-size:.74rem;letter-spacing:.2em;text-transform:uppercase;opacity:.85}
.nav .logo img{height:76px;width:auto}
.nav .r{justify-self:end;padding:11px 18px;font-size:.7rem}
/* hero */
.hero{position:relative;min-height:92vh;display:flex;align-items:center;overflow:hidden}
.hero picture,.hero picture img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:right center}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(14,14,14,.92) 0%,rgba(14,14,14,.7) 38%,rgba(14,14,14,.1) 75%)}
.hero .in{position:relative;z-index:2;width:100%;max-width:1240px;margin:0 auto;padding:130px 5% 70px}
.hero .copy{max-width:540px}
.hero h1{font-size:clamp(2.5rem,5.6vw,4.4rem);margin-bottom:18px}
.hero .meta{display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center;font-size:.92rem;color:#d9d4cb;margin-bottom:30px}
.hero .meta b{color:var(--gold2);font-weight:500}
/* sections */
.sec{max-width:1240px;margin:0 auto;padding:96px 5%}
.sec h2{font-size:clamp(1.9rem,3.6vw,2.8rem);margin-bottom:22px}
.lead{color:var(--muted);max-width:620px;margin:0 0 28px}
.band{background:var(--surface);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.visit{display:grid;grid-template-columns:1fr 1.1fr;gap:56px;align-items:center}
.info{margin:0 0 30px;padding:0}
.info div{display:grid;grid-template-columns:110px 1fr;gap:16px;padding:16px 0;border-bottom:1px solid var(--line)}
.info dt{font-size:.7rem;letter-spacing:.24em;text-transform:uppercase;color:var(--gold);padding-top:4px}
.info dd{margin:0}
.map{width:100%;height:420px;border:0;background:#1d1d1d;filter:grayscale(.35)}
.menu{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line);border:1px solid var(--line);margin:8px 0 30px}
.menu div{background:var(--bg);padding:30px 26px}
.menu i{display:block;font:italic 500 1.9rem/1 "Playfair Display",Georgia,serif;color:var(--gold);opacity:.55;margin-bottom:18px}
.menu h3{font-size:1.2rem;text-transform:uppercase;letter-spacing:.04em;margin-bottom:6px}
.menu .from{display:block;color:var(--gold2);font-size:.86rem;margin-bottom:12px}
.menu p{margin:0;color:var(--muted);font-size:.92rem}
.more{font-size:.78rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}
.more:hover{color:var(--gold2)}
.faq details{border-bottom:1px solid var(--line);padding:20px 0}
.faq summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:20px;font-family:"Playfair Display",Georgia,serif;font-size:1.12rem}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";color:var(--gold);font-family:Outfit,sans-serif}
.faq details[open] summary::after{content:"\\2212"}
.faq p{margin:12px 0 0;color:var(--muted);max-width:760px}
.others{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line);border:1px solid var(--line)}
.others a{background:var(--surface);padding:24px;transition:background .3s}
.others a:hover{background:#1c1c1c}
.others h3{font-size:1.15rem;margin-bottom:6px}
.others span{display:block;color:var(--muted);font-size:.86rem}
footer{border-top:1px solid var(--line);padding:56px 5% 110px;text-align:center;color:var(--muted);font-size:.86rem}
footer img{height:64px;width:auto;margin:0 auto 18px}
footer nav{margin:16px 0}footer nav a{margin:0 12px;text-transform:uppercase;letter-spacing:.16em;font-size:.72rem}
footer nav a:hover{color:var(--gold)}
.sticky{position:fixed;left:0;right:0;bottom:0;z-index:9;display:none;background:var(--bg);border-top:1px solid var(--line)}
.sticky a{flex:1;text-align:center;padding:16px 6px;font-size:.74rem;font-weight:500;letter-spacing:.16em;text-transform:uppercase}
.sticky a:first-child{background:var(--gold);color:#0e0e0e}
.sticky a+a{border-left:1px solid var(--line)}
@media(max-width:960px){.visit{grid-template-columns:1fr;gap:36px}.menu,.others{grid-template-columns:repeat(2,1fr)}}
@media(max-width:760px){
 .nav{grid-template-columns:1fr auto}.nav .l{display:none}.nav .logo img{height:60px}
 .hero{min-height:88vh;align-items:flex-end}
 .hero::after{background:linear-gradient(180deg,rgba(14,14,14,.35) 0%,rgba(14,14,14,.15) 35%,rgba(14,14,14,.92) 72%)}
 .hero .in{padding:110px 6% 44px}.hero .btns .btn{flex:1;padding:15px 12px}
 .sec{padding:68px 6%}.menu,.others{grid-template-columns:1fr}.map{height:300px}
 .info div{grid-template-columns:90px 1fr}
 .sticky{display:flex}.hero .num{display:none}
}
`;

const head = ({ title, description, url, schema, preload = true }) => `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${url}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="icon" type="image/png" href="/favicon.png" />
  <meta name="theme-color" content="#0e0e0e" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:site_name" content="Hair Studio De Luxe" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${siteUrl}/og-image.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  ${preload ? heroPreload(HERO.small, HERO.large) : ''}
  <style>${css}</style>
  ${fontLinks(FONTS)}
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>`;

const nav = (book) => `
  <header class="nav">
    <a class="l" href="/salons/">All salons</a>
    <a class="logo" href="/" aria-label="Hair Studio De Luxe home"><img src="${LOGO}" alt="Hair Studio De Luxe" width="240" height="150" /></a>
    ${book ? `<a class="btn line r" href="${book}" target="_blank" rel="noopener">Book now</a>` : '<span></span>'}
  </header>`;

const foot = (s) => `
  <footer>
    <img src="${LOGO}" alt="Hair Studio De Luxe" width="240" height="150" loading="lazy" />
    ${s ? `<div>${esc(s.name)} &middot; ${esc(s.street)}, ${esc(s.locality)}, Kerala ${s.postalCode} &middot; <a href="tel:${s.phone}">${esc(s.phoneDisplay)}</a></div>` : ''}
    <nav aria-label="Site">
      <a href="/">Home</a><a href="/services">Services</a><a href="/salons/">Salons</a><a href="/gallery">Gallery</a><a href="/contact">Contact</a><a href="${instagram}" rel="noopener">Instagram</a>
    </nav>
    <div>&copy; ${new Date().getFullYear()} Hair Studio De Luxe &middot; <a href="mailto:${email}">${email}</a></div>
  </footer>`;

function salonPage(s) {
  const url = salonUrl(s);
  const maps = mapsUrl(s);
  const wa = whatsappUrl(s);
  const go = dirUrl(DEST[s.slug]);
  const others = salons.filter((o) => o.slug !== s.slug);
  const place = PLACE[s.slug] || s.town;
  const faq = [
    [`Where is Hair Studio De Luxe ${s.town}?`, `${s.street}, ${s.locality}, Kerala ${s.postalCode}. ${ARRIVE[s.slug]}`],
    ['What are the opening hours?', `Open ${s.hours}.`],
    ['Do I need to book?', `Walk-ins are welcome when a chair is free. To be sure of your slot, call or WhatsApp ${s.phoneDisplay}.`],
    ['How much does it cost?', 'Hair care starts from ₹200, skin care from ₹300, waxing from ₹350 and hand & foot care from ₹600. Your stylist confirms the price before starting.'],
  ];
  const title = s.slug === 'perumpilavu'
    ? 'Hair Studio De Luxe Falcon Mall | Unisex Salon in Perumpilavu'
    : `Hair Studio De Luxe ${s.town} | Unisex Salon in ${s.town}`;
  const description = `${s.name}, ${s.landmark}. Haircuts, colour, keratin, skin care and bridal. Rated ${s.rating} by ${s.reviews} Google reviewers. Open ${s.hours.replace(', every day', ' daily')}.`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...salonSchema(s),
        image: `${siteUrl}${HERO.large}`,
        currenciesAccepted: 'INR',
        paymentAccepted: 'Cash, Credit Card, UPI',
        areaServed: s.nearby.map((n) => ({ '@type': 'Place', name: n })),
        sameAs: [maps, instagram, youtube],
        makesOffer: MENU.map(([n, p]) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: n },
          priceSpecification: { '@type': 'PriceSpecification', minPrice: Number(p.replace(/\D/g, '')), priceCurrency: 'INR' },
        })),
      },
      { ...organizationSchema, subOrganization: undefined },
      { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Hair Studio De Luxe', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Salons', item: `${siteUrl}/salons/` },
          { '@type': 'ListItem', position: 3, name: s.town, item: url },
        ],
      },
    ],
  };

  return `${head({ title, description, url, schema })}
<body data-salon="${s.slug}">${nav(wa)}
  <section class="hero">
    ${heroPicture({ ...HERO, alt: HERO_ALT })}
    <div class="in"><div class="copy">
      <span class="eyebrow">Hair Studio De Luxe &middot; ${esc(place)}</span>
      <h1>Unisex salon in ${esc(s.town)}</h1>
      <div class="meta"><span><b>★ ${s.rating}</b> &middot; ${s.reviews} Google reviews</span>${statusTag(s.opens, s.closes)}</div>
      <div class="btns">
        <a class="btn" href="tel:${s.phone}">Call<span class="num"> ${short(s.phone)}</span></a>
        <a class="btn line" href="${wa}" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </div></div>
  </section>

  <main>
    <section class="band"><div class="sec visit">
      <div>
        <span class="eyebrow">Visit us</span>
        <h2>${esc(place)}</h2>
        <p class="lead">${esc(s.intro)}</p>
        <dl class="info">
          <div><dt>Address</dt><dd>${esc(s.street)}, ${esc(s.locality)}, Kerala ${s.postalCode}</dd></div>
          <div><dt>Hours</dt><dd>${esc(s.hours)}</dd></div>
          <div><dt>Phone</dt><dd><a href="tel:${s.phone}">${esc(s.phoneDisplay)}</a> &middot; call or WhatsApp</dd></div>
        </dl>
        <div class="btns"><a class="btn" href="${go}" target="_blank" rel="noopener">Get directions</a><a class="btn line" href="${maps}" target="_blank" rel="noopener" data-track="none">Google reviews</a></div>
      </div>
      ${lazyMap(`${s.name}, ${s.street}, ${s.locality} ${s.postalCode}`, `Map to ${s.name}`)}
    </div></section>

    <section class="sec">
      <span class="eyebrow">Our menu</span>
      <h2>Services &amp; prices</h2>
      <div class="menu">
        ${MENU.map(([t, p, d], i) => `<div><i>0${i + 1}.</i><h3>${esc(t)}</h3><span class="from">From ${p}</span><p>${esc(d)}</p></div>`).join('\n        ')}
      </div>
      <a class="more" href="/services">View full menu &rarr;</a>
    </section>

    <section class="band"><div class="sec faq">
      <span class="eyebrow">Good to know</span>
      <h2>Questions</h2>
      ${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n      ')}
    </div></section>

    <section class="sec">
      <span class="eyebrow">Also near you</span>
      <h2>Our other salons</h2>
      <div class="others">
        ${others.map((o) => `<a href="/${o.slug}/"><h3>${esc(o.town)}</h3><span>${esc(o.street)}</span><span>${esc(o.hours.replace(', every day', ''))}</span></a>`).join('\n        ')}
      </div>
    </section>
  </main>
${foot(s)}
  <nav class="sticky" aria-label="Contact">
    <a href="tel:${s.phone}">Call</a>
    <a href="${wa}" target="_blank" rel="noopener">WhatsApp</a>
    <a href="${go}" target="_blank" rel="noopener">Directions</a>
  </nav>
<script>${STATUS_JS}${MAP_JS}</script>
<script>${TRACK}</script>
</body>
</html>
`;
}

function hubPage() {
  const url = `${siteUrl}/salons/`;
  const title = 'Hair Studio De Luxe Salons | Thrissur, Edappal, Pattambi, Perumpilavu, Kakkattil';
  const description = 'Find your nearest Hair Studio De Luxe unisex salon: Thrissur, Edappal, Pattambi, Falcon Mall Perumpilavu and Kakkattil. Addresses, phone numbers, opening hours and directions.';
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      organizationSchema,
      {
        '@type': 'ItemList',
        name: 'Hair Studio De Luxe salons',
        itemListElement: salons.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: salonUrl(s), name: s.name })),
      },
    ],
  };
  return `${head({ title, description, url, schema })}
<body data-salon="hub">${nav()}
  <section class="hero" style="min-height:64vh">
    ${heroPicture({ ...HERO, alt: HERO_ALT })}
    <div class="in"><div class="copy">
      <span class="eyebrow">Hair Studio De Luxe &middot; Kerala</span>
      <h1>Find your nearest salon</h1>
      <p class="lead" style="color:#d9d4cb">Five salons across Thrissur, Malappuram, Palakkad and Kozhikode. Same stylists' training, same products, same care.</p>
    </div></div>
  </section>
  <main>
    <section class="sec">
      <div class="others" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">
        ${salons.map((s) => `<a href="/${s.slug}/" data-salon="${s.slug}"><h3>${esc(s.town)}</h3><span>${esc(s.street)}, ${esc(s.locality)}</span><span>${esc(s.hours.replace(', every day', ''))} &middot; ★ ${s.rating}</span><span style="margin-top:10px">${statusTag(s.opens, s.closes)}</span></a>`).join('\n        ')}
      </div>
    </section>
  </main>
${foot()}
<script>${STATUS_JS}</script>
<script>${TRACK}</script>
</body>
</html>
`;
}

const write = (rel, html) => {
  const out = join(root, 'public', rel, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log('wrote', out);
};
for (const s of salons) write(s.slug, salonPage(s));
write('salons', hubPage());
