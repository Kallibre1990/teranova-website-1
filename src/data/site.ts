/* Site-wide constants (contacts, categories). Single source for the chrome. */

export const site = {
  name: 'Teranova Group',
  email: 'info@teranovagroup.com',
  phone: '+82-10-2286-0969',
  phoneHref: '+821022860969',
  domain: 'https://teranovagroup.com',
  city: 'South Korea',
} as const;

/* === Обратимые метки видимости (решение Антона 21.09.2026) ==================
   Пока СКРЫТЬ со всех языков сайта три вещи. Три отдельных флага — чтобы позже
   можно было вернуть ЧАСТЬ данных, не всё сразу: поставил нужный в `true` →
   пересобрал (`npm run build`). Ничего не удаляем: все строки целы в локалях и
   в true-ветках компонентов/jsonld. Яхтинг и банковские реквизиты не трогаем.

     showFounder — карточка основателя Антона Мадельканова (команда: Footer нет,
                   TeamTeaser на главной, герой и сетка «О нас»).
     showAia     — компания AIA Group Ltd.: юрлицо в «Контактах», строка
                   «совместный бренд AIA…», legalName и рег.№ в разметке, llms.txt.
     showBusan   — пусанский адрес в разметке Organization (jsonld).

   Чтобы вернуть ВСЁ как было — все три в `true`. Метка/точка возврата и таблица
   «было/стало»: docs/HIDDEN-2026-09-21-founder-aia-busan.md. ======================= */
export const showFounder = false as boolean;
export const showAia = false as boolean;
export const showBusan = false as boolean;
/* Головное юрлицо Teranova (D-939, 12.09.2026): 주식회사 테라노바그룹, Чеджу.
   Английское название закреплено посимвольно (D-943) — по нему Apple, Google и
   D&B сверяют сайт с заявками разработчика. Менять только вместе с записью D&B. */
export const legalEntity = {
  name: 'Teranova Group Co., Ltd.',
  nameKo: '주식회사 테라노바그룹',
  regNo: '787-86-03961',
  street: '#302, 2 Gwangyang 1-gil',
  city: 'Jeju-si',
  region: 'Jeju Special Self-Governing Province',
  country: 'Republic of Korea',
} as const;
/* Юрлицо, показываемое, когда AIA скрыт. */
export const legalNameFallback = legalEntity.name;
/* Метка фото основателя — по ней прячем его карточку в командных блоках. */
export const founderPhoto = '/img/team/anton-madelkanov.jpg';

/* Скрытые карточки сотрудников (решение Антона 22.09.2026): пока НЕ показывать
   на сайте как представителей компании. Данные (имя/роль/био) целы в локалях —
   вернуть = убрать фото из этого списка и пересобрать. Возможно вернём позже. */
export const hiddenTeamPhotos = [
  '/img/team/ha-jeong-su.jpg', // Ха Чонсу (Денис) — менеджер по поставщикам
  '/img/team/an-larisa.jpg',   // Лариса Ан — менеджер по покупателям
] as const;

/* Реальные профили поставщиков показываются в каталоге и по прямым URL.
   Вымышленные медицинские демо-профили удалены из данных отдельно и не
   управляются этим списком. */
export const hiddenSupplierSlugs = [
  'dachen',
  'oavo',
  'aromaflavum',
  'du-cosmetic',
  'hiyo',
  'toptrend',
  // Split into wati-for-skin + dr-papirub (T-20261127-042); kept only as the
  // brand-family hub at its old URL, out of catalog grids/counters.
  'two-tigers',
  // Draft pending staff approval (T-20261201-074): out of catalog grids,
  // counters and listings until Irina/Anton approve publication; the page
  // itself (catalog/sioris.astro) does not redirect, so the direct URL
  // still works for review.
  'sioris',
] as const;
/* Hidden from catalog grids/counters but still a real, indexable page (not a
   redirect stub): the Two Tigers brand-family hub. Kept in the sitemap so its
   hreflang set is complete (npm run check:i18n-dist). */
export const indexableHiddenSupplierSlugs = ['two-tigers'] as const;
export const isHiddenSupplier = (slug: string): boolean =>
  (hiddenSupplierSlugs as readonly string[]).includes(slug);

/* Contact channels shown on the Contacts page. Emails are language-neutral and
   live here (single source); their localized title/description live in i18n at
   pages.contacts.channels, keyed by the same ids. */
export const contactEmails = {
  info: 'info@teranovagroup.com',
  buyers: 'buyers@teranovagroup.com',
  suppliers: 'suppliers@teranovagroup.com',
  deals: 'deals@teranovagroup.com',
  tenders: 'tenders@teranovagroup.com',
} as const;
export const contactOrder = ['info', 'buyers', 'suppliers', 'deals', 'tenders'] as const;
export type ContactKey = (typeof contactOrder)[number];

/* 8 category groups — full list, matches docs/CATEGORIES.md and the i18n dictionaries.
   'research' added 16.11.2026 (T-20261116-048): research institutes and R&D collaboration —
   kept separate from 'medical' (clinic/aesthetic equipment) and 'industrial' (production
   equipment) because the relationship is technology transfer and joint programs, not
   buying a product. Structure only for now, no supplier content yet. */
export const categoryKeys = ['marine', 'cosmetics', 'medical', 'industrial', 'transport', 'adjacent', 'chemical', 'research'] as const;
export type CategoryKey = (typeof categoryKeys)[number];

/* Sourcing countries. The catalog splits by country first: a buyer looking for
   Korean cosmetics and a buyer looking for Chinese industrial equipment are two
   different conversations. Korea is where we started and where most suppliers
   are; China opened in August 2026, India in August 2026. New countries are added here — the catalog
   picks them up from this list. */
export const countryKeys = ['kr', 'cn', 'in'] as const;
export type CountryKey = (typeof countryKeys)[number];

/* Icon id per category. The actual line-SVGs are drawn in the Categories section
   (src/components/home/Categories.astro), keyed by these category keys. */
export const categoryIcon: Record<CategoryKey, string> = {
  marine: 'anchor',
  cosmetics: 'drop',
  medical: 'cross',
  industrial: 'gear',
  transport: 'truck',
  adjacent: 'grid',
  chemical: 'flask',
  research: 'microscope',
};

/* Lead-form category options — STABLE values sent to the leads endpoint, so the
   spreadsheet stays consistent regardless of the visitor's UI language. The
   localized labels live in i18n at form.categories (same order). */
export const leadCategoryValues = [
  'судовое снабжение',
  'K-beauty',
  'медицина и эстетика',
  'промышленное оборудование',
  'коммерческий и спецтранспорт',
  'химическая продукция',
  'Другое — не уверен',
] as const;

/* Supplier-form manufacturing type — STABLE values (localized labels live in
   i18n at pages.suppliers.form.oem_odm_opts, same order). */
export const oemOdmValues = ['OEM', 'ODM', 'Собственный бренд', 'Не уверен'] as const;
