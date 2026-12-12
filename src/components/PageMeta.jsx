import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteUrl } from '../data/salons';

// Per-route <title>, meta description and canonical for the React pages.
// (The salon pages in public/ are static HTML with their own tags.)
const META = {
  '/': {
    title: 'Hair Studio De Luxe | Unisex Salon in Thrissur, Edappal, Pattambi & Perumpilavu',
    description: 'Premium unisex hair & beauty salons in Thrissur, Edappal, Pattambi, Falcon Mall Perumpilavu and Kakkattil. Haircuts, colour, keratin, hair spa, facials and bridal.',
  },
  '/about': {
    title: 'About Hair Studio De Luxe | Premium Salons in Kerala since 2018',
    description: 'Since 2018 Hair Studio De Luxe has offered genuine, high-quality salon care with expert stylists and premium products across five salons in Kerala.',
  },
  '/services': {
    title: 'Salon Services & Prices | Hair Studio De Luxe',
    description: 'Haircuts, colour, keratin, smoothening, hair spa, facials, waxing, manicure, pedicure and bridal. Hair care from ₹200, skin care from ₹300.',
  },
  '/gallery': {
    title: 'Gallery | Hair Studio De Luxe',
    description: 'Looks, colour and styling from Hair Studio De Luxe salons in Thrissur, Edappal, Pattambi, Perumpilavu and Kakkattil.',
  },
  '/contact': {
    title: 'Book an Appointment | Hair Studio De Luxe Salons',
    description: 'Book at your nearest Hair Studio De Luxe salon by phone or WhatsApp: Thrissur, Edappal, Pattambi, Falcon Mall Perumpilavu and Kakkattil.',
  },
};

const setTag = (selector, create, attr, value) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(create.tag);
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

export default function PageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const meta = META[path];
    const robots = meta ? 'index, follow, max-image-preview:large' : 'noindex';
    document.title = meta ? meta.title : 'Page not found | Hair Studio De Luxe';
    setTag('meta[name="robots"]', { tag: 'meta', attrs: { name: 'robots' } }, 'content', robots);
    if (meta) {
      setTag('meta[name="description"]', { tag: 'meta', attrs: { name: 'description' } }, 'content', meta.description);
      setTag('link[rel="canonical"]', { tag: 'link', attrs: { rel: 'canonical' } }, 'href', `${siteUrl}${path === '/' ? '/' : path}`);
      setTag('meta[property="og:url"]', { tag: 'meta', attrs: { property: 'og:url' } }, 'content', `${siteUrl}${path === '/' ? '/' : path}`);
    }
  }, [pathname]);
  return null;
}
