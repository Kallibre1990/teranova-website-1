/* Generator for supplier terms/price PDFs (all languages), rendered locally with a
   full CJK font so Japanese/Chinese glyphs are not dropped.

   Background: the previous PDFs were printed in an environment without CJK fonts, so
   kanji/hanzi silently fell out (empty gaps) in ja/zh — see decision journal D-175.
   This script re-generates all 22 PDFs from the SAME data the website uses, so the
   text is guaranteed complete and consistent across languages.

   Content sources (single source of truth = the site data, no invented text):
   - Terms  : content.terms[] + content.descriptor + ui.terms_h + ui.terms_disc
              (ru mirrors src/data/suppliers.ts `santeRu`; other langs read the JSON).
   - Price  : neutral rows from src/data/suppliers-i18n/sante.price.json (name/volume/
              price are language-neutral); localized headings below.
   - Footer disclaimer of BOTH docs = ui.terms_disc (unified, complete in all langs).

   Run:  node scripts/gen-supplier-pdfs.mjs   (macOS, Google Chrome + Noto Sans CJK)
   Output overwrites public/docs/sante-<terms|price>-<lang>.pdf                        */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, spawnSync } from 'node:child_process';
import { build } from 'esbuild';
import { pdfOwnerNote } from './supplier-pdf-disclosure.mjs';
import { deckHTML } from './pres-deck.mjs';
import { supplierHiddenLocales } from '../src/i18n/locale-policy.mjs';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
// AGAFAR's full photo profile has its own A4 layout. The native renderer
// shapes CJK/RTL text, validates every box, and keeps source manifests.
// This branch must precede Chrome setup and never creates a price document.
if (!process.argv[2] || process.argv[2] === 'agafar') {
  const result = spawnSync(process.env.PDF_PYTHON || 'python3',
    [path.join(ROOT, 'scripts/gen-agafar-pdfs.py')], { cwd: ROOT, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status || 1);
  if (process.argv[2] === 'agafar') process.exit(0);
}
const DATA = path.join(ROOT, 'src/data/suppliers-i18n');
const OUT = process.env.PDF_OUT || path.join(ROOT, 'public/docs');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

/* PDF_LANGS=tr,de — пересобрать только эти языки (точечная починка без полного прогона). */
const ALL_LANGS = ['ru', 'en', 'ko', 'zh', 'ja', 'it', 'de', 'fr', 'tr', 'es', 'pt', 'he', 'hi', 'ar'];
/* he, ar — RTL для корректного порядка слов/таблиц в сгенерированном PDF. */
const RTL_LANGS = new Set(['he', 'ar']);
const LANGS = process.env.PDF_LANGS ? process.env.PDF_LANGS.split(',').filter((l) => ALL_LANGS.includes(l)) : ALL_LANGS;

const SIGN = 'Teranova Group · info@teranovagroup.com · teranovagroup.com · 2026';

/* Brand colours, manner and the brand name itself come from the site data, not
   from a second copy here: the audit (D-404) already caught what happens when
   the same fact lives in two files — colours were fixed then, but `brand`
   below was still a second copy, and it had quietly drifted from the site for
   five suppliers (R-085/086, T-20261201-070): acfit's PDF cover dropped the
   main brand ACFIT entirely, skinroom's showed a description instead of a
   name. Read src/data/suppliers.ts and let it win; the `brand` below survives
   only as a fallback for ids the site doesn't carry. */
function brandFromSite() {
  const src = fs.readFileSync(path.join(ROOT, 'src/data/suppliers.ts'), 'utf8');
  const re =
    /slug: '([^']+)',[\s\S]{0,4000}?brand: '([^']+)',[\s\S]{0,4000}?brandColors: \{ deep: '([^']+)', sky: '([^']+)', accent: '([^']+)', bg: '([^']+)' \},(?:\s*voice: '([^']+)',)?/g;
  const out = {};
  for (const [, slug, brand, deep, sky, accent, bg, voice] of src.matchAll(re)) {
    out[slug] = { brand, deep, sky, accent, bg, voice };
  }
  return out;
}
const SITE_BRAND = brandFromSite();
// Use exactly the data resolved by the website, including inline Russian copy.
const bundle = await build({
  stdin: {
    contents: "export { suppliers, supplierContent } from './src/data/suppliers';"
      + " export { compareByBrand } from './src/data/brandSort';",
    resolveDir: ROOT, loader: 'ts',
  },
  bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'silent',
});
const siteAPI = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);
const siteSupplier = (cfg) => siteAPI.suppliers.find((s) => s.slug === cfg.id);
const currentContent = (cfg, lang) => {
  const supplier = siteSupplier(cfg);
  if (!supplier?.i18n?.[lang]) throw new Error(`Missing canonical PDF content: ${cfg.id}/${lang}`);
  return siteAPI.supplierContent(supplier, lang);
};


/* Русские подписи дека для поставщиков, у которых ru-копия лежит inline
   (sante, dreamcos) — в их ruPres.ui есть только заголовки разделов. */
const RU_UI = {
  profile_sup: 'Профиль поставщика',
  about_h: 'О компании', lines_h: 'Линейки продукции', tech_h: 'Подход и производство',
  catalog_h: 'Каталог продукции', products_h: 'Продукция', formats_h: 'Форматы продукции',
  export_h: 'Экспорт и рынки', certs_h: 'Сертификаты и регистрации',
  cta_h: 'Заинтересовал поставщик?',
  cta_d: 'Напишите нам — Teranova организует переговоры, проверку и сопровождение сделки от первого контакта до поставки.',
};

/* Per-supplier config. `id` = file prefix (public/docs/<id>-<terms|price>-<lang>.pdf),
   `json` = data prefix in suppliers-i18n (<json>.<lang>.json + <json>.price.json).
   ru terms mirror src/data/suppliers.ts <slug>Ru (keep in sync). Run one supplier with
   `node scripts/gen-supplier-pdfs.mjs <id>`, or all when no arg. */
const SUPPLIERS = [
  {
    /* Catalogue-confirmed PLK material only.  `catalogOnly` produces terms,
       catalogue and presentation, never a price/MOQ PDF. */
    id: 'plk-lift', json: 'plk-lift', supplier: 'Jinan PLK Machinery Co., Ltd.', brand: 'PLK Lift',
    basis: '', noPrice: true, catalogOnly: true, pres: true,
    certs: ['CE PD/0553/2024 (EN 1570-2)', 'ISO 9001:2015 No. 99225Q00497R0S (equipment sales)'],
    colors: { deep: '#1F3B2C', sky: '#7FB58F', bg: '#F1F6F2', line: '#D6E3D9' },
  },
  {
    // OANIC preview only: no price sheet, certifications or export terms.
    id: 'oanic', json: 'oanic', supplier: 'OANIC GLOBAL CO., LTD.', brand: 'OANIC',
    basis: '', noPrice: true, pres: true, certs: [],
    colors: { deep: '#16485F', sky: '#65B8D1', bg: '#F4F9FB', line: '#D9E6EC' },
  },
  {
    /* noPrice: SANTE COSMETICS 18.08.2026 письменно попросила не публиковать экспортный
       прайс — он закрытый. Прайс-PDF для этого поставщика не собираем. */
    id: 'sante', json: 'sante', supplier: 'SANTE COSMETICS', brand: 'Dr.SANTE', basis: 'FOB Korea', noPrice: true,
    colors: { deep: '#12306e', sky: '#4ca6fc', bg: '#f3f8ff', line: '#e6ebf3' },
    pres: true,
    certs: ['ISO 9001', 'ISO 14001', 'ISO 45001', 'MoCRA', 'CPNP', 'HALAL', 'NMPA', 'SCPN', 'DAV'],
    ruPres: {
      tagline: 'Ваш успех — наша радость',
      descriptor: 'Профессиональная эстетическая косметика из Кореи',
      about: [
        'SANTE COSMETICS (бренд Dr.SANTE) — корейский эстетический бренд с более чем 20-летней историей (с 2003 года). Компания разрабатывает и производит профессиональную уходовую косметику, сочетая многолетний практический опыт, профессиональные знания и внимание к здоровью кожи.',
        'Философия бренда — здоровье и красота кожи одновременно. Продукция создаётся для профессионального сегмента и ориентирована на чувствительную, сухую, раздражённую и возрастную кожу.',
      ],
      facts: ['Эстетический бренд', 'С 2003 года', 'Собственная разработка и производство', 'Профессиональный сегмент', 'Экспорт за рубеж'],
      lines: [
        { name: 'Azulene Soother', note: 'Успокаивающая линейка с гуайазуленом и ромашковой водой: быстро снижает раздражение, понижает температуру кожи и укрепляет барьер, работая с первопричинами проблем чувствительной кожи. Кремы, сыворотки, маски, лосьоны, мисты, гели, солнцезащитные эссенции.' },
        { name: 'Artemisia AKA', note: 'Линейка для проблемной и раздражённой кожи: оказывает выраженное успокаивающее действие и помогает визуально уменьшить признаки раздражения. Ампулы, кремы и маски для восстановления и барьерного ухода.' },
        { name: 'Collagen Leader', note: 'Коллагеновый уход, ориентированный на упругость и возрастную кожу.' },
        { name: 'Hyalquad Core', note: 'Интенсивное увлажнение на комплексе гиалуроновой кислоты.' },
        { name: 'Elsol', note: 'Линейка растительных масел на основе премиального израильского масла жожоба с сертификатом USDA — нерафинированного, холодного отжима. Его структура близка к барьеру кожи и помогает восстановить и укрепить его.' },
        { name: 'Hair Care', note: 'Линейка ухода за волосами и кожей головы. Состав и полный ассортимент уточняются на стадии сделки.' },
      ],
      tech: [
        { name: 'Гуайазулен + ромашковая вода', note: 'Real Blue Calming Solution — успокаивает раздражённую кожу, снижает её температуру и укрепляет защитный барьер.' },
        { name: 'LHASOL™', note: 'Фирменный ингредиент 4-го поколения — стабилизированный LHA в высокой концентрации. Оказывает отшелушивающее действие на ороговевшие клетки и помогает проблемной коже вернуться к здоровому слабокислому pH.' },
      ],
      formats: ['Ампулы', 'Сыворотки', 'Кремы', 'Маски', 'Тонеры и пэды', 'Очищающие средства', 'Солнцезащита', 'Мисты', 'Масла'],
      exportNote: 'Продукция Dr.SANTE поставляется за рубеж. Официальные партнёры есть в Китае, Японии, на Тайване, в Канаде, на Гавайях, в Австралии (онлайн), Гонконге, Макао, Греции, Аргентине и России.',
      certs_note: 'Копии подтверждающих документов предоставляются на стадии сделки.',
      ui: { about_h: 'О компании', lines_h: 'Линейки продукции', tech_h: 'Фирменные решения', formats_h: 'Форматы продукции', export_h: 'Экспорт', certs_h: 'Сертификаты и регистрации' },
    },
    ruTerms: {
      descriptor: 'Профессиональная эстетическая косметика из Кореи',
      terms_h: 'Условия сотрудничества',
      terms_disc:
        'Цены и условия ориентировочные и уточняются на стадии сделки через Teranova. Прямые контакты производителя не публикуются. Документ не является публичной офертой.',
      terms: [
        { label: 'Форматы сотрудничества', value: 'Оптовые поставки готовой продукции; OEM/ODM — собственная разработка и производство.' },
        { label: 'Минимальный заказ', value: 'Ориентировочно от $4 000 на первый заказ; небольшие партии по отдельным позициям.' },
        { label: 'Цены', value: 'Цены по запросу. Экспортный прайс-лист не публикуем — актуальные цены и базис поставки покупатель получает на стадии сделки через Teranova.' },
        { label: 'Как идёт работа', value: 'Заявка → проверка и согласование Teranova → переговоры и образцы → логистика, таможня и оплата под ключ.' },
      ],
    },
  },
  {
    id: 'dreamcos', json: 'dreamcos', supplier: 'DREAMCOS', brand: 'K-beauty', basis: 'EXW/FOB Korea',
    colors: { deep: '#23232b', sky: '#a9843f', bg: '#f4f1ec', line: '#e7e2d9' },
    pres: true,
    certs: ['ISO 9001', 'ISO 22716 (GMP)', 'CPNP', 'CPSR', 'FSC'],
    ruPres: {
      tagline: 'Партнёр для вывода косметического бренда на мировой рынок',
      descriptor: 'Корейская косметическая группа: OEM/ODM-производство и собственные бренды',
      about: [
        'DREAMCOS — головная компания корейской косметической группы, которая объединяет разработку, производство и вывод брендов на международный рынок. В группу входят собственный OEM/ODM-завод Atoz International и бренд-подразделения General Brands и Celebritykorea, каждое со своим портфелем марок.',
        'Группа работает как платформа полного цикла: от разработки формулы и образца до производства, упаковки, экспорта и маркетинга. Продукция поставляется в страны Азии, Северной Америки и Европы через розничные сети и маркетплейсы.',
        'Компания отмечена как экспортёр на национальном уровне и входит в число перспективных предприятий Республики Корея.',
      ],
      facts: ['Косметическая группа полного цикла', 'Собственный OEM/ODM-завод (Atoz International)', 'ISO 9001 · ISO 22716 (GMP)', 'Портфель из 7 брендов', 'Экспорт в Азию, Америку и Европу'],
      lines: [
        { name: 'DUFT&DOFT', note: 'Флагманский бренд группы: парфюмированный уход за телом, руками и волосами и нишевый парфюм. Широко представлен в корейской рознице (сеть Olive Young).' },
        { name: 'SALMON:LAB', note: 'Премиальный восстанавливающий уход с PDRN на основе ДНК лосося: ампулы, сыворотки и кремы линии VGENE, пятиступенчатая система ухода.' },
        { name: 'RUDIA', note: 'Функциональный уход для чувствительной кожи с активными формулами (глутатион, ретинол, бакучиол): сыворотки и питательные кремы. Перезапуск бренда в 2026 году.' },
        { name: 'LOVELYCC', note: 'Доступная декоративная косметика и солнцезащита для молодой аудитории: CC-кремы, кушоны, тинты, тени. Флагманский собственный бренд группы.' },
        { name: 'LADYBIZ', note: 'Декоративная косметика: лип-тинты, тени, кушон-консилеры. Стильный и практичный макияж на каждый день.' },
        { name: 'NOLIE', note: 'Премиальный уход за телом и средства личной гигиены для молодой аудитории.' },
        { name: 'CAMIHOUSE', note: 'Розничная и акселерирующая платформа группы для вывода косметических брендов на зарубежные рынки, включая флагманские офлайн-магазины.' },
      ],
      tech: [
        { name: 'OEM/ODM полного цикла', note: 'Собственный завод группы Atoz International (Седжон): разработка, производство, упаковка. Образцы за 7–10 дней, до ~20 тонн продукции в сутки, 7 линий упаковки.' },
        { name: 'PDRN на ДНК лосося', note: 'Премиальная восстанавливающая косметика бренда SALMON:LAB (линия VGENE) на основе PDRN — полинуклеотидов из ДНК лосося.' },
        { name: 'Парфюмерная разработка', note: 'Собственная экспертиза в парфюмированном уходе за телом и волосами и нишевом парфюме (бренды DUFT&DOFT, NOLIE).' },
      ],
      formats: ['Сыворотки и ампулы', 'Кремы и эмульсии', 'Маски', 'CC-кремы и кушоны', 'Тинты, тени, консилеры', 'Солнцезащита', 'Парфюм и мисты для тела', 'Уход за волосами', 'Средства гигиены'],
      exportNote: 'Продукция брендов группы поставляется в страны Азии, Юго-Восточной Азии, Северной Америки и Европы через розничные сети и маркетплейсы (в том числе Olive Young, Tmall, Amazon, iHerb, Qoo10, Shopee). Для рынков Латинской Америки материалы публикуются через Teranova.',
      certs_note: 'ISO 9001 и ISO 22716 (GMP) оформлены на производство группы (Atoz International). Копии подтверждающих документов предоставляются на стадии сделки.',
      ui: { about_h: 'О компании', lines_h: 'Бренды группы', tech_h: 'Возможности и технологии', formats_h: 'Форматы продукции', export_h: 'Экспорт и рынки', certs_h: 'Сертификаты и регистрации' },
    },
    ruTerms: {
      descriptor: 'Корейская косметическая группа: OEM/ODM-производство и собственные бренды',
      terms_h: 'Условия сотрудничества',
      terms_disc:
        'Цены и условия ориентировочные и уточняются на стадии сделки через Teranova. Прямые контакты производителя не публикуются. Документ не является публичной офертой.',
      terms: [
        { label: 'Форматы сотрудничества', value: 'Оптовые поставки готовой продукции по брендам; OEM/ODM — разработка и производство под маркой заказчика.' },
        { label: 'Минимальный заказ', value: 'Уточняется по бренду и позиции на стадии сделки.' },
        { label: 'Цены', value: 'Ориентировочный оптовый диапазон: SALMON:LAB — на условиях FOB, остальные бренды — EXW; точные цены по запросу.' },
        { label: 'Как идёт работа', value: 'Заявка → проверка и согласование Teranova → переговоры и образцы → логистика, таможня и оплата под ключ.' },
      ],
    },
  },
  {
    /* noPrice: Feelody 23.11.2026 попросила держать FOB-прайс и MOQ
       конфиденциальными (переписка с feelody.official@gmail.com) — прайс-PDF
       не собираем, только presentation и terms. */
    id: 'feelody', json: 'feelody', supplier: 'Feelody', brand: 'Feelody',
    basis: '', noPrice: true,
    colors: { deep: '#0e6b5c', sky: '#5fc9b0', bg: '#f1faf7', line: '#dcf0ea' },
    pres: true,
    certs: ['CGMP', 'ISO 9001', 'ISO 14001', 'ISO 22716'],
  },
  /* Newer suppliers ship their ru copy as <slug>.ru.json, so no inline ruTerms/ruPres. */
  {
    id: 'dongdonggurimoo', json: 'dongdonggurimoo', supplier: 'DONGDONGGURIMOO', brand: 'LEBELAGE · HEEYUL',
    basis: 'Supply Price · ₩1,480 = $1',
    colors: { deep: '#1f5945', sky: '#4e9c7f', bg: '#eef4f0', line: '#dde8e2' },
    pres: true,
    certs: ['MoCRA', 'EU CPNP', 'UK SCPN', 'NMPA'],
  },
  {
    /* noPrice: CK REGEON 20.08.2026 письменно попросила не показывать цены на
       страницах — прайс был прислан отдельно 07.07 как коммерческое условие и в
       разрешение на публикацию от 28.07 не входил. Прайс-PDF не собираем. */
    id: 'ck-regeon', json: 'ck-regeon', supplier: 'CK REGEON', brand: 'DermaRegeon',
    basis: 'EXW/FCA Korea', noPrice: true,
    colors: { deep: '#10353f', sky: '#2e7d8f', bg: '#eaf4f4', line: '#d5e6e6' },
    pres: true,
    certs: ['MoCRA (US)', 'CPNP (EU)', 'SCPN (UK)', 'Dermatest (DE)'],
  },
  {
    /* pres:false — the image-rich presentation is built separately (gen_pres_supplier.py);
       this script only makes the branded terms + price sheets. */
    id: 'jetsglobal', json: 'jetsglobal', supplier: 'JETSGLOBAL', brand: 'TOM-TIT-TOT',
    basis: 'EXW Korea · order ≥ $3,000',
    colors: { deep: '#2b2e3a', sky: '#8a6f45', bg: '#f5f3ef', line: '#e6e2da' },
    pres: false,
    certs: [],
  },
  {
    id: 'pineworld', json: 'pineworld', supplier: 'PINE WORLD', brand: 'RAVIEL',
    basis: 'FOB Korea',
    colors: { deep: '#3d2c39', sky: '#9a6f85', bg: '#f8f2f5', line: '#ece1e6' },
    pres: false,
    certs: [],
  },
  {
    /* noPrice: прайс-лист CAYCLLY от 13.09.2026 помечен «Confidential / Internal Market
       Evaluation Only» и прямо запрещён к публикации — на странице «цена по запросу». */
    id: 'cayclly', json: 'cayclly', supplier: 'CAYCLLY CO., LTD.', brand: 'CAYCLLY',
    basis: 'FOB Korea', noPrice: true,
    colors: { deep: '#5a2230', sky: '#c98b93', bg: '#faf1f1', line: '#f0dcdc' },
    pres: true,
    certs: [],
  },
  {
    id: 'kift', json: 'kift', supplier: 'KIFT COMPANY', brand: 'KIFT',
    basis: 'EXW Suwon, Korea',
    colors: { deep: '#14294d', sky: '#5b7fb0', bg: '#f1f6fb', line: '#dde7f2' },
    pres: false,
    certs: [],
  },
  {
    id: 'icelmedi', json: 'icelmedi', supplier: 'iCELmedi Co., Ltd.', brand: 'cellmedics · KERASON',
    basis: 'FOB Korea',
    colors: { deep: '#0e3b4a', sky: '#3c93a8', bg: '#eef6f9', line: '#d9e8ee' },
    pres: true,
    certs: [],
  },
  {
    id: 'three-days-love', json: 'three-days-love', supplier: 'THREE DAYS LOVE CO., LTD.', brand: 'ThreeDaysLove · RETURN 10 · TIME 72 · EXOMERE',
    basis: 'FOB Korea',
    colors: { deep: '#7a2415', sky: '#e0562e', bg: '#fdf0ea', line: '#f4dacd' },
    pres: true,
    certs: [],
  },
  {
    /* noPrice: 01.09.2026 Oh MiHyeon письменно попросила убрать прайс-лист
       из открытого доступа и давать цены только по запросу покупателя. */
    id: 'licorne', json: 'licorne', supplier: 'Limetree Co., Ltd.', brand: 'LICORNE Cosmetics', noPrice: true,
    basis: 'FOB Korea',
    colors: { deep: '#2f5d3a', sky: '#4e9c6b', bg: '#eef7f0', line: '#d5e9db' },
    pres: true,
    certs: [],
  },
  /* noPrice у всех четырёх ниже: экспортный прайс эти компании не передавали,
     цены на сайте не публикуются — печатать нечего, придумывать нельзя. */
  {
    id: 'cubecap', json: 'cubecap', supplier: 'CUBE CAP CO., LTD.', brand: 'COCAPS', noPrice: true,
    colors: { deep: '#14294d', sky: '#5b7fb0', bg: '#f1f6fb', line: '#dde7f2' },
    pres: true,
    certs: [],
  },
  {
    id: 'doobom', json: 'doobom', supplier: 'DOOBOM Co., Ltd.', brand: 'DOOBOM', noPrice: true,
    colors: { deep: '#14294d', sky: '#5b7fb0', bg: '#f1f6fb', line: '#dde7f2' },
    pres: true,
    certs: ['FDA', 'EU CPNP', 'MoCRA'],
  },
  {
    // noPrice: прайс/розничные цены из леафлета не публикуются (R-047/R-082 — компания не просила).
    id: 'cetera', json: 'cetera', supplier: 'JCOSLAB Co., Ltd.', brand: 'CETERA', noPrice: true,
    colors: { deep: '#1A1A1A', sky: '#B9B2A6', bg: '#F7F4EF', line: '#E5DFD4' },
    pres: true,
    certs: [],
  },
  {
    id: 'cocospack', json: 'cocospack', supplier: 'COCOSPACK Co., Ltd.', brand: 'COCOSPACK', noPrice: true,
    colors: { deep: '#14294d', sky: '#5b7fb0', bg: '#f1f6fb', line: '#dde7f2' },
    pres: true,
    certs: ['ISO 9001', 'ISO 14001', 'ISO 22716', 'ISO 15378'],
  },
  {
    /* Прайс — из квотаций Виктора от 12.06.2026 (XLS по всем моделям), ярус MOQ 10+. */
    id: 'multifit', json: 'multifit', supplier: 'BeiJing Multifit Electrical Technology Co., Ltd.', brand: 'MULTIFIT',
    basis: 'EXW Shantou',
    colors: { deep: '#14294d', sky: '#5b7fb0', bg: '#f1f6fb', line: '#dde7f2' },
    pres: true,
    certs: ['ISO 9001', 'ISO 14001', 'ISO 45001', 'CE'],
  },
  {
    /* noPrice: у Sunpure на 24.08.2026 прайса ещё нет — компания обещала прислать
       индикативные экспортные цены и MOQ. Появятся — добавим sunpure.price.json. */
    id: 'sunpure', json: 'sunpure', supplier: 'Sunpure Extracts Pvt. Ltd.', brand: 'Sunpure',
    basis: 'FOB India', noPrice: true,
    colors: { deep: '#1d4a2b', sky: '#4e9a5f', bg: '#eef5ee', line: '#dde9dd' },
    pres: true,
    certs: ['ISO 9001:2015', 'GMP', 'HALAL', 'FSSAI', 'Star Export House', 'DUNS', 'FIEO', 'Spices Board India', 'AYUSHEXCIL'],
  },
  {
    /* noPrice здесь не «прайса пока нет», а условие письменного согласия BIOPT
       от 18.08.2026: экспортные цены в открытом доступе не размещаются. Прайс
       не публикуем ни на странице, ни в PDF — ни сейчас, ни позже. */
    id: 'biopt', json: 'biopt', supplier: 'BIOPT Co., Ltd.', brand: 'VENDERMA',
    basis: 'FOB Korea', noPrice: true,
    colors: { deep: '#2b2b2f', sky: '#c0392b', bg: '#f7f1ee', line: '#ecdedb' },
    pres: true,
    certs: ['ISO 9001'],
  },
  {
    /* noPrice — пункт 5 письменного согласия SEUNGGUN COSMETICS от 18.08.2026:
       прайс EXW считается конфиденциальной коммерческой информацией и не
       публикуется ни на площадке, ни в любом другом открытом канале. */
    id: 'loobee', json: 'loobee', supplier: 'SEUNGGUN COSMETICS CO., LTD.', brand: 'LOOBEE',
    basis: 'EXW Korea', noPrice: true,
    colors: { deep: '#1f5f45', sky: '#3e9b72', bg: '#edf6f1', line: '#dbe9e1' },
    pres: true,
    certs: ['Dermatest® EXCELLENT · Signal Light Red Mask'],
  },
  {
    /* noPrice — экспортный прайс TeamPass пометки «конфиденциально» не несёт,
       но содержит отпускные цены в 25–30 % от розницы. Публикация такой цифры
       уничтожает розничную цену бренда во всех странах сразу, поэтому на
       витрине и в документах стоит «цена по запросу». */
    id: 'slow-lounge', json: 'slow-lounge', supplier: 'TeamPass', brand: 'SLOW LOUNGE',
    basis: 'EXW Korea', noPrice: true,
    colors: { deep: '#3E3128', sky: '#B8823C', bg: '#EFEFE9', line: '#E2E0D6' },
    pres: true,
    certs: ['Vegan', 'EWG Green', 'Dermatologist Tested'],
  },
  {
    /* noPrice — прайс Lubedecacorn Global с минимальными партиями у нас есть,
       но в открытый доступ не идёт: это коммерческий документ поставщика. */
    id: 'aberede', json: 'aberede', supplier: 'Lubedecacorn Global Co., Ltd.', brand: 'ABEREDE',
    basis: 'EXW Korea', noPrice: true,
    colors: { deep: '#A8272C', sky: '#CE3A32', bg: '#FBF6F4', line: '#EDDDD9' },
    pres: true,
    certs: ['Vegan', '0,00'],
  },
  {
    /* noPrice: согласие на профиль дано 27.08.2026 на встрече в офисе компании
       в Инчхоне, но без публикации оптовых цен. Прайса здесь нет и не должно
       появиться, пока компания не скажет иначе письменно. */
    id: 'hanscos', json: 'hanscos', supplier: 'HANSCOS CO., LTD', brand: 'HANSCOS',
    basis: 'FOB Korea', noPrice: true,
    colors: { deep: '#16394A', sky: '#4E8299', bg: '#EEF4F6', line: '#DCE7EB' },
    pres: true,
    certs: ['ISO 22716', 'Vegan Society'],
  },
  {
    /* noPrice: оптовый прайс Joycos нам не передавала. Согласие на публикацию
       профиля дано письмом от 03.09.2026, цены в него не входили. */
    id: 'joycos', json: 'joycos', supplier: 'Joycos Ltd.', brand: 'HUKSAMSOO · TRUE ISLAND · HOPE GIRL',
    basis: 'FOB Korea', noPrice: true,
    colors: { deep: '#4A3524', sky: '#A9793A', bg: '#FAF4EA', line: '#EDE0CC' },
    pres: true,
    certs: [],
  },
  {
    /* noPrice: SkinRoom 31.08.2026 письменно попросила не публиковать оптовые цены —
       описание бренда и продуктов публиковать разрешила, прайс-листы нет. */
    id: 'maoom', json: 'maoom', supplier: 'SkinRoom Co., Ltd.', brand: 'MAOOM',
    basis: 'FOB Korea', noPrice: true,
    colors: { deep: '#1A1A1C', sky: '#6E7176', bg: '#F4F4F4', line: '#E2E2E2' },
    pres: true,
    /* Знаков не ставим: CPNP — это уведомление, а не сертификат, и клинические
       испытания идут текстом со ссылкой на компанию. */
    certs: [],
  },
  {
    /* noPrice: у направления OBM прайс-листа нет по природе услуги — расчёт делается
       под конкретный проект, объём и упаковку. */
    id: 'skinroom', json: 'skinroom', supplier: 'SkinRoom Co., Ltd.', brand: 'OBM — разработка марок под ключ',
    basis: 'FOB Korea', noPrice: true,
    colors: { deep: '#231F1C', sky: '#6B5A48', bg: '#F7F4EF', line: '#E8E0D4' },
    pres: true,
    certs: [],
  },
  {
    /* noPrice: розничные цены из бренд-бука (30 000 ₩ за ампулу) — внутрикорейские,
       публиковать их как экспортные нельзя. Вопрос о публикации экспортного прайса
       задан компании 05.09.2026 по правилу R-022; до её ответа прайс-PDF не собираем. */
    id: 'aoi', json: 'aoi', supplier: 'Red Purple Blue Co., Ltd', brand: 'aoi',
    basis: 'FOB Korea', noPrice: true,
    colors: { deep: '#6E4256', sky: '#D96A93', bg: '#FDF5F8', line: '#F2DDE6' },
    pres: true,
    certs: ['0,00'],
  },
  {
    /* AGERA BioTech / AGERIN. Материалы и согласие на подготовку профиля от
       12.09.2026. Прайс и минимальные партии переданы с пометкой CONFIDENTIAL
       и письмом прямо запрещены к публикации, поэтому noPrice. */
    id: 'agerin', json: 'agerin', supplier: 'AGERA BioTech, Inc.', brand: 'AGERIN',
    basis: 'FOB Korea', noPrice: true,
    colors: { deep: '#173A32', sky: '#2E7D5B', bg: '#F3F6EF', line: '#D7E3D6' },
    pres: true,
    certs: ['CPNP', 'MoCRA', 'VEGAN', 'Cruelty-free'],
  },
  {
    /* Профессиональная сторона FAU. Прайс не публикуем: вопрос о публикации
       экспортных цен задан компании 05.09.2026 по R-022, решение за ней. */
    id: 'fau', json: 'fau', supplier: 'FAU CO., LTD.', brand: 'FAU',
    basis: 'FOB Korea', noPrice: true,
    colors: { deep: '#231F20', sky: '#EE6C1F', bg: '#FDF7F2', line: '#F6E2D3' },
    pres: true,
    certs: ['cGMP', 'ISO 22716'],
  },
  {
    /* Потребительская сторона FAU, вынесена отдельной страницей по согласию
       компании от 04.09.2026. */
    id: 'glow-pumpkin', json: 'glow-pumpkin', supplier: 'FAU CO., LTD.', brand: 'Glow Pumpkin by FAU',
    basis: 'FOB Korea', noPrice: true,
    colors: { deep: '#C2410C', sky: '#F97316', bg: '#FFF7ED', line: '#FBD9B5' },
    pres: true,
    certs: [],
  },
  {
    /* RNH BIO: согласие на публикацию от 04.09.2026. Минимальные партии и цены
       компания пока не передавала, поэтому noPrice. */
    id: 'rnh-bio', json: 'rnh-bio', supplier: 'RNH BIO CO., LTD.', brand: 'EXOLUNA',
    basis: 'FOB Korea', noPrice: true,
    colors: { deep: '#0E3A43', sky: '#2E8FA0', bg: '#EDF6F5', line: '#BFDCD9' },
    pres: true,
    certs: ['MoCRA'],
  },
  {
    /* SPRX: согласие на публикацию от 07.09.2026. Экспортный прайс компания не
       передавала, вопрос по R-022 задан 04.09.2026 и остался без ответа,
       поэтому noPrice. */
    id: 'sprx', json: 'sprx', supplier: 'SPRX KOREA CO., LTD.', brand: 'SPRX',
    basis: 'FOB Korea', noPrice: true,
    colors: { deep: '#2E2A2B', sky: '#B9616D', bg: '#F8F4F3', line: '#EBDCDC' },
    pres: true,
    certs: ['GMP', 'HACCP', 'MFDS'],
  },
  {
    /* BTF: письменное согласие на профиль от 14.09.2026 (Meena Jung), по ранее
       переданным материалам (PDF от 07.07.2026). Экспортная цена Ultrasonic Duo
       зависит от объёма и не публикуется (письмо BTF 03.09.2026) — noPrice. */
    id: 'btf', json: 'btf', supplier: 'BTF', brand: 'BTF · Ultrasonic Duo',
    basis: 'EXW', noPrice: true,
    colors: { deep: '#1B1F27', sky: '#D98A4A', bg: '#FBF2E8', line: '#F0D6B8' },
    pres: true,
    certs: ['KC · Ultrasonic Duo', 'CE · Ultrasonic Duo'],
  },
  {
    /* BEAUTYBLVD: письменное разрешение на профиль, логотип и официальный
       медиапакет от 17.09.2026. XLSX-прайс закрытый; цены, RRP, MOQ, платёжные
       условия и прямые контакты не публикуются. */
    id: 'desert-free', json: 'desert-free', supplier: 'BEAUTYBLVD', brand: 'DESERT FREE',
    basis: 'BEAUTYBLVD · DESERT FREE', noPrice: true,
    colors: { deep: '#24201E', sky: '#D6C7A5', bg: '#FAF7EF', line: '#E8DDC8' },
    pres: true,
    certs: [],
  },
  {
    /* JRM Holdings / Dr.Pelo: согласие 14.09.2026; правки Judy Kim 22.09 и
       30.09.2026 (T-20261114-091). Цены и MOQ не публикуются — каталог без
       цены с фото трёх позиций, условия и презентация. Статус функциональной
       косметики MFDS подтверждён присланными документами. */
    id: 'dr-pelo', json: 'dr-pelo', supplier: 'JRM Holdings', brand: 'Dr.Pelo',
    basis: 'B2B · terms on request', noPrice: true, catalogOnly: true,
    colors: { deep: '#2E2433', sky: '#E7D3C3', accent: '#7A2E6E', bg: '#FBF6F2', line: '#EADBD0' },
    pres: true,
    catalogPhotos: true,
    certs: ['MFDS functional cosmetic · Scalp Shampoo', 'MFDS functional cosmetic · Scalp Tonic', 'Clinical study · Korea University Ansan Hospital'],
  },
  {
    /* ENS Korea / WHAMISA: подписанное согласие 21.09.2026 на профиль и
       товарные страницы. Цены, MOQ, прямые контакты и сертификаты как
       независимо проверённые не публикуются. */
    id: 'whamisa', json: 'whamisa', supplier: 'ENS Korea Co., Ltd.', brand: 'WHAMISA',
    basis: 'B2B · terms on request', noPrice: true,
    colors: { deep: '#2E3A22', sky: '#AFC29B', bg: '#F4F7EE', line: '#DCE6D2' },
    pres: true,
    certs: [],
  },
  {
    /* VEO Biotech / Helio PDRN: письменное согласие 22.09.2026. Полный COA,
       цены и способы оплаты не публикуются; только сводка спецификации. */
    id: 'veo-biotech', json: 'veo-biotech', supplier: 'VEO Biotech (为邑生物)', brand: 'Helio PDRN',
    basis: 'B2B · terms on request', noPrice: true,
    logo: '/img/suppliers/veo-biotech/logo.png',
    colors: { deep: '#12303A', sky: '#7FB0C4', bg: '#EEF4F7', line: '#D3E2E9' },
    pres: true,
    certs: [],
  },
  {
    /* Enveco Cosmetic / ARMING: согласие 14.09.2026; правки Judy Kim
       30.09.2026 (T-20261114-091). Прайсы, MOQ и контакты не публикуются —
       каталог без цены с фото, условия и презентация. */
    id: 'arming', json: 'arming', supplier: 'Enveco Cosmetic Co., Ltd.', brand: 'ARMING',
    basis: 'B2B · terms on request', noPrice: true, catalogOnly: true,
    colors: { deep: '#1F3350', sky: '#B9C8DD', accent: '#2F4F8A', bg: '#F4F7FB', line: '#D9E2EE' },
    pres: true,
    catalogPhotos: true,
    certs: ['MFDS functional cosmetics · 7 skincare and 4 hair care products', 'SPF50+ PA++++ · MFDS'],
  },
  {
    /* THEMAQUEEN: согласие 16.09.2026 относится только к корпоративному
       профилю. Product pages, контакты, клиенты, номера патентов и сертификаты
       не публикуются. */
    id: 'themaqueen', json: 'themaqueen', supplier: 'THEMAQUEEN', brand: 'THEMAQUEEN',
    basis: 'B2B · terms on request', noPrice: true,
    colors: { deep: '#20262A', sky: '#CBD5D9', bg: '#F5F7F7', line: '#DCE3E6' },
    pres: true,
    certs: [],
  },
  {
    /* Vegan Nature: письменное согласие 15.09.2026 охватывает профиль и
       продуктовые страницы. Цены для США, коммерческие условия, неподтверждённые
       сертификаты и anti-hair-loss/growth claims не публикуются. */
    id: 'vegan-nature', json: 'vegan-nature', supplier: 'Vegan Nature Co., Ltd.', brand: 'Vegan Nature',
    basis: 'B2B · terms on request', noPrice: true,
    colors: { deep: '#33483D', sky: '#7AC7A6', bg: '#F3F8F4', line: '#D8E8DD' },
    pres: true,
    certs: [],
  },
  {
    /* Twelve Global Inc. / CHAEWUN: письменное согласие 16.09.2026 охватывает
       профиль и product pages. Retail prices, contacts and unverified claims
       are intentionally excluded. */
    id: 'chaewun', json: 'chaewun', supplier: 'Twelve Global Inc.', brand: 'CHAEWUN',
    basis: 'B2B · terms on request', noPrice: true,
    colors: { deep: '#281A18', sky: '#E9B6C7', bg: '#FBF5F1', line: '#E8D8D4' },
    pres: true,
    certs: [],
  },
  {
    /* ACFIT: письменное согласие на профиль компании/бренда и товарные
       страницы от 14.09.2026 (мейл 1a09ee3e09d62262). Юрлицо компания не
       называла — используем торговое имя, как и на самой странице профиля.
       Экспортной цены компания не передавала (только «по запросу, FOB» и
       внутрикорейский РРЦ из xlsx) — noPrice, R-022/T-20261026-041. */
    id: 'acfit', json: 'acfit', supplier: 'ACFIT', brand: 'V-SANG BETA-G',
    basis: 'FOB Korea', noPrice: true, catalogOnly: true,
    colors: { deep: '#1C3F60', sky: '#8FB7D6', bg: '#F1F6FA', line: '#D7E6EF' },
    pres: true,
    certs: ['CPNP', 'SCPN', 'MoCRA'],
  },
  {
    /* AgingTarget's reduced IR materials approve the research profile only.
       There are no public prices or MOQ; three documents remain price-free. */
    id: 'agingtarget', json: 'agingtarget', supplier: 'AgingTarget Inc.', brand: 'AgingTarget',
    basis: 'B2B · terms on request', noPrice: true, catalogOnly: true,
    colors: { deep: '#173847', sky: '#8CB5C4', bg: '#F2F6F5', line: '#D7E4E6' },
    pres: true,
    certs: [],
  },
  {
    /* DOTS approved Ooznary profile and product materials, but the public
       documents must contain neither retail prices nor MOQ. */
    id: 'ooznary', json: 'ooznary', supplier: 'DOTS CORPORATION', brand: 'Ooznary',
    basis: 'B2B · terms on request', noPrice: true, catalogOnly: true,
    /* The sheet-mask line has no catalog group of its own; use the site's lineShots photo. */
    pdfLineShots: true,
    colors: { deep: '#1F2019', sky: '#DDE3B4', bg: '#F7F7EE', line: '#E2E4CC' },
    pres: true,
    certs: [],
  },
  {
    /* Cheon365 / Scott Hamish: the supplied brochure contains retail USD prices
       and the presentation is marked Confidential.  The public documents are
       therefore derived from the approved profile data: terms, a price-free
       catalog and a presentation. */
    id: 'cheon365', json: 'cheon365', supplier: 'Cheon365 Co., Ltd.', brand: 'Scott Hamish',
    basis: 'B2B · terms on request', noPrice: true, catalogOnly: true,
    colors: { deep: '#1F2A44', sky: '#D7DEE8', bg: '#F4F5F7', line: '#DDE3EC' },
    pres: true,
    /* compactTech/compactExport: the approach (3 bullets) and export/certs/
       formats sections are too short to carry a page each without leaving an
       empty half-page (T-20261106-096) — fold them into the neighbouring
       About and Terms pages instead. */
    compactTech: true, compactExport: true,
    /* catalogPhotos: the approved price list (T-20261106-097) carries per-item
       carton quantity, shelf life and EAN — show them with the product photo
       instead of the plain name/volume table other catalogOnly suppliers use. */
    catalogPhotos: true,
    certs: ['MFDS Functional Cosmetic (Korea)', 'Skin Irritation Test — Completed'],
  },
  {
    /* KOY supplied its price list for internal review.  The exact Human-gate of
       31.10.2026 permits a public price-free catalog, terms and presentation only. */
    id: 'koy', json: 'koy', supplier: 'Brandholder Inc.', brand: 'KOY',
    basis: 'B2B · terms on request', noPrice: true, catalogOnly: true,
    colors: { deep: '#3B3330', sky: '#E4DCD6', bg: '#F7F4F1', line: '#E8E0DA' },
    pres: true,
    certs: [],
  },
  {
    /* Yuhwa Bio Cosmetic agreed to publication 07.12.2026 and asked 14.12.2026
       that prices not be published in the profile — public documents stay a
       price-free catalog, terms and presentation, same as koy/jellyko. */
    id: 'doctors-secret', json: 'doctors-secret', supplier: 'Yuhwa Bio Cosmetic Co., Ltd.', brand: 'Doctor’s Secret',
    basis: 'B2B · terms on request', noPrice: true, catalogOnly: true,
    colors: { deep: '#153650', sky: '#5FA0C9', bg: '#EEF5FA', line: '#D9E6EC' },
    pres: true,
    certs: ['FDA (USA)', 'PIF (Taiwan)', 'BPOM (Indonesia)', 'MFDS-certified PGA ingredient (Korea)'],
  },
  {
    /* Jelly Ko: written consent from Lauren Lee, 24.11.2026. The wholesale price
       list and MOQ are Teranova-internal only (same letter) — public documents
       stay a price-free catalog, terms and presentation, same as koy/cellaheal. */
    id: 'jellyko', json: 'jellyko', supplier: 'Jelly Ko', brand: 'Jelly Ko',
    basis: 'B2B · terms on request', noPrice: true, catalogOnly: true,
    colors: { deep: '#9C5542', sky: '#F3C9B7', bg: '#FDF4EF', line: '#F2DCD1' },
    pres: true,
    /* catalogPhotos stays off: the brand's original packshots run 1.7-27MB each
       (full-resolution camera exports) — embedding them via file:// timed out
       toPDF's 25s budget and would ship an oversized PDF. Plain name/volume
       table instead, same as koy. */
    certs: ['Prevention Best of Beauty', '1% for the Planet'],
  },
  {
    /* AD International Corp. / DAILY COMMA. Price list and wholesale basis were
       not approved for publication (T-20261106-044) — public documents stay a
       price-free catalog, terms and presentation only. */
    id: 'dailycomma', json: 'dailycomma', supplier: 'AD International Corp.', brand: 'DAILY COMMA',
    basis: 'B2B · terms on request', noPrice: true, catalogOnly: true,
    colors: { deep: '#2E1A24', sky: '#F6D9DE', bg: '#FDF6F3', line: '#F0DCE1' },
    pres: true,
    /* ISO certificates sent by Rachel Lee on 2 December 2026. */
    certs: ['ISO 9001', 'ISO 14001', 'ISO 22716 (GMP)'],
  },
  {
    // ABELTY (UNIC Cosmetic): no formal certifications provided, so certs: [].
    id: 'abelty', json: 'abelty', supplier: 'UNIC Cosmetic (유니씨코스메틱)', brand: 'ABELTY',
    basis: 'FOB Korea',
    colors: { deep: '#4A3826', sky: '#C9A86B', bg: '#FAF4E9', line: '#EDE1CB' },
    pres: true,
    certs: [],
  },
  {
    /* ESTC INTERNATIONAL / CELLAHEAL: согласие Gun Kim (CEO) на профиль и
       товарные страницы, письмо 04.11.2026. Экспортный прайс-лист передан с
       пометкой «только для внутреннего использования» — публичные документы
       остаются каталогом без цены, условиями и презентацией (T-20261107-056). */
    id: 'cellaheal', json: 'cellaheal', supplier: 'ESTC INTERNATIONAL', brand: 'CELLAHEAL',
    basis: 'B2B · terms on request', noPrice: true, catalogOnly: true,
    colors: { deep: '#6B0F1E', sky: '#F6D7DB', accent: '#D11A32', bg: '#FDF7F6', line: '#F0DADD' },
    pres: true,
    /* compactTech/compactExport: 3 short tech bullets and a short export note
       each left a page under half full (same D-1000-class issue as cheon365) —
       fold them into the neighbouring About and Terms pages instead. */
    compactTech: true, compactExport: true,
    /* catalogPhotos: brand sent real product pack shots for all 9 SKUs (no
       box/shelf-life/EAN in the data, unlike cheon365) — show the photo grid
       from those images rather than the plain name/volume table (T-20261107-056). */
    catalogPhotos: true,
    certs: ['EU CPNP', 'FDA MoCRA', 'KR Patent 10-2991658'],
  },
  {
    /* Ugly Lab: письменное согласие на профиль от 02.12.2026. Цен, MOQ и условий
       сотрудничества марка не присылала — собираем только презентацию (noTerms). */
    id: 'ugly-lab', json: 'ugly-lab', supplier: 'Ugly Lab', brand: 'Ugly Lab',
    basis: '', noPrice: true, noTerms: true,
    colors: { deep: '#3a2a28', sky: '#e8b9b0', accent: '#d8576a', bg: '#fdf6f3' },
    pres: true,
    certs: [],
  },
  {
    /* DR. MOSSEA: условия и цены марка показывать не разрешила — только презентация. */
    id: 'dr-mossea', json: 'dr-mossea', supplier: 'NOVAGELAB Co., Ltd.', brand: 'DR. MOSSEA',
    basis: '', noPrice: true, noTerms: true, compactTech: true, productPages: true,
    logo: '/img/suppliers/dr-mossea/logo.png',
    colors: { deep: '#1b1f52', sky: '#a9c3e6', accent: '#4a6ea9', bg: '#eff4fb' },
    pres: true,
    certs: [],
  },
  {
    /* TONEVER: цены по запросу (noPrice) — только презентация и условия.
       ru/ja сняты с публикации (T-20261223-005): generator filters them out
       via supplierHiddenLocales for every run, with or without PDF_LANGS
       (T-20261227-059, codex review). */
    id: 'tonever', json: 'tonever', supplier: 'TONEVER', brand: 'TONEVER',
    basis: '', noPrice: true,
    colors: { deep: '#2d2821', sky: '#bfab8b', accent: '#675132', bg: '#fcf8f0', line: '#e7e1d4' },
    pres: true,
    certs: [],
  },
];

/* Price-sheet headings per language. 9 langs are the exact strings from the existing
   good PDFs; ja/zh headings are restored to the intended standard terms (the old PDFs
   had these very words dropped by the missing font — 製品/容量 survived, 参考/価格/规格/
   批发价 were reconstructed). USD suffix is appended in the template. */
const PRICE_H = {
  ru: { title: 'Ориентировочный прайс-лист', product: 'Товар', volume: 'Объём', price: 'Опт. цена' },
  en: { title: 'Indicative price list', product: 'Product', volume: 'Volume', price: 'Wholesale' },
  ko: { title: '참고용 가격표', product: '제품', volume: '용량', price: '도매가' },
  zh: { title: '参考价格表', product: '产品', volume: '规格', price: '批发价' },
  ja: { title: '参考価格表', product: '製品', volume: '容量', price: '価格' },
  it: { title: 'Listino prezzi indicativo', product: 'Prodotto', volume: 'Formato', price: 'Ingrosso' },
  de: { title: 'Indikative Preisliste', product: 'Produkt', volume: 'Größe', price: 'Großhandel' },
  fr: { title: 'Liste de prix indicative', product: 'Produit', volume: 'Format', price: 'Gros' },
  tr: { title: 'Yaklaşık fiyat listesi', product: 'Ürün', volume: 'Hacim', price: 'Toptan' },
  es: { title: 'Lista de precios orientativa', product: 'Producto', volume: 'Volumen', price: 'Mayorista' },
  pt: { title: 'Lista de preços indicativa', product: 'Produto', volume: 'Volume', price: 'Atacado' },
  he: { title: 'מחירון לדוגמה', product: 'מוצר', volume: 'נפח', price: 'מחיר סיטונאי' },
  hi: { title: 'सांकेतिक मूल्य सूची', product: 'उत्पाद', volume: 'मात्रा', price: 'थोक मूल्य' },
  ar: { title: 'قائمة أسعار إرشادية', product: 'المنتج', volume: 'الحجم', price: 'سعر الجملة' },
};

/* Per-item logistics labels for the photo catalog (cfg.catalogPhotos — T-20261106-097):
   carton quantity, shelf life unit and the EAN label. The photo grid itself also
   triggers when an item has a matched product photo (it.abs, T-20261107-056) even
   without these logistics fields; suppliers with neither keep the plain table. */
const BOX_H = {
  ru: 'Кол-во в коробке', en: 'Qty / carton', ko: '박스당 수량', zh: '每箱数量', ja: '箱入数',
  it: 'Pz / scatola', de: 'Stk / Karton', fr: 'Pcs / carton', tr: 'Koli / adet',
  es: 'Uds / caja', pt: 'Unid / caixa', he: 'יח׳ לקרטון', hi: 'प्रति बॉक्स मात्रा',
  ar: 'العدد في الكرتون',
};
const SHELF_H = {
  ru: 'Срок годности', en: 'Shelf life', ko: '유통기한', zh: '保质期', ja: '使用期限',
  it: 'Validità', de: 'Haltbarkeit', fr: 'Durée de conservation', tr: 'Raf ömrü',
  es: 'Caducidad', pt: 'Validade', he: 'תוקף', hi: 'शेल्फ लाइफ',
  ar: 'مدة الصلاحية',
};
const SHELF_UNIT = {
  ru: 'мес.', en: 'months', ko: '개월', zh: '个月', ja: 'ヶ月', it: 'mesi', de: 'Monate',
  fr: 'mois', tr: 'ay', es: 'meses', pt: 'meses', he: 'חודשים', hi: 'महीने',
  ar: 'شهرًا',
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const dirAttr = (lang) => (RTL_LANGS.has(lang) ? 'rtl' : 'ltr');

/* Chrome's own bidi algorithm reorders a Latin/digit run by WORD when it sits
   inside an RTL paragraph with no Hebrew/Arabic letter to anchor it — "50 ml"
   prints as "ml 50", "SPF50+ PA++++" prints as "++++Rice ... SPF50+ PA" (the
   trailing run of bare "+" has no strong direction to anchor on either).
   Isolating each non-RTL-script run in its own <bdi dir="ltr"> keeps it in its
   typed order regardless of the surrounding paragraph's direction. Runs made
   only of spaces/punctuation (no Latin letter or digit) are left as plain
   escaped text — wrapping them buys nothing and adds noise.
   Range covers Hebrew (U+0590–05FF) and Arabic script (main block, Supplement,
   Extended-A, Presentation Forms A/B) — one shared regex is safe for both
   RTL_LANGS entries because a given string only ever carries one of the two
   scripts' strong characters. */
const bidiSafe = (s, lang) => {
  const str = String(s);
  if (!RTL_LANGS.has(lang)) return esc(str);
  return str.split(/([^֐-׿؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]+)/).map((run) => (
    run && /[A-Za-z0-9]/.test(run) ? `<bdi dir="ltr">${esc(run)}</bdi>` : esc(run)
  )).join('');
};

/* Цена на коммерческом документе печатается с двумя знаками: «3.00», а не «3.0»
   и не «23». В данных лежит и «9.75», и «3.6», и «23» — все три верны по смыслу,
   но в одной таблице выглядят неряшливо. Правим только чистые числа: значения
   вроде «US$ 7.50 EXW» или «REQUEST» отдаём как есть. */
const money = (v) => (/^\d+(\.\d+)?$/.test(String(v).trim())
  ? Number(String(v).trim()).toFixed(2)
  : String(v));

function currentUI(cfg, lang) {
  const file = path.join(DATA, `${cfg.json}.${lang}.json`);
  if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, 'utf8')).ui;
  if (lang === 'ru') return { ...RU_UI, ...(cfg.ruPres?.ui || {}), ...(cfg.ruTerms || {}), certs_note: cfg.ruPres?.certs_note || '' };
  throw new Error(`Missing PDF UI: ${cfg.id}/${lang}`);
}

function termsData(cfg, lang) {
  const c = currentContent(cfg, lang);
  const j = { content: c, ui: currentUI(cfg, lang) };
  return {
    descriptor: j.content.descriptor,
    terms: j.content.terms || (j.content.lines || []).map((line) => ({ label: line.name, value: line.note })),
    terms_h: j.ui.terms_h || j.ui.lines_h || 'Information',
    terms_disc: j.ui.terms_disc || '',
  };
}

const FONT = "'Noto Sans CJK JP','Noto Sans CJK SC','Noto Sans CJK KR','Hiragino Sans','PingFang SC','Apple SD Gothic Neo','Geeza Pro','Helvetica Neue',Arial,sans-serif";

const baseCSS = (C) => `
  @page { size: A4; margin: 16mm 16mm 14mm; }
  * { box-sizing: border-box; }
  body { font-family: ${FONT}; color: #1c2430; margin: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  html[dir='rtl'] body { text-align: right; }
  .hd { display: flex; justify-content: space-between; align-items: baseline; }
  .hd .b { font-weight: 800; letter-spacing: .06em; color: ${C.deep}; font-size: 15px; }
  /* Без uppercase: в турецкой локали заглавные превращают i в İ и коверкают
     названия брендов (Limetree -> LİMETREE, Cosmetics -> COSMETİCS). */
  .hd .r { font-size: 10px; letter-spacing: .14em; color: ${C.sky}; font-weight: 700; }
  hr.top { border: 0; border-top: 2px solid ${C.deep}; margin: 8px 0 20px; }
  h1 { color: ${C.deep}; font-size: 25px; font-weight: 800; margin: 0 0 4px; }
  .sub { color: #6b7583; font-size: 12px; margin: 0 0 20px; }
  .disc { color: #98a1ad; font-size: 10px; line-height: 1.55; margin-top: 16px; }
  .sign { color: #6b7583; font-size: 10px; font-weight: 700; margin-top: 8px; }
  .brand-note { color: #98a1ad; font-size: 9px; line-height: 1.5; margin-top: 10px; }
`;

/* R-087 (T-20261201-078): the PDF cover shows only the brand (cfg.brand) —
   which company owns it is one footnote, on the document's last page, right
   above the signature line. `safe` is whichever escaping the caller already
   uses (`esc` for plain Latin builders, `T`/`bidiSafe` where RTL is in play). */
function brandNoteHTML(cfg, lang, safe) {
  const note = pdfOwnerNote(lang, cfg.brand, cfg.supplier);
  return note ? `<div class="brand-note">${safe(note)}</div>` : '';
}

function termsHTML(cfg, lang) {
  const C = cfg.colors;
  const d = termsData(cfg, lang);
  const T = (s) => bidiSafe(s, lang);
  const rows = d.terms
    .map(
      (t) => `<div class="row"><div class="lab">${T(t.label)}</div><div class="val">${T(t.value)}</div></div>`
    )
    .join('');
  return `<!doctype html><html lang="${lang}" dir="${dirAttr(lang)}"><head><meta charset="utf-8"><style>${baseCSS(C)}
    .row { display: grid; grid-template-columns: 32% 1fr; gap: 18px; padding: 12px 0; border-bottom: 1px solid ${C.line}; }
    .lab { font-weight: 700; color: ${C.deep}; font-size: 12.5px; }
    .val { color: #2c3542; font-size: 12.5px; line-height: 1.5; }
  </style></head><body>
    <div class="hd"><span class="b">TERANOVA GROUP</span><span class="r">${T(d.terms_h)}</span></div>
    <hr class="top">
    <h1>${T(cfg.brand)}</h1>
    <div class="sub">${T(d.descriptor)}</div>
    ${rows}
    <div class="disc">${T(d.terms_disc)}</div>
    <div class="sign">${SIGN}</div>
    ${brandNoteHTML(cfg, lang, T)}
  </body></html>`;
}

function priceHTML(cfg, lang, priceLines) {
  const C = cfg.colors;
  const h = PRICE_H[lang];
  const disc = termsData(cfg, lang).terms_disc;
  const T = (s) => bidiSafe(s, lang);
  let body = '';
  for (const grp of priceLines) {
    const grpLine = (grp.lineI18n && grp.lineI18n[lang]) || grp.line;
    body += `<tr class="grp"><td colspan="3">${T(grpLine)}</td></tr>`;
    for (const it of grp.items) {
      const REQ = { ru: 'по запросу', en: 'on request', ko: '문의', zh: '询价', ja: '応相談', it: 'su richiesta', de: 'auf Anfrage', fr: 'sur demande', tr: 'talep üzerine', es: 'a consultar', pt: 'sob consulta', he: 'לפי בקשה', hi: 'अनुरोध पर', ar: 'عند الطلب' };
      const priceCell = it.price === 'REQUEST' ? `<span class="req">${T(REQ[lang])}</span>` : `<bdi dir="ltr">$${esc(money(it.price))}</bdi>`;
      body += `<tr><td class="nm">${T(it.name)}</td><td class="vol">${T(it.volume)}</td><td class="pr">${priceCell}</td></tr>`;
    }
  }
  return `<!doctype html><html lang="${lang}" dir="${dirAttr(lang)}"><head><meta charset="utf-8"><style>${baseCSS(C)}
    table { width: 100%; border-collapse: collapse; }
    thead th { background: ${C.bg}; color: ${C.deep}; font-size: 10.5px; letter-spacing: .04em; text-transform: uppercase; font-weight: 700; text-align: left; padding: 9px 10px; }
    thead th.pr { text-align: right; }
    tr.grp td { background: ${C.bg}; color: ${C.deep}; font-weight: 800; font-size: 12px; padding: 8px 10px; border-top: 1px solid ${C.line}; }
    tbody td { font-size: 11px; padding: 6px 10px; border-bottom: 1px solid #eef1f6; }
    td.nm { color: #222b38; }
    td.vol { color: #5b6675; white-space: nowrap; }
    td.pr { text-align: right; color: ${C.deep}; font-weight: 700; white-space: nowrap; }
    td.pr .req { font-weight: 600; font-size: 10px; color: #8a8a8a; font-style: italic; }
  </style></head><body>
    <div class="hd"><span class="b">TERANOVA GROUP</span><span class="r">${T(cfg.brand)} · ${T(cfg.basis)}</span></div>
    <hr class="top">
    <h1>${T(h.title)}</h1>
    <div class="sub">${T(cfg.brand)}</div>
    <table>
      <!-- he: isolating ", USD" together (comma inside the bdi) pushes the comma to the
           far end instead of next to the Hebrew word — confirmed by rendering both forms
           through the real Chrome pipeline. Isolating only "USD" and leaving the comma
           in the RTL flow (like plain "word, " before any English) renders correctly. -->
      <thead><tr><th>${T(h.product)}</th><th>${T(h.volume)}</th><th class="pr">${T(h.price)}, <bdi dir="ltr">USD</bdi></th></tr></thead>
      <tbody>${body}</tbody>
    </table>
    <div class="disc">${T(disc)}</div>
    <div class="sign">${SIGN}</div>
    ${brandNoteHTML(cfg, lang, T)}
  </body></html>`;
}

/* A catalog has the same useful product/volume structure as a price sheet but
   deliberately has no price column.  It is used when the only supplied prices
   are retail figures or no export price was approved for publication. */
function catalogHTML(cfg, lang, groups) {
  const C = cfg.colors;
  const j = JSON.parse(fs.readFileSync(path.join(DATA, `${cfg.json}.${lang}.json`), 'utf8'));
  const title = j.ui.catalog_h || 'Product catalog';
  const product = { ru: 'Продукт', en: 'Product', ko: '제품', zh: '产品', ja: '製品', it: 'Prodotto', de: 'Produkt', fr: 'Produit', tr: 'Ürün', es: 'Producto', pt: 'Produto', he: 'מוצר', hi: 'उत्पाद', ar: 'المنتج' }[lang] || 'Product';
  const volume = { ru: 'Объём', en: 'Volume', ko: '용량', zh: '规格', ja: '容量', it: 'Formato', de: 'Größe', fr: 'Format', tr: 'Hacim', es: 'Volumen', pt: 'Volume', he: 'נפח', hi: 'मात्रा', ar: 'الحجم' }[lang] || 'Volume';
  /* Research companies may publish programs rather than SKUs. Reuse each
     locale's approved program copy instead of inventing a product list. */
  const catalogGroups = groups.length ? groups : [{
    line: j.ui.lines_h || title,
    items: (j.content.lines || []).map((line) => ({ name: line.name, volume: line.note })),
  }];
  const head = `<div class="hd"><span class="b">TERANOVA GROUP</span><span class="r">${esc(cfg.brand)}</span></div>
    <hr class="top"><h1>${esc(title)}</h1><div class="sub">${esc(cfg.brand)}</div>`;
  const foot = `<div class="disc">${esc(j.ui.terms_disc || '')}</div><div class="sign">${SIGN}</div>${brandNoteHTML(cfg, lang, esc)}`;

  if (cfg.catalogPhotos && catalogGroups.some((g) => g.items.some((it) => it.box || it.shelfLifeMonths || it.ean || it.abs))) {
    const boxH = BOX_H[lang] || BOX_H.en;
    const shelfH = SHELF_H[lang] || SHELF_H.en;
    const shelfU = SHELF_UNIT[lang] || SHELF_UNIT.en;
    const cards = catalogGroups.map((g) => `<div class="grp-h">${esc(g.line)}</div><div class="grid">${g.items.map((it) => `
      <div class="prod">
        <div class="prod__ph">${it.abs ? `<img src="file://${it.abs}">` : ''}</div>
        <div class="n">${esc(it.name)}</div>
        ${it.volume ? `<div class="v">${esc(it.volume)}</div>` : ''}
        <div class="facts">
          ${it.box ? `<div class="f"><span class="fl">${esc(boxH)}</span><span class="fv">${esc(it.box)}</span></div>` : ''}
          ${it.shelfLifeMonths ? `<div class="f"><span class="fl">${esc(shelfH)}</span><span class="fv">${esc(it.shelfLifeMonths)} ${esc(shelfU)}</span></div>` : ''}
          ${it.ean ? `<div class="f"><span class="fl">EAN</span><span class="fv">${esc(it.ean)}</span></div>` : ''}
        </div>
      </div>`).join('')}</div>`).join('');
    return `<!doctype html><html lang="${lang}" dir="${dirAttr(lang)}"><head><meta charset="utf-8"><style>${baseCSS(C)}
      .grp-h { font-weight: 800; color: ${C.deep}; font-size: 12px; background: ${C.bg}; padding: 7px 10px; border-radius: 4px; margin: 14px 0 8px; break-after: avoid; break-inside: avoid; }
      .grp-h:first-of-type { margin-top: 4px; }
      .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
      .prod { break-inside: avoid; border: 1px solid ${C.line}; border-radius: 7px; padding: 8px; }
      .prod__ph { height: 30mm; background: ${C.bg}; border-radius: 4px; display: flex; align-items: center; justify-content: center; overflow: hidden; }
      .prod__ph img { max-width: 90%; max-height: 90%; object-fit: contain; }
      .prod .n { font-size: 9.5px; font-weight: 700; color: #1c2430; margin-top: 6px; line-height: 1.3; }
      .prod .v { font-size: 9px; color: #5b6675; margin-top: 2px; line-height: 1.3; }
      .facts { margin-top: 5px; border-top: 1px solid ${C.line}; padding-top: 4px; }
      .f { display: flex; justify-content: space-between; gap: 6px; font-size: 8px; padding: 1.5px 0; }
      .fl { color: #8a93a1; }
      .fv { color: #2c3542; font-weight: 700; text-align: right; }
    </style></head><body>
      ${head}
      ${cards}
      ${foot}
    </body></html>`;
  }

  const rows = catalogGroups.map((g) => `<tr class="grp"><td colspan="2">${esc(g.line)}</td></tr>` + g.items.map((it) =>
    `<tr><td class="nm">${esc(it.name)}</td><td class="vol">${esc(it.volume || '')}</td></tr>`).join('')).join('');
  return `<!doctype html><html lang="${lang}" dir="${dirAttr(lang)}"><head><meta charset="utf-8"><style>${baseCSS(C)}
    table { width: 100%; border-collapse: collapse; }
    thead th { background: ${C.bg}; color: ${C.deep}; font-size: 10.5px; letter-spacing: .04em; font-weight: 700; text-align: left; padding: 9px 10px; }
    tr.grp td { background: ${C.bg}; color: ${C.deep}; font-weight: 800; font-size: 12px; padding: 8px 10px; border-top: 1px solid ${C.line}; }
    tbody td { font-size: 11px; padding: 6px 10px; border-bottom: 1px solid #eef1f6; }
    td.nm { color: #222b38; } td.vol { color: #5b6675; white-space: nowrap; }
  </style></head><body>
    ${head}
    <table><thead><tr><th>${esc(product)}</th><th>${esc(volume)}</th></tr></thead><tbody>${rows}</tbody></table>
    ${foot}
  </body></html>`;
}

/* Подмешивает в карточку линейки фото первой каталожной позиции с тем же
   названием линейки (`cat[].line` ловится по `lines[].name`). Совпадения нет —
   `.abs` просто не появляется, и карточка остаётся текстовой, как раньше:
   безопасно для всех поставщиков, не только для того, кто её запросил. */
/* Explicit line photos the site sets in src/data/suppliers.ts (`lineShots`, keyed by
   the Russian line name) — so a line with no catalog group of its own (Ooznary sheet
   masks) gets the same photo in the PDF as on the website. */
function siteLineShots(slug) {
  const src = fs.readFileSync(path.join(ROOT, 'src/data/suppliers.ts'), 'utf8');
  const at = src.indexOf(`slug: '${slug}',`);
  if (at < 0) return {};
  const next = src.indexOf("slug: '", at + 6);
  const block = src.slice(at, next < 0 ? undefined : next);
  const m = block.match(/\n    lineShots: \{([^}]*)\}/);
  if (!m) return {};
  return Object.fromEntries([...m[1].matchAll(/'([^']+)':\s*'([^']+)'/g)].map((x) => [x[1], x[2]]));
}

function linesWithPhotos(cfg, lines) {
  if (!lines || !lines.length) return lines;
  const cat = catalogOf(cfg);
  if (!cat) return lines;
  const byLine = new Map(cat.map((g) => [g.line, (g.items || []).find((it) => it.abs)]));
  /* Opt-in per supplier: other suppliers' PDFs keep their reviewed layout. */
  const shots = cfg.pdfLineShots ? siteLineShots(cfg.id) : {};
  let ruLines = [];
  try { ruLines = JSON.parse(fs.readFileSync(path.join(DATA, `${cfg.json}.ru.json`), 'utf8')).content.lines || []; } catch { ruLines = []; }
  return lines.map((l, i) => {
    const it = byLine.get(l.name);
    if (it) return { ...l, abs: it.abs };
    const given = shots[l.name] || shots[ruLines[i]?.name];
    if (given) {
      const abs = path.join(ROOT, 'public', given.replace(/^\//, ''));
      if (fs.existsSync(abs)) return { ...l, abs };
    }
    return l;
  });
}

/* Страницы продуктов презентации берутся из того же файла, что и страницы сайта. */
function productPagesOf(cfg, lang) {
  const all = JSON.parse(fs.readFileSync(path.join(DATA, `${cfg.json}.lines.json`), 'utf8'));
  return all.map((x) => {
    const t = x.i18n[lang];
    return { name: x.lineName, tagline: t.tagline, about: t.about, ...t.product,
      inci: x.product.inci, abs: path.join(ROOT, 'public', x.product.photo.replace(/^\//, '')) };
  });
}

function presData(cfg, lang) {
  const c = currentContent(cfg, lang), u = currentUI(cfg, lang);
  return {
    tagline: c.tagline, descriptor: c.descriptor, about: c.about, facts: c.facts, lines: linesWithPhotos(cfg, c.lines),
    tech: c.tech, formats: c.formats, exportNote: c.exportNote, certs: cfg.certs,
    catalogNotes: c.catalog_notes || [],
    products: cfg.productPages ? productPagesOf(cfg, lang) : [],
    certs_note: u.certs_note || '', ui: { certs_h: 'Certifications', ...u },
  };
}

function presHTML(cfg, lang) {
  const C = cfg.colors;
  const d = presData(cfg, lang);
  const disc = termsData(cfg, lang).terms_disc;
  const tags = (arr) => arr.map((t) => `<span class="tag">${esc(t)}</span>`).join('');
  const about = d.about.map((p) => `<p>${esc(p)}</p>`).join('');
  const lines = d.lines.map((l) => `<div class="card"><div class="cn">${esc(l.name)}</div><div class="cd">${esc(l.note)}</div></div>`).join('');
  const tech = d.tech.map((t) => `<div class="trow"><div class="tn">${esc(t.name)}</div><div class="td">${esc(t.note)}</div></div>`).join('');
  return `<!doctype html><html lang="${lang}" dir="${dirAttr(lang)}"><head><meta charset="utf-8"><style>${baseCSS(C)}
    h2 { color: ${C.deep}; font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: .04em; margin: 18px 0 8px; padding-bottom: 4px; border-bottom: 1px solid ${C.line}; }
    p { margin: 5px 0; font-size: 11.5px; line-height: 1.55; color: #2c3542; }
    .tag { display: inline-block; background: ${C.bg}; color: ${C.deep}; font-weight: 700; font-size: 10px; padding: 3px 10px; border-radius: 20px; margin: 0 5px 5px 0; }
    .cards { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin-top: 4px; }
    .card { border: 1px solid ${C.line}; border-radius: 7px; padding: 9px 11px; break-inside: avoid; }
    .cn { font-weight: 800; color: ${C.deep}; font-size: 12px; letter-spacing: .02em; margin-bottom: 3px; }
    .cd { font-size: 10px; color: #444d5a; line-height: 1.45; }
    .trow { padding: 7px 0; border-bottom: 1px solid ${C.line}; break-inside: avoid; }
    .tn { font-weight: 700; color: ${C.deep}; font-size: 11.5px; }
    .td { font-size: 10.5px; color: #444d5a; line-height: 1.45; }
    .note { color: #98a1ad; font-size: 9.5px; line-height: 1.5; margin-top: 5px; }
  </style></head><body>
    <div class="hd"><span class="b">TERANOVA GROUP</span><span class="r">${cfg.brand}</span></div>
    <hr class="top">
    <h1>${cfg.brand}</h1>
    <div class="sub"><i>${esc(d.tagline)}</i> — ${esc(d.descriptor)}</div>
    <div>${tags(d.facts)}</div>
    <h2>${esc(d.ui.about_h)}</h2>
    ${about}
    <h2>${esc(d.ui.lines_h)}</h2>
    <div class="cards">${lines}</div>
    <h2>${esc(d.ui.tech_h)}</h2>
    ${tech}
    <h2>${esc(d.ui.certs_h)}</h2>
    ${d.certs && d.certs.length ? `<div>${tags(d.certs)}</div>` : ''}
    <div class="note">${esc(d.certs_note)}</div>
    <h2>${esc(d.ui.formats_h)}</h2>
    <div>${tags(d.formats)}</div>
    <h2>${esc(d.ui.export_h)}</h2>
    <p>${esc(d.exportNote)}</p>
    <div class="disc">${esc(disc)}</div>
    <div class="sign">${SIGN}</div>
    ${brandNoteHTML(cfg, lang, esc)}
  </body></html>`;
}

const PROF = fs.mkdtempSync(path.join(os.tmpdir(), 'spdf-prof-'));
const CHROME_ARGS = [
  '--headless', '--disable-gpu', '--no-pdf-header-footer', '--no-first-run',
  '--no-default-browser-check', '--disable-extensions', '--disable-background-networking',
  '--disable-sync', '--disable-default-apps', `--user-data-dir=${PROF}`,
];
/* Chrome (new headless) prints the PDF fine but sometimes never exits, so instead of
   waiting for the process we poll until the output file is written and its size is
   stable, then kill Chrome. */
/* Обложечное фото: у поставщиков оно называется по-разному (у SANTE — PNG
   с другим именем), поэтому перебираем известные варианты. */
function heroOf(cfg) {
  const dir = path.join(ROOT, 'src/assets/suppliers', cfg.id);
  for (const n of ['hero.jpg', 'hero.png', 'hero-serum.png', 'products.jpg', 'products.png']) {
    const p = path.join(dir, n);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

/* Логотип поставщика на обложке дека — опционально, `cfg.logo` хранит тот же
   public-путь, что и `logoUrl` на сайте (src/data/suppliers.ts). */
function logoOf(cfg) {
  if (!cfg.logo) return null;
  const p = path.join(ROOT, 'public', cfg.logo.replace(/^\//, ''));
  return fs.existsSync(p) ? p : null;
}

/* Та же логика, что в src/i18n/strict-content.ts catalogText(): en всегда
   читает базовое (английское) поле, остальные языки — свою запись из *I18n
   или (если её нет) русскую. Здесь без строгого throw на he/hi — это сборка
   PDF, а не страница сайта, молчаливый откат к базовому полю безопаснее. */
function localizeField(source, entries, lang) {
  if (lang === 'en' || !entries) return source;
  return entries[lang] ?? entries.ru ?? source;
}

/* Каталог для страницы с фото: к каждой позиции добавляем абсолютный путь —
   Chrome читает картинки с диска по file://. С `lang` дополнительно переводит
   название линейки/позиции/объёма по *I18n-картам каталога — без этого PDF
   каждого языка показывал английские lineI18n/volumeI18n/nameI18n как есть
   (T-20261116-044). Без `lang` (поиск фото по линейке в linesWithPhotos)
   возвращает каталог как есть — именно по базовым английским именам идёт matching. */
function catalogOf(cfg, lang) {
  const f = path.join(DATA, `${cfg.json}.catalog.json`);
  if (!fs.existsSync(f)) return null;
  const cat = JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const g of cat) {
    if (lang) g.line = localizeField(g.line, g.lineI18n, lang);
    for (const it of g.items) {
      if (lang) {
        it.name = localizeField(it.name, it.nameI18n, lang);
        it.volume = localizeField(it.volume, it.volumeI18n, lang);
      }
      /* У позиции может не быть снимка вовсе: у поставщика сырья товар — порошок,
         а у крупного каталога часть карточек идёт без пакшота. Тогда просто нет abs. */
      if (!it.img) { it.abs = null; continue; }
      const abs = path.join(ROOT, 'public', it.img.replace(/^\//, ''));
      it.abs = fs.existsSync(abs) ? abs : null;
    }
  }
  return cat;
}

async function toPDF(html, outfile) {
  const tmp = path.join(os.tmpdir(), `spdf-${Math.abs(hash(outfile))}.html`);
  fs.writeFileSync(tmp, html);
  try { fs.unlinkSync(outfile); } catch { /* first run */ }
  /* detached: свой process group, чтобы ниже убить Chrome со всеми его
     потомками. Прежде SIGKILL уходил только родителю, а вспомогательные
     процессы оставались жить: один такой провисел двое суток и продолжал
     дописывать PDF, из-за чего часть документов оставалась без водяного знака
     и с чужими свойствами — правки выглядели как случайно откатившиеся. */
  const ch = spawn(CHROME, [...CHROME_ARGS, `--print-to-pdf=${outfile}`, `file://${tmp}`],
    { stdio: 'ignore', detached: true });
  const t0 = Date.now();
  let last = -1, stable = 0, ok = false;
  while (Date.now() - t0 < 70000) {
    await sleep(350);
    if (fs.existsSync(outfile)) {
      const sz = fs.statSync(outfile).size;
      if (sz > 1200 && sz === last) { if (++stable >= 2) { ok = true; break; } } else stable = 0;
      last = sz;
    }
  }
  try { process.kill(-ch.pid, 'SIGKILL'); } catch { /* группа уже мертва */ }
  try { ch.kill('SIGKILL'); } catch { /* already gone */ }
  await sleep(120);
  fs.unlinkSync(tmp);
  if (!ok) throw new Error(`PDF not produced: ${outfile}`);
}
function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }

const only = process.argv[2]; // optional supplier id filter
const targets = only ? SUPPLIERS.filter((s) => s.id === only) : SUPPLIERS.slice();
if (only && targets.length === 0) { console.error(`Unknown supplier id: ${only}`); process.exit(1); }

/* Same key as the storefront (compareByBrand, src/data/brandSort.ts,
   R-085/086) — PDFs now generate in the site's brand order instead of
   SUPPLIERS' manual listing order. */
targets.sort((a, b) => siteAPI.compareByBrand(siteSupplier(a), siteSupplier(b)));

let n = 0;
for (const cfg of targets) {
  /* Site palette and brand name win, so a change on the website reaches the
     PDFs too — same main brand everywhere (R-085/086, T-20261201-070). */
  const canonical = siteSupplier(cfg);
  if (!canonical) throw new Error(`Missing supplier: ${cfg.id}`);
  cfg.supplier = canonical.name;
  const site = SITE_BRAND[cfg.id];
  if (site) {
    cfg.colors = { ...cfg.colors, deep: site.deep, sky: site.sky, accent: site.accent, bg: site.bg };
    cfg.voice = site.voice;
    if (site.brand) cfg.brand = site.brand;
  }
  const priceLines = cfg.noPrice
    ? null
    : JSON.parse(fs.readFileSync(path.join(DATA, `${cfg.json}.price.json`), 'utf8'));
  /* supplierHiddenLocales (src/i18n/locale-policy.mjs) is the single source of
     truth for locales a supplier is withdrawn from (T-20261223-005): enforced
     here so the generator itself never writes ru/ja for tonever, regardless of
     PDF_LANGS or a future full run without it (codex review, T-20261227-059). */
  const hidden = supplierHiddenLocales[cfg.id] || [];
  const cfgLangs = LANGS.filter((lang) => !hidden.includes(lang));
  process.stdout.write(`\n${cfg.id}:`);
  for (const lang of cfgLangs) {
    /* noTerms — марка не прислала условий: файла условий не должно быть вовсе. */
    if (!cfg.noTerms) {
      await toPDF(termsHTML(cfg, lang), path.join(OUT, `${cfg.id}-terms-${lang}.pdf`));
      n += 1;
    }
    if (cfg.catalogOnly) {
      await toPDF(catalogHTML(cfg, lang, catalogOf(cfg, lang) || []), path.join(OUT, `${cfg.id}-catalog-${lang}.pdf`));
      n += 1;
    }
    if (priceLines) {
      await toPDF(priceHTML(cfg, lang, priceLines), path.join(OUT, `${cfg.id}-price-${lang}.pdf`));
      n += 1;
    }
    await toPDF(deckHTML(cfg, lang, presData(cfg, lang), termsData(cfg, lang), catalogOf(cfg, lang), heroOf(cfg), logoOf(cfg)),
      path.join(OUT, `${cfg.id}-presentation-${lang}.pdf`));
    n += 1;
    process.stdout.write(` ${lang}`);
  }
}
fs.rmSync(PROF, { recursive: true, force: true });
console.log(`\nГотово: ${n} PDF в ${path.relative(ROOT, OUT)}/`);

/* Водяной знак — обязательная часть конвейера, а не отдельный шаг «на потом».
   Chrome печатает документ без знака и с грязными свойствами; забыть второй шаг
   значит выложить прайс без знака и заново засорить историю репозитория
   меняющейся датой. Поэтому вызываем сами. Скрипт идемпотентен: повторный
   прогон не двоит знак. */
await new Promise((resolve, reject) => {
  const args = ['scripts/watermark_pdfs.py', ...(only ? [only] : [])];
  const wm = spawn(process.env.PDF_PYTHON || 'python3', args, { cwd: ROOT, stdio: 'inherit' });
  wm.on('exit', (code) => (code === 0
    ? resolve()
    : reject(new Error(`watermark_pdfs.py вышел с кодом ${code} — PDF остались без знака`))));
  wm.on('error', reject);
});
