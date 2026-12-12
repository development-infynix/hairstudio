// Builds the static salon landing pages: public/<slug>/index.html for every
// salon in src/data/salons.js, plus the /salons/ hub page.
// Run with: npm run salon-pages
// The pages are plain HTML, so Google and Maps users get the full content
// instantly, without waiting for the React app to render.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  salons, siteUrl, email, instagram, youtube,
  salonUrl, mapsUrl, whatsappUrl, salonSchema, organizationSchema,
} from '../src/data/salons.js';
import { dirUrl, statusTag, STATUS_JS, KIT_CSS, gettingHere, bookLink } from './landing-kit.mjs';

// Road distance (km) and typical drive time (min) from Google Maps, checked 2026-12-12.
const ROUTES = {
  thrissur: [['Swaraj Round', 'Swaraj Round, Thrissur', 1.3, 2], ['Sakthan Thampuran bus stand', 'Sakthan Thampuran Private Bus Stand, Thrissur', 1.5, 3], ['Thrissur railway station', 'Thrissur Railway Station', 2.6, 8], ['Punkunnam', 'Punkunnam, Thrissur', 3.5, 6], ['Ayyanthole', 'Ayyanthole, Thrissur', 4.9, 10]],
  edappal: [['Vattamkulam', 'Vattamkulam, Kerala', 1.8, 3], ['Changaramkulam', 'Changaramkulam, Kerala', 6.3, 10], ['Kuttippuram', 'Kuttippuram, Kerala', 9.1, 13], ['Ponnani', 'Ponnani, Kerala', 10.3, 17], ['Thavanur', 'Thavanur, Kerala', 13.3, 18]],
  pattambi: [['Pattambi railway station', 'Pattambi Railway Station', 1.7, 4], ['Ongallur', 'Ongallur, Kerala', 2.6, 5], ['Koppam', 'Koppam, Kerala', 8.3, 13], ['Thrithala', 'Thrithala, Kerala', 9.2, 15], ['Shoranur', 'Shoranur, Kerala', 12.4, 18]],
  perumpilavu: [['Kadavallur', 'Kadavallur, Kerala', 4.6, 6], ['Kunnamkulam', 'Kunnamkulam, Kerala', 6.1, 8], ['Chalissery', 'Chalissery, Kerala', 6.3, 10], ['Guruvayur', 'Guruvayur, Kerala', 14.9, 22]],
  kakkattil: [['Nadapuram', 'Nadapuram, Kerala', 6.2, 12], ['Kuttiady', 'Kuttiady, Kerala', 7.2, 10], ['Purameri', 'Purameri, Kerala', 8.7, 16], ['Vatakara', 'Vatakara, Kerala', 21.1, 37]],
};
const ARRIVE = {
  thrissur: 'On Ambakkadan Road in Keerankulangara, about 1.3 km (2 minutes) from Swaraj Round.',
  edappal: 'Inside Forum Center on Pattambi Road, Edappal.',
  pattambi: 'Inside Garuda Mall in Pattambi town, about 1.7 km from Pattambi railway station.',
  perumpilavu: 'On the 2nd floor of Falcon Mall on SH 69, near the Perumpilavu bus stand. Falcon Mall parking is available.',
  kakkattil: 'On the 1st floor of K Mall, Kakkattil.',
};
// Names Google Maps resolves to each Business Profile (tested 2026-12-12).
const DEST = {
  thrissur: 'Hair Studio Deluxe Thrissur, Ambakkadan Road, Keerankulangara, Thrissur',
  edappal: 'Hair Studio De Luxe Edappal, Pattambi Road, Edappal',
  pattambi: 'Hair Studio De Luxe, Garuda Mall, Pattambi',
  perumpilavu: 'Hair Studio De Luxe, Falcon Mall, Perumpilavu',
  kakkattil: 'Hair Studio De Luxe, K Mall, Kakkattil',
};

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const HERO = '/img/salon-hero.webp';
// Same tracking as the main site (calls, WhatsApp, directions); edit IDs in public/track.js.
const TRACK = readFileSync(join(root, 'public/track.js'), 'utf8');

// Starting prices as published on /services.
const PRICES = [
  ['Hair care (cuts, spa, treatments)', '₹200'],
  ['Skin care (clean-ups, facials)', '₹300'],
  ['Waxing', '₹350'],
  ['Hand & foot care', '₹600'],
];

const SERVICES = [
  ['Haircuts & styling', 'Precision cuts for men, women and kids, beard styling, blow-dries and occasion styling.'],
  ['Hair colour', 'Root touch-ups, global colour, highlights and fashion shades with premium colour brands.'],
  ['Keratin, smoothening & Shine Bond', 'Frizz-control and bond-repair treatments for smooth, healthy, manageable hair.'],
  ['Hair spa & scalp care', 'Hair spa rituals, dandruff treatment and deep conditioning.'],
  ['Skin care', 'Facials, clean-ups, bleach, threading and waxing.'],
  ['Bridal & grooming', 'Bridal hair and make-up, pre-wedding packages, manicure and pedicure.'],
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const css = `
:root{--bg:#0e0e0e;--surface:#1a1a1a;--light:#efebe2;--paper:#f5f3ee;--ink:#111;--muted:#555;--gold:#c49a6c;--gold2:#d8af83;--line:rgba(17,17,17,.1)}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);font-family:Outfit,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;line-height:1.7}
a{color:inherit}img{max-width:100%;display:block}
h1,h2,h3{font-family:"Playfair Display",Georgia,serif;font-weight:600;line-height:1.15}
.top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:14px 24px;background:var(--bg);color:#fff;font-size:.86rem}
.top a{text-decoration:none}.top .brand{font-family:"Playfair Display",Georgia,serif;font-size:1.2rem;letter-spacing:1px}
.top nav a{margin-left:18px;opacity:.85}
.hero{position:relative;min-height:70vh;display:flex;align-items:flex-end;color:#fff;overflow:hidden;background:var(--bg)}
.hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55}
.hero-inner{position:relative;max-width:1100px;margin:0 auto;padding:110px 24px 56px;width:100%}
.eyebrow{font-size:.74rem;letter-spacing:4px;text-transform:uppercase;color:var(--gold2)}
h1{font-size:clamp(2.1rem,6vw,4rem);margin:12px 0 14px}
.hero p{font-size:1.08rem;max-width:640px;color:#eee;margin:0 0 26px}
.stars{color:var(--gold2);font-weight:600}
.btns{display:flex;gap:12px;flex-wrap:wrap}
.btn{display:inline-block;background:var(--gold);color:#111;text-decoration:none;font-size:.78rem;font-weight:600;letter-spacing:2px;text-transform:uppercase;padding:15px 26px}
.btn.ghost{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.7)}
.btn.dark{background:var(--bg);color:#fff}
.section{max-width:1100px;margin:0 auto;padding:72px 24px}
h2{font-size:clamp(1.7rem,3.6vw,2.5rem);margin:0 0 18px}h3{font-size:1.12rem;margin:0 0 6px}
.lead{font-size:1.05rem;color:var(--muted);max-width:800px}
.facts{display:grid;grid-template-columns:repeat(2,1fr);gap:1px;background:var(--line);border:1px solid var(--line)}
.facts div{background:#fff;padding:22px}
.facts strong{display:block;font-size:.72rem;letter-spacing:2px;text-transform:uppercase;color:var(--gold);margin-bottom:6px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin-top:28px}
.card{background:#fff;border:1px solid var(--line);padding:24px}.card p{margin:0;color:var(--muted);font-size:.94rem}
.card a.more{display:inline-block;margin-top:12px;font-weight:600;color:#8a6436}
table{width:100%;border-collapse:collapse;margin-top:20px;background:#fff;border:1px solid var(--line)}
td{padding:12px 16px;border-bottom:1px solid var(--line)}td:last-child{text-align:right;white-space:nowrap;font-weight:600}
.note{font-size:.86rem;color:var(--muted)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0;padding:0;list-style:none}
.chips li{background:#fff;border:1px solid var(--line);padding:6px 12px;font-size:.88rem}
.split{display:grid;grid-template-columns:1.1fr 1fr;gap:32px;align-items:start}
.map{width:100%;height:380px;border:0;background:#ddd}
details{background:#fff;border:1px solid var(--line);padding:16px 20px;margin-bottom:10px}
summary{cursor:pointer;font-weight:600}details p{margin:10px 0 0;color:var(--muted)}
.darkband{background:var(--bg);color:#eee}.darkband h2{color:#fff}.darkband .card{background:var(--surface);border-color:#2a2a2a}.darkband .card p{color:#bbb}
footer{text-align:center;padding:36px 24px 92px;font-size:.86rem;color:var(--muted);border-top:1px solid var(--line)}
footer a{margin:0 10px;text-decoration:none;border-bottom:1px solid var(--gold)}
.sticky{position:fixed;left:0;right:0;bottom:0;display:none;z-index:5;box-shadow:0 -4px 18px rgba(0,0,0,.2)}
.sticky a{flex:1;text-align:center;padding:15px 8px;font-weight:600;text-decoration:none;font-size:.9rem}
${KIT_CSS}
@media(max-width:760px){.split,.facts{grid-template-columns:1fr}.section{padding:56px 20px}.top nav{display:none}.sticky{display:flex}.hero{min-height:62vh}}
`;

const head = ({ title, description, url, schema }) => `<!doctype html>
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
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600&family=Playfair+Display:wght@600&display=swap" />
  <link rel="preload" as="image" href="${HERO}" fetchpriority="high" />
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
  <style>${css}</style>
</head>`;

const topbar = (current) => `
  <header class="top">
    <a class="brand" href="/">Hair Studio De Luxe</a>
    <nav aria-label="Main">
      <a href="/services">Services</a>
      <a href="/salons/"${current === 'hub' ? ' aria-current="page"' : ''}>All salons</a>
      <a href="/about">About</a>
      <a href="/contact">Book</a>
    </nav>
  </header>`;

const foot = (s) => `
  <footer>
    ${s ? `<div><strong>${esc(s.name)}</strong> &middot; ${esc(s.street)}, ${esc(s.locality)}, Kerala ${s.postalCode} &middot; <a href="tel:${s.phone}">${esc(s.phoneDisplay)}</a></div>` : ''}
    <div style="margin-top:12px">
      <a href="/">Home</a><a href="/salons/">All salons</a><a href="/services">Services</a><a href="/gallery">Gallery</a><a href="/contact">Contact</a>
      <a href="${instagram}" rel="noopener">Instagram</a><a href="${youtube}" rel="noopener">YouTube</a>
    </div>
    <div style="margin-top:12px">&copy; ${new Date().getFullYear()} Hair Studio De Luxe &middot; <a href="mailto:${email}">${email}</a></div>
  </footer>`;

function salonPage(s) {
  const url = salonUrl(s);
  const maps = mapsUrl(s);
  const wa = whatsappUrl(s);
  const embed = `https://www.google.com/maps?q=${encodeURIComponent(`${s.name}, ${s.street}, ${s.locality} ${s.postalCode}`)}&output=embed`;
  const others = salons.filter((o) => o.slug !== s.slug);
  const go = dirUrl(DEST[s.slug]);
  const faq = [
    [`Where is Hair Studio De Luxe ${s.town}?`, `${s.street}, ${s.locality}, Kerala ${s.postalCode} (${s.district} district). ${ARRIVE[s.slug]} Tap "Directions" for turn-by-turn navigation in Google Maps.`],
    ['What are the opening hours?', `We are open ${s.hours}.`],
    ['How do I book an appointment?', `Call or WhatsApp ${s.phoneDisplay}. Walk-ins are welcome when a chair is free, but booking guarantees your slot, especially on weekends and before weddings and festivals.`],
    ['Is it a unisex salon?', 'Yes. We cut, colour and treat hair for men, women and children, and offer skin care, waxing, manicure, pedicure and bridal services.'],
    ['How much do services cost?', 'Hair care starts from ₹200, skin care from ₹300, waxing from ₹350 and hand & foot care from ₹600. Your stylist confirms the price before starting.'],
  ];
  const title = s.slug === 'perumpilavu'
    ? 'Hair Studio De Luxe Falcon Mall | Unisex Salon in Perumpilavu'
    : `Hair Studio De Luxe ${s.town} | Unisex Salon in ${s.town}`;
  const description = `${s.name}, ${s.landmark}. Haircuts, colour, keratin and bridal. Rated ${s.rating} by ${s.reviews} Google reviewers. Open ${s.hours.replace(', every day', ' daily')}.`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...salonSchema(s),
        image: `${siteUrl}${HERO}`,
        currenciesAccepted: 'INR',
        paymentAccepted: 'Cash, Credit Card, UPI',
        areaServed: s.nearby.map((n) => ({ '@type': 'Place', name: n })),
        sameAs: [maps, instagram],
        makesOffer: PRICES.map(([n, p]) => ({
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
<body data-salon="${s.slug}">${topbar()}
  <section class="hero">
    <img src="${HERO}" alt="Styling chairs and mirrors in a Hair Studio De Luxe salon" width="1400" height="782" fetchpriority="high" />
    <div class="hero-inner">
      <span class="eyebrow">Hair Studio De Luxe &middot; ${esc(s.town)}, ${esc(s.district)}</span>
      <h1>Unisex hair &amp; beauty salon in ${esc(s.town)}</h1>
      <p><span class="stars">★ ${s.rating}</span> from ${s.reviews} Google reviews &middot; ${esc(s.landmark.charAt(0).toUpperCase() + s.landmark.slice(1))} &middot; Open ${esc(s.hours)} ${statusTag(s.opens, s.closes)}</p>
      <div class="btns">
        <a class="btn" href="tel:${s.phone}">Call ${esc(s.phoneDisplay)}</a>
        <a class="btn wa" href="${wa}" target="_blank" rel="noopener">Book on WhatsApp</a>
        <a class="btn ghost" href="${go}" target="_blank" rel="noopener">Directions</a>
      </div>
    </div>
  </section>

  <main>
    <section class="section">
      <h2>Welcome to ${esc(s.name)}</h2>
      <p class="lead">${esc(s.intro)}</p>
      <p class="lead">${esc(s.extra)}</p>
      <div class="facts" style="margin-top:28px">
        <div><strong>Address</strong>${esc(s.street)}, ${esc(s.locality)}, Kerala ${s.postalCode}</div>
        <div><strong>Phone &amp; WhatsApp</strong><a href="tel:${s.phone}">${esc(s.phoneDisplay)}</a></div>
        <div><strong>Opening hours</strong>${esc(s.hours)} ${statusTag(s.opens, s.closes)}</div>
        <div><strong>Google rating</strong>★ ${s.rating} (${s.reviews} reviews) &middot; <a href="${maps}" target="_blank" rel="noopener" data-track="none">read reviews</a></div>
      </div>
    </section>

${gettingHere({ destination: DEST[s.slug], arrive: ARRIVE[s.slug], address: `${s.street}, ${s.locality}, Kerala ${s.postalCode}`, phone: s.phone, embed, mapTitle: `Map to ${s.name}`, routes: ROUTES[s.slug] })}

    <section class="section" style="padding-top:0">
      <h2>Services in ${esc(s.town)}</h2>
      <div class="grid">
        ${SERVICES.map(([t, d]) => `<div class="card"><h3>${esc(t)}</h3><p>${esc(d)}</p><a class="book" href="${bookLink(s.phone, s.name, t)}" target="_blank" rel="noopener">Book ${esc(t.toLowerCase())} &rarr;</a></div>`).join('\n        ')}
      </div>
    </section>

    <section class="section" style="padding-top:0">
      <h2>Prices</h2>
      <p class="lead">Starting prices. The final price depends on hair length and the treatment you choose; your stylist confirms it before starting.</p>
      <table>
        ${PRICES.map(([n, p]) => `<tr><td>${esc(n)}</td><td>from ${esc(p)}</td></tr>`).join('\n        ')}
      </table>
      <div class="btns" style="margin-top:22px"><a class="btn wa" href="${bookLink(s.phone, s.name, 'a price check for my hair length / treatment')}" target="_blank" rel="noopener">Ask your exact price on WhatsApp</a></div>
      <p class="note">See every treatment on our <a href="/services">services page</a>.</p>
    </section>

    <section class="section" style="padding-top:0">
      <h2>Frequently asked questions</h2>
      ${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n      ')}
    </section>

    <section class="darkband">
      <div class="section">
        <h2>Our other salons</h2>
        <div class="grid">
          ${others.map((o) => `<div class="card"><h3>${esc(o.town)}</h3><p>${esc(o.street)}, ${esc(o.locality)}<br>${esc(o.hours)}</p><a class="more" href="/${o.slug}/" style="color:var(--gold2)">${esc(o.town)} salon &rarr;</a></div>`).join('\n          ')}
        </div>
      </div>
    </section>
  </main>
${foot(s)}
  <div class="sticky">
    <a href="tel:${s.phone}" style="background:var(--gold);color:#111">Call now</a>
    <a href="${wa}" target="_blank" rel="noopener" style="background:#1f7a4d;color:#fff">WhatsApp</a>
    <a href="${go}" target="_blank" rel="noopener" style="background:var(--bg);color:#fff">Directions</a>
  </div>
<script>${STATUS_JS}</script>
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
<body data-salon="hub">${topbar('hub')}
  <section class="hero" style="min-height:48vh">
    <img src="${HERO}" alt="Styling chairs and mirrors in a Hair Studio De Luxe salon" width="1400" height="782" fetchpriority="high" />
    <div class="hero-inner">
      <span class="eyebrow">Hair Studio De Luxe &middot; Kerala</span>
      <h1>Find your nearest salon</h1>
      <p>Five Hair Studio De Luxe salons across Thrissur, Malappuram, Palakkad and Kozhikode districts. Same trained stylists, same premium products, same standard of care.</p>
    </div>
  </section>
  <main>
    <section class="section">
      <div class="grid">
        ${salons.map((s) => `<div class="card" data-salon="${s.slug}">
          <h2 style="font-size:1.5rem;margin-bottom:8px">${esc(s.town)}</h2>
          <p>${esc(s.street)}, ${esc(s.locality)}, Kerala ${s.postalCode}<br>
          <a href="tel:${s.phone}">${esc(s.phoneDisplay)}</a><br>
          ${esc(s.hours)}<br>
          ★ ${s.rating} (${s.reviews} Google reviews)</p>
          <a class="more" href="/${s.slug}/">${esc(s.town)} salon page &rarr;</a>
        </div>`).join('\n        ')}
      </div>
    </section>
  </main>
${foot()}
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
