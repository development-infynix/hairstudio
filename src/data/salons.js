// Single source of truth for every Hair Studio De Luxe salon (name, address,
// phone, hours). Used by the React app (footer, contact, home) and by
// scripts/salon-pages.mjs, which builds the static salon pages in public/.
// Keep in sync with each Google Business Profile.
export const siteUrl = 'https://hairstudiodeluxe.com';
export const email = 'hairstudiotcr@gmail.com';
export const instagram = 'https://www.instagram.com/hairstudio_deluxe/';
export const youtube = 'https://www.youtube.com/@Hairstudiodeluxe';

export const salons = [
  {
    slug: 'thrissur',
    name: 'Hair Studio De Luxe Thrissur',
    town: 'Thrissur',
    district: 'Thrissur',
    street: 'Ambakkadan Road, Keerankulangara',
    locality: 'Thrissur',
    postalCode: '680005',
    phone: '+918589971111',
    phoneDisplay: '+91 85899 71111',
    opens: '10:00',
    closes: '20:00',
    hours: '10:00 AM to 8:00 PM, every day',
    lat: 10.5231733,
    lng: 76.2224723,
    cid: '9189845606533227709',
    rating: '4.8',
    reviews: '1,900+',
    landmark: 'on Ambakkadan Road, Keerankulangara',
    nearby: ['Keerankulangara', 'Ambakkadan Junction', 'Swaraj Round', 'Ayyanthole', 'Punkunnam'],
    intro:
      'Our flagship salon on Ambakkadan Road in Keerankulangara, Thrissur. Hair Studio De Luxe has been caring for Thrissur since 2018, and more than 1,900 Google reviewers rate this salon 4.8.',
    extra:
      'Clients come here for precision cuts, global colour, keratin and Shine Bond treatments, bridal styling and relaxing hair spa rituals, all in a calm, private setting a short drive from Swaraj Round.',
  },
  {
    slug: 'edappal',
    name: 'Hair Studio De Luxe Edappal',
    town: 'Edappal',
    district: 'Malappuram',
    street: 'Forum Center, Pattambi Road',
    locality: 'Edappal',
    postalCode: '679576',
    phone: '+919072033320',
    phoneDisplay: '+91 90720 33320',
    opens: '10:00',
    closes: '22:00',
    hours: '10:00 AM to 10:00 PM, every day',
    lat: 10.7825299,
    lng: 76.0084845,
    cid: '17181900756458377880',
    rating: '4.9',
    reviews: '2,300+',
    landmark: 'inside Forum Center on Pattambi Road',
    nearby: ['Edappal', 'Kuttippuram', 'Changaramkulam', 'Vattamkulam', 'Thavanur', 'Ponnani'],
    intro:
      'Hair Studio De Luxe Edappal is inside Forum Center on Pattambi Road, in the middle of Edappal town. More than 2,300 Google reviewers rate it 4.9, one of the highest-rated salons in Edappal.',
    extra:
      'Open until 10 PM every day, so it is easy to book after work. Clients travel in from Kuttippuram, Changaramkulam, Vattamkulam, Thavanur and Ponnani for haircuts, colour, keratin, facials and bridal packages.',
  },
  {
    slug: 'pattambi',
    name: 'Hair Studio De Luxe Pattambi',
    town: 'Pattambi',
    district: 'Palakkad',
    street: 'Garuda Mall',
    locality: 'Pattambi',
    postalCode: '679306',
    phone: '+919946600955',
    phoneDisplay: '+91 99466 00955',
    opens: '10:30',
    closes: '21:30',
    hours: '10:30 AM to 9:30 PM, every day',
    lat: 10.8050712,
    lng: 76.1948865,
    cid: '13171431751384832470',
    rating: '4.9',
    reviews: '1,100+',
    landmark: 'in Garuda Mall, Pattambi town',
    nearby: ['Pattambi', 'Ongallur', 'Kulappully', 'Koppam', 'Thrithala', 'Vallapuzha'],
    intro:
      'Hair Studio De Luxe Pattambi is in Garuda Mall, in the heart of Pattambi town. Rated 4.9 by more than 1,100 Google reviewers, it brings the same premium products and trained stylists as our Thrissur flagship to the Pattambi area.',
    extra:
      'We welcome clients from Pattambi, Ongallur, Kulappully, Koppam, Thrithala and Vallapuzha for haircuts, beard styling, colour, keratin, hair spa, facials and bridal grooming.',
  },
  {
    slug: 'perumpilavu',
    name: 'Hair Studio De Luxe Falcon Mall, Perumpilavu',
    town: 'Perumpilavu',
    district: 'Thrissur',
    street: '2nd Floor, Falcon Mall, SH 69, near Akkikavu, Akathiyoor',
    locality: 'Perumpilavu',
    postalCode: '680519',
    phone: '+918891550555',
    phoneDisplay: '+91 88915 50555',
    opens: '10:00',
    closes: '22:00',
    hours: '10:00 AM to 10:00 PM, every day',
    lat: 10.6984031,
    lng: 76.0925362,
    cid: '16705007689027044290',
    rating: '4.8',
    reviews: '320+',
    landmark: 'on the 2nd floor of Falcon Mall, near Akkikavu',
    nearby: ['Perumpilavu', 'Akkikavu', 'Kunnamkulam', 'Kadavallur', 'Chalissery', 'Porkulam'],
    intro:
      'Hair Studio De Luxe Falcon Mall is on the 2nd floor of Falcon Mall in Perumpilavu, on SH 69 near Akkikavu, a few minutes from Kunnamkulam. Mall parking makes it an easy stop for a cut, colour or facial.',
    extra:
      'Open until 10 PM every day for clients from Perumpilavu, Akkikavu, Kunnamkulam, Kadavallur, Chalissery and Porkulam.',
  },
  {
    slug: 'kakkattil',
    name: 'Hair Studio De Luxe Kakkattil',
    town: 'Kakkattil',
    district: 'Kozhikode',
    street: '1st Floor, K Mall',
    locality: 'Kakkattil',
    postalCode: '673507',
    phone: '+919946605600',
    phoneDisplay: '+91 99466 05600',
    opens: '11:00',
    closes: '21:30',
    hours: '11:00 AM to 9:30 PM, every day',
    lat: 11.6802728,
    lng: 75.6999818,
    cid: '7927744105791702249',
    rating: '4.9',
    reviews: '900+',
    landmark: 'on the 1st floor of K Mall, Kakkattil',
    nearby: ['Kakkattil', 'Kuttiady', 'Nadapuram', 'Purameri', 'Vellur'],
    intro:
      'Hair Studio De Luxe Kakkattil is on the 1st floor of K Mall, bringing our premium salon experience to the Kozhikode district. More than 900 Google reviewers rate it 4.9.',
    extra:
      'We look after clients from Kakkattil, Kuttiady, Nadapuram, Purameri and Vellur with haircuts, colour, keratin, facials and bridal packages.',
  },
];

export const salonUrl = (s) => `${siteUrl}/${s.slug}/`;
export const mapsUrl = (s) => `https://maps.google.com/?cid=${s.cid}`;
export const whatsappUrl = (s, text = `Hi ${s.name}, I would like to book an appointment.`) =>
  `https://wa.me/${s.phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

const allDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const salonSchema = (s) => ({
  '@type': 'HairSalon',
  '@id': `${salonUrl(s)}#salon`,
  name: s.name,
  url: salonUrl(s),
  telephone: s.phone,
  email,
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: s.street,
    addressLocality: s.locality,
    addressRegion: 'Kerala',
    postalCode: s.postalCode,
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: s.lat, longitude: s.lng },
  hasMap: mapsUrl(s),
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: allDays, opens: s.opens, closes: s.closes },
  ],
  parentOrganization: { '@id': `${siteUrl}/#organization` },
});

export const organizationSchema = {
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: 'Hair Studio De Luxe',
  url: `${siteUrl}/`,
  logo: `${siteUrl}/logo.png`,
  email,
  foundingDate: '2018',
  sameAs: [instagram, youtube],
  subOrganization: salons.map(salonSchema),
};
