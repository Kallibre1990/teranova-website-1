import { site, showAia, showBusan, legalEntity } from './site';
import { localizePath } from '../i18n/utils';
import { ui, type Lang } from '../i18n/ui';
import { supplierContent, linePageContent, supplierBySlug, type SupplierProfile, type SupplierLinePage } from './suppliers';
import { postContent, postsByDate, type BlogPost } from './blog';
import { pageLocaleCodes } from '../i18n/locale-policy.mjs';

/** Stable identifier for the one Teranova Organization node, referenced by
    `{'@id': ORG_ID}` from blog authorship/publisher so search/AI systems can
    resolve every page back to the same verified entity instead of a repeated,
    disconnected name string. Legal name and address come from the charter
    (устав) — 사업자등록번호 750-86-03426, AIA Group Ltd. */
export const ORG_ID = `${site.domain}/#organization`;

/** Full Organization node — embedded (not just referenced) on every page that
    needs authorship/publisher, so the entity is self-contained per page and
    still merges across pages via the shared `@id`. */
export function organizationNode(lang: Lang) {
  const t = ui[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Teranova Group',
    inLanguage: t.htmlLang,
    // Решение Антона 21.09.2026: пока СКРЫТЬ AIA Group Ltd. (флаг showAia) и
    // пусанский адрес (флаг showBusan) из разметки. Всё сохранено в true-ветках —
    // вернуть = поставить нужный флаг в true. Пока AIA скрыт: без legalName и без
    // рег.номера (непроверенный чеджуский реквизит в разметку не ставим — он
    // закрепляется в ответах ИИ надолго; появится, когда юрлицо будет
    // зарегистрировано и у нас будет его номер). Пока Пусан скрыт — адрес город Чеджу.
    // С 16.11.2026 юрлицо зарегистрировано (D-939): без AIA показываем чеджуское.
    legalName: showAia ? 'AIA Group Ltd.' : legalEntity.name,
    url: site.domain + '/',
    logo: site.domain + '/brand/teranova-mark-dark-v2.svg',
    description: t.meta.home_desc,
    address: showBusan
      ? {
          '@type': 'PostalAddress',
          streetAddress: '5F #511, 9 Jungang-daero 81beon-gil, Jung-gu',
          addressLocality: 'Busan',
          addressCountry: 'KR',
        }
      : {
          '@type': 'PostalAddress',
          streetAddress: legalEntity.street,
          addressLocality: legalEntity.city,
          addressRegion: legalEntity.region,
          addressCountry: 'KR',
        },
    ...(showAia
      ? {
          // Корейский регистрационный номер из устава — сильнейший признак
          // сущности для поисковых/AI-систем (несколько несвязанных «Teranova»).
          identifier: [
            {
              '@type': 'PropertyValue',
              name: 'Business Registration Number (사업자등록번호)',
              value: '750-86-03426',
            },
          ],
        }
      : {
          identifier: [
            {
              '@type': 'PropertyValue',
              name: 'Business Registration Number (사업자등록번호)',
              value: legalEntity.regNo,
            },
          ],
        }),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: site.email,
        telephone: site.phone,
        availableLanguage: ['Russian', 'English', 'Korean'],
      },
    ],
    location: showBusan
      ? [
          {
            '@type': 'Place',
            name: 'AIA Group Ltd. — Busan office',
            address: {
              '@type': 'PostalAddress',
              streetAddress: '5F #511, 9 Jungang-daero 81beon-gil, Jung-gu',
              addressLocality: 'Busan',
              addressCountry: 'KR',
            },
          },
        ]
      : [],
    brand: [{ '@type': 'Brand', name: 'Teranova Group' }],
  };
}

/** Organization + WebSite structured data for the home page. */
export function homeJsonLd(lang: Lang) {
  const base = site.domain;
  const t = ui[lang];
  return [
    organizationNode(lang),
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Teranova Group',
      url: base + localizePath('/', lang),
      inLanguage: t.htmlLang,
    },
  ];
}

/** FAQPage structured data — built from the localized FAQ items (for rich results). */
export function faqJsonLd(lang: Lang) {
  const t = ui[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: t.htmlLang,
    mainEntity: t.pages.faq.items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

/** BreadcrumbList for a simple second-level page (Home › Page). */
export function pageBreadcrumbJsonLd(lang: Lang, name: string, path: string) {
  const base = site.domain;
  const t = ui[lang];
  const crumbs = [
    { name: 'Teranova Group', path: '/' },
    { name, path },
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    inLanguage: t.htmlLang,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: base + localizePath(c.path, lang),
    })),
  };
}

/** Organization + product offers + BreadcrumbList for a supplier profile page.
 *  Named after the brand, not the legal entity (R-087): a buyer searching for
 *  "Dr.Papirub" must not see "Two Tigers Corp" as the primary subject. Where
 *  the entity differs from the brand, it is disclosed only as
 *  `parentOrganization` — one mention, no contact details — mirroring the
 *  single footnote on the rendered page. */
export function supplierJsonLd(lang: Lang, profile: SupplierProfile) {
  const base = site.domain;
  const t = ui[lang];
  const c = supplierContent(profile, lang);
  const url = base + localizePath(`/catalog/${profile.slug}`, lang);
  const catName = t.categories.groups.find((g) => g.key === profile.category)?.name ?? '';
  const brandOwnsItself = profile.brand === profile.name;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: profile.brand,
      url,
      inLanguage: t.htmlLang,
      description: `${c.descriptor.replace(/[.。]\s*$/, '')}. ${c.about[0] ?? ''}`,
      // Country comes from the profile, not a constant: suppliers outside Korea
      // (cn, in) must not be published as Korean companies. Omitted means Korea.
      // Unconfirmed country — no address at all.
      ...(profile.countryUnconfirmed ? {} : { address: { '@type': 'PostalAddress', addressCountry: (profile.country ?? 'kr').toUpperCase() } }),
      ...(brandOwnsItself ? {} : { parentOrganization: { '@type': 'Organization', name: profile.name } }),
      makesOffer: c.lines.filter((l) => !l.planned).map((l) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Product', name: l.name.startsWith(profile.brand) ? l.name : `${profile.brand} ${l.name}`, category: catName, description: l.note },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      inLanguage: t.htmlLang,
      itemListElement: [
        { name: 'Teranova Group', path: '/' },
        { name: t.nav.catalog, path: '/catalog' },
        { name: catName, path: `/catalog/${profile.category}` },
        { name: profile.brand, path: `/catalog/${profile.slug}` },
      ].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: base + localizePath(c.path, lang) })),
    },
  ];
}

/** BreadcrumbList for a supplier product-line page (Home › Catalog › Cat › Supplier › Line). */
export function supplierLineJsonLd(lang: Lang, page: SupplierLinePage) {
  const base = site.domain;
  const t = ui[lang];
  const c = linePageContent(page, lang);
  const catName = t.categories.groups.find((g) => g.key === page.category)?.name ?? '';
  const supplier = supplierBySlug(page.supplierSlug);
  const lineName = page.lineName ?? page.slug;
  const pageUrl = base + localizePath(`/catalog/${page.supplierSlug}/${page.slug}`, lang);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      inLanguage: t.htmlLang,
      itemListElement: [
        { name: 'Teranova Group', path: '/' },
        { name: t.nav.catalog, path: '/catalog' },
        { name: catName, path: `/catalog/${page.category}` },
        { name: supplier ? supplier.brand : page.supplierSlug, path: `/catalog/${page.supplierSlug}` },
        { name: lineName, path: `/catalog/${page.supplierSlug}/${page.slug}` },
      ].map((cr, i) => ({ '@type': 'ListItem', position: i + 1, name: cr.name, item: base + localizePath(cr.path, lang) })),
    },
    page.product && c.product ? {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: `${supplier?.brand ?? ''} ${lineName}`.trim(),
      description: c.seoDesc,
      url: pageUrl,
      image: base + page.product.photo,
      brand: { '@type': 'Brand', name: supplier?.brand ?? page.supplierSlug },
      category: catName,
      size: c.product.volume,
    } : {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: supplier ? `${lineName} — ${supplier.brand}` : lineName,
      description: c.seoDesc,
      url: pageUrl,
      inLanguage: t.htmlLang,
      hasPart: page.items.map((it) => ({ '@type': 'Product', name: it.name, brand: { '@type': 'Brand', name: supplier?.brand ?? page.supplierSlug }, category: catName })),
    },
  ];
}

/** Blog index: Blog + BreadcrumbList. */
export function blogJsonLd(lang: Lang) {
  const base = site.domain;
  const t = ui[lang];
  return [
    organizationNode(lang),
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: t.pages.blog.title,
      description: t.pages.blog.sub,
      url: base + localizePath('/blog', lang),
      inLanguage: t.htmlLang,
      publisher: { '@id': ORG_ID },
      blogPost: postsByDate
        .filter((post) => (pageLocaleCodes(`/blog/${post.slug}`) as string[]).includes(lang))
        .map((post) => {
          const c = postContent(post, lang);
          return { '@type': 'BlogPosting', headline: c.title, url: base + localizePath(`/blog/${post.slug}`, lang), datePublished: post.date };
        }),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      inLanguage: t.htmlLang,
      itemListElement: [
        { name: 'Teranova Group', path: '/' },
        { name: t.nav.blog, path: '/blog' },
      ].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: base + localizePath(c.path, lang) })),
    },
  ];
}

/** Blog article: BlogPosting + BreadcrumbList. */
export function blogPostJsonLd(lang: Lang, post: BlogPost) {
  const base = site.domain;
  const t = ui[lang];
  const c = postContent(post, lang);
  const url = base + localizePath(`/blog/${post.slug}`, lang);
  return [
    organizationNode(lang),
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: c.title,
      description: c.seoDesc,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: t.htmlLang,
      url,
      mainEntityOfPage: url,
      ...(post.hero ? { image: base + post.hero } : {}),
      author: post.brandAuthor ? {
        '@type': 'Organization', name: post.brandAuthor,
        url: base + localizePath(`/catalog/${post.supplier}`, lang),
      } : { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      inLanguage: t.htmlLang,
      itemListElement: [
        { name: 'Teranova Group', path: '/' },
        { name: t.nav.blog, path: '/blog' },
        { name: c.title, path: `/blog/${post.slug}` },
      ].map((cr, i) => ({ '@type': 'ListItem', position: i + 1, name: cr.name, item: base + localizePath(cr.path, lang) })),
    },
  ];
}

/** BreadcrumbList for a catalog group page (Home › Catalog › Group). */
export function breadcrumbJsonLd(lang: Lang, group: { key: string; name: string }) {
  const base = site.domain;
  const t = ui[lang];
  const crumbs = [
    { name: 'Teranova Group', path: '/' },
    { name: t.nav.catalog, path: '/catalog' },
    { name: group.name, path: `/catalog/${group.key}` },
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    inLanguage: t.htmlLang,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: base + localizePath(c.path, lang),
    })),
  };
}
