/* DR. MOSSEA articles, written by Teranova about the brand (T-20261227-086).
   Texts: blog-dr-mossea.json. Every fact is on the brand's own site (philosophy page and
   the three product pages, read 27.12.2026) or in its catalogue, pp. 50–54.
   Not published until the brand answers: MFDS status, SKINMED tests, minimum order,
   export countries, who makes the products. No prices. */
import type { BlogPost } from './blog';
import copy from './blog-dr-mossea.json';

const G = '/img/suppliers/dr-mossea/gallery/';
const base = { related: ['dr-mossea', 'cosmetics'], supplier: 'dr-mossea' };
const i18n = (n: number) => copy[n] as BlogPost['i18n'];
const productLinks = [
  { slug: 'jinjung-foaming-cleanser', name: 'Jinjung Foaming Cleanser' },
  { slug: 'jinjung-balance-toner', name: 'Jinjung Balance Toner' },
  { slug: 'jinjung-balance-cream', name: 'Jinjung Balance Cream' },
];

export const drMosseaPosts: BlogPost[] = [
  { ...base, slug: 'dr-mossea-jinjung-routine-order', category: 'guide', date: '2026-12-23', productLinks, hero: '/img/suppliers/dr-mossea/products/jinjung-foaming-cleanser.jpg',
    photos: { insertAfter: 0, items: [{ src: `${G}foaming-cleanser-foam.jpg`, w: 1000, h: 1271 }, { src: `${G}balance-toner-glass.jpg`, w: 1000, h: 1412 }] }, i18n: i18n(0) },
  { ...base, slug: 'dr-mossea-jinjung-toner-vs-cream', category: 'overview', date: '2026-12-23', productLinks: productLinks.slice(1), hero: '/img/suppliers/dr-mossea/products/jinjung-balance-toner.jpg',
    photos: { insertAfter: 1, items: [{ src: `${G}balance-toner-sphere.jpg`, w: 1600, h: 900 }, { src: `${G}balance-cream-sphere.jpg`, w: 1600, h: 900 }] }, i18n: i18n(1) },
  { ...base, slug: 'dr-mossea-stability-before-intensity', category: 'overview', date: '2026-12-28', productLinks, hero: '/img/suppliers/dr-mossea/products/jinjung-balance-cream.jpg',
    photos: { insertAfter: 1, items: [{ src: `${G}foam-texture.jpg`, w: 1280, h: 853 }] }, i18n: i18n(2) },
  { ...base, slug: 'dr-mossea-jinjung-ingredients-buyer-guide', category: 'guide', date: '2026-12-28', productLinks, hero: '/img/suppliers/dr-mossea/products/jinjung-balance-toner.jpg',
    photos: { insertAfter: 2, items: [{ src: `${G}boxes.jpg`, w: 1200, h: 1800 }] }, i18n: i18n(3) },
];
