/* BIOCELLHEAL articles. Facts come from the brand's own materials (PDF deck)
   and BIOCELLHEAL's consent of 3 December 2026 to publish the BLUECPR and
   LEEDLE-TOX brand and product information. English only — the localization
   pass adds the other 13 languages. */
import type { BlogPost } from './blog';

export const biocellhealPosts: BlogPost[] = [
  {
    slug: 'biocellheal-bluecpr-post-procedure-skincare',
    category: 'overview',
    date: '2026-12-04',
    related: ['biocellheal', 'cosmetics'],
    supplier: 'biocellheal',
    hero: '/img/suppliers/biocellheal/products/bluecpr-soothing-glow-cream.jpg',
    i18n: {
      en: {
        title: "BIOCELLHEAL: BLUECPR's post-procedure skincare line",
        excerpt: 'Six products built around the PDRNOLEN™ complex for the skin’s recovery routine after in-clinic procedures.',
        seoTitle: 'BLUECPR by BIOCELLHEAL: post-procedure skincare · Teranova',
        seoDesc: 'BLUECPR is BIOCELLHEAL’s post-procedure and aftercare line developed with EGGCLINIC: cleansing pads, a gel-to-foam cleanser, a glow cream, a hand cream and a soothing gel, most built on the PDRNOLEN™ complex.',
        sections: [
          {
            h: 'A six-product aftercare routine',
            p: [
              'BLUECPR is a Korean post-procedure and aftercare line from BIOCELLHEAL, developed with EGGCLINIC for the skin’s recovery routine after in-clinic procedures. Most of its six products are built on the brand’s PDRNOLEN™ soothing complex: the Refresh Cleansing Pad and the Daily Clear Pad (70 dual-texture pads, 200 ml each, textured side plus soft side), the Bubble Pore Booster Gel Cleanse (a gel-to-foam pore cleanser, 200 ml), the Soothing Glow Cream (40 ml, with chamomile flower water), the Moisture Hand Cream (45 ml, with panthenol, shea butter and a Cicasome complex) and the Soother Gel (150 ml, a mild soothing gel).',
              'BIOCELLHEAL reports a Dermatest (Germany) "Excellent" rating, a Clean Beauty / Allergen Free assessment, Skin Research Center / OATC testing and GMP / ISO 22716 certified manufacturing for the group. BLUECPR is supplied as a finished product from Korea; terms are agreed through Teranova.',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'biocellheal-leedle-tox-lifting-ampoules',
    category: 'overview',
    date: '2026-12-04',
    related: ['biocellheal', 'cosmetics'],
    supplier: 'biocellheal',
    hero: '/img/suppliers/biocellheal/products/leedletox-core-ampoule.jpg',
    i18n: {
      en: {
        title: 'BIOCELLHEAL: LEEDLE-TOX lifting ampoules built on Tridecapeptide-1',
        excerpt: 'A standalone Core Ampoule and a 2-Step Lifting Solution set, delivered through a Skin-Tox-inspired bioactive-peptide system.',
        seoTitle: 'LEEDLE-TOX by BIOCELLHEAL: lifting ampoules · Teranova',
        seoDesc: 'LEEDLE-TOX is BIOCELLHEAL’s lifting-ampoule line built on Tridecapeptide-1: a standalone Core Ampoule and a 2-Step Lifting Solution set, delivered through a Skin-Tox-inspired bioactive-peptide system.',
        sections: [
          {
            h: 'Two lifting formats, one active peptide',
            p: [
              'LEEDLE-TOX is BIOCELLHEAL’s lifting-ampoule line, built on Tridecapeptide-1 and delivered through what the brand calls a "3,000Shot Next-Gen Tox-Like Spicule Delivery System" — a Skin-Tox-inspired bioactive-peptide system. The brand describes Tridecapeptide-1 as a Botox-like peptide.',
              'The line comes in two formats: a standalone Core Ampoule tube (15 ml) for everyday use, and a 2-Step Lifting Solution set (a 4-count box) that pairs a single-use Core Ampoule (Bio Tox™) with a Lifting Banding Sheet built on a Lifting peptide and a Colla-Microsome complex. BIOCELLHEAL reports a Dermatest (Germany) "Excellent" rating and GMP / ISO 22716 certified manufacturing for the group. LEEDLE-TOX is supplied as a finished product from Korea; terms are agreed through Teranova.',
            ],
          },
        ],
      },
    },
  },
];
